"use client";

import React from "react";
import {
  Edit3,
  ShieldCheck,
  Zap,
  Clock,
  Sparkles,
  Calendar,
  MessageCircle,
  MessageSquare,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";
import type { SiteRegion, VisualSectionBlock } from "@/lib/cms";
import HeroSection from "@/components/home/HeroSection";
import CorePillarsHome from "@/components/home/CorePillarsHome";
import CampaignPromoBanner from "@/components/home/CampaignPromoBanner";
import SelectedWorkSection from "@/components/home/SelectedWorkSection";
import { ComparisonMatrixSection } from "@/components/home/ComparisonMatrixSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import FaqAccordion, { FaqItem } from "@/components/common/FaqAccordion";
import FinalCtaSection from "@/components/home/FinalCtaSection";
import { VisualSectionsRenderer } from "@/components/common/CmsRichContent";

export interface CanvasSiteContext {
  settings: Record<string, string>;
  projects: any[];
  testimonials: any[];
  faqs: any[];
  pricingTiers: any[];
}

export type CanvasFocusTarget =
  | { kind: "hero" }
  | { kind: "section"; sectionId: string }
  | { kind: "faqs" }
  | { kind: "body" };

interface LivePageVisualCanvasProps {
  activeSlug: string;
  siteScope: SiteRegion;
  form: {
    title: string;
    heroEyebrow: string;
    heroHeadline: string;
    heroSubcopy: string;
    heroImage: string;
    secondaryImage: string;
    bodyHtml: string;
    sections: VisualSectionBlock[];
    faqs: { question: string; answer: string }[];
  };
  focusedTarget: CanvasFocusTarget;
  onSelectTarget: (target: CanvasFocusTarget) => void;
  siteContext: CanvasSiteContext;
}

const DEFAULT_HOME_FAQS: FaqItem[] = [
  {
    question: "How does Bird Hills Tech guarantee industry-leading website speed in Dubai?",
    answer:
      "We engineer every page with strict performance budgets using modern server-side rendering (SSR), image optimization, and edge caching yielding sub-0.8s Largest Contentful Paint (LCP).",
    category: "Technology",
  },
  {
    question: "Where do we register domains and purchase cloud hosting packages?",
    answer:
      "All domain registrations (.ae, .com, .ai) and NVMe cloud hosting packages are powered by our dedicated cloud division, BirdHost.cloud.",
    category: "Infrastructure",
  },
  {
    question: "Do we get full intellectual property and source code ownership?",
    answer:
      "Yes, 100%. Upon milestone completion, you receive full intellectual property ownership, Figma files, and GitHub repository access.",
    category: "Commercial",
  },
];

function SelectableBlock({
  label,
  isFocused,
  onClick,
  children,
}: {
  label: string;
  isFocused: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <div
      onClickCapture={(e) => {
        const anchor = (e.target as HTMLElement)?.closest("a");
        if (anchor) {
          e.preventDefault();
        }
        onClick();
      }}
      className={`relative cursor-pointer group transition-all ${
        isFocused
          ? "ring-4 ring-[#C59B27] ring-inset z-10"
          : "hover:ring-2 hover:ring-[#C59B27]/70 hover:ring-inset"
      }`}
    >
      <div
        className={`absolute top-3 right-3 z-30 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider shadow-lg transition-all ${
          isFocused
            ? "bg-[#C59B27] text-[#080808]"
            : "bg-[#080808]/95 text-[#D4AF37] border border-[#C59B27]/50 opacity-90 group-hover:opacity-100"
        }`}
      >
        <Edit3 size={11} />
        <span>{label}</span>
      </div>
      {children}
    </div>
  );
}

/**
 * Renders the 1-to-1 live visual website preview inside the admin Visual Builder
 * using the exact public React components and Supabase data so admins edit what visitors see.
 */
export function LivePageVisualCanvas({
  activeSlug,
  siteScope,
  form,
  focusedTarget,
  onSelectTarget,
  siteContext,
}: LivePageVisualCanvasProps) {
  const isAe = siteScope === "ae";
  const slug = activeSlug.replace(/^(ae:|global:)/, "");
  const findSec = (key: string) =>
    form.sections.find((s) => s.sectionKey === key || s.id === key);

  const extraSections = (excludeKeys: string[]) =>
    form.sections.filter(
      (s) => s.visible !== false && (!s.sectionKey || !excludeKeys.includes(s.sectionKey))
    );

  const isHeroFocused = focusedTarget.kind === "hero";
  const isSecFocused = (id?: string) =>
    focusedTarget.kind === "section" && Boolean(id) && focusedTarget.sectionId === id;

  const activeFaqs: FaqItem[] =
    form.faqs && form.faqs.length > 0
      ? form.faqs.map((f) => ({ question: f.question, answer: f.answer, category: "General" }))
      : siteContext.faqs && siteContext.faqs.length > 0
      ? siteContext.faqs.map((f: any) => ({
          question: f.question,
          answer: f.answer,
          category: f.category || "General",
        }))
      : DEFAULT_HOME_FAQS;

  const renderGenericHero = (rightSlot?: React.ReactNode) => (
    <SelectableBlock
      label="Hero Section — Click to Edit"
      isFocused={isHeroFocused}
      onClick={() => onSelectTarget({ kind: "hero" })}
    >
      <section className="relative py-20 md:py-28 bg-[#080808] text-white overflow-hidden">
        {form.heroImage && (
          <div className="absolute inset-0 z-0">
            <img
              src={form.heroImage}
              alt={form.heroHeadline || form.title}
              className="w-full h-full object-cover object-center scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/95 via-[#080808]/85 to-[#080808]/55" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/85 via-transparent to-[#080808]" />
          </div>
        )}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {rightSlot ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-8 space-y-5">
                {form.heroEyebrow && (
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-widest text-[#D4AF37] uppercase bg-[#C59B27]/15 border border-[#C59B27]/30 backdrop-blur-md">
                    <Sparkles size={13} className="text-[#D4AF37]" />
                    <span>{form.heroEyebrow}</span>
                  </span>
                )}
                <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.12]">
                  {form.heroHeadline || form.title}
                </h1>
                {form.heroSubcopy && (
                  <p className="text-base sm:text-lg text-neutral-300 leading-relaxed max-w-2xl">
                    {form.heroSubcopy}
                  </p>
                )}
              </div>
              <div className="lg:col-span-4">{rightSlot}</div>
            </div>
          ) : (
            <div className="max-w-3xl space-y-5">
              {form.heroEyebrow && (
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-widest text-[#D4AF37] uppercase bg-[#C59B27]/15 border border-[#C59B27]/30 backdrop-blur-md">
                  {form.heroEyebrow}
                </span>
              )}
              <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.12]">
                {form.heroHeadline || form.title}
              </h1>
              {form.heroSubcopy && (
                <p className="text-base sm:text-lg text-neutral-300 leading-relaxed">
                  {form.heroSubcopy}
                </p>
              )}
            </div>
          )}
        </div>
      </section>
    </SelectableBlock>
  );

  const renderSectionWithWrapper = (sec: VisualSectionBlock, idxLabel: string) => (
    <SelectableBlock
      key={sec.id}
      label={`${idxLabel} · ${sec.label || sec.type} — Click to Edit`}
      isFocused={isSecFocused(sec.id)}
      onClick={() => onSelectTarget({ kind: "section", sectionId: sec.id })}
    >
      {sec.sectionKey === "core_pillars" ? (
        <CorePillarsHome region={siteScope} sectionData={sec} />
      ) : sec.sectionKey === "campaign_banner" ? (
        <CampaignPromoBanner region={siteScope} sectionData={sec} />
      ) : sec.sectionKey === "comparison_matrix" ? (
        <ComparisonMatrixSection sectionData={sec} />
      ) : sec.sectionKey === "final_cta" ? (
        <FinalCtaSection sectionData={sec} />
      ) : (
        <VisualSectionsRenderer sections={[sec]} />
      )}
    </SelectableBlock>
  );

  if (slug === "homepage") {
    const corePillars = findSec("core_pillars");
    const campaignBanner = findSec("campaign_banner");
    const comparisonMatrix = findSec("comparison_matrix");
    const finalCta = findSec("final_cta");
    const customExtras = extraSections([
      "core_pillars",
      "campaign_banner",
      "comparison_matrix",
      "final_cta",
    ]);

    return (
      <div className="w-full bg-white">
        <SelectableBlock
          label="Hero Banner & Slider — Click to Edit Text / Image"
          isFocused={isHeroFocused}
          onClick={() => onSelectTarget({ kind: "hero" })}
        >
          <HeroSection
            eyebrow={form.heroEyebrow || undefined}
            headline={form.heroHeadline || undefined}
            subcopy={form.heroSubcopy || undefined}
            heroImage={
              form.heroImage && form.heroImage !== "/images/generated/hero_web_dev.jpg"
                ? form.heroImage
                : undefined
            }
          />
        </SelectableBlock>

        {customExtras.map((sec, i) => renderSectionWithWrapper(sec, `Custom #${i + 1}`))}

        {(!corePillars || corePillars.visible !== false) && (
          <SelectableBlock
            label="Section #1 · Core Practice Areas — Click to Edit"
            isFocused={isSecFocused(corePillars?.id)}
            onClick={() =>
              corePillars && onSelectTarget({ kind: "section", sectionId: corePillars.id })
            }
          >
            <CorePillarsHome region={siteScope} sectionData={corePillars} />
          </SelectableBlock>
        )}

        {(!campaignBanner || campaignBanner.visible !== false) && (
          <SelectableBlock
            label="Section #2 · Campaign Banner — Click to Edit"
            isFocused={isSecFocused(campaignBanner?.id)}
            onClick={() =>
              campaignBanner && onSelectTarget({ kind: "section", sectionId: campaignBanner.id })
            }
          >
            <CampaignPromoBanner region={siteScope} sectionData={campaignBanner} />
          </SelectableBlock>
        )}

        <SelectedWorkSection projects={siteContext.projects} />

        {(!comparisonMatrix || comparisonMatrix.visible !== false) && (
          <SelectableBlock
            label="Section #3 · Comparison Matrix — Click to Edit"
            isFocused={isSecFocused(comparisonMatrix?.id)}
            onClick={() =>
              comparisonMatrix &&
              onSelectTarget({ kind: "section", sectionId: comparisonMatrix.id })
            }
          >
            <ComparisonMatrixSection sectionData={comparisonMatrix} />
          </SelectableBlock>
        )}

        <TestimonialsSection testimonials={siteContext.testimonials} />

        <SelectableBlock
          label="Homepage FAQs — Click to Edit FAQs"
          isFocused={focusedTarget.kind === "faqs"}
          onClick={() => onSelectTarget({ kind: "faqs" })}
        >
          <FaqAccordion
            items={activeFaqs}
            title="Frequently Asked Questions"
            eyebrow="DIRECT ANSWERS & TRANSPARENCY"
            description="Authoritative answers covering custom software development, Google Ads & SEO, AI automation, and our BirdHost cloud infrastructure division."
            theme="light"
            includeSchema={false}
          />
        </SelectableBlock>

        {(!finalCta || finalCta.visible !== false) && (
          <SelectableBlock
            label="Section #4 · Final Conversion CTA — Click to Edit"
            isFocused={isSecFocused(finalCta?.id)}
            onClick={() =>
              finalCta && onSelectTarget({ kind: "section", sectionId: finalCta.id })
            }
          >
            <FinalCtaSection sectionData={finalCta} />
          </SelectableBlock>
        )}
      </div>
    );
  }

  if (slug === "about") {
    const philosophySec = findSec("about_philosophy");
    const standardsSec = findSec("about_standards");
    const finalCta = findSec("final_cta");
    const extras = extraSections(["about_philosophy", "about_standards", "final_cta"]);

    const studioImages = [
      { title: "Global Headquarters & Engineering Studio", image: "/images/generated/page_about_office.jpg" },
      { title: "Creative Design & UI/UX Systems", image: "/images/generated/sub_branding_uiux.jpg" },
      { title: "Cloud Infrastructure & Sovereign Edge", image: "/images/generated/service_domain_hosting.jpg" },
      { title: "Executive Strategic Growth & Telemetry", image: "/images/generated/visual_executive_growth.jpg" },
    ];

    return (
      <div className="w-full bg-white">
        {renderGenericHero()}
        {extras.map((sec, i) => renderSectionWithWrapper(sec, `Custom #${i + 1}`))}

        {(!philosophySec || philosophySec.visible !== false) && (
          <SelectableBlock
            label="Section #1 · Philosophy & Story — Click to Edit"
            isFocused={isSecFocused(philosophySec?.id)}
            onClick={() =>
              philosophySec && onSelectTarget({ kind: "section", sectionId: philosophySec.id })
            }
          >
            <section className="py-16 bg-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                  <div className="lg:col-span-6 space-y-5">
                    <div className="text-xs font-bold tracking-widest text-[#C59B27] uppercase">
                      {philosophySec?.eyebrow || "OUR PHILOSOPHY"}
                    </div>
                    <blockquote className="text-2xl sm:text-3xl font-bold text-[#080808] leading-snug border-l-4 border-[#C59B27] pl-6 italic">
                      &ldquo;
                      {philosophySec?.headline ||
                        "Technology should not simply exist. It should create commercial momentum for the business behind it."}
                      &rdquo;
                    </blockquote>
                    <p className="text-sm text-[#667085] leading-relaxed">
                      {philosophySec?.subcopy ||
                        "Bird Hills Tech was built to unite software engineering, creative design, and data-driven customer acquisition under one senior team."}
                    </p>
                  </div>
                  <div className="lg:col-span-6">
                    <div className="relative rounded-3xl overflow-hidden shadow-xl aspect-[4/3] bg-[#0D0D0D] border border-slate-200">
                      <img
                        src={philosophySec?.image || "/images/generated/hero_software_squad.jpg"}
                        alt={philosophySec?.imageAlt || "Bird Hills Tech Leadership"}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/80 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-xl bg-white/95 shadow-lg border border-[#C59B27]/30">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-[#C59B27]">
                          LEADERSHIP &amp; ENGINEERING
                        </div>
                        <div className="text-sm font-extrabold text-[#080808]">
                          Integrated Tech, Creative &amp; Growth Squads
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </SelectableBlock>
        )}

        {standardsSec && standardsSec.visible !== false && renderSectionWithWrapper(standardsSec, "Section #2")}

        <section className="py-16 bg-[#FAF8F5] border-t border-[#E4E7EC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-10">
              <span className="text-xs font-bold tracking-wider uppercase text-[#C59B27]">
                INSIDE BIRD HILLS TECH
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#080808] mt-1">
                Our Engineering Practice &amp; Distributed Squads
              </h2>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {studioImages.map((s) => (
                <div
                  key={s.title}
                  className="relative aspect-square rounded-2xl overflow-hidden border border-[#E4E7EC] bg-[#0D0D0D]"
                >
                  <img src={s.image} alt={s.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-[#080808]/30 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 text-xs font-bold text-white">
                    {s.title}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {(!finalCta || finalCta.visible !== false) && (
          <SelectableBlock
            label="Section #3 · Final CTA — Click to Edit"
            isFocused={isSecFocused(finalCta?.id)}
            onClick={() =>
              finalCta && onSelectTarget({ kind: "section", sectionId: finalCta.id })
            }
          >
            <FinalCtaSection sectionData={finalCta} />
          </SelectableBlock>
        )}
      </div>
    );
  }

  if (slug === "pricing") {
    const guaranteeSec = findSec("pricing_guarantee");
    const finalCta = findSec("final_cta");
    const extras = extraSections(["pricing_guarantee", "final_cta"]);

    return (
      <div className="w-full bg-white">
        {renderGenericHero()}
        {extras.map((sec, i) => renderSectionWithWrapper(sec, `Custom #${i + 1}`))}

        <section className="py-12 bg-[#FAF8F5] border-b border-[#E4E7EC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { icon: Zap, tag: "Fixed-Scope Sprints", title: "Defined Scope & Fixed Budget" },
              { icon: Clock, tag: "Dedicated Product Squad", title: "Agile Bi-Weekly Sprints" },
              { icon: ShieldCheck, tag: "Strategic Growth Retainer", title: "Ongoing Pipeline Scaling" },
            ].map((m) => (
              <div key={m.tag} className="p-5 rounded-2xl bg-white border border-[#E4E7EC] space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase text-[#C59B27]">
                  <m.icon size={14} />
                  <span>{m.tag}</span>
                </div>
                <div className="text-sm font-bold text-[#080808]">{m.title}</div>
              </div>
            ))}
          </div>
        </section>

        {siteContext.pricingTiers.length > 0 && (
          <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {siteContext.pricingTiers.slice(0, 3).map((tier: any) => (
                  <div
                    key={tier.id}
                    className={`rounded-2xl p-6 border ${
                      tier.popular
                        ? "border-[#C59B27] bg-[#FAF8F5] shadow-lg"
                        : "border-[#E4E7EC] bg-white"
                    } space-y-3`}
                  >
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#C59B27]">
                      {tier.badge}
                    </div>
                    <div className="text-lg font-extrabold text-[#080808]">{tier.name}</div>
                    <div className="text-2xl font-black text-[#080808]">
                      {isAe ? tier.priceAed : tier.priceUsd}
                    </div>
                    <p className="text-xs text-[#667085] line-clamp-3">{tier.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {guaranteeSec && guaranteeSec.visible !== false && renderSectionWithWrapper(guaranteeSec, "Section #1")}
        {finalCta && finalCta.visible !== false && (
          <SelectableBlock
            label="Section #2 · Final CTA — Click to Edit"
            isFocused={isSecFocused(finalCta.id)}
            onClick={() => onSelectTarget({ kind: "section", sectionId: finalCta.id })}
          >
            <FinalCtaSection sectionData={finalCta} />
          </SelectableBlock>
        )}
      </div>
    );
  }

  if (slug === "work") {
    const metricsSec = findSec("work_metrics");
    const finalCta = findSec("final_cta");
    const extras = extraSections(["work_metrics", "final_cta"]);

    return (
      <div className="w-full bg-white">
        {renderGenericHero()}
        {extras.map((sec, i) => renderSectionWithWrapper(sec, `Custom #${i + 1}`))}
        {metricsSec && metricsSec.visible !== false && renderSectionWithWrapper(metricsSec, "Section #1")}
        <SelectedWorkSection projects={siteContext.projects} />
        {finalCta && finalCta.visible !== false && (
          <SelectableBlock
            label="Section #2 · Final CTA — Click to Edit"
            isFocused={isSecFocused(finalCta.id)}
            onClick={() => onSelectTarget({ kind: "section", sectionId: finalCta.id })}
          >
            <FinalCtaSection sectionData={finalCta} />
          </SelectableBlock>
        )}
      </div>
    );
  }

  if (slug === "services") {
    const showcaseSec = findSec("services_showcase");
    const finalCta = findSec("final_cta");
    const extras = extraSections(["services_showcase", "final_cta"]);

    const credentialsPanel = (
      <div className="bg-[#0D0D0D]/90 border border-[#C59B27]/30 p-6 rounded-3xl space-y-3">
        <div className="text-xs font-extrabold uppercase tracking-wider text-[#D4AF37]">
          Agency Credentials
        </div>
        <div className="flex justify-between text-xs border-b border-white/10 pb-2">
          <span className="text-neutral-300">Total Practice Areas</span>
          <span className="font-bold text-white">9 Specialized Disciplines</span>
        </div>
        <div className="flex justify-between text-xs border-b border-white/10 pb-2">
          <span className="text-neutral-300">Performance Standard</span>
          <span className="font-bold text-[#D4AF37]">99+ Lighthouse Score</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-neutral-300">Performance Guarantee</span>
          <span className="font-bold text-[#D4AF37]">99.99% Uptime &amp; SLA</span>
        </div>
      </div>
    );

    return (
      <div className="w-full bg-white">
        {renderGenericHero(credentialsPanel)}
        {extras.map((sec, i) => renderSectionWithWrapper(sec, `Custom #${i + 1}`))}
        {showcaseSec && showcaseSec.visible !== false && renderSectionWithWrapper(showcaseSec, "Section #1")}
        {finalCta && finalCta.visible !== false && (
          <SelectableBlock
            label="Section #2 · Final CTA — Click to Edit"
            isFocused={isSecFocused(finalCta.id)}
            onClick={() => onSelectTarget({ kind: "section", sectionId: finalCta.id })}
          >
            <FinalCtaSection sectionData={finalCta} />
          </SelectableBlock>
        )}
      </div>
    );
  }

  if (slug === "contact") {
    const phone = siteContext.settings["phone"] || "+971 52 440 5785";
    const email = siteContext.settings["email"] || "contact@birdhillstech.com";
    const address =
      siteContext.settings["address"] ||
      (isAe ? "Deira - Stone Building - Dubai, UAE" : "Global Digital Operations");

    return (
      <div className="w-full bg-white">
        {renderGenericHero()}
        {form.sections
          .filter((s) => s.visible !== false)
          .map((sec, i) => renderSectionWithWrapper(sec, `#${i + 1}`))}

        <section className="py-16 bg-[#FAF8F5]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 bg-white rounded-3xl border border-[#E4E7EC] p-6 space-y-4">
              <div className="text-lg font-extrabold text-[#080808]">Project Inquiry Form</div>
              <div className="grid grid-cols-2 gap-3">
                <div className="h-10 rounded-xl bg-[#FAF8F5] border border-[#E4E7EC]" />
                <div className="h-10 rounded-xl bg-[#FAF8F5] border border-[#E4E7EC]" />
              </div>
              <div className="h-24 rounded-xl bg-[#FAF8F5] border border-[#E4E7EC]" />
              <div className="inline-flex px-5 py-2.5 rounded-xl bg-[#080808] text-[#D4AF37] text-xs font-bold">
                Send Inquiry
              </div>
            </div>
            <div className="lg:col-span-5 space-y-4">
              <div className="p-6 rounded-3xl bg-white border border-emerald-200 space-y-2">
                <div className="flex items-center gap-2 font-bold text-[#080808]">
                  <MessageSquare size={18} className="text-[#25D366]" />
                  <span>Immediate WhatsApp Response</span>
                </div>
                <div className="text-xs text-[#667085]">{phone}</div>
              </div>
              <div className="p-6 rounded-3xl bg-white border border-[#E4E7EC] space-y-2 text-xs text-[#667085]">
                <div className="flex items-center gap-2 font-bold text-[#080808]">
                  <MapPin size={15} className="text-[#C59B27]" />
                  <span>{address}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone size={14} className="text-[#C59B27]" />
                  <span>{phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail size={14} className="text-[#C59B27]" />
                  <span>{email}</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="w-full bg-white">
      {slug === "campaign" ? (
        <SelectableBlock
          label="Campaign Hero Section — Click to Edit"
          isFocused={isHeroFocused}
          onClick={() => onSelectTarget({ kind: "hero" })}
        >
          <section className="py-16 px-6 bg-[#080808] text-white text-center relative overflow-hidden">
            {form.heroImage && (
              <img
                src={form.heroImage}
                alt={form.heroHeadline || form.title}
                className="absolute inset-0 w-full h-full object-cover opacity-20 grayscale"
              />
            )}
            <div className="relative z-10 max-w-3xl mx-auto space-y-5">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#C59B27]/15 border border-[#C59B27]/30 text-[#D4AF37] text-xs font-extrabold tracking-widest uppercase">
                <Zap size={13} />
                <span>{form.heroEyebrow}</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight">
                {form.heroHeadline || form.title}
              </h1>
              {form.heroSubcopy && (
                <p className="text-sm sm:text-base text-neutral-300">{form.heroSubcopy}</p>
              )}
              <div className="flex justify-center gap-3 pt-2">
                <span className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-extrabold text-[#080808] bg-gradient-to-r from-[#F3E7C4] via-[#D4AF37] to-[#C59B27]">
                  <MessageCircle size={14} />
                  <span>Chat on WhatsApp Now</span>
                </span>
                <span className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-bold text-white bg-white/10 border border-white/20">
                  <Calendar size={14} className="text-[#D4AF37]" />
                  <span>Build Custom Quote</span>
                </span>
              </div>
            </div>
          </section>
        </SelectableBlock>
      ) : (
        renderGenericHero()
      )}

      {form.sections
        .filter((s) => s.visible !== false)
        .map((sec, i) => renderSectionWithWrapper(sec, `#${i + 1}`))}

      {form.bodyHtml && form.bodyHtml.replace(/<[^>]+>/g, "").trim().length > 0 && (
        <SelectableBlock
          label="Body Content — Click to Edit"
          isFocused={focusedTarget.kind === "body"}
          onClick={() => onSelectTarget({ kind: "body" })}
        >
          <div
            className="p-8 prose prose-slate max-w-none"
            dangerouslySetInnerHTML={{ __html: form.bodyHtml }}
          />
        </SelectableBlock>
      )}
    </div>
  );
}

export default LivePageVisualCanvas;
