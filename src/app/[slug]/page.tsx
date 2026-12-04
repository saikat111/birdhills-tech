import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, MessageCircle, Zap } from "lucide-react";
import { buildManagedMetadata, getManagedPageData } from "@/lib/cms";
import CmsRichContent from "@/components/common/CmsRichContent";
import FaqAccordion from "@/components/common/FaqAccordion";
import FinalCtaSection from "@/components/home/FinalCtaSection";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cms = await getManagedPageData(`page:${slug}`);
  if (!cms || cms.status !== "published") {
    return { title: "Page Not Found | Bird Hills Tech" };
  }

  return buildManagedMetadata({
    slug: `page:${slug}`,
    fallbackTitle: cms.seoTitle || `${cms.title} | Bird Hills Tech Dubai`,
    fallbackDescription: cms.seoDescription || cms.heroSubcopy || cms.title,
    fallbackImage: cms.heroImage,
    canonicalPath: `/${slug}`,
  });
}

export default async function CustomCmsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cms = await getManagedPageData(`page:${slug}`);

  if (!cms || cms.status !== "published") {
    notFound();
  }

  const heroImage = cms.heroImage || "/images/generated/hero_web_dev.jpg";

  return (
    <div className="flex flex-col min-h-screen pt-20">
      {/* Custom Page Hero */}
      <section className="relative py-20 md:py-28 bg-[#080808] text-white overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt={cms.heroHeadline || cms.title}
            className="w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/85 via-[#080808]/80 to-[#080808]" />
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
          {cms.heroEyebrow && (
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C59B27]/15 border border-[#C59B27]/30 text-[#D4AF37] text-xs font-extrabold uppercase tracking-widest">
              <Zap size={13} />
              <span>{cms.heroEyebrow}</span>
            </div>
          )}

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12]">
            {cms.heroHeadline || cms.title}
          </h1>

          {cms.heroSubcopy && (
            <p className="text-base sm:text-lg text-neutral-300 max-w-2xl mx-auto leading-relaxed">
              {cms.heroSubcopy}
            </p>
          )}

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link
              href={cms.ctaLink || "/contact"}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C59B27] text-[#080808] text-sm font-extrabold shadow-lg"
            >
              <span>{cms.ctaText || "Request Proposal"}</span>
              <ArrowRight size={15} />
            </Link>
            <a
              href="https://wa.me/971524405785"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold"
            >
              <MessageCircle size={15} />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* Main Visual Content + Uploaded Gallery */}
      <CmsRichContent data={cms} theme="light" />

      {/* FAQs if added */}
      {cms.faqs && cms.faqs.length > 0 && (
        <FaqAccordion
          items={cms.faqs.map((f) => ({
            question: f.question,
            answer: f.answer,
            category: cms.title,
          }))}
          title="Frequently Asked Questions"
          eyebrow="DETAILS & ANSWERS"
          theme="light"
          includeSchema={true}
        />
      )}

      <FinalCtaSection />
    </div>
  );
}
