import React from "react";
import { Metadata } from "next";
import CampaignClient from "@/components/campaign/CampaignClient";

export const metadata: Metadata = {
  title: "Exclusive UAE 4-Month Growth Campaign | .ae Domains, Cloud Hosting & Custom Software | Bird Hills Tech Dubai",
  description:
    "Claim limited UAE campaign offers: 1 year free .ae / .com domain + free SSL + zero-downtime migration on GCC cloud hosting, bespoke Next.js development and Dubai Local SEO.",
  alternates: {
    canonical: "https://ae.birdhillstech.com/campaign",
    languages: {
      "en-AE": "https://ae.birdhillstech.com/campaign",
      "x-default": "https://birdhillstech.com/campaign",
    },
  },
  openGraph: {
    title: "Special UAE Growth Campaign Offer | Bird Hills Tech Dubai",
    description:
      "Sub-15ms GCC cloud hosting, official .ae domain registrations, custom software engineering, and Google Maps 3-Pack marketing in Dubai.",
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
