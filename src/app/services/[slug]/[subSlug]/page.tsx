import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getServiceSubService, getAllServiceSubSlugs } from "@/data/services";
import { buildManagedMetadata, getManagedPageData } from "@/lib/cms";
import SubServiceDetailView from "@/components/common/SubServiceDetailView";

export const revalidate = 60;

export async function generateStaticParams() {
  return getAllServiceSubSlugs();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; subSlug: string }>;
}): Promise<Metadata> {
  const { slug, subSlug } = await params;
  const data = getServiceSubService(slug, subSlug);

  if (!data) {
    return {
      title: "Service Not Found | Bird Hills Tech Dubai",
    };
  }

  return buildManagedMetadata({
    slug: `services/${slug}/${subSlug}`,
    fallbackTitle: `${data.title} | Bird Hills Tech Dubai`,
    fallbackDescription: data.heroSubcopy,
    fallbackImage: data.heroImage,
    canonicalPath: `/services/${slug}/${subSlug}`,
    region: "ae",
  });
}

export default async function ServiceSubDetailPage({
  params,
}: {
  params: Promise<{ slug: string; subSlug: string }>;
}) {
  const { slug, subSlug } = await params;
  const data = getServiceSubService(slug, subSlug);

  if (!data) {
    notFound();
  }

  const cmsData = await getManagedPageData(`services/${slug}/${subSlug}`, "ae");

  return <SubServiceDetailView data={data} cmsData={cmsData} />;
}
