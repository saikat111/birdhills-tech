"use client";

import React, { useState, useMemo } from "react";
import {
  FileText,
  Save,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Plus,
  Trash2,
  Globe,
  Sparkles,
  Search,
  Image as ImageIcon,
  Monitor,
  Smartphone,
  HelpCircle,
  RotateCcw,
  Check,
  X,
  Share2,
  Sliders,
  Eye,
  LayoutTemplate,
} from "lucide-react";
import type {
  PageRegistryEntry,
  ManagedFaqItem,
  ManagedImageBlock,
  VisualSectionBlock,
  SiteRegion,
} from "@/lib/cms";
import WordPressVisualEditor from "./WordPressVisualEditor";
import MediaPickerModal from "./MediaPickerModal";
import SectionVisualBuilder, { createStarterSections } from "./SectionVisualBuilder";
import { VisualSectionsRenderer } from "@/components/common/CmsRichContent";
import { getDefaultPageSections } from "@/lib/defaultSections";
import CorePillarsHome from "@/components/home/CorePillarsHome";
import CampaignPromoBanner from "@/components/home/CampaignPromoBanner";
import { ComparisonMatrixSection } from "@/components/home/ComparisonMatrixSection";
import FinalCtaSection from "@/components/home/FinalCtaSection";

interface DbPageRecord {
  id: string;
  slug: string;
  title: string;
  contentJson: string;
  seoTitle?: string | null;
  seoDescription?: string | null;
  updatedAt: string | Date;
}

interface ContentClientProps {
  initialPages: DbPageRecord[];
  registryPages: PageRegistryEntry[];
  defaultRegion: SiteRegion;
  initialEditSlug?: string;
}

interface EditorFormState {
  title: string;
  status: "published" | "draft";
  isCustomPage: boolean;
  heroEyebrow: string;
  heroHeadline: string;
  heroSubcopy: string;
  heroImage: string;
  secondaryImage: string;
  bodyHtml: string;
  ctaText: string;
  ctaLink: string;
  sections: VisualSectionBlock[];
  galleryImages: ManagedImageBlock[];
  faqs: ManagedFaqItem[];
  seoTitle: string;
  seoDescription: string;
  focusKeyword: string;
  keywords: string;
  canonicalUrl: string;
  robots: "index, follow" | "noindex, follow" | "noindex, nofollow";
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
}

function buildInitialForm(
  cleanSlug: string,
  siteScope: SiteRegion,
  dbRecords: DbPageRecord[],
  registryPages: PageRegistryEntry[]
): EditorFormState {
  const scopedKey = `${siteScope}:${cleanSlug}`;
  const dbMatch =
    dbRecords.find((p) => p.slug === scopedKey) || dbRecords.find((p) => p.slug === cleanSlug);
  const reg = registryPages.find((r) => r.slug === cleanSlug);

  let parsed: Record<string, any> = {};
  if (dbMatch?.contentJson) {
    try {
      parsed = JSON.parse(dbMatch.contentJson);
    } catch {
      parsed = {};
    }
  }

  return {
    title: dbMatch?.title || reg?.title || cleanSlug.replace(/^page:/, "").replace(/-/g, " "),
    status: parsed.status === "draft" ? "draft" : "published",
    isCustomPage: Boolean(parsed.isCustomPage) || cleanSlug.startsWith("page:"),
    heroEyebrow: parsed.heroEyebrow || "",
    heroHeadline: parsed.heroHeadline || reg?.defaultHeadline || "",
    heroSubcopy: parsed.heroSubcopy || "",
    heroImage: parsed.heroImage || reg?.defaultHeroImage || "",
    secondaryImage: parsed.secondaryImage || "",
    bodyHtml: parsed.bodyHtml || "",
    ctaText: parsed.ctaText || "",
    ctaLink: parsed.ctaLink || "",
    sections:
      Array.isArray(parsed.sections) && parsed.sections.length > 0
        ? parsed.sections
        : !cleanSlug.startsWith("page:")
        ? getDefaultPageSections(cleanSlug, siteScope, reg)
        : [],
    galleryImages: Array.isArray(parsed.galleryImages) ? parsed.galleryImages : [],
    faqs: Array.isArray(parsed.faqs) ? parsed.faqs : [],
    seoTitle: dbMatch?.seoTitle || parsed.seoTitle || reg?.defaultSeoTitle || "",
    seoDescription:
      dbMatch?.seoDescription || parsed.seoDescription || reg?.defaultSeoDescription || "",
    focusKeyword: parsed.focusKeyword || "",
    keywords: parsed.keywords || "",
    canonicalUrl: parsed.canonicalUrl || "",
    robots: parsed.robots || "index, follow",
    ogTitle: parsed.ogTitle || "",
    ogDescription: parsed.ogDescription || "",
    ogImage: parsed.ogImage || "",
  };
}

