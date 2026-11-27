"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Search,
  ArrowRight,
  MessageCircle,
  Zap,
  CheckCircle2,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Sparkles,
  Code2,
  TrendingUp,
  PhoneCall,
} from "lucide-react";
import { getDomainRegisterUrl } from "@/lib/whmcs";

interface HeroProps {
  eyebrow?: string;
  headline?: string;
  subcopy?: string;
}

interface SlideData {
  image: string;
  alt: string;
  tag: string;
  title: string;
  highlight: string;
  badgeTop: { title: string; subtitle: string; dot?: boolean };
  badgeBottom: { title: string; subtitle: string; icon: "shield" | "code" | "trending" | "sparkles" | "phone" };
}

const HERO_SLIDES: SlideData[] = [
  {
    image: "/images/generated/hero_datacenter_3d.jpg",
    alt: "Dubai Enterprise NVMe Cloud Datacenter & Infrastructure",
    tag: "CORE PILLAR 01 · CLOUD HOSTING",
    title: "Sub-15ms UAE Cloud Edge & NVMe Datacenter",
    highlight: "Accredited .ae registry, pure NVMe SSD edge nodes, and 99.99% uptime SLA hosted in Dubai.",
    badgeTop: { title: "Sub-15ms GCC Speed", subtitle: "Local Dubai NVMe Edge", dot: true },
    badgeBottom: { title: "99.99% Uptime SLA", subtitle: "Zero-Downtime Guarantee", icon: "shield" },
  },
  {
    image: "/images/generated/hero_web_dev.jpg",
    alt: "Bespoke Next.js 16 Web Applications and Enterprise Software",
    tag: "CORE PILLAR 02 · CUSTOM SOFTWARE",
    title: "Bespoke Next.js 16 Web Apps & Custom ERP/CRM",
    highlight: "Sub-0.8s LCP, enterprise TypeScript architecture, tailored UI/UX, and 100% IP ownership.",
    badgeTop: { title: "Sub-0.8s LCP Speed", subtitle: "Next.js 16 & React 19", dot: true },
    badgeBottom: { title: "100% IP Ownership", subtitle: "Direct Code Delivery", icon: "code" },
  },
  {
    image: "/images/generated/hero_marketing_telemetry.jpg",
    alt: "Commercial Growth Marketing and Revenue Analytics",
    tag: "CORE PILLAR 03 · GROWTH MARKETING",
    title: "High-ROI Google Search Ads & Local Maps 3-Pack",
    highlight: "Hyper-targeted commercial search campaigns, Dubai Maps top-3 ranking, and verified ROAS attribution.",
    badgeTop: { title: "3.8x Target ROAS", subtitle: "Closed-Loop Attribution", dot: true },
    badgeBottom: { title: "Top-3 Maps Rank", subtitle: "UAE Local SEO Dominance", icon: "trending" },
  },
  {
    image: "/images/generated/bird_hills_tech_banner_3d.jpg",
    alt: "Exclusive 4-Month Digital Growth Campaign",
    tag: "EXCLUSIVE 2026 CAMPAIGN",
    title: "Limited 4-Month Special UAE Growth Package",
    highlight: "Free .ae Domain + 1-Year NVMe Cloud Hosting bundled with any custom software project. Limited to 20 clients.",
    badgeTop: { title: "20% Off Bundle", subtitle: "Free Domain + 1-Yr Hosting", dot: true },
    badgeBottom: { title: "WHMCS Automated", subtitle: "Instant Client Portal Setup", icon: "sparkles" },
  },
  {
    image: "/images/generated/pillar_domain_hosting_3d.jpg",
    alt: "Accredited .ae Domain Registry and DNS Security",
    tag: "REGISTRY & DNS INFRASTRUCTURE",
    title: "Accredited .ae & Global Domain Registration",
    highlight: "Instant DNS activation, bank-grade DDoS protection, DNSSEC, and 24/7 dedicated engineering support.",
    badgeTop: { title: "Instant Activation", subtitle: "Direct Registry Node", dot: true },
    badgeBottom: { title: "Bank-Grade Security", subtitle: "DDoS Protection & DNSSEC", icon: "shield" },
  },
  {
    image: "/images/generated/hero_dubai_tech.jpg",
    alt: "Dubai Business Bay headquarters and technology hub",
    tag: "DUBAI HEADQUARTERS",
    title: "Enterprise Technology Engineered in the UAE",
    highlight: "Prestigious technology partner for visionary enterprises across Dubai, Abu Dhabi, and the GCC.",
    badgeTop: { title: "Dubai Business Bay", subtitle: "Local UAE Squad", dot: true },
    badgeBottom: { title: "24/7 Priority Support", subtitle: "Direct WhatsApp Line", icon: "phone" },
  },
];

