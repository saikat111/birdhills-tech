import { NextResponse } from "next/server";
import { prisma, resolveDatabaseUrl } from "@/lib/prisma";
import { checkSupabaseStorageHealth } from "@/lib/supabase";
import bcrypt from "bcryptjs";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const doRepair = url.searchParams.get("repair") === "true";

    const resolvedUrl = resolveDatabaseUrl();
    const maskedDbUrl = resolvedUrl
      ? resolvedUrl.replace(/:\/\/([^:]+):([^@]+)@/, "://$1:***@")
      : "NOT_SET";

    let tables: string[] = [];
    let adminCount = 0;
    let dbError: string | null = null;

    try {
      const rawTables = (await prisma.$queryRawUnsafe(
        "SELECT tablename AS name FROM pg_tables WHERE schemaname = 'public' ORDER BY tablename;"
      )) as Array<{ name: string }>;
      tables = rawTables.map((t) => t.name);

      if (tables.includes("AdminUser")) {
        adminCount = await prisma.adminUser.count();
      }

      if (doRepair && tables.includes("AdminUser") && adminCount === 0) {
        const defaultEmail = (process.env.ADMIN_EMAIL || "admin@birdhillstech.com").toLowerCase().trim();
        const defaultPass = process.env.ADMIN_PASSWORD || "GlobalTech2026!";
        const passwordHash = await bcrypt.hash(defaultPass, 10);
        await prisma.adminUser.create({
          data: {
            email: defaultEmail,
            name: "Super Administrator",
            passwordHash,
            role: "admin",
          },
        });
        adminCount = await prisma.adminUser.count();
      }
    } catch (err: any) {
      dbError = err?.message || String(err);
    }

    const storageHealth = await checkSupabaseStorageHealth();

    return NextResponse.json({
      status: tables.includes("AdminUser") && adminCount > 0 ? "healthy" : "attention_needed",
      provider: "supabase-postgresql",
      databaseUrl: maskedDbUrl,
      tablesCount: tables.length,
      tables,
      adminUserCount: adminCount,
      supabaseStorage: storageHealth,
      dbError,
      timestamp: new Date().toISOString(),
    });
  } catch (err: any) {
    return NextResponse.json(
      {
        status: "error",
        error: err?.message || String(err),
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }
}
