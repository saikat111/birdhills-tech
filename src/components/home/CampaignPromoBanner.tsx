"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Zap, ArrowRight, ArrowUpRight } from "lucide-react";
import { BIRDHOST_URL } from "@/lib/whmcs";

interface CampaignPromoBannerProps {
  region?: "global" | "ae";
}

export function CampaignPromoBanner({ region = "ae" }: CampaignPromoBannerProps) {
  const isAe = region === "ae";

  return (
    <section className="py-16 bg-[#070B14] relative overflow-hidden border-y border-[#C59B27]/30">
      <div className="absolute inset-0 bg-radial from-[#C59B27]/10 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-[#0B1730] border border-[#C59B27]/40 rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C59B27]/20 border border-[#C59B27]/40 text-[#D4AF37] text-xs font-extrabold uppercase tracking-wider">
                <Zap size={13} />
                <span>{isAe ? "LIMITED UAE 2026 GROWTH CAMPAIGN" : "LIMITED 2026 GROWTH CAMPAIGN"}</span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                {isAe
                  ? "Save 20% on Custom Software + High-ROI Dubai Marketing"
                  : "Save 20% on Custom Software + High-ROI Growth Marketing"}
              </h2>

              <p className="text-sm sm:text-base text-slate-300 max-w-xl">
                Launch your custom Next.js 16 web platform and Google Ads growth funnel together—plus receive 1 Year Free Cloud Hosting &amp; Domain provisioned through our cloud division, <strong>BirdHost.cloud</strong>.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2 justify-center lg:justify-start">
                <Link
                  href="/campaign"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-xs sm:text-sm font-extrabold text-[#070B14] bg-gradient-to-r from-[#F3E7C4] via-[#D4AF37] to-[#C59B27] hover:brightness-105 transition-all shadow-lg shadow-[#C59B27]/25"
                >
                  <span>Claim 20% Campaign Offer</span>
                  <ArrowRight size={15} />
                </Link>

                <a
                  href={BIRDHOST_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-all"
                >
                  <span>Buy Domains &amp; Hosting (BirdHost.cloud)</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>

            {/* Right Visual Image */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden border border-[#C59B27]/40 shadow-xl aspect-[16/9]">
                <Image
                  src="/images/generated/bird_hills_tech_banner_3d.jpg"
                  alt="Bird Hills Tech Software & Growth Marketing Campaign Banner"
                  fill
                  sizes="(max-width: 768px) 100vw, 450px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CampaignPromoBanner;
