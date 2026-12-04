import React from "react";
import { Metadata } from "next";
import { buildManagedMetadata, getManagedPageData } from "@/lib/cms";
import CampaignClient from "@/components/campaign/CampaignClient";
import CmsRichContent from "@/components/common/CmsRichContent";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  return buildManagedMetadata({
    slug: "campaign",
    fallbackTitle:
      "Custom Software & Performance Marketing Campaign UAE | Direct WhatsApp Lead Consultation | Bird Hills Tech Dubai",
    fallbackDescription:
      "Claim 20% off bespoke Next.js 16 software engineering, custom CRM portals, and high-ROI Google Search Ads marketing in Dubai. Direct WhatsApp senior consultant consultation.",
    fallbackImage: "/images/generated/hero_web_dev.jpg",
    canonicalPath: "/campaign",
    region: "ae",
  });
}

export default async function CampaignPage() {
  const cmsData = await getManagedPageData("campaign", "ae");

  return (
    <main className="pt-20">
      <CampaignClient
        region="ae"
        currency="AED"
        currencySymbol="AED "
        heroEyebrow={cmsData?.heroEyebrow}
        heroHeadline={cmsData?.heroHeadline}
        heroSubcopy={cmsData?.heroSubcopy}
      />
      <CmsRichContent data={cmsData} theme="dark" />
    </main>
  );
}
