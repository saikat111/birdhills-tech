"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Zap, ArrowRight, ShieldCheck, CheckCircle2 } from "lucide-react";

interface CampaignPromoBannerProps {
  region?: "global" | "ae";
}

export function CampaignPromoBanner({ region = "ae" }: CampaignPromoBannerProps) {
  const isAe = true;

  return (
    <section className="py-16 bg-[#070B14] relative overflow-hidden border-y border-[#C59B27]/30">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-radial from-[#C59B27]/10 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-[#0B1730] border border-[#C59B27]/40 rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C59B27]/20 border border-[#C59B27]/40 text-[#D4AF37] text-xs font-extrabold uppercase tracking-wider">
                <Zap size={13} />
                <span>LIMITED UAE 4-MONTH CAMPAIGN OFFER</span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                Get 1 Year Free .ae / .com Domain + Free SSL + Free Migration in UAE
              </h2>

              <p className="text-sm sm:text-base text-slate-300 max-w-xl">
                Deploy your business website on our high-speed Dubai NVMe cloud hosting nodes. Backed by a 99.99% network SLA, sub-15ms local latency, and dedicated engineering support.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2 justify-center lg:justify-start">
                <Link
                  href="/campaign"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-xs sm:text-sm font-extrabold text-[#070B14] bg-gradient-to-r from-[#F3E7C4] via-[#D4AF37] to-[#C59B27] hover:brightness-105 transition-all shadow-lg shadow-[#C59B27]/25"
                >
                  <span>Claim UAE Campaign Benefits</span>
                  <ArrowRight size={15} />
                </Link>

                <Link
                  href="/hosting"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-all"
                >
                  <span>View All Hosting Plans (AED)</span>
                </Link>
              </div>
            </div>

            {/* Right Visual Image */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden border border-[#C59B27]/40 shadow-xl aspect-[16/9]">
                <Image
                  src="/images/generated/bird_hills_tech_banner_3d.jpg"
                  alt="Bird Hills Tech Dubai Cloud Infrastructure & Domain Campaign Banner"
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
