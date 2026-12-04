"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Bot,
  Code2,
  TrendingUp,
  CheckCircle2,
  ArrowRight,
  Zap,
  Server,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";
import { BIRDHOST_URL } from "@/lib/whmcs";
import type { VisualSectionBlock } from "@/lib/cms";

interface CorePillarsProps {
  region?: "global" | "ae";
  sectionData?: VisualSectionBlock;
}

export function CorePillarsHome({ region = "ae", sectionData }: CorePillarsProps) {
  if (sectionData && sectionData.visible === false) {
    return null;
  }

  const isAe = region === "ae";

  const DEFAULT_PILLARS = [
    {
      id: "pillar-software",
      title: "Custom Software & Web Apps",
      tagline: isAe
        ? "Enterprise Next.js web applications, custom CRMs, and e-commerce with Apple Pay in Dubai."
        : "Enterprise Next.js 16 web applications, custom CRM/ERP portals, and scalable SaaS platforms.",
      image: "/images/generated/hero_web_dev.jpg",
      icon: Code2,
      badge: "Sub-Second Speed",
      badgeColor: "bg-[#D4AF37]/20 text-[#F3E7C4] border-[#C59B27]/45",
      price: isAe ? "AED 4,500" : "$1,250",
      billing: "custom scope",
      href: "/services/web-development",
      deliverables: [
        "Sub-0.8s Largest Contentful Paint (LCP)",
        "Type-Safe Next.js 16 + React 19 Architecture",
        "100% Intellectual Property & Source Ownership",
        "Zero Third-Party Plugin Bloat or Vulnerabilities",
        "Role-Based Access Control (RBAC) & Custom APIs",
      ],
      ctaText: "Explore Custom Software",
    },
    {
      id: "pillar-marketing",
      title: isAe ? "Growth Marketing & Local SEO" : "Growth Marketing & SEO",
      tagline: isAe
        ? "Google Search Ads, Dubai Maps 3-Pack, and Generative AI Search (AEO/GEO)."
        : "High-intent Google Ads, B2B lead generation, and generative AI search optimization.",
      image: "/images/generated/hero_marketing_telemetry.jpg",
      icon: TrendingUp,
      badge: "High ROAS",
      badgeColor: "bg-[#C59B27]/25 text-[#F3E7C4] border-[#D4AF37]/45",
      price: isAe ? "AED 1,500" : "$760",
      billing: "/ month",
      href: "/services/digital-marketing",
      deliverables: [
        "Commercial High-Intent Keyword Targeting",
        "Server-Side Tracking (Meta CAPI & GA4)",
        isAe ? "Top-3 Google Maps Rankings in Dubai" : "Citations in ChatGPT, Gemini & Perplexity",
        "Strict Ad Waste Reduction & Negative Keyword Lists",
        "Transparent Weekly Revenue & Lead Attribution",
      ],
      ctaText: isAe ? "Explore UAE Marketing Campaigns" : "Explore Marketing Campaigns",
    },
    {
      id: "pillar-ai",
      title: "AI Agents & CRM Automation",
      tagline: "24/7 autonomous WhatsApp sales bots, CRM pipelines, and automated n8n workflows.",
      image: "/images/generated/hero_ai_automation.jpg",
      icon: Bot,
      badge: "24/7 Autonomous",
      badgeColor: "bg-[#D4AF37]/20 text-[#D4AF37] border-[#D4AF37]/30",
      price: isAe ? "AED 3,500" : "$950",
      billing: "turnkey setup",
      href: "/services/ai-automation",
      deliverables: [
        "24/7 Conversational WhatsApp Lead Qualification",
        "Automated HubSpot, Zoho & Custom CRM Sync",
        "n8n Event-Driven API & Invoice Workflows",
        "Instant Lead Routing & Calendar Reminders",
        "Zero-Retention Private Enterprise AI Privacy",
      ],
      ctaText: "Explore AI & CRM Automation",
    },
  ];

  const PILLARS =
    sectionData?.cards && sectionData.cards.length > 0
      ? sectionData.cards.map((card, index) => {
          const fallback = DEFAULT_PILLARS[index % DEFAULT_PILLARS.length];
          return {
            id: card.id || fallback.id,
            title: card.title || fallback.title,
            tagline: card.subtitle ?? fallback.tagline,
            image: card.image || fallback.image,
            icon: fallback.icon,
            badge: card.badge || fallback.badge,
            badgeColor: fallback.badgeColor,
            price: card.price ?? fallback.price,
            billing: card.billing ?? fallback.billing,
            href: card.link || fallback.href,
            deliverables:
              card.bullets && card.bullets.length > 0 ? card.bullets : fallback.deliverables,
            ctaText: card.ctaText || fallback.ctaText,
          };
        })
      : DEFAULT_PILLARS;

  const eyebrow =
    sectionData?.eyebrow ||
    (isAe ? "OUR 3 CORE PRACTICE AREAS IN UAE" : "OUR 3 CORE PRACTICE AREAS");
  const headline = sectionData?.headline || "Built for Sub-Second Speed & Revenue";
  const subcopy =
    sectionData?.subcopy ||
    "We focus exclusively on the disciplines that scale ambitious businesses: bespoke software engineering, high-ROAS commercial marketing, and autonomous AI lead systems.";

  const bannerEyebrow = sectionData?.bannerEyebrow || "BIRDHOST.CLOUD · A BIRD HILLS TECH COMPANY";
  const bannerTitle =
    sectionData?.bannerTitle ||
    "Looking to Buy Domains, Corporate Email, or NVMe Cloud Hosting?";
  const bannerCopy =
    sectionData?.bannerCopy ||
    `Our dedicated cloud infrastructure company BirdHost handles all domain registrations (${
      isAe ? ".ae, " : ""
    }.com, .ai), VPS nodes, SSL certificates, and managed hosting plans with instant automated provisioning.`;
  const bannerCtaText = sectionData?.bannerCtaText || "Buy on BirdHost.cloud";
  const bannerCtaLink = sectionData?.bannerCtaLink || BIRDHOST_URL;

  return (
    <section className="py-24 bg-[#FAF8F5] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-extrabold tracking-widest text-[#B38728] uppercase bg-[#C59B27]/15 border border-[#C59B27]/30">
            <Zap size={13} className="text-[#C59B27]" />
            <span>{eyebrow}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#080808] tracking-tight">
            {headline}
          </h2>
          <p className="text-base text-slate-600 max-w-2xl mx-auto">{subcopy}</p>
        </div>

        {/* 3 Pillars Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;

            return (
              <div
                key={pillar.id}
                className="bg-white rounded-3xl border border-[#E4E7EC] shadow-xl hover:shadow-2xl hover:border-[#C59B27]/40 transition-all flex flex-col justify-between overflow-hidden group"
              >
                <div>
                  <div className="relative h-48 w-full bg-[#080808] overflow-hidden">
                    <Image
                      src={pillar.image}
                      alt={pillar.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 400px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/40 to-transparent" />
                    <span
                      className={`absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border backdrop-blur-md ${pillar.badgeColor}`}
                    >
                      <Icon size={12} />
                      <span>{pillar.badge}</span>
                    </span>
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <h3 className="text-xl font-extrabold leading-tight">{pillar.title}</h3>
                    </div>
                  </div>

                  <div className="p-6 space-y-5">
                    <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
                      {pillar.tagline}
                    </p>

                    <div className="flex items-baseline gap-1.5 border-b border-slate-100 pb-4">
                      <span className="text-xs text-neutral-400 font-semibold uppercase tracking-wider">
                        Starting from
                      </span>
                      <span className="text-2xl font-black text-[#080808] ml-auto">
                        {pillar.price}
                      </span>
                      <span className="text-xs text-slate-500">{pillar.billing}</span>
                    </div>

                    <div className="space-y-2">
                      {pillar.deliverables.map((item, idx) => (
                        <div key={`${pillar.id}-b-${idx}`} className="flex items-start gap-2 text-xs text-slate-700">
                          <CheckCircle2 size={14} className="text-[#C59B27] shrink-0 mt-0.5" />
                          <span className="font-medium leading-tight">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0 space-y-3">
                  <Link
                    href={pillar.href}
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl text-xs font-extrabold text-white bg-[#080808] hover:bg-[#12100B] transition-all shadow-md group/btn"
                  >
                    <span>{pillar.ctaText}</span>
                    <ArrowRight
                      size={14}
                      className="text-[#D4AF37] transition-transform group-hover/btn:translate-x-1"
                    />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Dedicated Child Company Division Banner: BirdHost.cloud */}
        <div className="mt-12 rounded-3xl bg-[#080808] text-white p-6 sm:p-8 border border-[#C59B27]/40 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
            <div className="w-14 h-14 rounded-2xl bg-[#C59B27]/15 border border-[#C59B27]/40 flex items-center justify-center text-[#D4AF37] shrink-0">
              <Server size={26} />
            </div>
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-widest text-[#D4AF37]">
                <ShieldCheck size={13} />
                <span>{bannerEyebrow}</span>
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold text-white">{bannerTitle}</h3>
              <p className="text-xs sm:text-sm text-neutral-300 max-w-2xl">{bannerCopy}</p>
            </div>
          </div>

          <a
            href={bannerCtaLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full lg:w-auto shrink-0 inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-gradient-to-r from-[#F3E7C4] via-[#D4AF37] to-[#C59B27] hover:brightness-105 text-[#080808] font-extrabold text-xs sm:text-sm shadow-lg shadow-[#C59B27]/25 transition-all"
          >
            <span>{bannerCtaText}</span>
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default CorePillarsHome;
