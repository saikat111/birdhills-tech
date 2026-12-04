import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminSessionFromRequest } from "@/lib/auth";
import {
  deleteFromSupabaseStorage,
  isSupabaseStorageConfigured,
} from "@/lib/supabase";

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSessionFromRequest(req);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const existing = await prisma.media.findUnique({ where: { id } });

  if (!existing) {
    return NextResponse.json({ error: "Media item not found" }, { status: 404 });
  }

  if (existing.url && isSupabaseStorageConfigured()) {
    await deleteFromSupabaseStorage(existing.url).catch((err) => {
      console.warn("Notice: failed deleting object from Supabase Storage:", err);
    });
  }

  await prisma.media.delete({ where: { id } });

  return NextResponse.json({ success: true, message: "Media deleted" });
}
