import React from "react";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";
import { getActiveRegion, getAllManagedPageRegistry } from "@/lib/cms";
import { ContentClient } from "@/components/admin/ContentClient";

export const revalidate = 0;

export default async function AdminContentPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const params = await searchParams;
  const [pages, settings, projects, testimonials, faqs, pricingTiers] = await Promise.all([
    prisma.pageContent.findMany({ orderBy: { updatedAt: "desc" } }),
    prisma.siteSetting.findMany().catch(() => []),
    prisma.project
      .findMany({
        where: { status: "published" },
        orderBy: { featured: "desc" },
        take: 6,
      })
      .catch(() => []),
    prisma.testimonial
      .findMany({
        where: { active: true },
        orderBy: { sortOrder: "asc" },
        take: 6,
      })
      .catch(() => []),
    prisma.fAQ
      .findMany({
        where: { active: true },
        orderBy: { sortOrder: "asc" },
        take: 6,
      })
      .catch(() => []),
    prisma.pricingTier
      .findMany({
        where: { active: true },
        orderBy: { sortOrder: "asc" },
      })
      .catch(() => []),
  ]);

  const settingsMap: Record<string, string> = {};
  settings.forEach((s) => {
    settingsMap[s.key] = s.value;
  });

  const registryPages = getAllManagedPageRegistry();
  const defaultRegion = getActiveRegion();

  return (
    <ContentClient
      initialPages={pages}
      registryPages={registryPages}
      defaultRegion={defaultRegion}
      initialEditSlug={params.page || undefined}
      siteContext={{
        settings: settingsMap,
        projects,
        testimonials,
        faqs,
        pricingTiers,
      }}
    />
  );
}
