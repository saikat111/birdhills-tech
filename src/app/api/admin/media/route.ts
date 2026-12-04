import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminSessionFromRequest } from "@/lib/auth";
import fs from "fs";
import path from "path";

export const dynamic = "force-dynamic";

function scanStudioAssets() {
  const dirsToCheck = [
    { dir: path.join(process.cwd(), "public", "images", "generated"), prefix: "/images/generated/" },
    { dir: path.join(process.cwd(), ".next", "standalone", "public", "images", "generated"), prefix: "/images/generated/" },
    { dir: path.join(process.cwd(), "public", "images"), prefix: "/images/" },
    { dir: path.join(process.cwd(), ".next", "standalone", "public", "images"), prefix: "/images/" },
  ];

  const assets: { id: string; name: string; url: string; mimeType: string; size: number | null; source: "studio" }[] = [];
  const seenUrls = new Set<string>();

  for (const { dir, prefix } of dirsToCheck) {
    try {
      if (!fs.existsSync(/*turbopackIgnore: true*/ dir)) continue;
      const entries = fs.readdirSync(/*turbopackIgnore: true*/ dir, { withFileTypes: true });
      for (const entry of entries) {
        if (!entry.isFile()) continue;
        const ext = path.extname(entry.name).toLowerCase();
        if (![".jpg", ".jpeg", ".png", ".webp", ".svg", ".gif", ".avif"].includes(ext)) continue;
        const url = `${prefix}${entry.name}`;
        if (seenUrls.has(url)) continue;
        seenUrls.add(url);
        let size: number | null = null;
        try {
          size = fs.statSync(/*turbopackIgnore: true*/ path.join(/*turbopackIgnore: true*/ dir, entry.name)).size;
        } catch {}
        assets.push({
          id: `studio-${url}`,
          name: entry.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " "),
          url,
          mimeType: ext === ".svg" ? "image/svg+xml" : ext === ".png" ? "image/png" : ext === ".webp" ? "image/webp" : "image/jpeg",
          size,
          source: "studio",
        });
      }
    } catch {}
  }

  return assets;
}

export async function GET() {
  const media = await prisma.media.findMany({
    orderBy: { createdAt: "desc" },
  });
  const studioAssets = scanStudioAssets();
  return NextResponse.json({ media, studioAssets });
}

export async function POST(req: NextRequest) {
  const session = await getAdminSessionFromRequest(req);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { name, url, mimeType, size } = body;

  if (!name || !url) {
    return NextResponse.json({ error: "Media name and URL are required" }, { status: 400 });
  }

  const item = await prisma.media.create({
    data: {
      name,
      url,
      mimeType: mimeType || "image/jpeg",
      size: size !== undefined ? Number(size) : null,
    },
  });

  return NextResponse.json({ success: true, media: item });
}