export function ContentClient({
  initialPages,
  registryPages,
  defaultRegion,
  initialEditSlug,
}: ContentClientProps) {
  const [dbRecords, setDbRecords] = useState<DbPageRecord[]>(initialPages);
  const [siteScope, setSiteScope] = useState<SiteRegion>(defaultRegion);
  const [saveTarget, setSaveTarget] = useState<"current" | "both">("current");
  const [groupFilter, setGroupFilter] = useState<
    "All" | "Core Pages" | "Services" | "Sub-Services" | "Custom Pages"
  >("All");
  const [searchQuery, setSearchQuery] = useState("");

  const normalizedInitial =
    initialEditSlug?.replace(/^\/+/, "") || "homepage";

  const [activeSlug, setActiveSlug] = useState<string>(normalizedInitial);
  const [form, setForm] = useState<EditorFormState>(() =>
    buildInitialForm(normalizedInitial, defaultRegion, initialPages, registryPages)
  );

  const [isSaving, setIsSaving] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [serpMode, setSerpMode] = useState<"desktop" | "mobile">("desktop");
  const [workspaceMode, setWorkspaceMode] = useState<"builder" | "preview">("builder");
  const [previewViewport, setPreviewViewport] = useState<"desktop" | "mobile">("desktop");
  const [expandedSectionId, setExpandedSectionId] = useState<string | null>(null);

  // New Custom Page Modal
  const [isNewPageOpen, setIsNewPageOpen] = useState(false);
  const [newPageTitle, setNewPageTitle] = useState("");
  const [newPageSlug, setNewPageSlug] = useState("");

  // Media Picker target
  const [mediaTarget, setMediaTarget] = useState<
    null | "heroImage" | "secondaryImage" | "ogImage" | "newGallery"
  >(null);

  // Build combined page list (Registry + Custom Pages saved in DB)
  const customPagesList = useMemo(() => {
    const map = new Map<string, PageRegistryEntry>();
    dbRecords.forEach((rec) => {
      const clean = rec.slug.replace(/^(ae:|global:)/, "");
      if (clean.startsWith("page:") && !map.has(clean)) {
        const publicSlug = clean.replace(/^page:/, "");
        map.set(clean, {
          slug: clean,
          publicPath: `/${publicSlug}`,
          title: rec.title,
          group: "Custom Pages" as any,
        });
      }
    });
    return Array.from(map.values());
  }, [dbRecords]);

  const allPages = useMemo(() => {
    return [...customPagesList, ...registryPages];
  }, [customPagesList, registryPages]);

  const filteredPages = useMemo(() => {
    return allPages.filter((p) => {
      const matchesGroup =
        groupFilter === "All" ||
        (groupFilter === "Custom Pages" ? (p.group as string) === "Custom Pages" : p.group === groupFilter);
      const matchesSearch =
        !searchQuery.trim() ||
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.publicPath.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesGroup && matchesSearch;
    });
  }, [allPages, groupFilter, searchQuery]);

  const selectPage = (slug: string, nextScope: SiteRegion = siteScope) => {
    setActiveSlug(slug);
    setForm(buildInitialForm(slug, nextScope, dbRecords, allPages));
    setSuccessMessage(null);
    setErrorMessage(null);
  };

  const handleScopeSwitch = (nextScope: SiteRegion) => {
    setSiteScope(nextScope);
    setForm(buildInitialForm(activeSlug, nextScope, dbRecords, allPages));
  };

  const handleCopyOtherSite = () => {
    const other: SiteRegion = siteScope === "ae" ? "global" : "ae";
    const otherForm = buildInitialForm(activeSlug, other, dbRecords, allPages);
    setForm(otherForm);
    setSuccessMessage(
      `Loaded content from ${other === "ae" ? "UAE" : "Global"} into editor. Click Publish/Save to commit.`
    );
  };

  const handleCreateCustomPage = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = newPageSlug
      .trim()
      .toLowerCase()
      .replace(/^\/+|\/+$/g, "")
      .replace(/[^a-z0-9-]+/g, "-");
    if (!newPageTitle.trim() || !clean) return;

    const fullSlug = `page:${clean}`;
    const starterSections = createStarterSections(newPageTitle.trim());
    setIsNewPageOpen(false);
    setActiveSlug(fullSlug);
    setExpandedSectionId(starterSections[0]?.id || null);
    setForm({
      ...buildInitialForm(fullSlug, siteScope, dbRecords, allPages),
      title: newPageTitle.trim(),
      isCustomPage: true,
      heroHeadline: newPageTitle.trim(),
      seoTitle: `${newPageTitle.trim()} | Bird Hills Tech`,
      sections: starterSections,
      bodyHtml: "",
    });
    setNewPageTitle("");
    setNewPageSlug("");
  };

  const handleSave = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsSaving(true);
    setSuccessMessage(null);
    setErrorMessage(null);

    const payloadData = {
      status: form.status,
      isCustomPage: form.isCustomPage || activeSlug.startsWith("page:"),
      heroEyebrow: form.heroEyebrow,
      heroHeadline: form.heroHeadline,
      heroSubcopy: form.heroSubcopy,
      heroImage: form.heroImage,
      secondaryImage: form.secondaryImage,
      bodyHtml: form.bodyHtml,
      ctaText: form.ctaText,
      ctaLink: form.ctaLink,
      sections: form.sections,
      galleryImages: form.galleryImages,
      faqs: form.faqs,
      seoTitle: form.seoTitle,
      seoDescription: form.seoDescription,
      focusKeyword: form.focusKeyword,
      keywords: form.keywords,
      canonicalUrl: form.canonicalUrl,
      robots: form.robots,
      ogTitle: form.ogTitle,
      ogDescription: form.ogDescription,
      ogImage: form.ogImage,
    };

    try {
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: activeSlug,
          title: form.title,
          siteScope: saveTarget === "both" ? "both" : siteScope,
          data: payloadData,
          seoTitle: form.seoTitle,
          seoDescription: form.seoDescription,
        }),
      });

      const result = await res.json();
      if (!res.ok) throw new Error(result.error || "Failed to save page");

      const savedScopes: SiteRegion[] = result.savedScopes || [siteScope];
      setDbRecords((prev) => {
        let updated = [...prev];
        for (const sc of savedScopes) {
          const key = `${sc}:${activeSlug}`;
          const newRec: DbPageRecord = {
            ...(result.page || {}),
            slug: key,
            title: form.title,
            contentJson: JSON.stringify(payloadData),
            seoTitle: form.seoTitle,
            seoDescription: form.seoDescription,
            updatedAt: new Date().toISOString(),
          };
          const idx = updated.findIndex((p) => p.slug === key);
          if (idx >= 0) updated[idx] = newRec;
          else updated = [newRec, ...updated];
        }
        return updated;
      });

      setSuccessMessage(
        `Published "${form.title}" live (${
          saveTarget === "both"
            ? "UAE + Global"
            : siteScope === "ae"
            ? "UAE ae.birdhillstech.com"
            : "Global birdhillstech.com"
        })!`
      );
      setTimeout(() => setSuccessMessage(null), 5000);
    } catch (err: any) {
      setErrorMessage(err.message || "Error saving changes.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteOrReset = async () => {
    const dbKey = `${siteScope}:${activeSlug}`;
    const exists = dbRecords.some((r) => r.slug === dbKey);
    if (!exists) return;
    if (
      !confirm(
        form.isCustomPage
          ? `Delete custom page "${form.title}" permanently?`
          : `Reset "${form.title}" back to its default built-in template?`
      )
    ) {
      return;
    }

    try {
      const res = await fetch(`/api/admin/content?slug=${encodeURIComponent(dbKey)}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed");
      const nextRecords = dbRecords.filter((r) => r.slug !== dbKey);
      setDbRecords(nextRecords);
      if (form.isCustomPage) {
        setActiveSlug("homepage");
        setForm(buildInitialForm("homepage", siteScope, nextRecords, allPages));
      } else {
        setForm(buildInitialForm(activeSlug, siteScope, nextRecords, allPages));
      }
      setSuccessMessage("Page reverted cleanly.");
    } catch {
      setErrorMessage("Could not delete or reset page.");
    }
  };

  // Yoast / RankMath Live SEO Score Calculations
  const seoTitleLen = form.seoTitle.trim().length;
  const seoDescLen = form.seoDescription.trim().length;
  const bodyPlain = form.bodyHtml.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  const focusKw = form.focusKeyword.trim().toLowerCase();

  const seoChecks = [
    {
      label: "SEO Title length (45-65 chars optimal)",
      ok: seoTitleLen >= 35 && seoTitleLen <= 68,
    },
    {
      label: "Meta Description length (120-165 chars optimal)",
      ok: seoDescLen >= 100 && seoDescLen <= 170,
    },
    {
      label: "Featured / Hero or OG Social Image set",
      ok: Boolean(form.ogImage || form.heroImage),
    },
    {
      label: focusKw ? `Focus keyword "${focusKw}" in SEO Title` : "Add a Focus Keyword to audit",
      ok: Boolean(focusKw && form.seoTitle.toLowerCase().includes(focusKw)),
    },
    {
      label: focusKw
        ? `Focus keyword "${focusKw}" in Meta Description & H1`
        : "Focus keyword present in H1 Headline",
      ok: Boolean(
        focusKw &&
          (form.seoDescription.toLowerCase().includes(focusKw) ||
            form.heroHeadline.toLowerCase().includes(focusKw))
      ),
    },
    {
      label: "Custom Visual Sections or Copy edited",
      ok: bodyPlain.length > 40 || form.sections.length > 0 || form.heroHeadline.length > 10,
    },
  ];
  const passedCount = seoChecks.filter((c) => c.ok).length;
  const seoScore = Math.round((passedCount / seoChecks.length) * 100);

  const liveDomain = siteScope === "ae" ? "https://ae.birdhillstech.com" : "https://birdhillstech.com";
  const publicPath =
    activeSlug === "homepage"
      ? "/"
      : activeSlug.startsWith("page:")
      ? `/${activeSlug.replace(/^page:/, "")}`
      : `/${activeSlug}`;
  const liveFullUrl = `${liveDomain}${publicPath === "/" ? "" : publicPath}`;

  return (
    <div className="space-y-6 w-full min-w-0 overflow-x-clip">
      {/* Top Executive WordPress Studio Header */}
      <div className="bg-[#080808] text-white rounded-3xl p-5 sm:p-6 border border-[#C59B27]/40 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-widest bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/40">
              WordPress + Yoast SEO Studio
            </span>
            <span className="text-[11px] text-neutral-400">
              Visual Content, Image Upload &amp; Live Metadata Control
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold mt-1">
            Pages, Visual Images &amp; SEO Manager
          </h1>
        </div>

        {/* Site Switcher + Workspace Mode + Add New Page */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex rounded-xl bg-white/10 p-1 border border-white/15">
            <button
              type="button"
              onClick={() => setWorkspaceMode("builder")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                workspaceMode === "builder"
                  ? "bg-white text-[#080808]"
                  : "text-neutral-300 hover:text-white"
              }`}
            >
              <LayoutTemplate size={13} />
              <span>Section Builder</span>
            </button>
            <button
              type="button"
              onClick={() => setWorkspaceMode("preview")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                workspaceMode === "preview"
                  ? "bg-emerald-500 text-white"
                  : "text-neutral-300 hover:text-white"
              }`}
            >
              <Eye size={13} />
              <span>Live Visual Preview ({form.sections.filter((s) => s.visible !== false).length})</span>
            </button>
          </div>

          <div className="inline-flex rounded-xl bg-white/10 p-1 border border-white/15">
            <button
              type="button"
              onClick={() => handleScopeSwitch("ae")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                siteScope === "ae"
                  ? "bg-[#D4AF37] text-[#080808]"
                  : "text-neutral-300 hover:text-white"
              }`}
            >
              UAE (ae.)
            </button>
            <button
              type="button"
              onClick={() => handleScopeSwitch("global")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                siteScope === "global"
                  ? "bg-[#D4AF37] text-[#080808]"
                  : "text-neutral-300 hover:text-white"
              }`}
            >
              Global (.com)
            </button>
          </div>

          <button
            type="button"
            onClick={() => setIsNewPageOpen(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold shadow-sm transition-colors cursor-pointer"
          >
            <Plus size={15} />
            <span>Add New Page</span>
          </button>
        </div>
      </div>

      {/* Notifications */}
      {successMessage && (
        <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center gap-2 text-xs font-semibold text-emerald-800 shadow-2xs">
          <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}
      {errorMessage && (
        <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-2xl flex items-center gap-2 text-xs font-semibold text-rose-800 shadow-2xs">
          <AlertCircle size={16} className="text-rose-600 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Main Layout: Page Selector + WordPress Editor Canvas + Yoast Sidebar */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN (3 cols): Page Directory */}
        <div className="xl:col-span-3 min-w-0 bg-white rounded-2xl border border-[#E4E7EC] p-4 shadow-2xs space-y-3 xl:sticky xl:top-6">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search pages or URLs..."
              className="w-full pl-8 pr-3 py-2 rounded-xl border border-[#E4E7EC] bg-[#F8FAFC] text-xs text-[#080808] focus:outline-none focus:border-[#C59B27]"
            />
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-1">
            {(["All", "Core Pages", "Services", "Sub-Services", "Custom Pages"] as const).map(
              (grp) => (
                <button
                  key={grp}
                  type="button"
                  onClick={() => setGroupFilter(grp)}
                  className={`px-2 py-1 rounded-lg text-[10px] font-bold transition-colors cursor-pointer ${
                    groupFilter === grp
                      ? "bg-[#080808] text-[#D4AF37]"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {grp}
                </button>
              )
            )}
          </div>

          {/* Scrollable Page List */}
          <div className="max-h-[460px] overflow-y-auto space-y-1.5 pr-1">
            {filteredPages.map((p) => {
              const isSelected = p.slug === activeSlug;
              const isCustomized = dbRecords.some(
                (r) => r.slug === `${siteScope}:${p.slug}` || r.slug === p.slug
              );
              return (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => selectPage(p.slug)}
                  className={`w-full text-left p-2.5 rounded-xl border transition-all cursor-pointer ${
                    isSelected
                      ? "bg-[#080808] text-white border-[#C59B27] shadow-sm"
                      : "bg-white border-[#E4E7EC] hover:bg-[#FAF8F5] text-[#080808]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold truncate">{p.title}</span>
                    {isCustomized && (
                      <span
                        className="w-2 h-2 rounded-full bg-emerald-400 shrink-0"
                        title="Customized in DB"
                      />
                    )}
                  </div>
                  <div
                    className={`text-[10px] font-mono truncate mt-0.5 ${
                      isSelected ? "text-[#D4AF37]" : "text-neutral-400"
                    }`}
                  >
                    {p.publicPath}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* CENTER COLUMN (6 cols): WordPress Section-by-Section Builder OR Live Visual Preview */}
        {workspaceMode === "preview" ? (
          <div className="xl:col-span-6 min-w-0 space-y-4">
            <div className="bg-white rounded-2xl border border-[#E4E7EC] p-4 flex flex-wrap items-center justify-between gap-2 shadow-2xs">
              <div>
                <div className="text-xs font-extrabold text-[#080808]">
                  Live Visual Page Preview (Click any section to edit it)
                </div>
                <div className="text-[11px] text-slate-500">{liveFullUrl}</div>
              </div>
              <div className="flex items-center gap-2">
                <div className="inline-flex rounded-lg bg-slate-100 p-0.5">
                  <button
                    type="button"
                    onClick={() => setPreviewViewport("desktop")}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-bold cursor-pointer ${
                      previewViewport === "desktop" ? "bg-white shadow-2xs text-[#080808]" : "text-slate-500"
                    }`}
                  >
                    <Monitor size={12} />
                    <span>Desktop</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewViewport("mobile")}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-bold cursor-pointer ${
                      previewViewport === "mobile" ? "bg-white shadow-2xs text-[#080808]" : "text-slate-500"
                    }`}
                  >
                    <Smartphone size={12} />
                    <span>Mobile</span>
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => setWorkspaceMode("builder")}
                  className="px-3 py-1.5 rounded-lg bg-[#080808] text-[#D4AF37] text-[11px] font-bold cursor-pointer"
                >
                  Back to Editor
                </button>
              </div>
            </div>

            <div
              className={`mx-auto rounded-3xl overflow-hidden border border-[#E4E7EC] shadow-xl bg-white transition-all ${
                previewViewport === "mobile" ? "max-w-[390px]" : "w-full"
              }`}
            >
              {/* Hero Live Preview */}
              <div
                onClick={() => setWorkspaceMode("builder")}
                className="relative py-16 px-6 bg-[#080808] text-white text-center overflow-hidden cursor-pointer group"
              >
                {form.heroImage && (
                  <img
                    src={form.heroImage}
                    alt={form.heroHeadline || form.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-30"
                  />
                )}
                <div className="relative z-10 max-w-2xl mx-auto space-y-4">
                  {form.heroEyebrow && (
                    <span className="inline-block px-3 py-1 rounded-full bg-[#C59B27]/20 border border-[#C59B27]/40 text-[#D4AF37] text-[10px] font-extrabold uppercase tracking-widest">
                      {form.heroEyebrow}
                    </span>
                  )}
                  <h2 className="text-2xl sm:text-4xl font-extrabold">
                    {form.heroHeadline || form.title}
                  </h2>
                  {form.heroSubcopy && (
                    <p className="text-sm text-neutral-300">{form.heroSubcopy}</p>
                  )}
                </div>
              </div>

              {/* Section-by-Section Interactive Preview (Renders Real Live Components) */}
              <div className="w-full">
                {form.sections
                  .filter((s) => s.visible !== false)
                  .map((sec, idx) => (
                    <div
                      key={sec.id}
                      onClick={() => {
                        setExpandedSectionId(sec.id);
                        setWorkspaceMode("builder");
                      }}
                      className={`relative cursor-pointer group ${
                        expandedSectionId === sec.id
                          ? "ring-4 ring-[#C59B27] ring-inset"
                          : "hover:ring-2 hover:ring-[#C59B27]/60 hover:ring-inset"
                      }`}
                    >
                      <div className="absolute top-3 right-3 z-20 px-3 py-1 rounded-full bg-[#080808]/95 text-[#D4AF37] border border-[#C59B27]/50 text-[10px] font-extrabold uppercase tracking-wider shadow-lg">
                        #{idx + 1} · {sec.label || sec.type} — Click to Edit Section
                      </div>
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
                    </div>
                  ))}
              </div>

              {form.bodyHtml && form.bodyHtml.replace(/<[^>]+>/g, "").trim().length > 0 && (
                <div className="p-8 prose prose-slate max-w-none" dangerouslySetInnerHTML={{ __html: form.bodyHtml }} />
              )}
            </div>
          </div>
        ) : (
        <form onSubmit={handleSave} className="xl:col-span-6 min-w-0 space-y-5">
          {/* Page Header & Hero Text Card */}
          <div className="bg-white rounded-2xl border border-[#E4E7EC] p-5 sm:p-6 shadow-2xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E4E7EC]">
              <div>
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#C59B27]">
                  Editing Page ({siteScope === "ae" ? "UAE" : "Global"})
                </div>
                <div className="text-xs font-mono text-slate-500 mt-0.5">{liveFullUrl}</div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyOtherSite}
                  className="px-3 py-1.5 rounded-lg bg-[#FAF8F5] hover:bg-slate-100 border border-[#E4E7EC] text-[11px] font-bold text-[#080808] cursor-pointer"
                >
                  Copy from {siteScope === "ae" ? "Global" : "UAE"}
                </button>
                <a
                  href={liveFullUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#080808] text-[#D4AF37] text-[11px] font-bold"
                >
                  <span>View Live</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Page Name (Admin Label)
                </label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-[#E4E7EC] text-xs font-semibold text-[#080808] focus:outline-none focus:border-[#C59B27]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Eyebrow Badge Text
                </label>
                <input
                  type="text"
                  value={form.heroEyebrow}
                  onChange={(e) => setForm({ ...form, heroEyebrow: e.target.value })}
                  placeholder="e.g. CUSTOM SOFTWARE · DUBAI"
                  className="w-full px-3 py-2 rounded-xl border border-[#E4E7EC] text-xs text-[#080808] focus:outline-none focus:border-[#C59B27]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">
                Main H1 Headline (Appears at Top of Page)
              </label>
              <input
                type="text"
                value={form.heroHeadline}
                onChange={(e) => setForm({ ...form, heroHeadline: e.target.value })}
                placeholder="Enter primary H1 heading..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E4E7EC] text-sm font-extrabold text-[#080808] focus:outline-none focus:border-[#C59B27]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">
                Hero Intro / Subtitle Copy
              </label>
              <textarea
                rows={2}
                value={form.heroSubcopy}
                onChange={(e) => setForm({ ...form, heroSubcopy: e.target.value })}
                placeholder="Compelling summary text shown under the H1 headline..."
                className="w-full px-3.5 py-2 rounded-xl border border-[#E4E7EC] text-xs text-[#080808] focus:outline-none focus:border-[#C59B27]"
              />
            </div>
          </div>

          {/* Section-by-Section WordPress Visual Builder */}
          <SectionVisualBuilder
            sections={form.sections}
            onChange={(sections) => setForm((prev) => ({ ...prev, sections }))}
            expandedSectionId={expandedSectionId}
            onExpandSection={setExpandedSectionId}
            onPreviewSection={(secId) => {
              setExpandedSectionId(secId);
              setWorkspaceMode("preview");
            }}
          />

          {/* All Page Images & Visual Banners Card */}
          <div className="bg-white rounded-2xl border border-[#E4E7EC] p-5 sm:p-6 shadow-2xs space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ImageIcon size={17} className="text-[#C59B27]" />
                <h2 className="text-sm font-extrabold text-[#080808]">
                  Page Images &amp; Direct Upload Manager
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setMediaTarget("newGallery")}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#FAF8F5] hover:bg-[#C59B27]/15 border border-[#C59B27]/40 text-[11px] font-bold text-[#080808] cursor-pointer"
              >
                <Plus size={13} className="text-[#C59B27]" />
                <span>Add Section Image</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Featured / Hero Image Slot */}
              <div className="p-3.5 rounded-xl border border-[#E4E7EC] bg-[#F8FAFC] space-y-2.5">
                <div className="flex items-center justify-between text-xs font-bold text-[#080808]">
                  <span>Hero / Featured Image</span>
                  {form.heroImage && (
                    <button
                      type="button"
                      onClick={() => setForm({ ...form, heroImage: "" })}
                      className="text-[10px] text-rose-600 hover:underline cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                </div>
                <div className="relative aspect-[16/9] rounded-lg overflow-hidden bg-[#0D0D0D] border border-[#E4E7EC]">
                  {form.heroImage ? (
                    <img
                      src={form.heroImage}
                      alt="Hero preview"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[11px] text-neutral-400">
                      Using default image
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setMediaTarget("heroImage")}
                  className="w-full py-2 rounded-lg bg-white hover:bg-[#FAF8F5] border border-[#C59B27]/40 text-xs font-bold text-[#080808] cursor-pointer"
                >
                  Upload / Change Hero Image
                </button>
              </div>

              {/* Secondary Banner Image Slot */}
              <div className="p-3.5 rounded-xl border border-[#E4E7EC] bg-[#F8FAFC] space-y-2.5">
                <div className="flex items-center justify-between text-xs font-bold text-[#080808]">
                  <span>Secondary Section Banner</span>
                  {form.secondaryImage && (
                    <button
                      type="button"
                      onClick={() => setForm({ ...form, secondaryImage: "" })}
                      className="text-[10px] text-rose-600 hover:underline cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                </div>
                <div className="relative aspect-[16/9] rounded-lg overflow-hidden bg-[#0D0D0D] border border-[#E4E7EC]">
                  {form.secondaryImage ? (
                    <img
                      src={form.secondaryImage}
                      alt="Secondary preview"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[11px] text-neutral-400">
                      Optional visual banner
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setMediaTarget("secondaryImage")}
                  className="w-full py-2 rounded-lg bg-white hover:bg-[#FAF8F5] border border-[#E4E7EC] text-xs font-bold text-[#080808] cursor-pointer"
                >
                  Upload / Pick Banner Image
                </button>
              </div>
            </div>

            {/* Extra Gallery Images Added to Page */}
            {form.galleryImages.length > 0 && (
              <div className="space-y-2.5 pt-2 border-t border-slate-100">
                <div className="text-xs font-bold text-slate-700">
                  Additional Visual Gallery Blocks ({form.galleryImages.length})
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {form.galleryImages.map((imgBlock, idx) => (
                    <div
                      key={imgBlock.id}
                      className="p-3 rounded-xl border border-[#E4E7EC] bg-white flex gap-3 items-start"
                    >
                      <img
                        src={imgBlock.url}
                        alt={imgBlock.alt}
                        className="w-20 h-16 object-cover rounded-lg border border-slate-200 shrink-0"
                      />
                      <div className="flex-1 min-w-0 space-y-1.5">
                        <input
                          type="text"
                          value={imgBlock.label}
                          onChange={(e) => {
                            const updated = [...form.galleryImages];
                            updated[idx] = { ...updated[idx], label: e.target.value };
                            setForm({ ...form, galleryImages: updated });
                          }}
                          placeholder="Image heading/label"
                          className="w-full px-2 py-1 rounded border border-[#E4E7EC] text-xs font-bold"
                        />
                        <input
                          type="text"
                          value={imgBlock.alt}
                          onChange={(e) => {
                            const updated = [...form.galleryImages];
                            updated[idx] = { ...updated[idx], alt: e.target.value };
                            setForm({ ...form, galleryImages: updated });
                          }}
                          placeholder="SEO Alt text"
                          className="w-full px-2 py-1 rounded border border-[#E4E7EC] text-[11px]"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setForm({
                            ...form,
                            galleryImages: form.galleryImages.filter((_, i) => i !== idx),
                          })
                        }
                        className="p-1 text-rose-500 hover:bg-rose-50 rounded cursor-pointer"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* WordPress Visual WYSIWYG Content Editor */}
          <div className="space-y-2">
            <div className="flex items-center justify-between px-1">
              <label className="text-xs font-extrabold uppercase tracking-wider text-[#080808] flex items-center gap-1.5">
                <FileText size={14} className="text-[#C59B27]" />
                <span>Visual Page Content Editor (WordPress Style)</span>
              </label>
              <span className="text-[11px] text-slate-500">
                Supports direct image upload inside body
              </span>
            </div>

            <WordPressVisualEditor
              value={form.bodyHtml}
              onChange={(html) => setForm((prev) => ({ ...prev, bodyHtml: html }))}
            />
          </div>

          {/* Visual FAQ Schema Builder */}
          <div className="bg-white rounded-2xl border border-[#E4E7EC] p-5 sm:p-6 shadow-2xs space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <HelpCircle size={17} className="text-[#C59B27]" />
                <div>
                  <h2 className="text-sm font-extrabold text-[#080808]">
                    Page FAQs &amp; JSON-LD Schema Builder
                  </h2>
                  <p className="text-[11px] text-slate-500">
                    FAQs added here render cleanly and emit Google FAQPage Schema automatically.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  setForm({
                    ...form,
                    faqs: [...form.faqs, { question: "", answer: "" }],
                  })
                }
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#FAF8F5] border border-[#C59B27]/40 text-xs font-bold text-[#080808] cursor-pointer"
              >
                <Plus size={13} className="text-[#C59B27]" />
                <span>Add FAQ</span>
              </button>
            </div>

            {form.faqs.length === 0 ? (
              <div className="text-xs text-neutral-400 italic py-2">
                No custom FAQs added for this page (default template FAQs will show if defined).
              </div>
            ) : (
              <div className="space-y-3">
                {form.faqs.map((faq, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E4E7EC] space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-extrabold uppercase text-[#C59B27]">
                        FAQ #{idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setForm({
                            ...form,
                            faqs: form.faqs.filter((_, i) => i !== idx),
                          })
                        }
                        className="text-rose-500 hover:underline text-[11px] font-semibold cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                    <input
                      type="text"
                      value={faq.question}
                      onChange={(e) => {
                        const next = [...form.faqs];
                        next[idx] = { ...next[idx], question: e.target.value };
                        setForm({ ...form, faqs: next });
                      }}
                      placeholder="Question..."
                      className="w-full px-3 py-1.5 rounded-lg bg-white border border-[#E4E7EC] text-xs font-bold"
                    />
                    <textarea
                      rows={2}
                      value={faq.answer}
                      onChange={(e) => {
                        const next = [...form.faqs];
                        next[idx] = { ...next[idx], answer: e.target.value };
                        setForm({ ...form, faqs: next });
                      }}
                      placeholder="Answer..."
                      className="w-full px-3 py-1.5 rounded-lg bg-white border border-[#E4E7EC] text-xs"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </form>
        )}

        {/* RIGHT COLUMN (3 cols): WordPress Publish + Yoast/RankMath SEO Sidebar */}
        <div className="xl:col-span-3 min-w-0 space-y-5 xl:sticky xl:top-6">
          {/* 1. WordPress Publish Box */}
          <div className="bg-white rounded-2xl border border-[#E4E7EC] p-5 shadow-2xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#080808]">
                Publish Settings
              </h3>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                  form.status === "published"
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    : "bg-amber-50 text-amber-700 border border-amber-200"
                }`}
              >
                {form.status}
              </span>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">
                Visibility Status
              </label>
              <select
                value={form.status}
                onChange={(e) =>
                  setForm({ ...form, status: e.target.value as "published" | "draft" })
                }
                className="w-full px-3 py-2 rounded-xl border border-[#E4E7EC] text-xs font-semibold text-[#080808]"
              >
                <option value="published">Published (Live &amp; Indexable)</option>
                <option value="draft">Draft (Hidden)</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">
                Apply Update To
              </label>
              <select
                value={saveTarget}
                onChange={(e) => setSaveTarget(e.target.value as "current" | "both")}
                className="w-full px-3 py-2 rounded-xl border border-[#E4E7EC] text-xs font-semibold text-[#080808]"
              >
                <option value="current">
                  Only {siteScope === "ae" ? "UAE (ae.birdhillstech.com)" : "Global (birdhillstech.com)"}
                </option>
                <option value="both">Both UAE &amp; Global Sites</option>
              </select>
            </div>

            <button
              type="button"
              onClick={() => handleSave()}
              disabled={isSaving}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C59B27] hover:brightness-105 text-[#080808] text-xs font-extrabold shadow-md flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
            >
              <Save size={15} />
              <span>{isSaving ? "Publishing..." : "Publish / Update Page"}</span>
            </button>

            {dbRecords.some((r) => r.slug === `${siteScope}:${activeSlug}`) && (
              <button
                type="button"
                onClick={handleDeleteOrReset}
                className="w-full py-2 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 text-[11px] font-bold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <RotateCcw size={12} />
                <span>{form.isCustomPage ? "Delete Custom Page" : "Reset to Default Template"}</span>
              </button>
            )}
          </div>

          {/* 2. Yoast / RankMath SEO Inspector */}
          <div className="bg-white rounded-2xl border border-[#E4E7EC] p-5 shadow-2xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-1.5">
                <Sparkles size={15} className="text-[#C59B27]" />
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#080808]">
                  Yoast-Style SEO
                </h3>
              </div>
              <span
                className={`px-2 py-0.5 rounded-full text-[11px] font-black ${
                  seoScore >= 80
                    ? "bg-emerald-100 text-emerald-700"
                    : seoScore >= 50
                    ? "bg-amber-100 text-amber-700"
                    : "bg-rose-100 text-rose-700"
                }`}
              >
                {seoScore}/100
              </span>
            </div>

            {/* Live Google SERP Preview */}
            <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E4E7EC] space-y-1.5">
              <div className="flex items-center justify-between text-[10px] text-slate-500">
                <span className="font-bold uppercase">Google Snippet Preview</span>
                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={() => setSerpMode("desktop")}
                    className={`p-1 rounded ${serpMode === "desktop" ? "bg-white shadow-2xs text-[#080808]" : ""}`}
                  >
                    <Monitor size={11} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSerpMode("mobile")}
                    className={`p-1 rounded ${serpMode === "mobile" ? "bg-white shadow-2xs text-[#080808]" : ""}`}
                  >
                    <Smartphone size={11} />
                  </button>
                </div>
              </div>
              <div className={serpMode === "mobile" ? "max-w-[260px]" : ""}>
                <div className="text-[10px] text-emerald-700 truncate">{liveFullUrl}</div>
                <div className="text-xs font-bold text-[#1a0dab] leading-snug line-clamp-2">
                  {form.seoTitle || form.heroHeadline || form.title}
                </div>
                <div className="text-[11px] text-slate-600 line-clamp-2 mt-0.5">
                  {form.seoDescription ||
                    form.heroSubcopy ||
                    "Add a compelling SEO meta description to control how this page appears in Google search results."}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">
                Focus Keyword
              </label>
              <input
                type="text"
                value={form.focusKeyword}
                onChange={(e) => setForm({ ...form, focusKeyword: e.target.value })}
                placeholder="e.g. custom software dubai"
                className="w-full px-3 py-1.5 rounded-xl border border-[#E4E7EC] text-xs"
              />
            </div>

            <div>
              <div className="flex justify-between text-[11px] font-bold text-slate-700 mb-1">
                <span>SEO Meta Title</span>
                <span className={seoTitleLen > 65 ? "text-rose-600" : "text-emerald-600"}>
                  {seoTitleLen}/60
                </span>
              </div>
              <input
                type="text"
                value={form.seoTitle}
                onChange={(e) => setForm({ ...form, seoTitle: e.target.value })}
                placeholder="Title tag in Google search..."
                className="w-full px-3 py-1.5 rounded-xl border border-[#E4E7EC] text-xs"
              />
            </div>

            <div>
              <div className="flex justify-between text-[11px] font-bold text-slate-700 mb-1">
                <span>Meta Description</span>
                <span className={seoDescLen > 165 ? "text-rose-600" : "text-emerald-600"}>
                  {seoDescLen}/160
                </span>
              </div>
              <textarea
                rows={3}
                value={form.seoDescription}
                onChange={(e) => setForm({ ...form, seoDescription: e.target.value })}
                placeholder="140-160 character summary for Google..."
                className="w-full px-3 py-1.5 rounded-xl border border-[#E4E7EC] text-xs"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">
                Meta Keywords (comma separated)
              </label>
              <input
                type="text"
                value={form.keywords}
                onChange={(e) => setForm({ ...form, keywords: e.target.value })}
                placeholder="software development, marketing dubai..."
                className="w-full px-3 py-1.5 rounded-xl border border-[#E4E7EC] text-xs"
              />
            </div>

            {/* Real-time SEO Checklist */}
            <div className="space-y-1.5 pt-2 border-t border-slate-100">
              {seoChecks.map((check) => (
                <div key={check.label} className="flex items-start gap-1.5 text-[11px]">
                  <span
                    className={`w-2 h-2 rounded-full mt-1 shrink-0 ${
                      check.ok ? "bg-emerald-500" : "bg-amber-400"
                    }`}
                  />
                  <span className={check.ok ? "text-slate-700" : "text-slate-500"}>
                    {check.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Robots & Canonical */}
            <div className="pt-2 border-t border-slate-100 space-y-2.5">
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-neutral-400 flex items-center gap-1">
                <Sliders size={11} />
                <span>Advanced Indexing</span>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Robots Directive
                </label>
                <select
                  value={form.robots}
                  onChange={(e) => setForm({ ...form, robots: e.target.value as any })}
                  className="w-full px-3 py-1.5 rounded-xl border border-[#E4E7EC] text-xs"
                >
                  <option value="index, follow">index, follow (Default)</option>
                  <option value="noindex, follow">noindex, follow</option>
                  <option value="noindex, nofollow">noindex, nofollow</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Canonical URL Override
                </label>
                <input
                  type="url"
                  value={form.canonicalUrl}
                  onChange={(e) => setForm({ ...form, canonicalUrl: e.target.value })}
                  placeholder={liveFullUrl}
                  className="w-full px-3 py-1.5 rounded-xl border border-[#E4E7EC] text-xs font-mono"
                />
              </div>
            </div>
          </div>

          {/* 3. Open Graph / Social Share Preview */}
          <div className="bg-white rounded-2xl border border-[#E4E7EC] p-5 shadow-2xs space-y-3">
            <div className="flex items-center gap-1.5 pb-2 border-b border-slate-100">
              <Share2 size={14} className="text-[#C59B27]" />
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#080808]">
                Social Share (OG Image)
              </h3>
            </div>

            {form.ogImage && (
              <img
                src={form.ogImage}
                alt="OG preview"
                className="w-full aspect-[1200/630] object-cover rounded-xl border border-[#E4E7EC]"
              />
            )}

            <button
              type="button"
              onClick={() => setMediaTarget("ogImage")}
              className="w-full py-2 rounded-xl bg-[#FAF8F5] hover:bg-[#C59B27]/15 border border-[#C59B27]/40 text-xs font-bold text-[#080808] cursor-pointer"
            >
              {form.ogImage ? "Change Social Share Image" : "Upload / Pick OG Share Image"}
            </button>

            <input
              type="text"
              value={form.ogTitle}
              onChange={(e) => setForm({ ...form, ogTitle: e.target.value })}
              placeholder="Custom OG Social Title (optional)"
              className="w-full px-3 py-1.5 rounded-xl border border-[#E4E7EC] text-xs"
            />
            <textarea
              rows={2}
              value={form.ogDescription}
              onChange={(e) => setForm({ ...form, ogDescription: e.target.value })}
              placeholder="Custom WhatsApp / LinkedIn share snippet..."
              className="w-full px-3 py-1.5 rounded-xl border border-[#E4E7EC] text-xs"
            />
          </div>
        </div>
      </div>

      {/* Add New WordPress Custom Page Modal */}
      {isNewPageOpen && (
        <div className="fixed inset-0 z-50 bg-[#050505]/70 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateCustomPage}
            className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-[#E4E7EC] space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-[#080808]">
                Create New Custom SEO Page
              </h3>
              <button
                type="button"
                onClick={() => setIsNewPageOpen(false)}
                className="p-1 text-neutral-400 hover:text-slate-700 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Page Title</label>
              <input
                type="text"
                required
                value={newPageTitle}
                onChange={(e) => {
                  const val = e.target.value;
                  setNewPageTitle(val);
                  if (!newPageSlug) {
                    setNewPageSlug(
                      val
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, "-")
                        .replace(/^-|-$/g, "")
                    );
                  }
                }}
                placeholder="e.g. Custom ERP Software Dubai"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E4E7EC] text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">URL Slug</label>
              <div className="flex items-center rounded-xl border border-[#E4E7EC] overflow-hidden">
                <span className="px-3 py-2.5 bg-slate-50 text-xs font-mono text-slate-500 border-r">
                  /
                </span>
                <input
                  type="text"
                  required
                  value={newPageSlug}
                  onChange={(e) => setNewPageSlug(e.target.value)}
                  placeholder="custom-erp-software-dubai"
                  className="flex-1 px-3 py-2.5 text-xs font-mono focus:outline-none"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsNewPageOpen(false)}
                className="px-4 py-2 rounded-xl border text-xs font-bold text-slate-600 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C59B27] text-[#080808] text-xs font-extrabold cursor-pointer"
              >
                Create &amp; Open Editor
              </button>
            </div>
          </form>
        </div>
      )}

      {/* WordPress Media Picker Modal */}
      <MediaPickerModal
        isOpen={mediaTarget !== null}
        onClose={() => setMediaTarget(null)}
        onSelect={({ url, alt, caption }) => {
          if (mediaTarget === "heroImage") {
            setForm((prev) => ({ ...prev, heroImage: url }));
          } else if (mediaTarget === "secondaryImage") {
            setForm((prev) => ({ ...prev, secondaryImage: url }));
          } else if (mediaTarget === "ogImage") {
            setForm((prev) => ({ ...prev, ogImage: url }));
          } else if (mediaTarget === "newGallery") {
            setForm((prev) => ({
              ...prev,
              galleryImages: [
                ...prev.galleryImages,
                {
                  id: `${Date.now()}`,
                  label: caption || alt || "Feature Visual",
                  url,
                  alt: alt || "Visual showcase",
                  caption,
                },
              ],
            }));
          }
        }}
        title="Upload or Select Image Asset"
        buttonLabel="Use This Image"
      />
    </div>
  );
}

export default ContentClient;
