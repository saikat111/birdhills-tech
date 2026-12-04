import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminSessionFromRequest } from "@/lib/auth";
import {
  isSupabaseStorageConfigured,
  uploadToSupabaseStorage,
} from "@/lib/supabase";
import fs from "fs";
import path from "path";

export const dynamic = "force-dynamic";

const ALLOWED_EXTENSIONS = new Set([
  ".jpg",
  ".jpeg",
  ".jfif",
  ".pjpeg",
  ".pjp",
  ".png",
  ".webp",
  ".gif",
  ".svg",
  ".avif",
  ".ico",
  ".bmp",
  ".tif",
  ".tiff",
  ".heic",
  ".heif",
]);

const EXT_TO_MIME: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".jfif": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".avif": "image/avif",
  ".ico": "image/x-icon",
  ".bmp": "image/bmp",
  ".tif": "image/tiff",
  ".tiff": "image/tiff",
  ".heic": "image/heic",
  ".heif": "image/heif",
};

export async function POST(req: NextRequest) {
  const session = await getAdminSessionFromRequest(req);
  if (!session) {
    return NextResponse.json(
      { error: "Unauthorized session. Please log in again." },
      { status: 401 }
    );
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "No image file was provided" }, { status: 400 });
    }

    const MAX_SIZE = 20 * 1024 * 1024; // 20MB
    if (file.size > MAX_SIZE) {
      return NextResponse.json(
        { error: "File exceeds maximum size limit of 20MB" },
        { status: 400 }
      );
    }

    const ext = path.extname(file.name || "").toLowerCase();
    const isImageMime = Boolean(file.type && file.type.startsWith("image/"));
    const isAllowedExt = ALLOWED_EXTENSIONS.has(ext);

    if (!isImageMime && !isAllowedExt) {
      return NextResponse.json(
        {
          error:
            "Unsupported format. Supported image types: JPG, PNG, WebP, GIF, SVG, AVIF, ICO, BMP, TIFF, HEIC.",
        },
        { status: 400 }
      );
    }

    const timestamp = Date.now();
    const randomSuffix = Math.random().toString(36).slice(2, 6);
    const safeOriginalName = (file.name || "image.jpg")
      .replace(/[^a-zA-Z0-9.-]/g, "_")
      .toLowerCase();
    const filename = `media-${timestamp}-${randomSuffix}-${safeOriginalName}`;
    const resolvedMime =
      (file.type && file.type.startsWith("image/") ? file.type : EXT_TO_MIME[ext]) ||
      "image/jpeg";

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    let publicUrl = "";
    let storageProvider: "supabase" | "local" = "local";

    if (isSupabaseStorageConfigured()) {
      const folder = (process.env.NEXT_PUBLIC_REGION || "shared")
        .toLowerCase()
        .replace(/[^a-z0-9-_]/g, "");
      const objectPath = `${folder || "shared"}/${filename}`;
      const uploaded = await uploadToSupabaseStorage(objectPath, buffer, resolvedMime);
      publicUrl = uploaded.publicUrl;
      storageProvider = "supabase";
    } else {
      const targetDirs = [
        path.join(process.cwd(), "public", "uploads"),
        path.join(process.cwd(), ".next", "standalone", "public", "uploads"),
      ];

      for (const dir of targetDirs) {
        try {
          const parentDir = path.dirname(/*turbopackIgnore: true*/ dir);
          if (fs.existsSync(/*turbopackIgnore: true*/ parentDir)) {
            if (!fs.existsSync(/*turbopackIgnore: true*/ dir)) {
              fs.mkdirSync(/*turbopackIgnore: true*/ dir, { recursive: true });
            }
            fs.writeFileSync(/*turbopackIgnore: true*/ path.join(/*turbopackIgnore: true*/ dir, filename), buffer);
          }
        } catch (writeErr) {
          console.warn("Notice: could not write to directory:", dir, writeErr);
        }
      }
      publicUrl = `/uploads/${filename}`;
    }

    const media = await prisma.media.create({
      data: {
        name: file.name || filename,
        url: publicUrl,
        mimeType: resolvedMime,
        size: file.size,
      },
    });

    return NextResponse.json({
      success: true,
      url: publicUrl,
      storage: storageProvider,
      media,
    });
  } catch (error: any) {
    console.error("Media upload error:", error);
    return NextResponse.json(
      { error: error?.message || "Internal server error uploading media file" },
      { status: 500 }
    );
  }
}