export function HeroSection({
  eyebrow = "UAE CLOUD INFRASTRUCTURE · CUSTOM SOFTWARE · DUBAI GROWTH",
  headline = "Supercharge Your Business with UAE Cloud Hosting, .ae Domains & Custom Software",
  subcopy = "Accredited .ae domain registration, sub-15ms GCC NVMe cloud edge infrastructure, bespoke Next.js web application development, and Google Maps 3-Pack marketing in Dubai.",
}: HeroProps) {
  const [domainQuery, setDomainQuery] = useState("");
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  // Auto-advance timer (4.5s)
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [isPaused]);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) handleNext();
      else handlePrev();
    }
    touchStartX.current = null;
  };

  const handleDomainSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!domainQuery.trim()) return;
    const clean = domainQuery.trim().toLowerCase().replace(/^https?:\/\//, "");
    window.open(getDomainRegisterUrl(clean), "_blank", "noopener,noreferrer");
  };

  const waUrl =
    "https://wa.me/971524405785?text=Hello%20Bird%20Hills%20Tech%20Dubai%2C%20I%20would%20like%20to%20discuss%20UAE%20Cloud%20Hosting%2C%20.ae%20Domain%2C%20or%20Custom%20Software.";

  const activeSlide = HERO_SLIDES[currentSlide];

  const renderBadgeIcon = (icon: SlideData["badgeBottom"]["icon"]) => {
    switch (icon) {
      case "code":
        return <Code2 size={16} className="text-[#D4AF37]" />;
      case "trending":
        return <TrendingUp size={16} className="text-[#D4AF37]" />;
      case "sparkles":
        return <Sparkles size={16} className="text-[#D4AF37]" />;
      case "phone":
        return <PhoneCall size={16} className="text-[#D4AF37]" />;
      case "shield":
      default:
        return <ShieldCheck size={16} className="text-[#D4AF37]" />;
    }
  };

  return (
    <section className="relative bg-[#070B14] text-white pt-28 pb-20 lg:pt-32 lg:pb-28 overflow-hidden border-b border-white/10">
      {/* 1. ATMOSPHERIC FULL-BLEED BACKGROUND SLIDER (Subtle Ambient Crossfade) */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === currentSlide;
          return (
            <div
              key={slide.image}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? "opacity-25" : "opacity-0"
              }`}
            >
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                priority={index === 0}
                quality={80}
                sizes="100vw"
                className="object-cover object-center filter blur-xl scale-105"
              />
            </div>
          );
        })}
        {/* Dark Radial Vignette & Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#070B14]/90 via-[#070B14]/85 to-[#070B14]" />
        <div className="absolute top-0 left-1/4 w-[600px] h-[400px] bg-radial from-[#C59B27]/15 via-transparent to-transparent blur-3xl" />
        <div className="absolute bottom-0 right-10 w-[500px] h-[350px] bg-radial from-blue-600/10 via-transparent to-transparent blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Value Proposition & Domain Search */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Eyebrow Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C59B27]/15 border border-[#C59B27]/30 text-[#D4AF37] text-xs font-extrabold tracking-widest uppercase shadow-inner">
              <Zap size={13} className="text-[#D4AF37]" />
              <span>{eyebrow}</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight leading-[1.14]">
              Dominate in Dubai with{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F3E7C4] via-[#D4AF37] to-[#C59B27]">
                UAE Cloud Hosting
              </span>{" "}
              &amp; Custom Software
            </h1>

            {/* Subcopy */}
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto lg:mx-0 font-normal">
              {subcopy}
            </p>

            {/* HERO DOMAIN SEARCH BAR (.AE & .COM FOCUS) */}
            <div className="pt-2">
              <div className="bg-[#0B1222]/90 backdrop-blur-md border border-[#C59B27]/40 rounded-2xl p-2.5 sm:p-3 shadow-2xl max-w-xl mx-auto lg:mx-0">
                <form
                  onSubmit={handleDomainSearch}
                  className="flex flex-col sm:flex-row items-stretch gap-2"
                >
                  <div className="relative flex-1 flex items-center">
                    <Search
                      size={18}
                      className="absolute left-3.5 text-slate-400 pointer-events-none"
                    />
                    <input
                      type="text"
                      value={domainQuery}
                      onChange={(e) => setDomainQuery(e.target.value)}
                      placeholder="Find your .ae or .com domain name..."
                      className="w-full bg-transparent pl-10 pr-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C59B27] hover:brightness-105 text-[#070B14] text-xs sm:text-sm font-extrabold transition-all shadow-md flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
                  >
                    <span>Search Domain</span>
                    <ArrowRight size={14} />
                  </button>
                </form>

                {/* Popular TLD Extensions quick pill buttons */}
                <div className="flex items-center gap-2 pt-2.5 px-2 text-[11px] text-slate-400 overflow-x-auto">
                  <span className="font-bold text-slate-500 uppercase tracking-wider shrink-0">
                    Popular in UAE:
                  </span>
                  {[
                    { ext: ".ae", price: "AED 149" },
                    { ext: ".com", price: "AED 49" },
                    { ext: ".ai", price: "AED 259" },
                    { ext: ".tech", price: "AED 19" },
                    { ext: ".net", price: "AED 59" },
                  ].map((tld) => (
                    <button
                      key={tld.ext}
                      type="button"
                      onClick={() => setDomainQuery(`mycompany${tld.ext}`)}
                      className="px-2 py-0.5 rounded-md bg-white/5 hover:bg-white/10 text-slate-300 font-semibold transition-colors shrink-0 cursor-pointer"
                    >
                      <span className="text-[#D4AF37] font-bold">{tld.ext}</span>{" "}
                      <span className="text-[10px] text-slate-400">({tld.price})</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Action CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-3 pt-2 justify-center lg:justify-start">
              <Link
                href="/campaign"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-xs sm:text-sm font-extrabold text-[#070B14] bg-gradient-to-r from-[#F3E7C4] via-[#D4AF37] to-[#C59B27] hover:brightness-105 transition-all shadow-lg shadow-[#C59B27]/25"
              >
                <span>Claim UAE Campaign Offer</span>
                <ArrowRight size={15} />
              </Link>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-all"
              >
                <MessageCircle size={15} className="text-[#25D366]" />
                <span>WhatsApp Strategy Session</span>
              </a>
            </div>

            {/* Confidence Metrics Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 text-xs text-slate-400 border-t border-white/10">
              <div className="flex items-center gap-1.5 justify-center lg:justify-start">
                <CheckCircle2 size={14} className="text-[#D4AF37] shrink-0" />
                <span>Sub-15ms GCC Nodes</span>
              </div>
              <div className="flex items-center gap-1.5 justify-center lg:justify-start">
                <CheckCircle2 size={14} className="text-[#D4AF37] shrink-0" />
                <span>99.99% Uptime SLA</span>
              </div>
              <div className="flex items-center gap-1.5 justify-center lg:justify-start">
                <CheckCircle2 size={14} className="text-[#D4AF37] shrink-0" />
                <span>Free 0-Downtime Migration</span>
              </div>
              <div className="flex items-center gap-1.5 justify-center lg:justify-start">
                <CheckCircle2 size={14} className="text-[#D4AF37] shrink-0" />
                <span>100% IP Ownership</span>
              </div>
            </div>
          </div>

          {/* Right Column: High-Impact Interactive 3D Image Slider Showcase */}
          <div className="lg:col-span-5 relative">
            <div
              className="relative mx-auto max-w-lg lg:max-w-none"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              {/* Outer Golden Glow Border Container */}
              <div className="relative rounded-3xl p-1.5 bg-gradient-to-br from-[#D4AF37]/50 via-white/10 to-[#C59B27]/30 shadow-2xl backdrop-blur-xl">
                <div className="relative rounded-[22px] overflow-hidden bg-[#070B14]">
                  {/* Slider Header Bar */}
                  <div className="px-4 py-3 bg-[#0B1222]/90 border-b border-white/10 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider text-[#D4AF37] bg-[#C59B27]/15 border border-[#C59B27]/30">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-ping" />
                      {activeSlide.tag}
                    </span>
                    <div className="text-[11px] font-mono text-slate-400 font-semibold">
                      0{currentSlide + 1} / 0{HERO_SLIDES.length}
                    </div>
                  </div>

                  {/* Main Slider Image Viewport with Smooth Crossfade */}
                  <div className="relative aspect-[16/11] sm:aspect-[4/3] w-full overflow-hidden bg-[#070B14]">
                    {HERO_SLIDES.map((slide, index) => {
                      const isActive = index === currentSlide;
                      return (
                        <div
                          key={slide.image}
                          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                            isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                          }`}
                        >
                          <Image
                            src={slide.image}
                            alt={slide.alt}
                            fill
                            priority={index === 0}
                            sizes="(max-width: 768px) 100vw, 550px"
                            className="object-cover transition-transform duration-700 ease-out hover:scale-105"
                          />
                        </div>
                      );
                    })}

                    {/* Gradient Protection Overlays for Badges and Captions */}
                    <div className="absolute inset-0 z-15 bg-gradient-to-t from-[#070B14] via-transparent to-black/30 pointer-events-none" />

                    {/* Floating Telemetry Metric Overlays (Slide-Specific) */}
                    <div className="absolute top-3 left-3 z-20 p-2 sm:p-2.5 rounded-xl bg-[#070B14]/85 backdrop-blur-md border border-[#C59B27]/40 text-xs shadow-lg flex items-center gap-2">
                      {activeSlide.badgeTop.dot && (
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      )}
                      <div>
                        <div className="font-extrabold text-white text-[11px]">
                          {activeSlide.badgeTop.title}
                        </div>
                        <div className="text-[9px] sm:text-[10px] text-slate-400">
                          {activeSlide.badgeTop.subtitle}
                        </div>
                      </div>
                    </div>

                    <div className="absolute top-3 right-3 z-20 p-2 sm:p-2.5 rounded-xl bg-[#070B14]/85 backdrop-blur-md border border-[#C59B27]/40 text-xs shadow-lg flex items-center gap-2">
                      {renderBadgeIcon(activeSlide.badgeBottom.icon)}
                      <div>
                        <div className="font-extrabold text-white text-[11px]">
                          {activeSlide.badgeBottom.title}
                        </div>
                        <div className="text-[9px] sm:text-[10px] text-slate-400">
                          {activeSlide.badgeBottom.subtitle}
                        </div>
                      </div>
                    </div>

                    {/* Bottom Caption Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 z-20 p-4 bg-gradient-to-t from-[#070B14] via-[#070B14]/90 to-transparent">
                      <h3 className="text-sm sm:text-base font-extrabold text-white leading-snug drop-shadow-md">
                        {activeSlide.title}
                      </h3>
                      <p className="text-[11px] sm:text-xs text-slate-300 mt-1 line-clamp-2 leading-relaxed">
                        {activeSlide.highlight}
                      </p>
                    </div>
                  </div>

                  {/* Slider Control Bar (Indicators, Play/Pause, Prev/Next) */}
                  <div className="p-3 bg-[#0B1222]/95 border-t border-white/10 flex items-center justify-between gap-2">
                    {/* Progress Pill Dots */}
                    <div className="flex items-center gap-1.5">
                      {HERO_SLIDES.map((_, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => setCurrentSlide(i)}
                          className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                            i === currentSlide
                              ? "w-7 sm:w-8 bg-gradient-to-r from-[#D4AF37] to-[#C59B27]"
                              : "w-2 bg-white/20 hover:bg-white/50"
                          }`}
                          aria-label={`Go to slide ${i + 1}`}
                        />
                      ))}
                    </div>

                    {/* Controls (Play/Pause & Arrow Navigation) */}
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => setIsPaused(!isPaused)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                        aria-label={isPaused ? "Play slideshow" : "Pause slideshow"}
                        title={isPaused ? "Play slideshow" : "Pause slideshow"}
                      >
                        {isPaused ? <Play size={13} /> : <Pause size={13} />}
                      </button>
                      <button
                        type="button"
                        onClick={handlePrev}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                        aria-label="Previous slide"
                      >
                        <ChevronLeft size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                        aria-label="Next slide"
                      >
                        <ChevronRight size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
