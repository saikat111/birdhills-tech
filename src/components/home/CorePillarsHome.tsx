"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Server,
  Code2,
  TrendingUp,
  CheckCircle2,
  ArrowRight,
  Zap,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { getClientPortalUrl } from "@/lib/whmcs";

interface CorePillarsProps {
  region?: "global" | "ae";
}

export function CorePillarsHome({ region = "ae" }: CorePillarsProps) {
  const isAe = true;
  const clientPortalUrl = getClientPortalUrl();

  const PILLARS = [
    {
      id: "hosting",
      title: "Domain & UAE NVMe Cloud Hosting",
      tagline: "Accredited .ae registry, sub-15ms GCC cloud nodes, and UAE business email.",
      image: "/images/generated/pillar_domain_hosting_3d.jpg",
      icon: Server,
      badge: "Core Infrastructure",
      badgeColor: "bg-[#D4AF37]/20 text-[#D4AF37] border-[#D4AF37]/30",
      price: "AED 120",
      billing: "/ month",
      href: "/hosting",
      deliverables: [
        "Free .ae or .com Domain for 1st Year",
        "Free Zero-Downtime Migration Guarantee",
        "Sub-15ms GCC Latency & 99.99% Uptime SLA",
        "Free Wildcard SSL & Corporate Email Inboxes",
        "Automated Daily Off-Site Cloud Backups",
      ],
      ctaText: "Explore UAE Hosting Packages",
    },
    {
      id: "software",
      title: "Custom Software & Web Apps",
      tagline: "Enterprise Next.js web applications, portals, and e-commerce with Apple Pay in Dubai.",
      image: "/images/generated/hero_web_dev.jpg",
      icon: Code2,
      badge: "Sub-Second Speed",
      badgeColor: "bg-blue-500/20 text-blue-400 border-blue-500/30",
      price: "AED 4,500",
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
      id: "marketing",
      title: "Growth Marketing & Local SEO",
      tagline: "Google Search Ads, Dubai Maps 3-Pack, and Generative AI Search (AEO/GEO).",
      image: "/images/generated/hero_marketing_telemetry.jpg",
      icon: TrendingUp,
      badge: "High ROAS",
      badgeColor: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
      price: "AED 1,500",
      billing: "/ month",
      href: "/services/digital-marketing",
      deliverables: [
        "Commercial High-Intent Keyword Targeting",
        "Server-Side Tracking (Meta CAPI & GA4)",
        "Top-3 Google Maps Rankings in Dubai",
        "Strict Ad Waste Reduction & Negative Keyword Lists",
        "Transparent Weekly Revenue & Lead Attribution",
      ],
      ctaText: "Explore UAE Marketing Campaigns",
    },
  ];

  return (
    <section className="py-24 bg-[#FAF8F5] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-extrabold tracking-widest text-[#B38728] uppercase bg-[#C59B27]/15 border border-[#C59B27]/30">
            <Zap size={13} className="text-[#C59B27]" />
            <span>OUR 3 CORE PRACTICE AREAS IN UAE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#070B14] tracking-tight">
            Built for Sub-Second Speed &amp; Revenue
          </h2>
          <p className="text-base text-slate-600 max-w-2xl mx-auto">
            We focus exclusively on the three disciplines that make modern businesses thrive in Dubai and the UAE: fast reliable cloud infrastructure, bespoke software, and commercial customer acquisition.
          </p>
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
                  {/* Card Image Banner */}
                  <div className="relative h-48 w-full bg-[#070B14] overflow-hidden">
                    <Image
                      src={pillar.image}
                      alt={pillar.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 400px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-transparent to-transparent opacity-80" />

                    {/* Badge */}
                    <div className="absolute top-4 left-4">
                      <span
                        className={`text-[10px] font-extrabold uppercase px-3 py-1 rounded-full border backdrop-blur-md ${pillar.badgeColor}`}
                      >
                        {pillar.badge}
                      </span>
                    </div>

                    <div className="absolute bottom-3 left-4 flex items-center gap-2 text-white">
                      <div className="w-8 h-8 rounded-lg bg-[#C59B27]/20 border border-[#C59B27]/30 flex items-center justify-center text-[#D4AF37] backdrop-blur-md">
                        <Icon size={16} />
                      </div>
                      <span className="text-xs font-bold">{pillar.title}</span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 space-y-4">
                    <p className="text-xs text-slate-600 leading-relaxed font-medium">
                      {pillar.tagline}
                    </p>

                    {/* Price Tag */}
                    <div className="p-3.5 rounded-2xl bg-[#FAF8F5] border border-slate-200/80">
                      <div className="text-[11px] text-slate-400 font-semibold uppercase">
                        Starting from:
                      </div>
                      <div className="flex items-baseline gap-1 mt-0.5">
                        <span className="text-2xl font-black text-[#070B14]">
                          {pillar.price}
                        </span>
                        <span className="text-xs text-slate-500">{pillar.billing}</span>
                      </div>
                    </div>

                    {/* Deliverables Checklist */}
                    <div className="space-y-2 pt-2 border-t border-slate-100">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        Included Deliverables:
                      </div>
                      {pillar.deliverables.map((item) => (
                        <div key={item} className="flex items-start gap-2 text-xs text-slate-700">
                          <CheckCircle2 size={14} className="text-[#C59B27] shrink-0 mt-0.5" />
                          <span className="leading-snug">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Buttons */}
                <div className="p-6 pt-0 space-y-2 border-t border-slate-100">
                  <Link
                    href={pillar.href}
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#070B14] hover:bg-[#1a2336] text-white text-xs font-bold transition-all shadow-md group-hover:bg-[#C59B27] group-hover:text-[#070B14]"
                  >
                    <span>{pillar.ctaText}</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default CorePillarsHome;
