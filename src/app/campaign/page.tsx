import React from "react";
import { Metadata } from "next";
import CampaignClient from "@/components/campaign/CampaignClient";

export const metadata: Metadata = {
  title: "Custom Software & Performance Marketing Campaign UAE | Direct WhatsApp Lead Consultation | Bird Hills Tech Dubai",
  description:
    "Claim 20% off bespoke Next.js 16 software engineering, custom CRM portals, and high-ROI Google Search Ads marketing in Dubai. Direct WhatsApp senior consultant consultation.",
  alternates: {
    canonical: "https://ae.birdhillstech.com/campaign",
    languages: {
      "en-AE": "https://ae.birdhillstech.com/campaign",
      "x-default": "https://birdhillstech.com/campaign",
    },
  },
  openGraph: {
    title: "Special UAE Software & Growth Marketing Campaign | Bird Hills Tech Dubai",
    description:
      "Bespoke Next.js 16 web applications, custom CRM platforms, and high-ROI Google Search & Meta Ads marketing engineered for UAE market leaders.",
    url: "https://ae.birdhillstech.com/campaign",
    siteName: "Bird Hills Tech Dubai",
    type: "website",
  },
};

export default function CampaignPage() {
  return (
    <main className="pt-20">
      <CampaignClient region="ae" currency="AED" currencySymbol="AED " />
    </main>
  );
}
