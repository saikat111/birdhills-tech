"use client";

import React, { useState } from "react";
import {
  LayoutTemplate,
  Columns2,
  LayoutGrid,
  BarChart3,
  Megaphone,
  Images,
  FileText,
  ArrowUp,
  ArrowDown,
  Copy,
  Trash2,
  Eye,
  EyeOff,
  ChevronDown,
  ChevronUp,
  Plus,
  Image as ImageIcon,
  Sparkles,
} from "lucide-react";
import type {
  VisualSectionBlock,
  VisualSectionType,
  VisualSectionCardItem,
  VisualSectionStatItem,
  ManagedImageBlock,
} from "@/lib/cms";
import MediaPickerModal from "./MediaPickerModal";
import WordPressVisualEditor from "./WordPressVisualEditor";

interface SectionVisualBuilderProps {
  sections: VisualSectionBlock[];
  onChange: (sections: VisualSectionBlock[]) => void;
  expandedSectionId: string | null;
  onExpandSection: (id: string | null) => void;
  onPreviewSection?: (id: string) => void;
}

const SECTION_CATALOG: {
  type: VisualSectionType;
  label: string;
  desc: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}[] = [
  {
    type: "split_feature",
    label: "Split Image + Copy",
    desc: "2-column visual showcase with heading, copy, CTA & image",
    icon: Columns2,
  },
  {
    type: "cards_grid",
    label: "Cards Grid",
    desc: "2-3 column cards with uploaded image, price, bullets & CTA",
    icon: LayoutGrid,
  },
  {
    type: "stats_bar",
    label: "KPI Metrics Bar",
    desc: "Bold gold numbers highlighting ROI, speed, or proof",
    icon: BarChart3,
  },
  {
    type: "cta_banner",
    label: "Conversion CTA",
    desc: "High-converting banner with optional background & WhatsApp",
    icon: Megaphone,
  },
  {
    type: "gallery_grid",
    label: "Visual Gallery",
    desc: "Multi-image showcase grid with captions & alt text",
    icon: Images,
  },
  {
    type: "rich_text",
    label: "WordPress Rich Block",
    desc: "Full visual text + inline uploaded image editor",
    icon: FileText,
  },
];

function uid(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}

export function createStarterSections(pageTitle: string): VisualSectionBlock[] {
  return [
    {
      id: uid("sec"),
      type: "split_feature",
      label: "Value Proposition Split",
      visible: true,
      theme: "cream",
      eyebrow: "CUSTOM VISUAL SECTION",
      headline: `${pageTitle || "Enterprise Growth"} Engineered for Speed & ROI`,
      subcopy:
        "Combine modern Next.js software architecture, high-intent performance marketing, and automated WhatsApp lead capture.",
      image: "/images/generated/hero_web_dev.jpg",
      imageAlt: pageTitle || "Enterprise software showcase",
      imagePosition: "right",
      ctaText: "Book Strategy Call",
      ctaLink: "/contact",
      showWhatsApp: true,
    },
    {
      id: uid("sec"),
      type: "cards_grid",
      label: "Key Deliverables Grid",
      visible: true,
      theme: "light",
      eyebrow: "WHAT YOU GET",
      headline: "Built for Measurable Commercial Growth",
      cards: [
        {
          id: uid("card"),
          badge: "01 · Engineering",
          title: "Custom Web & Software",
          subtitle: "Fast, scalable applications tailored to your operations and brand.",
          image: "/images/generated/service_web_development.jpg",
          price: "$1,250",
          billing: "custom scope",
          ctaText: "Explore Custom Software",
          link: "/services/web-development",
          bullets: ["Sub-0.8s LCP Speed", "100% Code Ownership"],
        },
        {
          id: uid("card"),
          badge: "02 · Acquisition",
          title: "Google Ads & Local SEO",
          subtitle: "Capture high-intent search leads and dominate regional maps.",
          image: "/images/generated/service_digital_marketing.jpg",
          price: "$760",
          billing: "/ month",
          ctaText: "Explore Marketing",
          link: "/services/digital-marketing",
          bullets: ["High-Intent Keywords", "Weekly Revenue Reporting"],
        },
        {
          id: uid("card"),
          badge: "03 · Automation",
          title: "AI WhatsApp Lead Desk",
          subtitle: "Instant automated qualification and CRM routing 24/7.",
          image: "/images/generated/service_ai_automation.jpg",
          price: "$950",
          billing: "turnkey setup",
          ctaText: "Explore AI Automation",
          link: "/services/ai-automation",
          bullets: ["24/7 WhatsApp Qualification", "CRM Webhook Sync"],
        },
      ],
    },
    {
      id: uid("sec"),
      type: "cta_banner",
      label: "WhatsApp Conversion Banner",
      visible: true,
      theme: "dark",
      eyebrow: "FAST PROJECT LAUNCH",
      headline: "Ready to Launch Your Custom Build?",
      subcopy: "Speak directly with our senior team for a clear timeline and proposal.",
      image: "/images/generated/hero_ai_automation.jpg",
      ctaText: "Request Proposal",
      ctaLink: "/contact",
      showWhatsApp: true,
    },
  ];
}

