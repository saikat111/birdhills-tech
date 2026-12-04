"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Code2,
  TrendingUp,
  MessageCircle,
  Zap,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Star,
  Sparkles,
  Layers,
  Smartphone,
  Database,
  BarChart3,
  Search,
  Target,
  Send,
  Clock,
  PhoneCall,
  Laptop,
  Check,
  X,
  ChevronRight,
  Award,
} from "lucide-react";

interface CampaignClientProps {
  region?: "global" | "ae";
  currency?: "USD" | "AED";
  currencySymbol?: string;
  heroEyebrow?: string;
  heroHeadline?: string;
  heroSubcopy?: string;
}

export function CampaignClient({
  region = "ae",
  currency = "AED",
  currencySymbol = "AED ",
  heroEyebrow,
  heroHeadline,
  heroSubcopy,
}: CampaignClientProps) {
  const isAe = region === "ae";
  const waNumber = "971524405785";

  // Interactive Quote Builder State
  const [selectedService, setSelectedService] = useState<
    "bundle" | "software" | "marketing"
  >("bundle");
  const [selectedTimeline, setSelectedTimeline] = useState("2-4 Weeks");
  const [selectedBudget, setSelectedBudget] = useState(
    isAe ? "AED 8,000 - 20,000" : "$2,500 - $6,000"
  );
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [clientNotes, setClientNotes] = useState("");

  // Direct Lead Form State
  const [formState, setFormState] = useState({
    name: "",
    phone: "",
    email: "",
    company: "",
    service: "Custom Software & Performance Marketing Bundle",
    budget: isAe ? "AED 8,000 - 20,000" : "$2,500 - $6,000",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [stickyVisible, setStickyVisible] = useState(true);

  // Helper to construct WhatsApp URL
  const buildWhatsAppUrl = (customText?: string) => {
    const text =
      customText ||
      `Hello Bird Hills Tech Dubai, I want to discuss the 2026 Campaign Offer:
- Service: ${selectedService === "bundle" ? "Complete Software + Marketing Bundle (20% Off)" : selectedService === "software" ? "Custom Software / Web App Development" : "Performance Marketing & Google Ads"}
- Timeline: ${selectedTimeline}
- Budget: ${selectedBudget}
${clientName ? `- Name: ${clientName}` : ""}
${clientPhone ? `- Phone: ${clientPhone}` : ""}
${clientNotes ? `- Requirements: ${clientNotes}` : ""}
Please share the proposal and quote.`;
    return `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`;
  };

  const handleInteractiveQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const url = buildWhatsAppUrl();
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleDirectFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // 1. Log lead to remote DB API
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formState.name,
          email: formState.email || `${formState.phone.replace(/\D/g, "")}@whatsapp-lead.ae`,
          phone: formState.phone,
          service: formState.service,
          budget: formState.budget,
          message: `[DIRECT WHATSAPP CAMPAIGN LEAD - ${isAe ? "UAE" : "GLOBAL"}] Company: ${formState.company || "N/A"}. Details: ${formState.message}`,
        }),
      });

      setSubmitted(true);

      // 2. Seamlessly trigger WhatsApp conversation
      const directWaMsg = `Hello Bird Hills Tech, I just submitted an inquiry:
- Name: ${formState.name}
- Phone: ${formState.phone}
- Company: ${formState.company || "N/A"}
- Package: ${formState.service}
- Budget: ${formState.budget}
- Notes: ${formState.message || "Ready to discuss next steps."}`;
      
      window.open(
        `https://wa.me/${waNumber}?text=${encodeURIComponent(directWaMsg)}`,
        "_blank",
        "noopener,noreferrer"
      );
    } catch {
      // Fallback direct WhatsApp open
      window.open(buildWhatsAppUrl(), "_blank", "noopener,noreferrer");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-[#080808] text-white min-h-screen selection:bg-[#D4AF37]/30 selection:text-white">
      {/* 1. TOP URGENCY ANNOUNCEMENT BAR */}
      <div className="bg-gradient-to-r from-[#12100B] via-[#102042] to-[#12100B] border-b border-[#C59B27]/30 py-3 px-4 text-center sticky top-0 z-40 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between sm:justify-center gap-3 text-xs sm:text-sm font-semibold text-slate-200">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
            <span className="font-extrabold text-[#D4AF37] tracking-wider uppercase text-[11px] sm:text-xs">
              {isAe ? "Dubai Q1 Special Offer" : "Global Q1 Special Offer"}:
            </span>
            <span className="hidden sm:inline text-neutral-300">
              Save 20% on Custom Software + High-ROI Performance Marketing.
            </span>
          </div>

          <a
            href={buildWhatsAppUrl(
              `Hello Bird Hills Tech, I want to claim the 20% Q1 Campaign Discount on Software & Marketing.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-emerald-300 font-bold text-xs transition-all shrink-0 cursor-pointer"
          >
            <MessageCircle size={13} className="text-[#25D366]" />
            <span>Claim on WhatsApp ⚡</span>
          </a>
        </div>
      </div>

      {/* 2. HIGH-IMPACT HERO SECTION (LUXURY BENTO HEADER) */}
      <section className="relative pt-10 pb-16 md:pt-16 md:pb-24 overflow-hidden border-b border-white/10">
        {/* Ambient Glows */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-radial from-[#C59B27]/15 via-transparent to-transparent blur-3xl pointer-events-none" />
        <div className="absolute top-1/4 right-0 w-[450px] h-[450px] bg-radial from-emerald-500/10 via-transparent to-transparent blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto space-y-6">
            {/* Eyebrow Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#C59B27]/15 border border-[#C59B27]/30 text-[#D4AF37] text-xs font-extrabold tracking-widest uppercase shadow-inner">
              <Zap size={14} className="text-[#D4AF37]" />
              <span>
                {heroEyebrow ||
                  (isAe
                    ? "UAE SOFTWARE ENGINEERING × PERFORMANCE MARKETING · 2026 CAMPAIGN"
                    : "ENTERPRISE SOFTWARE ENGINEERING × GROWTH MARKETING · 2026 CAMPAIGN")}
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12]">
              {heroHeadline ? (
                heroHeadline
              ) : (
                <>
                  {isAe ? "Scale Your UAE Revenue with " : "Scale Your Global Revenue with "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F3E7C4] via-[#D4AF37] to-[#C59B27]">
                    Custom Software
                  </span>{" "}
                  &amp; High-ROI Marketing
                </>
              )}
            </h1>

            {/* Subcopy */}
            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed max-w-2xl mx-auto font-normal">
              {heroSubcopy ||
                (isAe
                  ? "We engineer bespoke Next.js 16 web applications, custom CRM portals, and run hyper-targeted Google Search & Meta Ads campaigns tailored to capture high-ticket clients across Dubai and the GCC."
                  : "We engineer bespoke Next.js 16 web applications, custom CRM platforms, and execute hyper-targeted Google Search & Meta Ads campaigns tailored to drive verified commercial revenue worldwide.")}
            </p>

            {/* DIRECT WHATSAPP ACTION BUTTONS */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-3">
              <a
                href={buildWhatsAppUrl(
                  `Hello Bird Hills Tech, I am interested in building Custom Software & scaling with Performance Marketing. Please send details.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl text-sm sm:text-base font-extrabold text-[#080808] bg-gradient-to-r from-[#F3E7C4] via-[#D4AF37] to-[#C59B27] hover:brightness-105 transition-all shadow-xl shadow-[#C59B27]/30 cursor-pointer"
              >
                <MessageCircle size={18} className="text-[#080808]" />
                <span>Chat on WhatsApp Now (Instant Reply)</span>
                <ArrowRight size={16} />
              </a>

              <a
                href="#quote-builder"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl text-sm sm:text-base font-bold text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-all cursor-pointer"
              >
                <span>Build Custom Scope &amp; Quote</span>
                <ChevronRight size={16} />
              </a>
            </div>

            {/* Fast Telemetry Trust Bar */}
            <div className="flex flex-wrap items-center justify-center gap-6 pt-4 text-xs text-neutral-400">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span className="text-emerald-300 font-semibold">Sub-60s WhatsApp Reply</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Award size={14} className="text-[#D4AF37]" />
                <span className="text-neutral-300">100% Code Ownership</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-[#D4AF37]" />
                <span className="text-neutral-300">Free 1-Yr Cloud Hosting &amp; Domain Included</span>
              </div>
            </div>
          </div>

          {/* DUAL BENTO HERO CARDS (SOFTWARE & MARKETING FOCUS) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12 max-w-5xl mx-auto">
            {/* Card 1: Custom Software Engineering */}
            <div className="relative rounded-3xl p-6 bg-gradient-to-br from-[#12100B] to-[#080808] border border-[#C59B27]/30 shadow-2xl overflow-hidden group hover:border-[#D4AF37]/60 transition-all">
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider text-[#D4AF37] bg-[#C59B27]/15 border border-[#C59B27]/30">
                  <Code2 size={12} />
                  <span>CORE PILLAR 01 · SOFTWARE</span>
                </span>
                <span className="text-xs font-mono text-emerald-400">Sub-0.8s LCP</span>
              </div>

              <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden mb-5 border border-white/10 group-hover:border-[#C59B27]/40 transition-colors">
                <Image
                  src="/images/generated/hero_web_dev.jpg"
                  alt="Custom Next.js 16 Web Applications and Enterprise Software"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 480px"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 text-xs font-semibold text-white drop-shadow">
                  Next.js 16 · Full-Stack React · Custom ERP/CRM
                </div>
              </div>

              <h2 className="text-xl font-extrabold text-white mb-2">
                Bespoke Software &amp; Web Applications
              </h2>
              <p className="text-xs text-neutral-300 mb-5 leading-relaxed">
                Engineered from scratch for speed, security, and enterprise workflows. Never slow generic templates. 100% intellectual property ownership with direct Git repository delivery.
              </p>

              <div className="space-y-2 mb-6 text-xs text-neutral-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-[#D4AF37] shrink-0" />
                  <span>Custom Next.js 16 &amp; React 19 Architecture</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-[#D4AF37] shrink-0" />
                  <span>Custom CRM, Client Portals &amp; SaaS Platforms</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-[#D4AF37] shrink-0" />
                  <span>Free 1-Year NVMe Cloud Hosting + Domain Included</span>
                </div>
              </div>

              <a
                href={buildWhatsAppUrl(
                  `Hello Bird Hills Tech, I need a Custom Software / Web App. Let's discuss requirements.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-white/10 hover:bg-[#D4AF37] hover:text-[#080808] text-xs font-extrabold border border-white/20 transition-all cursor-pointer"
              >
                <MessageCircle size={14} className="text-[#25D366]" />
                <span>Discuss Software on WhatsApp</span>
              </a>
            </div>

            {/* Card 2: Performance Growth Marketing */}
            <div className="relative rounded-3xl p-6 bg-gradient-to-br from-[#12100B] to-[#080808] border border-[#C59B27]/30 shadow-2xl overflow-hidden group hover:border-[#D4AF37]/60 transition-all">
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider text-[#D4AF37] bg-[#C59B27]/15 border border-[#C59B27]/30">
                  <TrendingUp size={12} />
                  <span>CORE PILLAR 02 · MARKETING</span>
                </span>
                <span className="text-xs font-mono text-emerald-400">3.8x Target ROAS</span>
              </div>

              <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden mb-5 border border-white/10 group-hover:border-[#C59B27]/40 transition-colors">
                <Image
                  src="/images/generated/hero_marketing_telemetry.jpg"
                  alt="High-ROI Commercial Growth Marketing and Google Search Ads"
                  fill
                  sizes="(max-width: 768px) 100vw, 480px"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 text-xs font-semibold text-white drop-shadow">
                  High-Intent Search Ads · Local Maps 3-Pack · Closed-Loop ROAS
                </div>
              </div>

              <h2 className="text-xl font-extrabold text-white mb-2">
                High-ROI Commercial Growth Marketing
              </h2>
              <p className="text-xs text-neutral-300 mb-5 leading-relaxed">
                Hyper-targeted commercial client acquisition. We manage Google Search Ads, Meta retargeting funnels, and local Dubai Maps ranking that consistently turns clicks into booked high-ticket clients.
              </p>

              <div className="space-y-2 mb-6 text-xs text-neutral-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-[#D4AF37] shrink-0" />
                  <span>Google Ads Search &amp; High-Intent Buyer Keywords</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-[#D4AF37] shrink-0" />
                  <span>Local Google Maps 3-Pack Ranking &amp; High-Authority SEO</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-[#D4AF37] shrink-0" />
                  <span>Direct WhatsApp Lead Conversions &amp; Call Tracking</span>
                </div>
              </div>

              <a
                href={buildWhatsAppUrl(
                  `Hello Bird Hills Tech, I want to audit and scale my Performance Marketing & Google Ads.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-white/10 hover:bg-[#D4AF37] hover:text-[#080808] text-xs font-extrabold border border-white/20 transition-all cursor-pointer"
              >
                <MessageCircle size={14} className="text-[#25D366]" />
                <span>Discuss Marketing on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE WHATSAPP QUOTE & PROPOSAL GENERATOR (BENTO CARD WIDGET) */}
      <section id="quote-builder" className="py-16 md:py-24 bg-[#121212] border-b border-white/10 relative">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#D4AF37]">
              FAST-TRACK QUOTATION WIDGET
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold">
              Get an Instant WhatsApp Proposal in 30 Seconds
            </h2>
            <p className="text-xs sm:text-sm text-neutral-300">
              Select your project parameters below. Click generate to connect directly with our Senior Engineering &amp; Marketing Lead on WhatsApp with your exact requirements pre-formatted.
            </p>
          </div>

          <form
            onSubmit={handleInteractiveQuoteSubmit}
            className="rounded-3xl p-6 sm:p-8 bg-[#080808] border border-[#C59B27]/40 shadow-2xl space-y-8"
          >
            {/* Step 1: Service Pillar Selection (Bento Cards) */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-3">
                1. Select Core Service Focus
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  {
                    id: "bundle",
                    title: "360° Digital Bundle",
                    sub: "Software + Growth Marketing",
                    discount: "20% OFF",
                    icon: Sparkles,
                  },
                  {
                    id: "software",
                    title: "Custom Software",
                    sub: "Next.js Web App / CRM / SaaS",
                    discount: "FREE HOSTING",
                    icon: Code2,
                  },
                  {
                    id: "marketing",
                    title: "Performance Ads",
                    sub: "Google Ads / SEO / WhatsApp",
                    discount: "AUDIT INCLUDED",
                    icon: TrendingUp,
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  const isSelected = selectedService === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedService(item.id as any)}
                      className={`relative p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                        isSelected
                          ? "bg-[#C59B27]/15 border-[#D4AF37] shadow-lg shadow-[#C59B27]/20"
                          : "bg-white/5 border-white/10 hover:border-white/20"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <Icon
                          size={20}
                          className={isSelected ? "text-[#D4AF37]" : "text-neutral-400"}
                        />
                        <span className="px-2 py-0.5 rounded-full text-[9px] font-extrabold bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/30">
                          {item.discount}
                        </span>
                      </div>
                      <div className="text-sm font-bold text-white">{item.title}</div>
                      <div className="text-[11px] text-neutral-400 mt-0.5">{item.sub}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Project Timeline & Budget Tier */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-2">
                  2. Desired Delivery Timeline
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {["2-4 Weeks", "1-2 Months", "Urgent Sprint"].map((time) => (
                    <button
                      key={time}
                      type="button"
                      onClick={() => setSelectedTimeline(time)}
                      className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer text-center ${
                        selectedTimeline === time
                          ? "bg-[#D4AF37] text-[#080808] border-[#D4AF37]"
                          : "bg-white/5 text-neutral-300 border-white/10 hover:border-white/20"
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-2">
                  3. Expected Investment Range
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(isAe
                    ? ["AED 5k - 10k", "AED 10k - 25k", "AED 25k+"]
                    : ["$1.5k - $3k", "$3k - $8k", "$8k+"]
                  ).map((budget) => (
                    <button
                      key={budget}
                      type="button"
                      onClick={() => setSelectedBudget(budget)}
                      className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer text-center ${
                        selectedBudget === budget
                          ? "bg-[#D4AF37] text-[#080808] border-[#D4AF37]"
                          : "bg-white/5 text-neutral-300 border-white/10 hover:border-white/20"
                      }`}
                    >
                      {budget}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Step 3: Fast Contact Details */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-neutral-400 mb-1">
                  Your Name / Business Name
                </label>
                <input
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="e.g. Landmark Holdings"
                  className="w-full rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-neutral-400 mb-1">
                  WhatsApp Number (with Country Code)
                </label>
                <input
                  type="text"
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                  placeholder="e.g. +971 50 123 4567"
                  className="w-full rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-neutral-400 mb-1">
                  Key Feature or Goal
                </label>
                <input
                  type="text"
                  value={clientNotes}
                  onChange={(e) => setClientNotes(e.target.value)}
                  placeholder="e.g. Client portal + Google Search Ads"
                  className="w-full rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>
            </div>

            {/* Launch WhatsApp Quote Button */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10">
              <div className="text-xs text-neutral-400 text-center sm:text-left">
                ⚡ Automatically formats and opens WhatsApp with your chosen scope. No waiting.
              </div>
              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#25D366] to-[#128C7E] hover:brightness-110 text-white font-extrabold text-sm shadow-xl shadow-emerald-900/30 transition-all cursor-pointer"
              >
                <MessageCircle size={18} />
                <span>Launch WhatsApp Quote &amp; Chat</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* 4. DEEP BENTO CARDS: CUSTOM SOFTWARE CAPABILITIES */}
      <section className="py-16 md:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#D4AF37]">
                ENGINEERED EXCELLENCE
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white mt-1">
                Custom Software Engineering That Eliminates Bottlenecks
              </h2>
            </div>
            <a
              href={buildWhatsAppUrl("Hello Bird Hills Tech, I want to explore custom software development options.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#D4AF37] hover:underline"
            >
              <span>Explore Custom Software on WhatsApp</span>
              <ArrowRight size={14} />
            </a>
          </div>

          {/* 4-Card Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1: Large Feature (Span 2) */}
            <div className="md:col-span-2 rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-[#12100B] to-[#080808] border border-white/10 hover:border-[#D4AF37]/50 transition-all group relative overflow-hidden">
              <div className="flex items-center gap-2 mb-3">
                <Laptop size={18} className="text-[#D4AF37]" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
                  FULL-STACK NEXT.JS 16 WEB PLATFORMS
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-2">
                Enterprise Web Platforms with Zero Technical Debt
              </h3>
              <p className="text-xs sm:text-sm text-neutral-300 mb-6 leading-relaxed max-w-xl">
                We engineer scalable web applications with React 19, Next.js 16 App Router, TypeScript, and Prisma ORM. Designed for ultra-fast response times (&lt; 0.8s LCP) and effortless scalability.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-semibold text-slate-200 mb-6">
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-center">
                  Next.js 16
                </div>
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-center">
                  React 19 &amp; TS
                </div>
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-center">
                  Prisma + MySQL
                </div>
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-center">
                  Sub-0.8s LCP
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-white/10">
                <span className="text-xs text-neutral-400">Includes 1-Yr High-Speed Cloud Hosting</span>
                <a
                  href={buildWhatsAppUrl("Hello Bird Hills Tech, I am interested in building a Next.js 16 Web Platform.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#D4AF37] hover:underline"
                >
                  <span>Chat on WhatsApp</span>
                  <ChevronRight size={14} />
                </a>
              </div>
            </div>

            {/* Card 2: CRM & ERP Systems */}
            <div className="rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-[#12100B] to-[#080808] border border-white/10 hover:border-[#D4AF37]/50 transition-all group">
              <div className="flex items-center gap-2 mb-3">
                <Database size={18} className="text-[#D4AF37]" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
                  INTERNAL PLATFORMS
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold text-white mb-2">
                Tailored CRM &amp; ERP Workflows
              </h3>
              <p className="text-xs text-neutral-300 mb-5 leading-relaxed">
                Replace clunky generic SaaS with tailored internal tools that match your exact business workflow. Automated invoicing, lead routing, and role-based permissions.
              </p>
              <ul className="space-y-2 text-xs text-neutral-300 mb-6">
                <li className="flex items-center gap-1.5">
                  <Check size={14} className="text-emerald-400 shrink-0" />
                  <span>Custom Lead Tracking &amp; Pipeline</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <Check size={14} className="text-emerald-400 shrink-0" />
                  <span>Automated WhatsApp &amp; Email Notifications</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <Check size={14} className="text-emerald-400 shrink-0" />
                  <span>Role-Based Access Control (RBAC)</span>
                </li>
              </ul>
              <a
                href={buildWhatsAppUrl("Hello Bird Hills Tech, I need a custom CRM/ERP system for my business.")}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-white/10 hover:bg-[#D4AF37] hover:text-[#080808] text-xs font-bold transition-all"
              >
                <span>Request CRM Demo on WhatsApp</span>
              </a>
            </div>

            {/* Card 3: Mobile Apps & WhatsApp Automation */}
            <div className="rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-[#12100B] to-[#080808] border border-white/10 hover:border-[#D4AF37]/50 transition-all group">
              <div className="flex items-center gap-2 mb-3">
                <Smartphone size={18} className="text-[#D4AF37]" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
                  MOBILE &amp; CHAT
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold text-white mb-2">
                Cross-Platform Mobile &amp; WhatsApp Bots
              </h3>
              <p className="text-xs text-neutral-300 mb-5 leading-relaxed">
                Native-performance iOS &amp; Android mobile applications paired with intelligent WhatsApp conversational bots that book meetings and capture customer orders 24/7.
              </p>
              <ul className="space-y-2 text-xs text-neutral-300 mb-6">
                <li className="flex items-center gap-1.5">
                  <Check size={14} className="text-emerald-400 shrink-0" />
                  <span>iOS &amp; Android Cross-Platform</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <Check size={14} className="text-emerald-400 shrink-0" />
                  <span>24/7 Automated WhatsApp Conversational Lead Engine</span>
                </li>
              </ul>
              <a
                href={buildWhatsAppUrl("Hello Bird Hills Tech, I am interested in Mobile Apps and WhatsApp Bots.")}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-white/10 hover:bg-[#D4AF37] hover:text-[#080808] text-xs font-bold transition-all"
              >
                <span>Discuss Mobile App on WhatsApp</span>
              </a>
            </div>

            {/* Card 4: Dedicated Software Squad (Span 2) */}
            <div className="md:col-span-2 rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-[#12100B] to-[#080808] border border-white/10 hover:border-[#D4AF37]/50 transition-all group relative overflow-hidden">
              <div className="flex items-center gap-2 mb-3">
                <ShieldCheck size={18} className="text-[#D4AF37]" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
                  DEDICATED SENIOR SQUAD
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-2">
                Direct Engineering Access. Zero Agency Middlemen.
              </h3>
              <p className="text-xs sm:text-sm text-neutral-300 mb-5 leading-relaxed max-w-xl">
                You work directly with senior software architects and lead full-stack engineers in dedicated Slack or WhatsApp channels. Fast bi-weekly sprints, transparent Git commits, and zero communication lag.
              </p>

              <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-300 mb-6">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-[#D4AF37]" />
                  <span>Bi-Weekly Sprints &amp; Live Demos</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-[#D4AF37]" />
                  <span>Direct WhatsApp Channel</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-[#D4AF37]" />
                  <span>Post-Launch Maintenance SLA</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-white/10">
                <span className="text-xs text-neutral-400">Ready to start this week</span>
                <a
                  href={buildWhatsAppUrl("Hello Bird Hills Tech, I want to discuss hiring a dedicated engineering squad.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#D4AF37] hover:underline"
                >
                  <span>Connect with Engineering Lead on WhatsApp</span>
                  <ChevronRight size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. DEEP BENTO CARDS: GROWTH MARKETING & ADS CAPABILITIES */}
      <section className="py-16 md:py-24 bg-[#121212] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#D4AF37]">
                HIGH-INTENT CLIENT ACQUISITION
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white mt-1">
                Performance Marketing Engineered for Commercial Return
              </h2>
            </div>
            <a
              href={buildWhatsAppUrl("Hello Bird Hills Tech, I want to discuss Google Ads and Growth Marketing options.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#D4AF37] hover:underline"
            >
              <span>Request Marketing Audit on WhatsApp</span>
              <ArrowRight size={14} />
            </a>
          </div>

          {/* 3 Marketing Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1: Google Search Ads */}
            <div className="rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-[#080808] to-[#12100B] border border-white/10 hover:border-[#D4AF37]/50 transition-all">
              <div className="w-10 h-10 rounded-2xl bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] mb-5">
                <Search size={20} />
              </div>
              <h3 className="text-lg font-extrabold text-white mb-2">
                High-Intent Google Search Ads
              </h3>
              <p className="text-xs text-neutral-300 mb-5 leading-relaxed">
                Stop wasting budget on broad terms. We build negative keyword shields, bid on bottom-of-funnel commercial keywords, and drive ready-to-buy prospects straight to your WhatsApp.
              </p>
              <div className="space-y-1.5 text-xs text-neutral-300 mb-6">
                <div className="flex items-center gap-1.5">
                  <Check size={14} className="text-emerald-400" />
                  <span>Negative Keyword Fortification</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Check size={14} className="text-emerald-400" />
                  <span>Single-Keyword Ad Groups (SKAG)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Check size={14} className="text-emerald-400" />
                  <span>Conversion Value &amp; ROAS Optimization</span>
                </div>
              </div>
              <a
                href={buildWhatsAppUrl("Hello Bird Hills Tech, I want to launch Google Search Ads for my business.")}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-white/10 hover:bg-[#D4AF37] hover:text-[#080808] text-xs font-bold transition-all"
              >
                <MessageCircle size={14} className="text-[#25D366]" />
                <span>Launch Google Ads on WhatsApp</span>
              </a>
            </div>

            {/* Card 2: Local Maps 3-Pack & SEO Dominance */}
            <div className="rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-[#080808] to-[#12100B] border border-white/10 hover:border-[#D4AF37]/50 transition-all">
              <div className="w-10 h-10 rounded-2xl bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] mb-5">
                <Target size={20} />
              </div>
              <h3 className="text-lg font-extrabold text-white mb-2">
                {isAe ? "Dubai Local Maps 3-Pack SEO" : "Local Maps & Authority SEO"}
              </h3>
              <p className="text-xs text-neutral-300 mb-5 leading-relaxed">
                Rank your business directly in the top 3 Google Maps results where 68% of commercial searchers click. We optimize Google Business Profiles, citations, and geo-targeted keywords.
              </p>
              <div className="space-y-1.5 text-xs text-neutral-300 mb-6">
                <div className="flex items-center gap-1.5">
                  <Check size={14} className="text-emerald-400" />
                  <span>Google Business Profile Optimization</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Check size={14} className="text-emerald-400" />
                  <span>Geo-Targeted Local Dubai Citations</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Check size={14} className="text-emerald-400" />
                  <span>Review Strategy &amp; Local Pack Dominance</span>
                </div>
              </div>
              <a
                href={buildWhatsAppUrl("Hello Bird Hills Tech, I want to rank in the Google Maps Top 3.")}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-white/10 hover:bg-[#D4AF37] hover:text-[#080808] text-xs font-bold transition-all"
              >
                <MessageCircle size={14} className="text-[#25D366]" />
                <span>Claim Maps Ranking on WhatsApp</span>
              </a>
            </div>

            {/* Card 3: Meta & LinkedIn B2B Ad Funnels */}
            <div className="rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-[#080808] to-[#12100B] border border-white/10 hover:border-[#D4AF37]/50 transition-all">
              <div className="w-10 h-10 rounded-2xl bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] mb-5">
                <BarChart3 size={20} />
              </div>
              <h3 className="text-lg font-extrabold text-white mb-2">
                Meta &amp; LinkedIn Funnels
              </h3>
              <p className="text-xs text-neutral-300 mb-5 leading-relaxed">
                High-converting video and carousel ads targeting founders, C-suite executives, and high-net-worth individuals across Instagram, Facebook, and LinkedIn.
              </p>
              <div className="space-y-1.5 text-xs text-neutral-300 mb-6">
                <div className="flex items-center gap-1.5">
                  <Check size={14} className="text-emerald-400" />
                  <span>Bespoke Creative &amp; Ad Copywriting</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Check size={14} className="text-emerald-400" />
                  <span>High-Converting WhatsApp Lead Ads</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Check size={14} className="text-emerald-400" />
                  <span>Full-Funnel Retargeting Architecture</span>
                </div>
              </div>
              <a
                href={buildWhatsAppUrl("Hello Bird Hills Tech, I want to run Meta & LinkedIn Ads.")}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-white/10 hover:bg-[#D4AF37] hover:text-[#080808] text-xs font-bold transition-all"
              >
                <MessageCircle size={14} className="text-[#25D366]" />
                <span>Discuss Meta Ads on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. LIMITED 4-MONTH CAMPAIGN PACKAGES (PRICING BENTO CARDS) */}
      <section id="packages" className="py-16 md:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#D4AF37]">
              TRANSPARENT 2026 CAMPAIGN PACKAGES
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold">
              Choose Your Growth Tier. Claim 20% Campaign Discount.
            </h2>
            <p className="text-xs sm:text-sm text-neutral-300">
              Every package comes with direct WhatsApp engineering support, weekly sprint reporting, and zero hidden platform fees.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
            {/* Package 1: Custom Software Foundation */}
            <div className="rounded-3xl p-6 sm:p-8 bg-[#12100B]/60 border border-white/10 flex flex-col justify-between hover:border-white/30 transition-all">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-neutral-400">
                  TIER 01 · SOFTWARE
                </span>
                <h3 className="text-xl font-extrabold text-white mt-1 mb-2">
                  Custom Software Launch
                </h3>
                <p className="text-xs text-neutral-300 mb-6 leading-relaxed">
                  Ideal for businesses needing a tailored Next.js 16 web application or customer portal.
                </p>

                <div className="mb-6 pb-6 border-b border-white/10">
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl sm:text-4xl font-extrabold text-[#D4AF37]">
                      {isAe ? "AED 4,999" : "$1,499"}
                    </span>
                    <span className="text-xs text-neutral-400">one-time</span>
                  </div>
                  <div className="text-[11px] text-emerald-400 font-semibold mt-1">
                    ✓ Includes 1-Yr Free NVMe Cloud Hosting + Domain
                  </div>
                </div>

                <div className="space-y-2.5 text-xs text-neutral-300 mb-8">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 size={15} className="text-[#D4AF37] shrink-0 mt-0.5" />
                    <span>Custom Next.js 16 Web Application (up to 7 key modules)</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 size={15} className="text-[#D4AF37] shrink-0 mt-0.5" />
                    <span>Mobile Responsive UI/UX Design &amp; Speed Optimization</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 size={15} className="text-[#D4AF37] shrink-0 mt-0.5" />
                    <span>100% Intellectual Property &amp; Git Code Ownership</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 size={15} className="text-[#D4AF37] shrink-0 mt-0.5" />
                    <span>WhatsApp Direct Lead Integration</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 size={15} className="text-[#D4AF37] shrink-0 mt-0.5" />
                    <span>Free 1-Year NVMe Cloud Hosting + .ae / .com Domain</span>
                  </div>
                </div>
              </div>

              <a
                href={buildWhatsAppUrl(
                  `Hello Bird Hills Tech, I want to claim the Custom Software Launch Package (${isAe ? "AED 4,999" : "$1,499"}).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs sm:text-sm font-extrabold transition-all"
              >
                <MessageCircle size={15} className="text-[#25D366]" />
                <span>Claim Software Tier on WhatsApp</span>
              </a>
            </div>

            {/* Package 2: 360° Digital Power Bundle (FEATURED / BEST VALUE) */}
            <div className="rounded-3xl p-6 sm:p-8 bg-gradient-to-b from-[#102042] via-[#080808] to-[#12100B] border-2 border-[#D4AF37] shadow-2xl shadow-[#C59B27]/25 flex flex-col justify-between relative transform md:-translate-y-2">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#C59B27] text-[#080808] text-[11px] font-black uppercase tracking-wider shadow-lg">
                🔥 MOST POPULAR · 20% DISCOUNT
              </div>

              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#D4AF37]">
                  COMPLETE DIGITAL ENGINE
                </span>
                <h3 className="text-2xl font-extrabold text-white mt-1 mb-2">
                  360° Software + Marketing Bundle
                </h3>
                <p className="text-xs text-neutral-300 mb-6 leading-relaxed">
                  Our flagship package: Bespoke software engineering + 3 months managed Google Ads acquisition.
                </p>

                <div className="mb-6 pb-6 border-b border-white/10">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#F3E7C4] via-[#D4AF37] to-[#C59B27]">
                      {isAe ? "AED 7,999" : "$2,499"}
                    </span>
                    <span className="text-xs text-neutral-400 line-through">
                      {isAe ? "AED 10,000" : "$3,200"}
                    </span>
                  </div>
                  <div className="text-[11px] text-emerald-400 font-semibold mt-1">
                    ✓ Complete 20% Campaign Savings Applied
                  </div>
                </div>

                <div className="space-y-2.5 text-xs text-slate-200 mb-8">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 size={15} className="text-[#D4AF37] shrink-0 mt-0.5" />
                    <span className="font-bold text-white">Full Custom Next.js 16 Web Application / Portal</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 size={15} className="text-[#D4AF37] shrink-0 mt-0.5" />
                    <span className="font-bold text-white">Google Search Ads Setup &amp; Campaign Management</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 size={15} className="text-[#D4AF37] shrink-0 mt-0.5" />
                    <span>Local Google Maps 3-Pack Optimization &amp; Authority SEO</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 size={15} className="text-[#D4AF37] shrink-0 mt-0.5" />
                    <span>Conversational WhatsApp Automated Booking Engine</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 size={15} className="text-[#D4AF37] shrink-0 mt-0.5" />
                    <span>Free 1-Yr High-Speed NVMe Cloud Edge Hosting + Domain</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 size={15} className="text-[#D4AF37] shrink-0 mt-0.5" />
                    <span>Dedicated Senior Tech Squad &amp; Priority WhatsApp Group</span>
                  </div>
                </div>
              </div>

              <a
                href={buildWhatsAppUrl(
                  `Hello Bird Hills Tech, I want to claim the 360° Digital Bundle with 20% Discount (${isAe ? "AED 7,999" : "$2,499"}).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-xl bg-gradient-to-r from-[#F3E7C4] via-[#D4AF37] to-[#C59B27] hover:brightness-105 text-[#080808] text-xs sm:text-sm font-extrabold shadow-xl shadow-[#C59B27]/30 transition-all cursor-pointer"
              >
                <MessageCircle size={16} />
                <span>Claim 20% Bundle on WhatsApp</span>
                <ArrowRight size={15} />
              </a>
            </div>

            {/* Package 3: Growth Marketing Engine */}
            <div className="rounded-3xl p-6 sm:p-8 bg-[#12100B]/60 border border-white/10 flex flex-col justify-between hover:border-white/30 transition-all">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-neutral-400">
                  TIER 03 · MARKETING
                </span>
                <h3 className="text-xl font-extrabold text-white mt-1 mb-2">
                  Performance Growth Engine
                </h3>
                <p className="text-xs text-neutral-300 mb-6 leading-relaxed">
                  Ideal for businesses with an existing website that need consistent high-ticket client acquisition.
                </p>

                <div className="mb-6 pb-6 border-b border-white/10">
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl sm:text-4xl font-extrabold text-[#D4AF37]">
                      {isAe ? "AED 3,499" : "$1,199"}
                    </span>
                    <span className="text-xs text-neutral-400">/month</span>
                  </div>
                  <div className="text-[11px] text-emerald-400 font-semibold mt-1">
                    ✓ Verified Attribution &amp; Weekly ROAS Reports
                  </div>
                </div>

                <div className="space-y-2.5 text-xs text-neutral-300 mb-8">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 size={15} className="text-[#D4AF37] shrink-0 mt-0.5" />
                    <span>Google Search Ads (Negative Keywords &amp; Intent Bidding)</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 size={15} className="text-[#D4AF37] shrink-0 mt-0.5" />
                    <span>Meta (Instagram &amp; Facebook) Retargeting Funnel</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 size={15} className="text-[#D4AF37] shrink-0 mt-0.5" />
                    <span>Google Maps Top 3 Optimization &amp; Citations</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 size={15} className="text-[#D4AF37] shrink-0 mt-0.5" />
                    <span>High-Converting WhatsApp Landing Page Audit</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 size={15} className="text-[#D4AF37] shrink-0 mt-0.5" />
                    <span>Weekly Video Telemetry &amp; Ad Spend Audit</span>
                  </div>
                </div>
              </div>

              <a
                href={buildWhatsAppUrl(
                  `Hello Bird Hills Tech, I want to start the Performance Growth Engine (${isAe ? "AED 3,499/mo" : "$1,199/mo"}).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs sm:text-sm font-extrabold transition-all"
              >
                <MessageCircle size={15} className="text-[#25D366]" />
                <span>Claim Marketing Tier on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 7. DIRECT LEAD CAPTURE SECTION (INSTANT WHATSAPP HANDOFF) */}
      <section id="contact" className="py-16 md:py-24 bg-[#080808] relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="rounded-3xl p-8 sm:p-12 bg-gradient-to-br from-[#12100B] to-[#080808] border border-[#C59B27]/40 shadow-2xl relative overflow-hidden">
            <div className="text-center max-w-2xl mx-auto space-y-3 mb-8">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#D4AF37]">
                DIRECT ENGINEERING INQUIRY
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold">
                Prefer a Fast Direct Inquiry?
              </h2>
              <p className="text-xs sm:text-sm text-neutral-300">
                Submit below or message directly on WhatsApp. We reply in under 60 seconds during GCC business hours.
              </p>
            </div>

            {submitted ? (
              <div className="p-8 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-4">
                <CheckCircle2 size={42} className="text-emerald-400 mx-auto" />
                <h3 className="text-xl font-bold text-white">Inquiry Received!</h3>
                <p className="text-xs sm:text-sm text-neutral-300 max-w-md mx-auto">
                  Your inquiry has been logged in our system and WhatsApp is launching. If WhatsApp did not open automatically, click below:
                </p>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs transition-all"
                >
                  <MessageCircle size={16} />
                  <span>Open WhatsApp Direct Chat</span>
                </a>
              </div>
            ) : (
              <form onSubmit={handleDirectFormSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-400 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="e.g. Tariq Al Mansoori"
                      className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-neutral-400 mb-1">
                      WhatsApp / Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      placeholder="e.g. +971 52 440 5785"
                      className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-400 mb-1">
                      Company Name / Industry
                    </label>
                    <input
                      type="text"
                      value={formState.company}
                      onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                      placeholder="e.g. Prime Real Estate Dubai"
                      className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-neutral-400 mb-1">
                      Primary Service Focus
                    </label>
                    <select
                      value={formState.service}
                      onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                      className="w-full rounded-xl bg-[#080808] border border-white/10 px-4 py-3 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                    >
                      <option value="Custom Software & Marketing Bundle (20% Off)">
                        Custom Software + Growth Marketing Bundle (20% Off)
                      </option>
                      <option value="Custom Software & Web Application">
                        Custom Software &amp; Next.js 16 Web Application
                      </option>
                      <option value="Performance Growth Marketing & Google Ads">
                        Performance Growth Marketing &amp; Google Ads
                      </option>
                      <option value="Custom CRM & WhatsApp Bot Automation">
                        Custom CRM &amp; WhatsApp Bot Automation
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-400 mb-1">
                    Brief Project Scope / Goals
                  </label>
                  <textarea
                    rows={3}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="Describe what you want to build or what your current marketing challenges are..."
                    className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-[#F3E7C4] via-[#D4AF37] to-[#C59B27] hover:brightness-105 text-[#080808] font-extrabold text-sm shadow-xl shadow-[#C59B27]/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isSubmitting ? (
                    <span>Logging Inquiry &amp; Launching WhatsApp...</span>
                  ) : (
                    <>
                      <MessageCircle size={18} />
                      <span>Submit Inquiry &amp; Connect on WhatsApp</span>
                      <ArrowRight size={15} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 8. STICKY FLOATING WHATSAPP LEAD BAR (MOBILE & DESKTOP) */}
      {stickyVisible && (
        <aside aria-label="WhatsApp Quick Lead" className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 z-50 max-w-md w-full">
          <div className="p-3.5 sm:p-4 rounded-2xl bg-[#080808]/95 backdrop-blur-xl border border-[#25D366]/40 shadow-2xl flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400">
                  <MessageCircle size={22} />
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#080808] animate-ping" />
              </div>
              <div>
                <div className="text-xs font-extrabold text-white flex items-center gap-1.5">
                  <span>Chat with Senior Tech Lead</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                </div>
                <div className="text-[10px] text-neutral-400">
                  Reply in &lt; 60 seconds • Direct quote
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <a
                href={buildWhatsAppUrl(
                  `Hello Bird Hills Tech, I am looking at your Campaign Offer. Can you give me an instant quote on WhatsApp?`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#25D366] to-[#128C7E] hover:brightness-110 text-white font-extrabold text-xs transition-all shadow-md flex items-center gap-1.5 cursor-pointer shrink-0"
              >
                <span>WhatsApp</span>
                <ArrowRight size={12} />
              </a>
              <button
                type="button"
                onClick={() => setStickyVisible(false)}
                className="p-1.5 text-neutral-400 hover:text-white transition-colors cursor-pointer"
                aria-label="Close sticky bar"
              >
                <X size={14} />
              </button>
            </div>
          </div>
        </aside>
      )}
    </div>
  );
}

export default CampaignClient;
