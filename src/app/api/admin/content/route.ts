import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getAdminSessionFromRequest } from "@/lib/auth";
import { getActiveRegion, normalizePageSlug } from "@/lib/cms";

export const dynamic = "force-dynamic";

export async function GET() {
  const pages = await prisma.pageContent.findMany({
    orderBy: { updatedAt: "desc" },
  });
  return NextResponse.json({ pages });
}

export async function POST(req: NextRequest) {
  const session = await getAdminSessionFromRequest(req);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const {
      slug,
      title,
      siteScope = getActiveRegion(),
      contentJson,
      data,
      seoTitle,
      seoDescription,
    } = body;

    if (!slug || !title) {
      return NextResponse.json({ error: "Slug and title are required" }, { status: 400 });
    }

    const cleanSlug = normalizePageSlug(slug).replace(/^(ae:|global:)/, "");
    const payloadJson =
      typeof contentJson === "string" ? contentJson : JSON.stringify(data || contentJson || {});

    const scopesToSave: ("ae" | "global")[] =
      siteScope === "both" ? ["ae", "global"] : [siteScope === "global" ? "global" : "ae"];

    const savedPages = [];

    for (const scope of scopesToSave) {
      const dbSlug = `${scope}:${cleanSlug}`;
      const page = await prisma.pageContent.upsert({
        where: { slug: dbSlug },
        update: {
          title,
          contentJson: payloadJson,
          seoTitle: seoTitle || null,
          seoDescription: seoDescription || null,
        },
        create: {
          slug: dbSlug,
          title,
          contentJson: payloadJson,
          seoTitle: seoTitle || null,
          seoDescription: seoDescription || null,
        },
      });
      savedPages.push(page);
    }

    // Revalidate affected frontend paths immediately
    try {
      const publicPath =
        cleanSlug === "homepage"
          ? "/"
          : cleanSlug.startsWith("page:")
          ? `/${cleanSlug.replace(/^page:/, "")}`
          : `/${cleanSlug}`;

      revalidatePath(publicPath);
      revalidatePath("/", "layout");
      revalidatePath("/sitemap.xml");
    } catch {}

    return NextResponse.json({
      success: true,
      page: savedPages[0],
      savedScopes: scopesToSave,
    });
  } catch (err: any) {
    console.error("Failed saving CMS page:", err);
    return NextResponse.json({ error: err?.message || "Failed to save page" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const session = await getAdminSessionFromRequest(req);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(req.url);
    const dbSlug = searchParams.get("slug");
    if (!dbSlug) {
      return NextResponse.json({ error: "Slug is required" }, { status: 400 });
    }

    await prisma.pageContent.delete({
      where: { slug: dbSlug },
    });

    revalidatePath("/");
    revalidatePath("/sitemap.xml");

    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || "Delete failed" }, { status: 500 });
  }
}