function createDefaultSection(type: VisualSectionType): VisualSectionBlock {
  switch (type) {
    case "split_feature":
      return {
        id: uid("sec"),
        type,
        label: "Split Image + Copy",
        visible: true,
        theme: "light",
        eyebrow: "FEATURE HIGHLIGHT",
        headline: "High-Impact Section Headline",
        subcopy: "Describe the key benefit or solution in clear, persuasive language.",
        image: "/images/generated/hero_web_dev.jpg",
        imageAlt: "Section visual showcase",
        imagePosition: "right",
        ctaText: "Get Started",
        ctaLink: "/contact",
        showWhatsApp: true,
      };
    case "cards_grid":
      return {
        id: uid("sec"),
        type,
        label: "Feature Cards Grid",
        visible: true,
        theme: "cream",
        eyebrow: "CORE CAPABILITIES",
        headline: "Why Businesses Choose Bird Hills Tech",
        subcopy: "Edit cards below and attach uploaded images directly to each card.",
        cards: [
          {
            id: uid("card"),
            badge: "Pillar 01",
            title: "Bespoke Engineering",
            subtitle: "Clean, high-speed web and portal architecture.",
            image: "/images/generated/service_web_development.jpg",
            price: "$1,250",
            billing: "custom scope",
            ctaText: "Explore Engineering",
            link: "/contact",
            bullets: ["Sub-0.8s Load Times", "Full Source Ownership"],
          },
          {
            id: uid("card"),
            badge: "Pillar 02",
            title: "ROI Marketing",
            subtitle: "Targeted campaigns focused on qualified WhatsApp and form leads.",
            image: "/images/generated/service_digital_marketing.jpg",
            price: "$760",
            billing: "/ month",
            ctaText: "Explore Marketing",
            link: "/campaign",
            bullets: ["Google Ads + Maps 3-Pack", "Conversion Tracking"],
          },
        ],
      };
    case "stats_bar":
      return {
        id: uid("sec"),
        type,
        label: "KPI Metrics Bar",
        visible: true,
        theme: "dark",
        eyebrow: "VERIFIED PERFORMANCE",
        headline: "Numbers Built Around Commercial Impact",
        stats: [
          { id: uid("st"), value: "0.7s", label: "Target Page Speed", note: "Next.js Edge SSR" },
          { id: uid("st"), value: "99.9%", label: "Uptime SLA", note: "Cloud Architecture" },
          { id: uid("st"), value: "24/7", label: "WhatsApp Lead Capture", note: "Instant Routing" },
          { id: uid("st"), value: "100%", label: "Source Ownership", note: "Zero Vendor Lock-in" },
        ],
      };
    case "cta_banner":
      return {
        id: uid("sec"),
        type,
        label: "Conversion CTA Banner",
        visible: true,
        theme: "dark",
        eyebrow: "DIRECT CONSULTATION",
        headline: "Scale Faster With Our Engineering & Growth Team",
        subcopy: "Get an actionable roadmap and quote tailored to your exact business goals.",
        image: "/images/generated/hero_ai_automation.jpg",
        ctaText: "Book a Strategy Call",
        ctaLink: "/contact",
        showWhatsApp: true,
      };
    case "gallery_grid":
      return {
        id: uid("sec"),
        type,
        label: "Visual Showcase Gallery",
        visible: true,
        theme: "light",
        eyebrow: "VISUAL SHOWCASE",
        headline: "Project & Infrastructure Visuals",
        images: [],
      };
    case "rich_text":
    default:
      return {
        id: uid("sec"),
        type: "rich_text",
        label: "WordPress Rich Text Section",
        visible: true,
        theme: "light",
        eyebrow: "DETAILED SECTION",
        headline: "Comprehensive Overview",
        bodyHtml:
          "<p>Write formatted paragraphs, bullet points, links, or click <strong>Add Media</strong> to insert uploaded images.</p>",
      };
  }
}

type SectionMediaTarget =
  | null
  | { sectionId: string; mode: "section_image" }
  | { sectionId: string; mode: "card_image"; cardId: string }
  | { sectionId: string; mode: "add_gallery" };

