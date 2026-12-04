import React from "react";
import { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { getSiteSettings } from "@/lib/settings";
import { buildManagedMetadata, getManagedPageData } from "@/lib/cms";
import { findManagedSection } from "@/lib/defaultSections";
import HeroSection from "@/components/home/HeroSection";
import CmsRichContent from "@/components/common/CmsRichContent";
import CorePillarsHome from "@/components/home/CorePillarsHome";
import CampaignPromoBanner from "@/components/home/CampaignPromoBanner";
import { ComparisonMatrixSection } from "@/components/home/ComparisonMatrixSection";
import SelectedWorkSection from "@/components/home/SelectedWorkSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import FaqAccordion, { FaqItem } from "@/components/common/FaqAccordion";
import FinalCtaSection from "@/components/home/FinalCtaSection";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return buildManagedMetadata({
    slug: "homepage",
    fallbackTitle:
      settings.site_title ||
      "Bird Hills Tech Dubai | Custom Software, Performance Marketing & AI Automation",
    fallbackDescription:
      settings.site_description ||
      "Bespoke Next.js 16 web applications, custom CRM & ERP portals, Google Maps 3-Pack SEO, and 24/7 AI WhatsApp automation in Dubai & UAE.",
    fallbackImage: "/images/generated/hero_web_dev.jpg",
    canonicalPath: "",
    region: "ae",
  });
}

const DEFAULT_HOMEPAGE_FAQS: FaqItem[] = [
  {
    question: "How does Bird Hills Tech guarantee industry-leading website speed in Dubai?",
    answer:
      "We engineer every page with strict performance budgets using modern server-side rendering (SSR), image optimization, and edge caching. We compile type-safe TypeScript directly into lean bundles yielding sub-0.8s Largest Contentful Paint (LCP).",
    category: "Technology",
  },
  {
    question: "Where do we register domains and purchase cloud hosting packages?",
    answer:
      "All domain registrations (.ae, .com, .ai) and NVMe cloud hosting packages are powered by our dedicated cloud division, BirdHost (https://birdhost.cloud/), a Bird Hills Tech company.",
    category: "Infrastructure",
  },
  {
    question: "Do we get full intellectual property and source code ownership for custom software in UAE?",
    answer:
      "Yes, 100%. Upon project milestone completion, you receive full intellectual property ownership, Figma design files, and complete GitHub repository access with zero proprietary software lock-in.",
    category: "Commercial",
  },
  {
    question: "How does your Dubai Google Maps 3-Pack and SEO process work?",
    answer:
      "We optimize your Google Business Profile, deploy geo-targeted Dubai local citations, run negative-keyword fortified Google Search Ads, and implement structured JSON-LD schema for both Google and AI search engines.",
    category: "Marketing",
  },
  {
    question: "What is included in the UAE Special Software & Marketing Campaign Offer?",
    answer:
      "Our special growth campaign offers 20% off our combined 360° Custom Software + Performance Ads bundle—plus 1 year of complimentary cloud hosting and domain provisioning via BirdHost.cloud.",
    category: "Campaign",
  },
  {
    question: "How can we book an introductory consultation at your Dubai office or via WhatsApp?",
    answer:
      "You can book a strategy consultation directly through our website scheduler or connect with our senior engineering lead on WhatsApp (+971 52 440 5785).",
    category: "General",
  },
];

export default async function HomePage() {
  let settingsMap: Record<string, string> = {};
  let projects: any[] = [];
  let testimonials: any[] = [];
  let faqs: FaqItem[] = DEFAULT_HOMEPAGE_FAQS;
  const cmsData = await getManagedPageData("homepage", "ae");

  try {
    const [settings, dbProjects, dbTestimonials, dbFaqs] = await Promise.all([
      prisma.siteSetting.findMany(),
      prisma.project.findMany({
        where: { status: "published" },
        orderBy: { featured: "desc" },
        take: 6,
      }),
      prisma.testimonial.findMany({
        where: { active: true },
        orderBy: { sortOrder: "asc" },
        take: 6,
      }),
      prisma.fAQ.findMany({
        where: { active: true },
        orderBy: { sortOrder: "asc" },
        take: 6,
      }),
    ]);

    settings.forEach((s) => {
      settingsMap[s.key] = s.value;
    });
    projects = dbProjects;
    testimonials = dbTestimonials;

    if (cmsData?.faqs && cmsData.faqs.length > 0) {
      faqs = cmsData.faqs.map((f) => ({
        question: f.question,
        answer: f.answer,
        category: "General",
      }));
    } else if (dbFaqs && dbFaqs.length > 0) {
      faqs = dbFaqs.map((f) => ({
        question: f.question,
        answer: f.answer,
        category: f.category || "General",
      }));
    }
  } catch (err) {
    console.error("Database fetch error on homepage:", err);
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* SECTION 01 — HIGH-IMPACT HERO WITH 3D SLIDER */}
      <HeroSection
        eyebrow={cmsData?.heroEyebrow || settingsMap["ae:hero_eyebrow"] || settingsMap["hero_eyebrow"]}
        headline={cmsData?.heroHeadline || settingsMap["ae:hero_headline"] || settingsMap["hero_headline"]}
        subcopy={cmsData?.heroSubcopy || settingsMap["ae:hero_subcopy"] || settingsMap["hero_subcopy"]}
        heroImage={cmsData?.heroImage}
      />

      {/* OPTIONAL CLIENT-EDITED EXTRA CUSTOM SECTIONS */}
      <CmsRichContent
        data={cmsData}
        theme="light"
        excludeSectionKeys={[
          "core_pillars",
          "campaign_banner",
          "comparison_matrix",
          "final_cta",
        ]}
      />

      {/* SECTION 02 — 3 AGENCY PILLARS + BIRDHOST CHILD COMPANY */}
      <CorePillarsHome
        region="ae"
        sectionData={findManagedSection(cmsData?.sections, "core_pillars")}
      />

      {/* SECTION 03 — LIMITED SOFTWARE & MARKETING CAMPAIGN BANNER */}
      <CampaignPromoBanner
        region="ae"
        sectionData={findManagedSection(cmsData?.sections, "campaign_banner")}
      />

      {/* SECTION 04 — SELECTED ENTERPRISE CASE STUDIES */}
      <SelectedWorkSection projects={projects} />

      {/* SECTION 05 — COMPARISON MATRIX */}
      <ComparisonMatrixSection
        sectionData={findManagedSection(cmsData?.sections, "comparison_matrix")}
      />

      {/* SECTION 06 — CLIENT TESTIMONIALS */}
      <TestimonialsSection testimonials={testimonials} />

      {/* SECTION 07 — STRUCTURED FAQ ACCORDION WITH SCHEMA MARKUP */}
      <FaqAccordion
        items={faqs}
        title="Frequently Asked Questions"
        eyebrow="DIRECT ANSWERS & TRANSPARENCY"
        description="Authoritative answers covering custom software development, Google Ads & Local SEO, AI automation, and our BirdHost cloud infrastructure division."
        theme="light"
        includeSchema={true}
      />

      {/* SECTION 08 — EXECUTIVE FINAL CONVERSION CTA */}
      <FinalCtaSection sectionData={findManagedSection(cmsData?.sections, "final_cta")} />
    </div>
  );
}
