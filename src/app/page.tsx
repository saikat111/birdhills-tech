import React from "react";
import { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { getSiteSettings } from "@/lib/settings";
import HeroSection from "@/components/home/HeroSection";
import CorePillarsHome from "@/components/home/CorePillarsHome";
import CampaignPromoBanner from "@/components/home/CampaignPromoBanner";
import { ComparisonMatrixSection } from "@/components/home/ComparisonMatrixSection";
import SelectedWorkSection from "@/components/home/SelectedWorkSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import FaqAccordion, { FaqItem } from "@/components/common/FaqAccordion";
import FinalCtaSection from "@/components/home/FinalCtaSection";

// Revalidate page cache periodically for high performance and live CMS updates
export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const canonicalUrl =
    process.env.NEXT_PUBLIC_APP_URL ||
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://ae.birdhillstech.com";

  return {
    title: settings.site_title || "Bird Hills Tech Dubai | UAE Cloud Hosting, .ae Domains & Custom Software",
    description:
      settings.site_description ||
      "Enterprise web development, official .ae domains, sub-15ms GCC cloud hosting, bespoke software engineering, and Google Maps 3-Pack marketing in Dubai.",
    alternates: {
      canonical: canonicalUrl,
      languages: {
        "en-AE": "https://ae.birdhillstech.com",
        "x-default": "https://birdhillstech.com",
      },
    },
    openGraph: {
      title: settings.site_title,
      description: settings.site_description,
      url: canonicalUrl,
      siteName: "Bird Hills Tech Dubai",
      locale: "en_AE",
      type: "website",
      images: [
        {
          url: "/images/generated/hero_datacenter_3d.jpg",
          width: 1200,
          height: 630,
          alt: "Bird Hills Tech Dubai Enterprise Cloud & Software",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: settings.site_title,
      description: settings.site_description,
      images: ["/images/generated/hero_datacenter_3d.jpg"],
    },
  };
}

const DEFAULT_HOMEPAGE_FAQS: FaqItem[] = [
  {
    question: "How does Bird Hills Tech guarantee industry-leading website speed in Dubai?",
    answer:
      "We engineer every page with strict performance budgets using modern server-side rendering (SSR), image optimization, and low-latency GCC edge NVMe caching. We compile type-safe TypeScript directly into lean bundles yielding sub-0.8s Largest Contentful Paint (LCP) and sub-15ms regional latency.",
    category: "Technology",
  },
  {
    question: "How does the .ae domain and cloud hosting setup work with WHMCS?",
    answer:
      "Our infrastructure is integrated directly with WHMCS and our Namecheap / official accredited registry backend. When you register a .ae or .com domain or order a cloud hosting plan, provisioning is automated instantly with DNSSEC security, free Let's Encrypt SSL, and dedicated client portal management.",
    category: "Infrastructure",
  },
  {
    question: "Do we get full intellectual property and source code ownership for custom software in UAE?",
    answer:
      "Yes, 100%. Upon project milestone completion, you receive full intellectual property ownership, Figma design files, and complete GitHub repository access with zero proprietary software lock-in.",
    category: "Commercial",
  },
  {
    question: "Can you migrate our existing website to your Dubai cloud hosting with zero downtime?",
    answer:
      "Yes. Every hosting plan includes free white-glove website and database migration handled directly by our senior systems engineers. We replicate files and databases on a staging node and switch DNS with zero service interruption.",
    category: "Infrastructure",
  },
  {
    question: "What is included in the UAE 4-month Special Campaign Offer?",
    answer:
      "Our special growth campaign includes 1 year free domain registration (.ae / .com), free automated wildcard SSL certificates, and free zero-downtime website migration when you deploy any NVMe Cloud Hosting or Custom Software package in the UAE.",
    category: "Campaign",
  },
  {
    question: "How can we book an introductory consultation at your Dubai office or via video?",
    answer:
      "You can book a strategy video consultation directly through our website scheduler or connect with our leadership team on WhatsApp (+971 52 440 5785). Consultations can also be arranged at our office in Deira, Dubai.",
    category: "General",
  },
];

export default async function HomePage() {
  // Fetch dynamic content from Prisma database
  let settingsMap: Record<string, string> = {};
  let projects: any[] = [];
  let testimonials: any[] = [];
  let faqs: FaqItem[] = DEFAULT_HOMEPAGE_FAQS;

  try {
    const settings = await prisma.siteSetting.findMany();
    settings.forEach((s) => {
      settingsMap[s.key] = s.value;
    });

    projects = await prisma.project.findMany({
      where: { status: "published" },
      orderBy: { featured: "desc" },
      take: 6,
    });

    testimonials = await prisma.testimonial.findMany({
      where: { active: true },
      orderBy: { sortOrder: "asc" },
      take: 6,
    });

    const dbFaqs = await prisma.fAQ.findMany({
      where: { active: true },
      orderBy: { sortOrder: "asc" },
      take: 6,
    });

    if (dbFaqs && dbFaqs.length > 0) {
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
      {/* SECTION 01 — HIGH-IMPACT HERO WITH LIVE DOMAIN SEARCH (.AE & .COM) */}
      <HeroSection
        eyebrow={settingsMap["hero_eyebrow"]}
        headline={settingsMap["hero_headline"]}
        subcopy={settingsMap["hero_subcopy"]}
      />

      {/* SECTION 02 — THE 3 CORE PRACTICE AREAS IN UAE (HOSTING, SOFTWARE, MARKETING) */}
      <CorePillarsHome region="ae" />

      {/* SECTION 03 — LIMITED UAE 4-MONTH CAMPAIGN PROMOTION BANNER */}
      <CampaignPromoBanner region="ae" />

      {/* SECTION 04 — SELECTED ENTERPRISE CASE STUDIES */}
      <SelectedWorkSection projects={projects} />

      {/* SECTION 05 — COMPARISON MATRIX: BIRD HILLS TECH VS TRADITIONAL */}
      <ComparisonMatrixSection />

      {/* SECTION 06 — CLIENT TESTIMONIALS */}
      <TestimonialsSection testimonials={testimonials} />

      {/* SECTION 07 — STRUCTURED FAQ ACCORDION WITH SCHEMA MARKUP */}
      <FaqAccordion
        items={faqs}
        title="Frequently Asked Questions"
        eyebrow="DIRECT ANSWERS & TRANSPARENCY"
        description="Authoritative answers to help your leadership team evaluate technical architecture, domain hosting, WHMCS automation, and enterprise SLA support in Dubai and the UAE."
        theme="light"
        includeSchema={true}
      />

      {/* SECTION 08 — EXECUTIVE FINAL CONVERSION CTA */}
      <FinalCtaSection />
    </div>
  );
}
