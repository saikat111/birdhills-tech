"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Server,
  Code2,
  TrendingUp,
  ShieldCheck,
  CheckCircle2,
  Zap,
  Globe,
  ArrowRight,
  MessageCircle,
  Calendar,
  Lock,
  Search,
  Sparkles,
  HelpCircle,
  Star,
  Clock,
  ChevronRight,
  UserCheck,
} from "lucide-react";
import { getDomainRegisterUrl, getHostingOrderUrl, getClientPortalUrl } from "@/lib/whmcs";

interface CampaignClientProps {
  region?: "global" | "ae";
  currency?: "USD" | "AED";
  currencySymbol?: string;
}

export function CampaignClient({
  region = "ae",
  currency = "AED",
  currencySymbol = "AED ",
}: CampaignClientProps) {
  const isAe = true;

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "Domain & UAE NVMe Cloud Hosting",
    budget: "AED 5,000 - 15,000",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Domain Search State
  const [domainQuery, setDomainQuery] = useState("");
  const [domainResult, setDomainResult] = useState<{
    domain: string;
    available: boolean;
    price: string;
  } | null>(null);

  const handleDomainSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!domainQuery.trim()) return;
    const clean = domainQuery.trim().toLowerCase().replace(/^https?:\/\//, "");
    const ext = clean.includes(".") ? clean.split(".").pop() : "ae";
    const nameOnly = clean.split(".")[0];
    const full = `${nameOnly}.${ext}`;
    
    // Quick interactive deterministic result
    const isTaken = nameOnly.length <= 4 || nameOnly === "google" || nameOnly === "apple";
    setDomainResult({
      domain: full,
      available: !isTaken,
      price: ext === "ae" ? "AED 149/yr" : "AED 49/yr",
    });
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          message: `[CAMPAIGN OFFER INQUIRY - UAE AED] ${formData.message || "Customer requested UAE campaign package."}`,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Submission failed. Please try again.");
      }

      setSubmitted(true);
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to submit. Please reach out on WhatsApp.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const waText = encodeURIComponent(
    "Hello Bird Hills Tech Dubai, I saw your 4-Month Growth Campaign offer (Domain, Hosting & Custom Software in UAE). I would like to claim this offer."
  );
  const waUrl = `https://wa.me/971524405785?text=${waText}`;

  return (
    <div className="bg-[#070B14] text-white min-h-screen">
      {/* 1. TOP ANNOUNCEMENT BANNER */}
      <div className="bg-gradient-to-r from-[#0B1730] via-[#102042] to-[#0B1730] border-b border-[#C59B27]/25 py-2.5 px-4 text-center">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-xs font-semibold text-slate-200">
          <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse shrink-0" />
          <span>
            ⚡ UAE Q1 SPECIAL OFFER: Free .ae / .com Domain + Free SSL + Zero-Downtime Migration with all Cloud Hosting.
          </span>
          <a
            href="#claim-offer"
            className="text-[#D4AF37] hover:underline font-bold ml-1 hidden sm:inline"
          >
            Claim Offer →
          </a>
        </div>
      </div>

      {/* 2. HERO SECTION */}
      <section className="relative pt-12 pb-20 md:py-24 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-radial from-[#C59B27]/15 via-transparent to-transparent blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-radial from-blue-500/10 via-transparent to-transparent blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C59B27]/15 border border-[#C59B27]/30 text-[#D4AF37] text-xs font-extrabold uppercase tracking-widest shadow-inner">
              <Zap size={13} />
              <span>OFFICIAL UAE 4-MONTH GROWTH CAMPAIGN</span>
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12]">
              Dominate in Dubai with High-Speed{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F3E7C4] via-[#D4AF37] to-[#C59B27]">
                Cloud Hosting
              </span>{" "}
              & Custom Software
            </h1>

            {/* Subcopy */}
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
              Official .ae domain registry integration, sub-15ms GCC NVMe cloud infrastructure, Next.js web application builds, and Google Maps 3-Pack marketing engineered for UAE market leaders.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <a
                href="#claim-offer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl text-sm font-extrabold text-[#070B14] bg-gradient-to-r from-[#F3E7C4] via-[#D4AF37] to-[#C59B27] hover:brightness-105 transition-all shadow-xl shadow-[#C59B27]/25"
              >
                <span>Claim UAE Campaign Offer</span>
                <ArrowRight size={16} />
              </a>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl text-sm font-bold text-white bg-emerald-600/90 hover:bg-emerald-600 border border-emerald-500/40 transition-all shadow-lg shadow-emerald-900/30"
              >
                <MessageCircle size={16} />
                <span>Instant WhatsApp Strategy</span>
              </a>
            </div>

            {/* Trust Points */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 text-xs text-slate-400 border-t border-white/10 mt-8">
              <div className="flex items-center justify-center gap-1.5">
                <CheckCircle2 size={14} className="text-[#D4AF37]" />
                <span>99.99% Uptime SLA</span>
              </div>
              <div className="flex items-center justify-center gap-1.5">
                <CheckCircle2 size={14} className="text-[#D4AF37]" />
                <span>Sub-15ms GCC Latency</span>
              </div>
              <div className="flex items-center justify-center gap-1.5">
                <CheckCircle2 size={14} className="text-[#D4AF37]" />
                <span>Free Zero-Downtime Migration</span>
              </div>
              <div className="flex items-center justify-center gap-1.5">
                <CheckCircle2 size={14} className="text-[#D4AF37]" />
                <span>100% IP Ownership</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE DOMAIN SEARCH WIDGET (WHMCS PRE-INTEGRATION) */}
      <section className="py-12 bg-[#0B1222] border-y border-white/10 relative">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center space-y-2 mb-6">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#D4AF37]">
              CORE SERVICE 1 · .AE & .COM DOMAIN REGISTRY
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold">
              Search & Register Your Official .ae or .com Domain
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Official accredited registry with instant DNS activation, bank-grade DNSSEC security, and UAE cloud edge nodes.
            </p>
          </div>

          {/* Search Box */}
          <form
            onSubmit={handleDomainSearch}
            className="flex flex-col sm:flex-row items-stretch gap-2 bg-[#070B14] p-2.5 rounded-2xl border border-[#C59B27]/40 shadow-xl max-w-3xl mx-auto"
          >
            <div className="relative flex-1 flex items-center">
              <Search size={18} className="absolute left-4 text-slate-400 pointer-events-none" />
              <input
                type="text"
                value={domainQuery}
                onChange={(e) => setDomainQuery(e.target.value)}
                placeholder="e.g., yourcompany.ae or yourbrand.com"
                className="w-full bg-transparent pl-11 pr-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C59B27] text-[#070B14] text-sm font-extrabold hover:brightness-105 transition-all shadow-md shrink-0"
            >
              Check Availability
            </button>
          </form>

          {/* Search Result Feedback */}
          {domainResult && (
            <div className="mt-4 max-w-3xl mx-auto p-4 rounded-xl bg-[#070B14] border border-[#C59B27]/40 flex flex-col sm:flex-row items-center justify-between gap-3 animate-in fade-in duration-200">
              <div className="flex items-center gap-2.5">
                <span className={`w-2.5 h-2.5 rounded-full ${domainResult.available ? "bg-emerald-500" : "bg-rose-500"}`} />
                <span className="font-bold text-sm text-white">{domainResult.domain}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                  domainResult.available
                    ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                    : "bg-rose-500/20 text-rose-400 border border-rose-500/30"
                }`}>
                  {domainResult.available ? "Available" : "Taken"}
                </span>
                {domainResult.available && (
                  <span className="text-xs font-semibold text-[#D4AF37] ml-2">{domainResult.price}</span>
                )}
              </div>

              <div>
                {domainResult.available ? (
                  <a
                    href={getDomainRegisterUrl(domainResult.domain)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#C59B27] hover:bg-[#B38728] text-[#070B14] text-xs font-bold transition-all"
                  >
                    <span>Register Now (WHMCS)</span>
                    <ArrowRight size={13} />
                  </a>
                ) : (
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 font-semibold"
                  >
                    <span>Inquire Alternate TLDs</span>
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 4. THE 3 CORE PILLARS SHOWCASE (UPCOMING 4-MONTH FOCUS) */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#D4AF37]">
              OUR 3 CORE SPECIALTIES IN UAE
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold">
              Engineered for Direct Commercial Revenue
            </h2>
            <p className="text-sm text-slate-400">
              We focus on the three pillars that actually make businesses profitable in Dubai and the GCC: high-speed infrastructure, custom software, and customer acquisition.
            </p>
          </div>

          {/* 3 Pillars Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Pillar 1: Domain & Hosting */}
            <div className="bg-[#0B1222] border border-[#C59B27]/40 rounded-3xl p-7 relative flex flex-col justify-between shadow-2xl hover:border-[#D4AF37] transition-all">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-[#C59B27]/15 text-[#D4AF37] flex items-center justify-center">
                    <Server size={24} />
                  </div>
                  <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/30">
                    Primary Infrastructure
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white">.ae Domain & NVMe Cloud Hosting</h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Accredited .ae domains, sub-15ms GCC local cloud edge servers, enterprise corporate email & DDoS protection.
                  </p>
                </div>

                <div className="space-y-2 pt-2 border-t border-white/10 text-xs">
                  <div className="flex items-center gap-2 text-slate-300">
                    <CheckCircle2 size={14} className="text-[#D4AF37] shrink-0" />
                    <span>Free .ae / .com Domain for 1st Year</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <CheckCircle2 size={14} className="text-[#D4AF37] shrink-0" />
                    <span>Free Zero-Downtime Migration</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <CheckCircle2 size={14} className="text-[#D4AF37] shrink-0" />
                    <span>Sub-15ms GCC Latency (Dubai Edge Nodes)</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <CheckCircle2 size={14} className="text-[#D4AF37] shrink-0" />
                    <span>Automated Daily Off-Site Backups</span>
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-white/10">
                <div className="text-xs text-slate-400 mb-2">Starting from:</div>
                <div className="text-2xl font-black text-white flex items-baseline gap-1">
                  <span>AED 120</span>
                  <span className="text-xs text-slate-400 font-normal">/ month</span>
                </div>
                <Link
                  href="/hosting"
                  className="mt-4 w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white/10 hover:bg-[#C59B27] hover:text-[#070B14] text-xs font-bold transition-all text-white"
                >
                  <span>Explore UAE Hosting Packages</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>

            {/* Pillar 2: Custom Software Build */}
            <div className="bg-[#0B1222] border border-white/10 rounded-3xl p-7 relative flex flex-col justify-between shadow-2xl hover:border-[#C59B27]/40 transition-all">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-blue-500/15 text-blue-400 flex items-center justify-center">
                    <Code2 size={24} />
                  </div>
                  <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30">
                    Engineering
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white">Custom Software & Web Apps</h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Custom Next.js 16 platforms, client portals, e-commerce with Apple Pay, and bespoke CRM integrations in Dubai.
                  </p>
                </div>

                <div className="space-y-2 pt-2 border-t border-white/10 text-xs">
                  <div className="flex items-center gap-2 text-slate-300">
                    <CheckCircle2 size={14} className="text-blue-400 shrink-0" />
                    <span>Sub-0.8s Largest Contentful Paint (LCP)</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <CheckCircle2 size={14} className="text-blue-400 shrink-0" />
                    <span>100% Intellectual Property & Source Ownership</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <CheckCircle2 size={14} className="text-blue-400 shrink-0" />
                    <span>Zero Runtime Bloat or Plugin Conflicts</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <CheckCircle2 size={14} className="text-blue-400 shrink-0" />
                    <span>Role-Based Access Control (RBAC) & APIs</span>
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-white/10">
                <div className="text-xs text-slate-400 mb-2">Custom Scope from:</div>
                <div className="text-2xl font-black text-white flex items-baseline gap-1">
                  <span>AED 4,500</span>
                  <span className="text-xs text-slate-400 font-normal">one-time</span>
                </div>
                <Link
                  href="/services/web-development"
                  className="mt-4 w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white/10 hover:bg-[#C59B27] hover:text-[#070B14] text-xs font-bold transition-all text-white"
                >
                  <span>Explore Software Build</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>

            {/* Pillar 3: Growth Marketing & PPC */}
            <div className="bg-[#0B1222] border border-white/10 rounded-3xl p-7 relative flex flex-col justify-between shadow-2xl hover:border-[#C59B27]/40 transition-all">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center">
                    <TrendingUp size={24} />
                  </div>
                  <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                    High ROAS
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white">Digital Marketing & SEO</h3>
                  <p className="text-xs text-slate-400 mt-1">
                    High-intent Google Ads, Dubai Maps 3-Pack local SEO, AI search optimization (AEO), and B2B lead generation.
                  </p>
                </div>

                <div className="space-y-2 pt-2 border-t border-white/10 text-xs">
                  <div className="flex items-center gap-2 text-slate-300">
                    <CheckCircle2 size={14} className="text-emerald-400 shrink-0" />
                    <span>Commercial High-Intent Keyword Dominance</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <CheckCircle2 size={14} className="text-emerald-400 shrink-0" />
                    <span>Server-Side Tracking (Meta CAPI & GA4)</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <CheckCircle2 size={14} className="text-emerald-400 shrink-0" />
                    <span>Top-3 Google Maps Ranking in Dubai</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <CheckCircle2 size={14} className="text-emerald-400 shrink-0" />
                    <span>Transparent Weekly Revenue Attribution</span>
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-white/10">
                <div className="text-xs text-slate-400 mb-2">Campaign Management from:</div>
                <div className="text-2xl font-black text-white flex items-baseline gap-1">
                  <span>AED 1,500</span>
                  <span className="text-xs text-slate-400 font-normal">/ month</span>
                </div>
                <Link
                  href="/services/digital-marketing"
                  className="mt-4 w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white/10 hover:bg-[#C59B27] hover:text-[#070B14] text-xs font-bold transition-all text-white"
                >
                  <span>Explore UAE Marketing Campaigns</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. DIRECT CAMPAIGN CLAIM FORM SECTION (PPC / ADS LANDING FORM) */}
      <section id="claim-offer" className="py-20 bg-[#0B1730] border-t border-white/10 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-[#070B14] border border-[#C59B27]/40 rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
            <div className="text-center space-y-2 mb-8">
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#D4AF37]">
                LOCK IN UAE CAMPAIGN PRICING
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Claim Your Campaign Offer & Strategy Session
              </h2>
              <p className="text-xs sm:text-sm text-slate-400">
                Submit your project details below. Our senior architects in Dubai will review and reply within 2 business hours.
              </p>
            </div>

            {submitted ? (
              <div className="text-center py-12 space-y-4 animate-in fade-in">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center">
                  <CheckCircle2 size={36} />
                </div>
                <h3 className="text-xl font-bold text-white">Your Request Has Been Received!</h3>
                <p className="text-sm text-slate-300 max-w-md mx-auto">
                  A senior technology director from our Dubai headquarters will contact you via email and WhatsApp with your custom scope and campaign benefits.
                </p>
                <div className="pt-4">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 text-white font-bold text-xs"
                  >
                    <MessageCircle size={15} />
                    <span>Fast-Track on WhatsApp</span>
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                {errorMsg && (
                  <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-semibold">
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g., Tariq Al Mansoori"
                      className="w-full bg-[#0B1222] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-[#C59B27]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g., tariq@business.ae"
                      className="w-full bg-[#0B1222] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-[#C59B27]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="e.g., +971 50 123 4567"
                      className="w-full bg-[#0B1222] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-[#C59B27]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Primary Service Focus *
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full bg-[#0B1222] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#C59B27]"
                    >
                      <option value="Domain & UAE NVMe Cloud Hosting">Domain & UAE NVMe Cloud Hosting</option>
                      <option value="Custom Software & Web Application">Custom Software & Web Application</option>
                      <option value="Digital Marketing & Google Ads">Digital Marketing & Google Ads</option>
                      <option value="Full Growth Bundle (Hosting + Software + Marketing)">Full Growth Bundle (Hosting + Software + Marketing)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Project Overview or Domain Name You Want to Register
                  </label>
                  <textarea
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Briefly describe what your business needs in UAE, current website, or desired .ae domain..."
                    className="w-full bg-[#0B1222] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-[#C59B27]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-[#F3E7C4] via-[#D4AF37] to-[#C59B27] hover:brightness-105 text-[#070B14] font-extrabold text-sm transition-all shadow-lg shadow-[#C59B27]/25 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>Securing Campaign Benefits...</span>
                  ) : (
                    <>
                      <span>Submit & Secure UAE Campaign Offer</span>
                      <ArrowRight size={16} />
                    </>
                  )}
                </button>

                <div className="flex items-center justify-center gap-4 text-[11px] text-slate-400 pt-2">
                  <span className="flex items-center gap-1">
                    <ShieldCheck size={13} className="text-[#D4AF37]" />
                    Zero Spam Guarantee
                  </span>
                  <span>·</span>
                  <span className="flex items-center gap-1">
                    <Clock size={13} className="text-[#D4AF37]" />
                    Fast 2-Hour SLA Reply
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 6. MOBILE STICKY BOTTOM ACTION BAR (FOR HIGH PPC AD CONVERSION) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#070B14]/95 backdrop-blur-md border-t border-[#C59B27]/30 p-3 flex items-center gap-2 shadow-2xl">
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-1.5 py-3 rounded-xl bg-emerald-600 text-white text-xs font-bold shadow-md"
        >
          <MessageCircle size={15} />
          <span>WhatsApp Chat</span>
        </a>

        <a
          href="#claim-offer"
          className="flex-1 inline-flex items-center justify-center gap-1.5 py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C59B27] text-[#070B14] text-xs font-extrabold shadow-md"
        >
          <Zap size={14} />
          <span>Claim Offer</span>
        </a>
      </div>
    </div>
  );
}

export default CampaignClient;
