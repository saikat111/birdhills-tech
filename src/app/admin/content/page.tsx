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
  const pages = await prisma.pageContent.findMany({
    orderBy: { updatedAt: "desc" },
  });

  const registryPages = getAllManagedPageRegistry();
  const defaultRegion = getActiveRegion();

  return (
    <ContentClient
      initialPages={pages}
      registryPages={registryPages}
      defaultRegion={defaultRegion}
      initialEditSlug={params.page || undefined}
    />
  );
}
