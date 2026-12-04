"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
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
  Calendar,
  Server,
  ArrowUpRight,
  Bot,
} from "lucide-react";
import { BIRDHOST_URL } from "@/lib/whmcs";

interface HeroProps {
  eyebrow?: string;
  headline?: string;
  subcopy?: string;
  heroImage?: string;
}

interface SlideData {
  image: string;
  alt: string;
  tag: string;
  title: string;
  highlight: string;
  badgeTop: { title: string; subtitle: string; dot?: boolean };
  badgeBottom: { title: string; subtitle: string; icon: "shield" | "code" | "trending" | "sparkles" | "phone" | "bot" };
}

const DEFAULT_HERO_SLIDES: SlideData[] = [
  {
    image: "/images/generated/hero_web_dev.jpg",
    alt: "Bespoke Next.js 16 Web Applications and Enterprise Software",
    tag: "CORE PILLAR 01 · CUSTOM SOFTWARE",
    title: "Bespoke Next.js 16 Web Apps & Custom ERP/CRM",
    highlight: "Sub-0.8s LCP, enterprise TypeScript architecture, tailored UI/UX, and 100% IP ownership.",
    badgeTop: { title: "Sub-0.8s LCP Speed", subtitle: "Next.js 16 & React 19", dot: true },
    badgeBottom: { title: "100% IP Ownership", subtitle: "Direct Code Delivery", icon: "code" },
  },
  {
    image: "/images/generated/hero_marketing_telemetry.jpg",
    alt: "Commercial Growth Marketing and Revenue Analytics",
    tag: "CORE PILLAR 02 · GROWTH MARKETING",
    title: "High-ROI Google Search Ads & Local Maps 3-Pack",
    highlight: "Hyper-targeted commercial search campaigns, Dubai Maps top-3 ranking, and verified ROAS attribution.",
    badgeTop: { title: "3.8x Target ROAS", subtitle: "Closed-Loop Attribution", dot: true },
    badgeBottom: { title: "Top-3 Maps Rank", subtitle: "UAE Local SEO Dominance", icon: "trending" },
  },
  {
    image: "/images/generated/hero_ai_automation.jpg",
    alt: "Autonomous AI Sales Agents & WhatsApp Lead Automation",
    tag: "CORE PILLAR 03 · AI AUTOMATION",
    title: "24/7 AI Sales Agents & WhatsApp Lead Bots",
    highlight: "Bilingual autonomous lead qualification, automated CRM routing, and n8n enterprise workflow orchestration.",
    badgeTop: { title: "24/7 AI Agents", subtitle: "Bilingual WhatsApp Flow", dot: true },
    badgeBottom: { title: "Zero Lead Leakage", subtitle: "Automated CRM Routing", icon: "bot" },
  },
  {
    image: "/images/generated/bird_hills_tech_banner_3d.jpg",
    alt: "Exclusive 2026 Software & Marketing Growth Campaign",
    tag: "EXCLUSIVE 2026 CAMPAIGN",
    title: "20% Off Custom Software + Performance Ads Bundle",
    highlight: "Get 1-Year Free Cloud Hosting & Domain on BirdHost.cloud bundled with any custom software build.",
    badgeTop: { title: "20% Off Bundle", subtitle: "Limited Q1 Campaign", dot: true },
    badgeBottom: { title: "Free Hosting Bonus", subtitle: "Powered by BirdHost", icon: "sparkles" },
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
  eyebrow = "CUSTOM SOFTWARE · PERFORMANCE MARKETING · AI AUTOMATION",
  headline = "Dominate in Dubai with Custom Software & High-ROI Marketing",
  subcopy = "Bespoke Next.js 16 web applications, custom CRM & ERP portals, Google Maps 3-Pack dominance, and 24/7 AI WhatsApp automation engineered for ambitious UAE enterprises.",
  heroImage,
}: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const slides: SlideData[] = heroImage
    ? [
        {
          ...DEFAULT_HERO_SLIDES[0],
          image: heroImage,
          alt: headline || DEFAULT_HERO_SLIDES[0].alt,
        },
        ...DEFAULT_HERO_SLIDES.slice(1),
      ]
    : DEFAULT_HERO_SLIDES;

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [isPaused, slides.length]);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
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

  const waUrl =
    "https://wa.me/971524405785?text=Hello%20Bird%20Hills%20Tech%20Dubai%2C%20I%20would%20like%20to%20discuss%20Custom%20Software%2C%20Digital%20Marketing%2C%20or%20AI%20Automation.";

  const activeSlide = slides[currentSlide] || slides[0];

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
      case "bot":
        return <Bot size={16} className="text-[#D4AF37]" />;
      case "shield":
      default:
        return <ShieldCheck size={16} className="text-[#D4AF37]" />;
    }
  };

  return (
    <section className="relative bg-[#080808] text-white pt-28 pb-20 lg:pt-32 lg:pb-28 overflow-hidden border-b border-white/10">
      {/* 1. ATMOSPHERIC FULL-BLEED BACKGROUND SLIDER */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {slides.map((slide, index) => {
          const isActive = index === currentSlide;
          return (
            <div
              key={`${slide.image}-${index}`}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? "opacity-15" : "opacity-0"
              }`}
            >
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                priority={index === 0}
                quality={80}
                sizes="100vw"
                className="object-cover object-center filter blur-xl scale-105 grayscale"
              />
            </div>
          );
        })}
        <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/90 via-[#080808]/85 to-[#080808]" />
        <div className="absolute top-0 left-1/4 w-[600px] h-[400px] bg-radial from-[#C59B27]/15 via-transparent to-transparent blur-3xl" />
        <div className="absolute bottom-0 right-10 w-[500px] h-[350px] bg-radial from-[#C59B27]/12 via-transparent to-transparent blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Value Proposition & Direct Conversion CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C59B27]/15 border border-[#C59B27]/30 text-[#D4AF37] text-xs font-extrabold tracking-widest uppercase shadow-inner">
              <Zap size={13} className="text-[#D4AF37]" />
              <span>{eyebrow}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight leading-[1.14]">
              {headline}
            </h1>

            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed max-w-2xl mx-auto lg:mx-0 font-normal">
              {subcopy}
            </p>

            {/* Primary Conversion Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-3 pt-2 justify-center lg:justify-start">
              <Link
                href="/campaign"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-xs sm:text-sm font-extrabold text-[#080808] bg-gradient-to-r from-[#F3E7C4] via-[#D4AF37] to-[#C59B27] hover:brightness-105 transition-all shadow-lg shadow-[#C59B27]/25"
              >
                <span>Claim 20% Campaign Offer</span>
                <ArrowRight size={15} />
              </Link>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-emerald-600/90 hover:bg-emerald-600 border border-emerald-400/30 transition-all shadow-md"
              >
                <MessageCircle size={15} />
                <span>WhatsApp Strategy Session</span>
              </a>

              <Link
                href="/book-a-meeting"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-all"
              >
                <Calendar size={15} className="text-[#D4AF37]" />
                <span>Book Meeting</span>
              </Link>
            </div>

            {/* Child Company Cloud Infrastructure Link Bar */}
            <div className="pt-1 flex justify-center lg:justify-start">
              <a
                href={BIRDHOST_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-[#121212]/90 hover:bg-[#1C1912] border border-[#C59B27]/30 text-xs text-neutral-300 transition-all shadow-md group"
              >
                <Server size={14} className="text-[#D4AF37] shrink-0" />
                <span>
                  Need <strong className="text-white">.ae / .com Domains</strong> or <strong className="text-white">Cloud Hosting</strong>? Visit{" "}
                  <strong className="text-[#D4AF37] group-hover:underline">BirdHost.cloud</strong>{" "}
                  <span className="text-neutral-400">(A Bird Hills Company)</span>
                </span>
                <ArrowUpRight size={14} className="text-[#D4AF37] shrink-0" />
              </a>
            </div>

            {/* Confidence Metrics Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 text-xs text-neutral-400 border-t border-white/10">
              <div className="flex items-center gap-1.5 justify-center lg:justify-start">
                <CheckCircle2 size={14} className="text-[#D4AF37] shrink-0" />
                <span>Sub-0.8s Next.js Builds</span>
              </div>
              <div className="flex items-center gap-1.5 justify-center lg:justify-start">
                <CheckCircle2 size={14} className="text-[#D4AF37] shrink-0" />
                <span>Google Maps Top-3 SEO</span>
              </div>
              <div className="flex items-center gap-1.5 justify-center lg:justify-start">
                <CheckCircle2 size={14} className="text-[#D4AF37] shrink-0" />
                <span>24/7 AI Lead Agents</span>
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
              <div className="relative rounded-3xl p-1.5 bg-gradient-to-br from-[#D4AF37]/50 via-white/10 to-[#C59B27]/30 shadow-2xl backdrop-blur-xl">
                <div className="relative rounded-[22px] overflow-hidden bg-[#080808]">
                  {/* Slider Header Bar */}
                  <div className="px-4 py-3 bg-[#121212]/90 border-b border-white/10 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider text-[#D4AF37] bg-[#C59B27]/15 border border-[#C59B27]/30">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-ping" />
                      {activeSlide.tag}
                    </span>
                    <div className="text-[11px] font-mono text-neutral-400 font-semibold">
                      0{currentSlide + 1} / 0{slides.length}
                    </div>
                  </div>

                  {/* Main Slider Image Viewport */}
                  <div className="relative aspect-[16/11] sm:aspect-[4/3] w-full overflow-hidden bg-[#080808]">
                    {slides.map((slide, index) => {
                      const isActive = index === currentSlide;
                      return (
                        <div
                          key={`${slide.image}-${index}`}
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

                    <div className="absolute inset-0 z-15 bg-gradient-to-t from-[#080808] via-transparent to-black/30 pointer-events-none" />

                    <div className="absolute top-3 left-3 z-20 p-2 sm:p-2.5 rounded-xl bg-[#080808]/85 backdrop-blur-md border border-[#C59B27]/40 text-xs shadow-lg flex items-center gap-2">
                      {activeSlide.badgeTop.dot && (
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      )}
                      <div>
                        <div className="font-extrabold text-white text-[11px]">
                          {activeSlide.badgeTop.title}
                        </div>
                        <div className="text-[9px] sm:text-[10px] text-neutral-400">
                          {activeSlide.badgeTop.subtitle}
                        </div>
                      </div>
                    </div>

                    <div className="absolute top-3 right-3 z-20 p-2 sm:p-2.5 rounded-xl bg-[#080808]/85 backdrop-blur-md border border-[#C59B27]/40 text-xs shadow-lg flex items-center gap-2">
                      {renderBadgeIcon(activeSlide.badgeBottom.icon)}
                      <div>
                        <div className="font-extrabold text-white text-[11px]">
                          {activeSlide.badgeBottom.title}
                        </div>
                        <div className="text-[9px] sm:text-[10px] text-neutral-400">
                          {activeSlide.badgeBottom.subtitle}
                        </div>
                      </div>
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 z-20 p-4 bg-gradient-to-t from-[#080808] via-[#080808]/90 to-transparent">
                      <h3 className="text-sm sm:text-base font-extrabold text-white leading-snug drop-shadow-md">
                        {activeSlide.title}
                      </h3>
                      <p className="text-[11px] sm:text-xs text-neutral-300 mt-1 line-clamp-2 leading-relaxed">
                        {activeSlide.highlight}
                      </p>
                    </div>
                  </div>

                  {/* Slider Control Bar */}
                  <div className="p-3 bg-[#121212]/95 border-t border-white/10 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      {slides.map((_, i) => (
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

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => setIsPaused(!isPaused)}
                        className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                        aria-label={isPaused ? "Play slideshow" : "Pause slideshow"}
                      >
                        {isPaused ? <Play size={13} /> : <Pause size={13} />}
                      </button>
                      <button
                        type="button"
                        onClick={handlePrev}
                        className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                        aria-label="Previous slide"
                      >
                        <ChevronLeft size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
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