export function SectionVisualBuilder({
  sections,
  onChange,
  expandedSectionId,
  onExpandSection,
  onPreviewSection,
}: SectionVisualBuilderProps) {
  const [mediaTarget, setMediaTarget] = useState<SectionMediaTarget>(null);

  const addSection = (type: VisualSectionType) => {
    const newSec = createDefaultSection(type);
    onChange([...sections, newSec]);
    onExpandSection(newSec.id);
  };

  const updateSection = (id: string, patch: Partial<VisualSectionBlock>) => {
    onChange(sections.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  };

  const moveSection = (index: number, dir: -1 | 1) => {
    const targetIdx = index + dir;
    if (targetIdx < 0 || targetIdx >= sections.length) return;
    const copy = [...sections];
    const [moved] = copy.splice(index, 1);
    copy.splice(targetIdx, 0, moved);
    onChange(copy);
  };

  const duplicateSection = (index: number) => {
    const src = sections[index];
    const clone: VisualSectionBlock = {
      ...JSON.parse(JSON.stringify(src)),
      id: uid("sec"),
      sectionKey: undefined,
      label: `${src.label} (Copy)`,
    };
    const copy = [...sections];
    copy.splice(index + 1, 0, clone);
    onChange(copy);
    onExpandSection(clone.id);
  };

  const deleteSection = (id: string) => {
    onChange(sections.filter((s) => s.id !== id));
    if (expandedSectionId === id) {
      onExpandSection(null);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-[#E4E7EC] p-5 sm:p-6 shadow-2xs space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E4E7EC]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#080808] text-[#D4AF37] flex items-center justify-center">
            <LayoutTemplate size={16} />
          </div>
          <div>
            <h2 className="text-sm font-extrabold text-[#080808]">
              Section-by-Section Visual Page Builder
            </h2>
            <p className="text-[11px] text-slate-500">
              Every live section on this page is loaded below. Click any section to edit text, images, prices &amp; bullets, or switch to Live Visual Preview.
            </p>
          </div>
        </div>

        {sections.length === 0 && (
          <button
            type="button"
            onClick={() => {
              const starter = createStarterSections("Custom Growth");
              onChange(starter);
              onExpandSection(starter[0].id);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#080808] text-[#D4AF37] text-[11px] font-bold hover:opacity-90 cursor-pointer"
          >
            <Sparkles size={13} />
            <span>Load Starter Layout (3 Sections)</span>
          </button>
        )}
      </div>

      {/* Active Section Cards Stack */}
      {sections.length === 0 ? (
        <div className="rounded-xl border-2 border-dashed border-[#E4E7EC] bg-[#FAF8F5] p-6 text-center space-y-2">
          <p className="text-xs font-bold text-[#080808]">
            No visual sections added to this page yet
          </p>
          <p className="text-[11px] text-slate-500 max-w-md mx-auto">
            Click any block type below to insert modular sections section-by-section, or load a starter layout.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {sections.map((section, idx) => {
            const isExpanded = expandedSectionId === section.id;
            const meta = SECTION_CATALOG.find((c) => c.type === section.type);
            const IconComp = meta?.icon || LayoutTemplate;
            const thumbUrl =
              section.image || section.cards?.find((c) => Boolean(c.image))?.image;

            return (
              <div
                key={section.id}
                className={`rounded-2xl border transition-all overflow-hidden ${
                  isExpanded
                    ? "border-[#C59B27] shadow-md bg-white"
                    : "border-[#E4E7EC] bg-[#F8FAFC] hover:border-slate-300"
                } ${!section.visible ? "opacity-65" : ""}`}
              >
                {/* Section Header Bar */}
                <div className="px-4 py-3 flex flex-wrap items-center justify-between gap-2 bg-white border-b border-[#E4E7EC]/80">
                  <button
                    type="button"
                    onClick={() => onExpandSection(isExpanded ? null : section.id)}
                    className="flex items-center gap-2.5 text-left flex-1 min-w-[200px] cursor-pointer"
                  >
                    <span className="px-2 py-0.5 rounded-md bg-[#080808] text-[#D4AF37] text-[10px] font-black shrink-0">
                      #{idx + 1}
                    </span>
                    {thumbUrl ? (
                      <img
                        src={thumbUrl}
                        alt={section.label}
                        className="w-9 h-7 rounded object-cover border border-[#E4E7EC] shrink-0"
                      />
                    ) : (
                      <IconComp size={15} className="text-[#C59B27] shrink-0" />
                    )}
                    <div className="min-w-0">
                      <div className="text-xs font-extrabold text-[#080808] truncate">
                        {section.label || meta?.label || section.type}
                      </div>
                      <div className="text-[10px] text-slate-500 truncate">
                        {section.headline || meta?.label}
                        {!section.visible ? " · HIDDEN" : ""}
                      </div>
                    </div>
                  </button>

                  {/* Preview / Visibility / Reorder / Duplicate / Delete Controls */}
                  <div className="flex items-center gap-1">
                    {onPreviewSection && (
                      <button
                        type="button"
                        onClick={() => onPreviewSection(section.id)}
                        className="px-2 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-[10px] font-bold cursor-pointer mr-1"
                        title="Preview this exact live section"
                      >
                        Visual Preview
                      </button>
                    )}
                    <button
                      type="button"
                      title={section.visible ? "Hide section" : "Show section"}
                      onClick={() => updateSection(section.id, { visible: !section.visible })}
                      className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600 cursor-pointer"
                    >
                      {section.visible ? (
                        <Eye size={14} />
                      ) : (
                        <EyeOff size={14} className="text-amber-600" />
                      )}
                    </button>
                    <button
                      type="button"
                      title="Move up"
                      disabled={idx === 0}
                      onClick={() => moveSection(idx, -1)}
                      className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600 disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowUp size={14} />
                    </button>
                    <button
                      type="button"
                      title="Move down"
                      disabled={idx === sections.length - 1}
                      onClick={() => moveSection(idx, 1)}
                      className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600 disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowDown size={14} />
                    </button>
                    <button
                      type="button"
                      title="Duplicate section"
                      onClick={() => duplicateSection(idx)}
                      className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600 cursor-pointer"
                    >
                      <Copy size={14} />
                    </button>
                    <button
                      type="button"
                      title="Delete section"
                      onClick={() => deleteSection(section.id)}
                      className="p-1.5 rounded-lg hover:bg-rose-50 text-rose-500 cursor-pointer"
                    >
                      <Trash2 size={14} />
                    </button>
                    <button
                      type="button"
                      title={isExpanded ? "Collapse" : "Edit section"}
                      onClick={() => onExpandSection(isExpanded ? null : section.id)}
                      className="p-1.5 rounded-lg bg-[#FAF8F5] border border-[#E4E7EC] text-[#080808] ml-1 cursor-pointer"
                    >
                      {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                    </button>
                  </div>
                </div>

                {/* Expanded Inline Section Editor */}
                {isExpanded && (
                  <div className="p-4 sm:p-5 space-y-4 bg-white">
                    {/* Common Controls: Label & Color Theme */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pb-3 border-b border-slate-100">
                      <div className="sm:col-span-2">
                        <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">
                          Section Name (Internal Label)
                        </label>
                        <input
                          type="text"
                          value={section.label}
                          onChange={(e) => updateSection(section.id, { label: e.target.value })}
                          className="w-full px-3 py-1.5 rounded-lg border border-[#E4E7EC] text-xs font-bold"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">
                          Background Theme
                        </label>
                        <select
                          value={section.theme || "light"}
                          onChange={(e) =>
                            updateSection(section.id, {
                              theme: e.target.value as "light" | "dark" | "cream",
                            })
                          }
                          className="w-full px-3 py-1.5 rounded-lg border border-[#E4E7EC] text-xs font-semibold"
                        >
                          <option value="light">Clean White</option>
                          <option value="cream">Warm Cream (#FAF8F5)</option>
                          <option value="dark">Executive Dark Navy</option>
                        </select>
                      </div>
                    </div>

                    {/* Common Heading Fields */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 mb-1">
                          Eyebrow Tag
                        </label>
                        <input
                          type="text"
                          value={section.eyebrow || ""}
                          onChange={(e) => updateSection(section.id, { eyebrow: e.target.value })}
                          placeholder="e.g. OUR 3 CORE PRACTICE AREAS"
                          className="w-full px-3 py-1.5 rounded-lg border border-[#E4E7EC] text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 mb-1">
                          Section Heading
                        </label>
                        <input
                          type="text"
                          value={section.headline || ""}
                          onChange={(e) => updateSection(section.id, { headline: e.target.value })}
                          placeholder="Section H2 headline..."
                          className="w-full px-3 py-1.5 rounded-lg border border-[#E4E7EC] text-xs font-bold"
                        />
                      </div>
                    </div>

                    {(section.type !== "rich_text" || Boolean(section.comparisonRows)) && (
                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 mb-1">
                          Section Subtitle / Description
                        </label>
                        <textarea
                          rows={2}
                          value={section.subcopy || ""}
                          onChange={(e) => updateSection(section.id, { subcopy: e.target.value })}
                          placeholder="Supporting paragraph..."
                          className="w-full px-3 py-1.5 rounded-lg border border-[#E4E7EC] text-xs"
                        />
                      </div>
                    )}

                    {/* Split Feature Specific Controls */}
                    {section.type === "split_feature" && (
                      <div className="space-y-3 pt-2 border-t border-slate-100">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-start">
                          <div className="space-y-2">
                            <label className="block text-[11px] font-bold text-slate-700">
                              Section Image (Uploads to Supabase)
                            </label>
                            <div className="aspect-[16/9] rounded-xl overflow-hidden bg-[#0D0D0D] border border-[#E4E7EC]">
                              {section.image ? (
                                <img
                                  src={section.image}
                                  alt={section.imageAlt || section.label}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center text-[11px] text-neutral-400">
                                  No image selected
                                </div>
                              )}
                            </div>
                            <div className="flex gap-2">
                              <button
                                type="button"
                                onClick={() =>
                                  setMediaTarget({ sectionId: section.id, mode: "section_image" })
                                }
                                className="flex-1 py-2 px-3 rounded-lg bg-[#FAF8F5] hover:bg-[#C59B27]/15 border border-[#C59B27]/40 text-xs font-bold text-[#080808] flex items-center justify-center gap-1.5 cursor-pointer"
                              >
                                <ImageIcon size={13} className="text-[#C59B27]" />
                                <span>Upload / Pick Image</span>
                              </button>
                              <select
                                value={section.imagePosition || "right"}
                                onChange={(e) =>
                                  updateSection(section.id, {
                                    imagePosition: e.target.value as "left" | "right",
                                  })
                                }
                                className="px-2.5 py-2 rounded-lg border border-[#E4E7EC] text-xs font-bold"
                              >
                                <option value="right">Image Right</option>
                                <option value="left">Image Left</option>
                              </select>
                            </div>
                          </div>

                          <div className="space-y-2.5">
                            <div>
                              <label className="block text-[11px] font-bold text-slate-700 mb-1">
                                Image SEO Alt Text
                              </label>
                              <input
                                type="text"
                                value={section.imageAlt || ""}
                                onChange={(e) =>
                                  updateSection(section.id, { imageAlt: e.target.value })
                                }
                                className="w-full px-3 py-1.5 rounded-lg border border-[#E4E7EC] text-xs"
                              />
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                              <div>
                                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                                  Button Label
                                </label>
                                <input
                                  type="text"
                                  value={section.ctaText || ""}
                                  onChange={(e) =>
                                    updateSection(section.id, { ctaText: e.target.value })
                                  }
                                  placeholder="Book a Call"
                                  className="w-full px-3 py-1.5 rounded-lg border border-[#E4E7EC] text-xs"
                                />
                              </div>
                              <div>
                                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                                  Button Link
                                </label>
                                <input
                                  type="text"
                                  value={section.ctaLink || ""}
                                  onChange={(e) =>
                                    updateSection(section.id, { ctaLink: e.target.value })
                                  }
                                  placeholder="/contact"
                                  className="w-full px-3 py-1.5 rounded-lg border border-[#E4E7EC] text-xs font-mono"
                                />
                              </div>
                            </div>
                            <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 pt-1 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={Boolean(section.showWhatsApp)}
                                onChange={(e) =>
                                  updateSection(section.id, { showWhatsApp: e.target.checked })
                                }
                                className="rounded accent-[#C59B27]"
                              />
                              <span>Include Direct WhatsApp Lead Button</span>
                            </label>
                          </div>
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold text-slate-700 mb-1">
                            Optional Rich Bullet Points / Body Copy
                          </label>
                          <WordPressVisualEditor
                            value={section.bodyHtml || ""}
                            onChange={(html) => updateSection(section.id, { bodyHtml: html })}
                            minHeight="160px"
                          />
                        </div>
                      </div>
                    )}

                    {/* Cards Grid Controls (incl. Core Pillars Pricing, Bullets, CTA) */}
                    {section.type === "cards_grid" && (
                      <div className="space-y-4 pt-2 border-t border-slate-100">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-extrabold text-[#080808]">
                            Cards ({(section.cards || []).length})
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              const nextCard: VisualSectionCardItem = {
                                id: uid("card"),
                                badge: "Feature",
                                title: "New Card Title",
                                subtitle: "Short explanation of this offer or capability.",
                                price: "$950",
                                billing: "custom scope",
                                ctaText: "Explore Details",
                                link: "/contact",
                                bullets: ["High-speed Next.js delivery", "Direct expert support"],
                              };
                              updateSection(section.id, {
                                cards: [...(section.cards || []), nextCard],
                              });
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FAF8F5] border border-[#C59B27]/40 text-[11px] font-bold cursor-pointer"
                          >
                            <Plus size={12} className="text-[#C59B27]" />
                            <span>Add Card</span>
                          </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {(section.cards || []).map((card, cIdx) => (
                            <div
                              key={card.id}
                              className="p-3 rounded-xl border border-[#E4E7EC] bg-[#F8FAFC] space-y-2"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-[10px] font-extrabold text-[#C59B27]">
                                  CARD #{cIdx + 1}
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateSection(section.id, {
                                      cards: (section.cards || []).filter((c) => c.id !== card.id),
                                    })
                                  }
                                  className="text-[11px] text-rose-500 hover:underline cursor-pointer"
                                >
                                  Remove
                                </button>
                              </div>

                              {card.image && (
                                <img
                                  src={card.image}
                                  alt={card.title}
                                  className="w-full h-24 object-cover rounded-lg border border-[#E4E7EC]"
                                />
                              )}

                              <button
                                type="button"
                                onClick={() =>
                                  setMediaTarget({
                                    sectionId: section.id,
                                    mode: "card_image",
                                    cardId: card.id,
                                  })
                                }
                                className="w-full py-1.5 px-2.5 rounded-lg bg-white border border-[#C59B27]/40 text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer"
                              >
                                <ImageIcon size={12} className="text-[#C59B27]" />
                                <span>
                                  {card.image ? "Change Card Image" : "Upload / Add Card Image"}
                                </span>
                              </button>

                              <div className="grid grid-cols-2 gap-2">
                                <input
                                  type="text"
                                  value={card.badge || ""}
                                  onChange={(e) => {
                                    const updated = (section.cards || []).map((c) =>
                                      c.id === card.id ? { ...c, badge: e.target.value } : c
                                    );
                                    updateSection(section.id, { cards: updated });
                                  }}
                                  placeholder="Badge"
                                  className="px-2 py-1 rounded border border-[#E4E7EC] bg-white text-[11px]"
                                />
                                <input
                                  type="text"
                                  value={card.link || ""}
                                  onChange={(e) => {
                                    const updated = (section.cards || []).map((c) =>
                                      c.id === card.id ? { ...c, link: e.target.value } : c
                                    );
                                    updateSection(section.id, { cards: updated });
                                  }}
                                  placeholder="/contact"
                                  className="px-2 py-1 rounded border border-[#E4E7EC] bg-white text-[11px] font-mono"
                                />
                              </div>

                              <input
                                type="text"
                                value={card.title}
                                onChange={(e) => {
                                  const updated = (section.cards || []).map((c) =>
                                    c.id === card.id ? { ...c, title: e.target.value } : c
                                  );
                                  updateSection(section.id, { cards: updated });
                                }}
                                placeholder="Card title..."
                                className="w-full px-2.5 py-1.5 rounded border border-[#E4E7EC] bg-white text-xs font-bold"
                              />
                              <textarea
                                rows={2}
                                value={card.subtitle || ""}
                                onChange={(e) => {
                                  const updated = (section.cards || []).map((c) =>
                                    c.id === card.id ? { ...c, subtitle: e.target.value } : c
                                  );
                                  updateSection(section.id, { cards: updated });
                                }}
                                placeholder="Card description..."
                                className="w-full px-2.5 py-1.5 rounded border border-[#E4E7EC] bg-white text-[11px]"
                              />

                              <div className="grid grid-cols-2 gap-2">
                                <input
                                  type="text"
                                  value={card.price || ""}
                                  onChange={(e) => {
                                    const updated = (section.cards || []).map((c) =>
                                      c.id === card.id ? { ...c, price: e.target.value } : c
                                    );
                                    updateSection(section.id, { cards: updated });
                                  }}
                                  placeholder="Price (e.g. $1,250)"
                                  className="px-2 py-1 rounded border border-[#E4E7EC] bg-white text-[11px] font-bold"
                                />
                                <input
                                  type="text"
                                  value={card.billing || ""}
                                  onChange={(e) => {
                                    const updated = (section.cards || []).map((c) =>
                                      c.id === card.id ? { ...c, billing: e.target.value } : c
                                    );
                                    updateSection(section.id, { cards: updated });
                                  }}
                                  placeholder="Billing (/ month)"
                                  className="px-2 py-1 rounded border border-[#E4E7EC] bg-white text-[11px]"
                                />
                              </div>

                              <input
                                type="text"
                                value={card.ctaText || ""}
                                onChange={(e) => {
                                  const updated = (section.cards || []).map((c) =>
                                    c.id === card.id ? { ...c, ctaText: e.target.value } : c
                                  );
                                  updateSection(section.id, { cards: updated });
                                }}
                                placeholder="Button label (e.g. Explore Custom Software)"
                                className="w-full px-2 py-1 rounded border border-[#E4E7EC] bg-white text-[11px]"
                              />

                              <div>
                                <label className="block text-[10px] font-bold text-slate-500 mb-0.5">
                                  Checklist Bullets (1 item per line)
                                </label>
                                <textarea
                                  rows={3}
                                  value={(card.bullets || []).join("\n")}
                                  onChange={(e) => {
                                    const bullets = e.target.value
                                      .split("\n")
                                      .map((line) => line.trim())
                                      .filter(Boolean);
                                    const updated = (section.cards || []).map((c) =>
                                      c.id === card.id ? { ...c, bullets } : c
                                    );
                                    updateSection(section.id, { cards: updated });
                                  }}
                                  placeholder="Bullet 1&#10;Bullet 2&#10;Bullet 3"
                                  className="w-full px-2 py-1 rounded border border-[#E4E7EC] bg-white text-[11px]"
                                />
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Child Company / BirdHost Sub-Banner inside Core Pillars */}
                        {(section.sectionKey === "core_pillars" || Boolean(section.bannerTitle)) && (
                          <div className="p-3.5 rounded-xl bg-[#080808] text-white space-y-2.5 border border-[#C59B27]/30">
                            <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#D4AF37]">
                              Bottom Child-Company Banner (BirdHost.cloud)
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              <input
                                type="text"
                                value={section.bannerEyebrow || ""}
                                onChange={(e) =>
                                  updateSection(section.id, { bannerEyebrow: e.target.value })
                                }
                                placeholder="Banner Eyebrow"
                                className="px-2.5 py-1.5 rounded bg-white/10 border border-white/15 text-xs text-white"
                              />
                              <input
                                type="text"
                                value={section.bannerCtaText || ""}
                                onChange={(e) =>
                                  updateSection(section.id, { bannerCtaText: e.target.value })
                                }
                                placeholder="Banner Button Text"
                                className="px-2.5 py-1.5 rounded bg-white/10 border border-white/15 text-xs text-white"
                              />
                            </div>
                            <input
                              type="text"
                              value={section.bannerTitle || ""}
                              onChange={(e) =>
                                updateSection(section.id, { bannerTitle: e.target.value })
                              }
                              placeholder="Banner Heading"
                              className="w-full px-2.5 py-1.5 rounded bg-white/10 border border-white/15 text-xs font-bold text-white"
                            />
                            <textarea
                              rows={2}
                              value={section.bannerCopy || ""}
                              onChange={(e) =>
                                updateSection(section.id, { bannerCopy: e.target.value })
                              }
                              placeholder="Banner description..."
                              className="w-full px-2.5 py-1.5 rounded bg-white/10 border border-white/15 text-[11px] text-slate-200"
                            />
                            <input
                              type="text"
                              value={section.bannerCtaLink || ""}
                              onChange={(e) =>
                                updateSection(section.id, { bannerCtaLink: e.target.value })
                              }
                              placeholder="https://birdhost.cloud/"
                              className="w-full px-2.5 py-1.5 rounded bg-white/10 border border-white/15 text-xs font-mono text-[#D4AF37]"
                            />
                          </div>
                        )}
                      </div>
                    )}

                    {/* Comparison Matrix Rows Editor */}
                    {Boolean(section.comparisonRows) && (
                      <div className="space-y-3 pt-2 border-t border-slate-100">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-extrabold text-[#080808]">
                            Comparison Matrix Rows ({(section.comparisonRows || []).length})
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateSection(section.id, {
                                comparisonRows: [
                                  ...(section.comparisonRows || []),
                                  {
                                    id: uid("cmp"),
                                    criterion: "New Comparison Criterion",
                                    traditional: "Typical slow agency approach.",
                                    birdhills: "Bird Hills Tech verified standard.",
                                  },
                                ],
                              })
                            }
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FAF8F5] border border-[#C59B27]/40 text-[11px] font-bold cursor-pointer"
                          >
                            <Plus size={12} className="text-[#C59B27]" />
                            <span>Add Row</span>
                          </button>
                        </div>
                        <div className="space-y-2">
                          {(section.comparisonRows || []).map((row) => (
                            <div
                              key={row.id}
                              className="p-3 rounded-xl border border-[#E4E7EC] bg-[#F8FAFC] space-y-2"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <input
                                  type="text"
                                  value={row.criterion}
                                  onChange={(e) =>
                                    updateSection(section.id, {
                                      comparisonRows: (section.comparisonRows || []).map((r) =>
                                        r.id === row.id ? { ...r, criterion: e.target.value } : r
                                      ),
                                    })
                                  }
                                  className="flex-1 px-2.5 py-1 rounded border border-[#E4E7EC] bg-white text-xs font-bold"
                                />
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateSection(section.id, {
                                      comparisonRows: (section.comparisonRows || []).filter(
                                        (r) => r.id !== row.id
                                      ),
                                    })
                                  }
                                  className="p-1 text-rose-500 cursor-pointer"
                                >
                                  <Trash2 size={13} />
                                </button>
                              </div>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                <textarea
                                  rows={2}
                                  value={row.traditional}
                                  onChange={(e) =>
                                    updateSection(section.id, {
                                      comparisonRows: (section.comparisonRows || []).map((r) =>
                                        r.id === row.id ? { ...r, traditional: e.target.value } : r
                                      ),
                                    })
                                  }
                                  placeholder="Traditional Agencies..."
                                  className="px-2 py-1 rounded border border-rose-200 bg-white text-[11px]"
                                />
                                <textarea
                                  rows={2}
                                  value={row.birdhills}
                                  onChange={(e) =>
                                    updateSection(section.id, {
                                      comparisonRows: (section.comparisonRows || []).map((r) =>
                                        r.id === row.id ? { ...r, birdhills: e.target.value } : r
                                      ),
                                    })
                                  }
                                  placeholder="Bird Hills Standard..."
                                  className="px-2 py-1 rounded border border-emerald-200 bg-white text-[11px]"
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Stats Bar Controls */}
                    {section.type === "stats_bar" && (
                      <div className="space-y-3 pt-2 border-t border-slate-100">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-extrabold text-[#080808]">
                            KPI Metrics ({(section.stats || []).length})
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              const nextStat: VisualSectionStatItem = {
                                id: uid("st"),
                                value: "3x",
                                label: "Conversion Lift",
                                note: "Verified ROI",
                              };
                              updateSection(section.id, {
                                stats: [...(section.stats || []), nextStat],
                              });
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FAF8F5] border border-[#C59B27]/40 text-[11px] font-bold cursor-pointer"
                          >
                            <Plus size={12} className="text-[#C59B27]" />
                            <span>Add Metric</span>
                          </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {(section.stats || []).map((st) => (
                            <div
                              key={st.id}
                              className="p-2.5 rounded-xl border border-[#E4E7EC] bg-[#F8FAFC] space-y-1.5"
                            >
                              <div className="flex items-center gap-1.5">
                                <input
                                  type="text"
                                  value={st.value}
                                  onChange={(e) =>
                                    updateSection(section.id, {
                                      stats: (section.stats || []).map((x) =>
                                        x.id === st.id ? { ...x, value: e.target.value } : x
                                      ),
                                    })
                                  }
                                  placeholder="99.9%"
                                  className="w-24 px-2 py-1 rounded border border-[#E4E7EC] bg-white text-xs font-black text-[#C59B27]"
                                />
                                <input
                                  type="text"
                                  value={st.label}
                                  onChange={(e) =>
                                    updateSection(section.id, {
                                      stats: (section.stats || []).map((x) =>
                                        x.id === st.id ? { ...x, label: e.target.value } : x
                                      ),
                                    })
                                  }
                                  placeholder="Metric label"
                                  className="flex-1 px-2 py-1 rounded border border-[#E4E7EC] bg-white text-xs font-bold"
                                />
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateSection(section.id, {
                                      stats: (section.stats || []).filter((x) => x.id !== st.id),
                                    })
                                  }
                                  className="p-1 text-rose-500 cursor-pointer"
                                >
                                  <Trash2 size={13} />
                                </button>
                              </div>
                              <input
                                type="text"
                                value={st.note || ""}
                                onChange={(e) =>
                                  updateSection(section.id, {
                                    stats: (section.stats || []).map((x) =>
                                      x.id === st.id ? { ...x, note: e.target.value } : x
                                    ),
                                  })
                                }
                                placeholder="Short note"
                                className="w-full px-2 py-1 rounded border border-[#E4E7EC] bg-white text-[11px]"
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* CTA Banner Controls */}
                    {section.type === "cta_banner" && (
                      <div className="space-y-3 pt-2 border-t border-slate-100">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[11px] font-bold text-slate-700 mb-1">
                              Primary Button Label
                            </label>
                            <input
                              type="text"
                              value={section.ctaText || ""}
                              onChange={(e) =>
                                updateSection(section.id, { ctaText: e.target.value })
                              }
                              className="w-full px-3 py-1.5 rounded-lg border border-[#E4E7EC] text-xs"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-bold text-slate-700 mb-1">
                              Primary Button URL
                            </label>
                            <input
                              type="text"
                              value={section.ctaLink || ""}
                              onChange={(e) =>
                                updateSection(section.id, { ctaLink: e.target.value })
                              }
                              className="w-full px-3 py-1.5 rounded-lg border border-[#E4E7EC] text-xs font-mono"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-bold text-slate-700 mb-1">
                              Secondary Button Label (Optional)
                            </label>
                            <input
                              type="text"
                              value={section.bannerCtaText || ""}
                              onChange={(e) =>
                                updateSection(section.id, { bannerCtaText: e.target.value })
                              }
                              placeholder="Book a Meeting / BirdHost"
                              className="w-full px-3 py-1.5 rounded-lg border border-[#E4E7EC] text-xs"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-bold text-slate-700 mb-1">
                              Secondary Button URL
                            </label>
                            <input
                              type="text"
                              value={section.bannerCtaLink || ""}
                              onChange={(e) =>
                                updateSection(section.id, { bannerCtaLink: e.target.value })
                              }
                              className="w-full px-3 py-1.5 rounded-lg border border-[#E4E7EC] text-xs font-mono"
                            />
                          </div>
                        </div>
                        {section.image && (
                          <img
                            src={section.image}
                            alt={section.headline || "Banner"}
                            className="w-full max-h-36 object-cover rounded-xl border border-[#E4E7EC]"
                          />
                        )}
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              setMediaTarget({ sectionId: section.id, mode: "section_image" })
                            }
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FAF8F5] border border-[#C59B27]/40 text-xs font-bold cursor-pointer"
                          >
                            <ImageIcon size={13} className="text-[#C59B27]" />
                            <span>
                              {section.image ? "Change Banner Image" : "Upload / Pick Banner Image"}
                            </span>
                          </button>
                          <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={section.showWhatsApp !== false}
                              onChange={(e) =>
                                updateSection(section.id, { showWhatsApp: e.target.checked })
                              }
                              className="rounded accent-[#C59B27]"
                            />
                            <span>Show Direct WhatsApp Quote Button</span>
                          </label>
                        </div>
                      </div>
                    )}

                    {/* Gallery Grid Controls */}
                    {section.type === "gallery_grid" && (
                      <div className="space-y-3 pt-2 border-t border-slate-100">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-extrabold text-[#080808]">
                            Gallery Images ({(section.images || []).length})
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setMediaTarget({ sectionId: section.id, mode: "add_gallery" })
                            }
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FAF8F5] border border-[#C59B27]/40 text-[11px] font-bold cursor-pointer"
                          >
                            <Plus size={12} className="text-[#C59B27]" />
                            <span>Upload / Pick Image</span>
                          </button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {(section.images || []).map((img) => (
                            <div
                              key={img.id}
                              className="p-2.5 rounded-xl border border-[#E4E7EC] bg-[#F8FAFC] flex gap-2.5 items-start"
                            >
                              <img
                                src={img.url}
                                alt={img.alt}
                                className="w-16 h-14 object-cover rounded-lg shrink-0"
                              />
                              <div className="flex-1 min-w-0 space-y-1">
                                <input
                                  type="text"
                                  value={img.label}
                                  onChange={(e) =>
                                    updateSection(section.id, {
                                      images: (section.images || []).map((x) =>
                                        x.id === img.id ? { ...x, label: e.target.value } : x
                                      ),
                                    })
                                  }
                                  placeholder="Title"
                                  className="w-full px-2 py-0.5 rounded border border-[#E4E7EC] bg-white text-xs font-bold"
                                />
                                <input
                                  type="text"
                                  value={img.caption || ""}
                                  onChange={(e) =>
                                    updateSection(section.id, {
                                      images: (section.images || []).map((x) =>
                                        x.id === img.id ? { ...x, caption: e.target.value } : x
                                      ),
                                    })
                                  }
                                  placeholder="Caption"
                                  className="w-full px-2 py-0.5 rounded border border-[#E4E7EC] bg-white text-[11px]"
                                />
                              </div>
                              <button
                                type="button"
                                onClick={() =>
                                  updateSection(section.id, {
                                    images: (section.images || []).filter((x) => x.id !== img.id),
                                  })
                                }
                                className="p-1 text-rose-500 cursor-pointer"
                              >
                                <Trash2 size={13} />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Rich Text Block (when not Comparison Matrix) */}
                    {section.type === "rich_text" && !section.comparisonRows && (
                      <div className="pt-2 border-t border-slate-100">
                        <WordPressVisualEditor
                          value={section.bodyHtml || ""}
                          onChange={(html) => updateSection(section.id, { bodyHtml: html })}
                          minHeight="240px"
                        />
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* WordPress Gutenberg Block Inserter Palette */}
      <div className="pt-2 border-t border-slate-100 space-y-2.5">
        <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
          + Add Visual Block Section
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {SECTION_CATALOG.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.type}
                type="button"
                onClick={() => addSection(item.type)}
                className="p-2.5 rounded-xl border border-[#E4E7EC] hover:border-[#C59B27] hover:bg-[#FAF8F5] text-left transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#080808] group-hover:text-[#9A7418]">
                  <Icon size={14} className="text-[#C59B27]" />
                  <span>{item.label}</span>
                </div>
                <div className="text-[10px] text-slate-500 line-clamp-1 mt-0.5">{item.desc}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Media Picker Modal for Section Images */}
      <MediaPickerModal
        isOpen={mediaTarget !== null}
        onClose={() => setMediaTarget(null)}
        onSelect={({ url, alt, caption }) => {
          if (!mediaTarget) return;
          const targetSec = sections.find((s) => s.id === mediaTarget.sectionId);
          if (!targetSec) return;

          if (mediaTarget.mode === "section_image") {
            updateSection(targetSec.id, { image: url, imageAlt: alt || targetSec.headline });
          } else if (mediaTarget.mode === "card_image") {
            updateSection(targetSec.id, {
              cards: (targetSec.cards || []).map((c) =>
                c.id === mediaTarget.cardId ? { ...c, image: url } : c
              ),
            });
          } else if (mediaTarget.mode === "add_gallery") {
            const nextImg: ManagedImageBlock = {
              id: uid("img"),
              label: caption || alt || "Showcase Asset",
              url,
              alt: alt || "Visual image",
              caption,
            };
            updateSection(targetSec.id, {
              images: [...(targetSec.images || []), nextImg],
            });
          }
          setMediaTarget(null);
        }}
        title="Upload or Select Section Visual"
        buttonLabel="Apply to Section"
      />
    </div>
  );
}

export default SectionVisualBuilder;
