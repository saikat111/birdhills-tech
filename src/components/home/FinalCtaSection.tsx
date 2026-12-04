import React from "react";
import Link from "next/link";
import { ArrowRight, Calendar, MessageCircle, ArrowUpRight } from "lucide-react";
import type { VisualSectionBlock } from "@/lib/cms";

interface FinalCtaSectionProps {
  sectionData?: VisualSectionBlock;
}

export function FinalCtaSection({ sectionData }: FinalCtaSectionProps) {
  if (sectionData && sectionData.visible === false) {
    return null;
  }

  const eyebrow = sectionData?.eyebrow || "CONNECT WITH BIRD HILLS TECH · WORLDWIDE";
  const headline = sectionData?.headline || "Let's engineer your commercial advantage.";
  const subcopy =
    sectionData?.subcopy ||
    "Whether you need a high-speed corporate web platform, custom domain solutions, automated AI workflows, or market-dominating SEO, let's talk about what's next.";
  const primaryText = sectionData?.ctaText || "Start a Project";
  const primaryLink = sectionData?.ctaLink || "/contact";
  const secondaryText = sectionData?.bannerCtaText || "Book a Meeting";
  const secondaryLink = sectionData?.bannerCtaLink || "/book-a-meeting";
  const showWhatsApp = sectionData?.showWhatsApp !== false;

  return (
    <section className="py-24 bg-[#080808] text-white relative overflow-hidden border-t border-[#C59B27]/20">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#C59B27]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-extrabold tracking-wider uppercase bg-[#C59B27]/20 text-[#D4AF37] border border-[#C59B27]/40">
            {eyebrow}
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.15] text-white">
            {headline}
          </h2>

          <p className="text-base sm:text-lg text-neutral-300 leading-relaxed max-w-2xl mx-auto">
            {subcopy}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              href={primaryLink}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#C59B27] to-[#B38728] hover:brightness-105 text-white text-base font-bold shadow-lg shadow-[#C59B27]/25 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 group"
            >
              <span>{primaryText}</span>
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href={secondaryLink}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-white/10 hover:bg-white/20 text-white text-base font-semibold border border-white/20 transition-all duration-200"
            >
              <Calendar size={18} className="text-[#D4AF37]" />
              <span>{secondaryText}</span>
            </Link>
          </div>

          {showWhatsApp && (
            <div className="pt-4">
              <a
                href="https://wa.me/971524405785?text=Hello%20Bird%20Hills%20Tech%2C%20I%20would%20like%20to%20start%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs sm:text-sm text-neutral-400 hover:text-white transition-colors"
              >
                <MessageCircle size={16} className="text-[#25D366]" />
                <span>Prefer a direct message?</span>
                <span className="text-[#25D366] font-bold underline inline-flex items-center gap-0.5">
                  Chat on WhatsApp (+971 52 440 5785) <ArrowUpRight size={13} />
                </span>
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default FinalCtaSection;
