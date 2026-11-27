"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Search,
  ArrowRight,
  MessageCircle,
  Zap,
  CheckCircle2,
  Server,
  ShieldCheck,
  Globe,
  Lock,
  Sparkles,
} from "lucide-react";
import { getDomainRegisterUrl } from "@/lib/whmcs";

interface HeroProps {
  eyebrow?: string;
  headline?: string;
  subcopy?: string;
}

export function HeroSection({
  eyebrow = "UAE CLOUD INFRASTRUCTURE · CUSTOM SOFTWARE · DUBAI GROWTH",
  headline = "Supercharge Your Business with UAE Cloud Hosting, .ae Domains & Custom Software",
  subcopy = "Accredited .ae domain registration, sub-15ms GCC NVMe cloud edge infrastructure, bespoke Next.js web application development, and Google Maps 3-Pack marketing in Dubai.",
}: HeroProps) {
  const [domainQuery, setDomainQuery] = useState("");

  const handleDomainSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!domainQuery.trim()) return;
    const clean = domainQuery.trim().toLowerCase().replace(/^https?:\/\//, "");
    window.open(getDomainRegisterUrl(clean), "_blank", "noopener,noreferrer");
  };

  const waUrl =
    "https://wa.me/971524405785?text=Hello%20Bird%20Hills%20Tech%20Dubai%2C%20I%20would%20like%20to%20discuss%20UAE%20Cloud%20Hosting%2C%20.ae%20Domain%2C%20or%20Custom%20Software.";

  return (
    <section className="relative bg-[#070B14] text-white pt-28 pb-20 lg:pt-32 lg:pb-28 overflow-hidden border-b border-white/10">
      {/* Background Ambient Glows */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[400px] bg-radial from-[#C59B27]/15 via-transparent to-transparent blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-[500px] h-[350px] bg-radial from-blue-600/10 via-transparent to-transparent blur-3xl pointer-events-none" />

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
            <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.14]">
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
              <div className="bg-[#0B1222] border border-[#C59B27]/40 rounded-2xl p-2.5 sm:p-3 shadow-2xl max-w-xl mx-auto lg:mx-0">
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
                      className="px-2 py-0.5 rounded-md bg-white/5 hover:bg-white/10 text-slate-300 font-semibold transition-colors shrink-0"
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

          {/* Right Column: High-Impact 3D Visual Asset */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              {/* Outer Golden Glow Border Container */}
              <div className="relative rounded-3xl p-1.5 bg-gradient-to-br from-[#D4AF37]/50 via-white/10 to-[#C59B27]/30 shadow-2xl">
                <div className="relative rounded-[22px] overflow-hidden bg-[#070B14] aspect-[16/10] sm:aspect-[4/3]">
                  <Image
                    src="/images/generated/hero_datacenter_3d.jpg"
                    alt="Bird Hills Tech Dubai Enterprise Cloud Datacenter & Software Architecture"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 550px"
                    className="object-cover transition-transform duration-500 hover:scale-105"
                  />

                  {/* Floating Telemetry Metric Overlays */}
                  <div className="absolute top-4 left-4 p-2.5 rounded-xl bg-[#070B14]/85 backdrop-blur-md border border-[#C59B27]/40 text-xs shadow-lg flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                    <div>
                      <div className="font-extrabold text-white text-[11px]">Sub-15ms GCC Speed</div>
                      <div className="text-[10px] text-slate-400">Local Dubai NVMe Edge</div>
                    </div>
                  </div>

                  <div className="absolute bottom-4 right-4 p-2.5 rounded-xl bg-[#070B14]/85 backdrop-blur-md border border-[#C59B27]/40 text-xs shadow-lg flex items-center gap-2">
                    <ShieldCheck size={16} className="text-[#D4AF37]" />
                    <div>
                      <div className="font-extrabold text-white text-[11px]">Bank-Grade Security</div>
                      <div className="text-[10px] text-slate-400">DDoS Protection &amp; DNSSEC</div>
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
