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
  Sparkles,
  Search,
  Image as ImageIcon,
  Monitor,
  Smartphone,
  HelpCircle,
  RotateCcw,
  X,
  Share2,
  Eye,
  LayoutTemplate,
  FolderOpen,
  Layers,
  Globe,
  Zap,
  ChevronRight,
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
import { getDefaultPageSections } from "@/lib/defaultSections";
import LivePageVisualCanvas, {
  type CanvasFocusTarget,
  type CanvasSiteContext,
} from "./LivePageVisualCanvas";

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
  siteContext?: CanvasSiteContext;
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

const EMPTY_CONTEXT: CanvasSiteContext = {
  settings: {},
  projects: [],
  testimonials: [],
  faqs: [],
  pricingTiers: [],
};

function buildInitialForm(
  cleanSlug: string,
  siteScope: SiteRegion,
  dbRecords: DbPageRecord[],
  registryPages: PageRegistryEntry[],
  siteContext: CanvasSiteContext = EMPTY_CONTEXT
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

  const settings = siteContext.settings || {};
  const isHome = cleanSlug === "homepage";

  const resolvedEyebrow =
    parsed.heroEyebrow ||
    (isHome ? settings[`${siteScope}:hero_eyebrow`] || settings["hero_eyebrow"] : "") ||
    reg?.defaultEyebrow ||
    "";

  const resolvedHeadline =
    parsed.heroHeadline ||
    (isHome ? settings[`${siteScope}:hero_headline`] || settings["hero_headline"] : "") ||
    reg?.defaultHeadline ||
    "";

  const resolvedSubcopy =
    parsed.heroSubcopy ||
    (isHome ? settings[`${siteScope}:hero_subcopy`] || settings["hero_subcopy"] : "") ||
    reg?.defaultSubcopy ||
    "";

  return {
    title: dbMatch?.title || reg?.title || cleanSlug.replace(/^page:/, "").replace(/-/g, " "),
    status: parsed.status === "draft" ? "draft" : "published",
    isCustomPage: Boolean(parsed.isCustomPage) || cleanSlug.startsWith("page:"),
    heroEyebrow: resolvedEyebrow,
    heroHeadline: resolvedHeadline,
    heroSubcopy: resolvedSubcopy,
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
  siteContext = EMPTY_CONTEXT,
}: ContentClientProps) {
  const [dbRecords, setDbRecords] = useState<DbPageRecord[]>(initialPages);
  const [siteScope, setSiteScope] = useState<SiteRegion>(defaultRegion);
  const [saveTarget, setSaveTarget] = useState<"current" | "both">("current");
  const [groupFilter, setGroupFilter] = useState<
    "All" | "Core Pages" | "Services" | "Sub-Services" | "Custom Pages"
  >("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [isPageDrawerOpen, setIsPageDrawerOpen] = useState(false);

  const normalizedInitial = initialEditSlug?.replace(/^\/+/, "") || "homepage";
  const [activeSlug, setActiveSlug] = useState<string>(normalizedInitial);
  const [form, setForm] = useState<EditorFormState>(() =>
    buildInitialForm(normalizedInitial, defaultRegion, initialPages, registryPages, siteContext)
  );

  const [isSaving, setIsSaving] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [serpMode, setSerpMode] = useState<"desktop" | "mobile">("desktop");

  const [workspaceMode, setWorkspaceMode] = useState<"visual" | "full_preview" | "outline">(
    "visual"
  );
  const [inspectorTab, setInspectorTab] = useState<"hero" | "sections" | "body_faq" | "seo">(
    "hero"
  );
  const [previewViewport, setPreviewViewport] = useState<"desktop" | "mobile">("desktop");
  const [expandedSectionId, setExpandedSectionId] = useState<string | null>(null);
  const [focusedTarget, setFocusedTarget] = useState<CanvasFocusTarget>({ kind: "hero" });

  const [isNewPageOpen, setIsNewPageOpen] = useState(false);
  const [newPageTitle, setNewPageTitle] = useState("");
  const [newPageSlug, setNewPageSlug] = useState("");

  const [mediaTarget, setMediaTarget] = useState<
    null | "heroImage" | "secondaryImage" | "ogImage" | "newGallery"
  >(null);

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

  const coreQuickPages = useMemo(() => {
    return registryPages.filter(
      (p) => p.group === "Core Pages" && p.slug !== "privacy-policy" && p.slug !== "terms"
    );
  }, [registryPages]);

  const filteredPages = useMemo(() => {
    return allPages.filter((p) => {
      const matchesGroup =
        groupFilter === "All" ||
        (groupFilter === "Custom Pages"
          ? (p.group as string) === "Custom Pages"
          : p.group === groupFilter);
      const matchesSearch =
        !searchQuery.trim() ||
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.publicPath.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesGroup && matchesSearch;
    });
  }, [allPages, groupFilter, searchQuery]);

  const selectPage = (slug: string, nextScope: SiteRegion = siteScope) => {
    setActiveSlug(slug);
    const nextForm = buildInitialForm(slug, nextScope, dbRecords, allPages, siteContext);
    setForm(nextForm);
    setFocusedTarget({ kind: "hero" });
    setInspectorTab("hero");
    setExpandedSectionId(nextForm.sections[0]?.id || null);
    setIsPageDrawerOpen(false);
    setSuccessMessage(null);
    setErrorMessage(null);
  };

  const handleScopeSwitch = (nextScope: SiteRegion) => {
    setSiteScope(nextScope);
    const nextForm = buildInitialForm(activeSlug, nextScope, dbRecords, allPages, siteContext);
    setForm(nextForm);
    setExpandedSectionId(nextForm.sections[0]?.id || null);
  };

  const handleCopyOtherSite = () => {
    const other: SiteRegion = siteScope === "ae" ? "global" : "ae";
    const otherForm = buildInitialForm(activeSlug, other, dbRecords, allPages, siteContext);
    setForm(otherForm);
    setSuccessMessage(
      `Loaded content from ${other === "ae" ? "UAE" : "Global"} into editor. Click Publish Live to save.`
    );
  };

  const handleCanvasTargetSelect = (target: CanvasFocusTarget) => {
    setFocusedTarget(target);
    if (workspaceMode === "full_preview") {
      setWorkspaceMode("visual");
    }
    if (target.kind === "hero") {
      setInspectorTab("hero");
    } else if (target.kind === "section") {
      setInspectorTab("sections");
      setExpandedSectionId(target.sectionId);
    } else if (target.kind === "faqs" || target.kind === "body") {
      setInspectorTab("body_faq");
    }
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
    setInspectorTab("sections");
    setFocusedTarget({ kind: "section", sectionId: starterSections[0]?.id || "" });
    setForm({
      ...buildInitialForm(fullSlug, siteScope, dbRecords, allPages, siteContext),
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
        setForm(buildInitialForm("homepage", siteScope, nextRecords, allPages, siteContext));
      } else {
        setForm(buildInitialForm(activeSlug, siteScope, nextRecords, allPages, siteContext));
      }
      setSuccessMessage("Page reverted to live 1-to-1 template defaults.");
    } catch {
      setErrorMessage("Could not delete or reset page.");
    }
  };

  const seoTitleLen = form.seoTitle.trim().length;
  const seoDescLen = form.seoDescription.trim().length;
  const bodyPlain = form.bodyHtml.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  const focusKw = form.focusKeyword.trim().toLowerCase();

  const seoChecks = [
    {
      label: "SEO Title length (35–68 chars optimal)",
      ok: seoTitleLen >= 35 && seoTitleLen <= 68,
    },
    {
      label: "Meta Description length (100–170 chars optimal)",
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

  const renderHeroAndImagesEditor = () => (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl border border-[#E4E7EC] p-4 sm:p-5 shadow-2xs space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#E4E7EC]">
          <div>
            <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#C59B27]">
              Editing Hero ({siteScope === "ae" ? "UAE" : "Global"})
            </div>
            <div className="text-xs font-extrabold text-[#080808]">{form.title}</div>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleCopyOtherSite}
              className="px-2.5 py-1 rounded-lg bg-[#FAF8F5] hover:bg-slate-100 border border-[#E4E7EC] text-[10px] font-bold text-[#080808] cursor-pointer"
            >
              Copy {siteScope === "ae" ? "Global" : "UAE"}
            </button>
            <a
              href={liveFullUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#080808] text-[#D4AF37] text-[10px] font-bold"
            >
              <span>Live</span>
              <ExternalLink size={11} />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-[11px] font-bold text-slate-700 mb-1">
              Page Label (Admin)
            </label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full px-3 py-1.5 rounded-xl border border-[#E4E7EC] text-xs font-semibold text-[#080808] focus:outline-none focus:border-[#C59B27]"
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
              placeholder="TECHNOLOGY × CREATIVE × GROWTH"
              className="w-full px-3 py-1.5 rounded-xl border border-[#E4E7EC] text-xs text-[#080808] focus:outline-none focus:border-[#C59B27]"
            />
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-bold text-slate-700 mb-1">
            Main H1 Headline (Matches Live Page 1-to-1)
          </label>
          <input
            type="text"
            value={form.heroHeadline}
            onChange={(e) => setForm({ ...form, heroHeadline: e.target.value })}
            placeholder="Enter primary H1 heading..."
            className="w-full px-3 py-2 rounded-xl border border-[#E4E7EC] text-sm font-extrabold text-[#080808] focus:outline-none focus:border-[#C59B27]"
          />
        </div>

        <div>
          <label className="block text-[11px] font-bold text-slate-700 mb-1">
            Hero Subtitle Paragraph
          </label>
          <textarea
            rows={3}
            value={form.heroSubcopy}
            onChange={(e) => setForm({ ...form, heroSubcopy: e.target.value })}
            placeholder="Summary text shown under the headline..."
            className="w-full px-3 py-2 rounded-xl border border-[#E4E7EC] text-xs text-[#080808] focus:outline-none focus:border-[#C59B27]"
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-[#E4E7EC] p-4 sm:p-5 shadow-2xs space-y-3.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ImageIcon size={15} className="text-[#C59B27]" />
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#080808]">
              Hero &amp; Page Images (Direct Upload)
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setMediaTarget("newGallery")}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FAF8F5] hover:bg-[#C59B27]/15 border border-[#C59B27]/40 text-[10px] font-bold text-[#080808] cursor-pointer"
          >
            <Plus size={12} className="text-[#C59B27]" />
            <span>Add Gallery Image</span>
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="p-2.5 rounded-xl border border-[#E4E7EC] bg-[#FAF8F5] space-y-2">
            <div className="flex items-center justify-between text-[11px] font-bold text-[#080808]">
              <span>Hero Showcase Image</span>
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
            <div className="relative aspect-[16/10] rounded-lg overflow-hidden bg-[#0D0D0D] border border-[#E4E7EC]">
              {form.heroImage ? (
                <img src={form.heroImage} alt="Hero" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-[10px] text-neutral-400">
                  Default image
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={() => setMediaTarget("heroImage")}
              className="w-full py-1.5 rounded-lg bg-white hover:bg-[#FAF8F5] border border-[#C59B27]/40 text-[11px] font-bold text-[#080808] cursor-pointer"
            >
              Change / Upload Image
            </button>
          </div>

          <div className="p-2.5 rounded-xl border border-[#E4E7EC] bg-[#FAF8F5] space-y-2">
            <div className="flex items-center justify-between text-[11px] font-bold text-[#080808]">
              <span>Secondary Banner</span>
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
            <div className="relative aspect-[16/10] rounded-lg overflow-hidden bg-[#0D0D0D] border border-[#E4E7EC]">
              {form.secondaryImage ? (
                <img
                  src={form.secondaryImage}
                  alt="Secondary banner"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-[10px] text-neutral-400">
                  Optional banner
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={() => setMediaTarget("secondaryImage")}
              className="w-full py-1.5 rounded-lg bg-white hover:bg-[#FAF8F5] border border-[#E4E7EC] text-[11px] font-bold text-[#080808] cursor-pointer"
            >
              Upload / Pick Banner
            </button>
          </div>
        </div>

        {form.galleryImages.length > 0 && (
          <div className="space-y-2 pt-2 border-t border-slate-100">
            <div className="text-[11px] font-bold text-slate-700">
              Gallery Images ({form.galleryImages.length})
            </div>
            {form.galleryImages.map((imgBlock, idx) => (
              <div
                key={imgBlock.id}
                className="p-2.5 rounded-xl border border-[#E4E7EC] bg-white flex gap-2.5 items-center"
              >
                <img
                  src={imgBlock.url}
                  alt={imgBlock.alt}
                  className="w-14 h-11 object-cover rounded border shrink-0"
                />
                <div className="flex-1 min-w-0 space-y-1">
                  <input
                    type="text"
                    value={imgBlock.label}
                    onChange={(e) => {
                      const updated = [...form.galleryImages];
                      updated[idx] = { ...updated[idx], label: e.target.value };
                      setForm({ ...form, galleryImages: updated });
                    }}
                    className="w-full px-2 py-1 rounded border text-[11px] font-bold"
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
                  className="p-1 text-rose-500 cursor-pointer"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  const renderBodyAndFaqEditor = () => (
    <div className="space-y-4">
      <div className="space-y-2">
        <div className="flex items-center justify-between px-1">
          <label className="text-xs font-extrabold uppercase tracking-wider text-[#080808] flex items-center gap-1.5">
            <FileText size={14} className="text-[#C59B27]" />
            <span>WordPress Rich Text &amp; Media Editor</span>
          </label>
        </div>
        <WordPressVisualEditor
          value={form.bodyHtml}
          onChange={(html) => setForm((prev) => ({ ...prev, bodyHtml: html }))}
        />
      </div>

      <div className="bg-white rounded-2xl border border-[#E4E7EC] p-4 shadow-2xs space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <HelpCircle size={15} className="text-[#C59B27]" />
            <h3 className="text-xs font-extrabold text-[#080808]">Page FAQs &amp; Schema</h3>
          </div>
          <button
            type="button"
            onClick={() =>
              setForm({
                ...form,
                faqs: [...form.faqs, { question: "", answer: "" }],
              })
            }
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FAF8F5] border border-[#C59B27]/40 text-[11px] font-bold text-[#080808] cursor-pointer"
          >
            <Plus size={12} className="text-[#C59B27]" />
            <span>Add FAQ</span>
          </button>
        </div>

        {form.faqs.length === 0 ? (
          <p className="text-[11px] text-neutral-400 italic">
            Showing default built-in FAQs on live site. Click &ldquo;Add FAQ&rdquo; to override or add custom questions.
          </p>
        ) : (
          <div className="space-y-2.5">
            {form.faqs.map((faq, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-[#FAF8F5] border border-[#E4E7EC] space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold text-[#C59B27]">FAQ #{idx + 1}</span>
                  <button
                    type="button"
                    onClick={() =>
                      setForm({ ...form, faqs: form.faqs.filter((_, i) => i !== idx) })
                    }
                    className="text-[10px] text-rose-500 font-bold cursor-pointer"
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
                  className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-[#E4E7EC] text-xs font-bold"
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
                  className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-[#E4E7EC] text-xs"
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  const renderSeoAndPublishPanel = () => (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl border border-[#E4E7EC] p-4 shadow-2xs space-y-3.5">
        <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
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

        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <label className="block text-[10px] font-bold text-slate-600 mb-1">Visibility</label>
            <select
              value={form.status}
              onChange={(e) =>
                setForm({ ...form, status: e.target.value as "published" | "draft" })
              }
              className="w-full px-2.5 py-1.5 rounded-xl border border-[#E4E7EC] text-xs font-semibold text-[#080808]"
            >
              <option value="published">Published (Live)</option>
              <option value="draft">Draft (Hidden)</option>
            </select>
          </div>
          <div>
            <label className="block text-[10px] font-bold text-slate-600 mb-1">Save Target</label>
            <select
              value={saveTarget}
              onChange={(e) => setSaveTarget(e.target.value as "current" | "both")}
              className="w-full px-2.5 py-1.5 rounded-xl border border-[#E4E7EC] text-xs font-semibold text-[#080808]"
            >
              <option value="current">
                Only {siteScope === "ae" ? "UAE" : "Global"}
              </option>
              <option value="both">Both Sites</option>
            </select>
          </div>
        </div>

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

      <div className="bg-white rounded-2xl border border-[#E4E7EC] p-4 shadow-2xs space-y-3.5">
        <div className="flex items-center justify-between pb-2 border-b border-slate-100">
          <div className="flex items-center gap-1.5">
            <Sparkles size={14} className="text-[#C59B27]" />
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#080808]">
              Yoast SEO &amp; Snippet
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

        <div className="p-3 rounded-xl bg-[#FAF8F5] border border-[#E4E7EC] space-y-1">
          <div className="flex items-center justify-between text-[10px] text-slate-500">
            <span className="font-bold uppercase">Google Preview</span>
            <div className="flex gap-1">
              <button
                type="button"
                onClick={() => setSerpMode("desktop")}
                className={`p-1 rounded ${serpMode === "desktop" ? "bg-white shadow-2xs" : ""}`}
              >
                <Monitor size={11} />
              </button>
              <button
                type="button"
                onClick={() => setSerpMode("mobile")}
                className={`p-1 rounded ${serpMode === "mobile" ? "bg-white shadow-2xs" : ""}`}
              >
                <Smartphone size={11} />
              </button>
            </div>
          </div>
          <div className={serpMode === "mobile" ? "max-w-[260px]" : ""}>
            <div className="text-[10px] text-emerald-700 truncate">{liveFullUrl}</div>
            <div className="text-xs font-bold text-[#1a0dab] line-clamp-2">
              {form.seoTitle || form.heroHeadline || form.title}
            </div>
            <div className="text-[11px] text-slate-600 line-clamp-2">
              {form.seoDescription || form.heroSubcopy}
            </div>
          </div>
        </div>

        <div className="space-y-2.5">
          <div>
            <label className="block text-[11px] font-bold text-slate-700 mb-1">Focus Keyword</label>
            <input
              type="text"
              value={form.focusKeyword}
              onChange={(e) => setForm({ ...form, focusKeyword: e.target.value })}
              placeholder="e.g. custom software engineering"
              className="w-full px-3 py-1.5 rounded-xl border border-[#E4E7EC] text-xs"
            />
          </div>
          <div>
            <div className="flex justify-between text-[11px] font-bold text-slate-700 mb-1">
              <span>SEO Title</span>
              <span className={seoTitleLen > 65 ? "text-rose-600" : "text-emerald-600"}>
                {seoTitleLen}/60
              </span>
            </div>
            <input
              type="text"
              value={form.seoTitle}
              onChange={(e) => setForm({ ...form, seoTitle: e.target.value })}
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
              rows={2}
              value={form.seoDescription}
              onChange={(e) => setForm({ ...form, seoDescription: e.target.value })}
              className="w-full px-3 py-1.5 rounded-xl border border-[#E4E7EC] text-xs"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <select
              value={form.robots}
              onChange={(e) => setForm({ ...form, robots: e.target.value as any })}
              className="px-2.5 py-1.5 rounded-xl border border-[#E4E7EC] text-[11px]"
            >
              <option value="index, follow">index, follow</option>
              <option value="noindex, follow">noindex, follow</option>
              <option value="noindex, nofollow">noindex, nofollow</option>
            </select>
            <button
              type="button"
              onClick={() => setMediaTarget("ogImage")}
              className="px-2.5 py-1.5 rounded-xl bg-[#FAF8F5] border border-[#C59B27]/40 text-[11px] font-bold text-[#080808] cursor-pointer flex items-center justify-center gap-1"
            >
              <Share2 size={11} />
              <span>{form.ogImage ? "Change OG Image" : "Pick OG Image"}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderBrowserCanvasFrame = () => (
    <div className="space-y-3">
      <div className="bg-white rounded-2xl border border-[#E4E7EC] px-4 py-3 flex flex-wrap items-center justify-between gap-2 shadow-2xs">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex gap-1.5 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
          </div>
          <div className="px-2.5 py-1 rounded-lg bg-[#FAF8F5] border border-[#E4E7EC] text-[11px] font-mono text-slate-600 truncate max-w-[320px]">
            {liveFullUrl}
          </div>
          <span className="hidden sm:inline-block text-[11px] font-bold text-[#C59B27]">
            1-to-1 Live Canvas (Click any section to edit)
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-lg bg-[#FAF8F5] border border-[#E4E7EC] p-0.5">
            <button
              type="button"
              onClick={() => setPreviewViewport("desktop")}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-bold cursor-pointer ${
                previewViewport === "desktop"
                  ? "bg-white shadow-2xs text-[#080808]"
                  : "text-slate-500"
              }`}
            >
              <Monitor size={12} />
              <span>Desktop</span>
            </button>
            <button
              type="button"
              onClick={() => setPreviewViewport("mobile")}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-bold cursor-pointer ${
                previewViewport === "mobile"
                  ? "bg-white shadow-2xs text-[#080808]"
                  : "text-slate-500"
              }`}
            >
              <Smartphone size={12} />
              <span>Mobile</span>
            </button>
          </div>
          <a
            href={liveFullUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#080808] text-[#D4AF37] text-[11px] font-bold"
          >
            <span>Open Live</span>
            <ExternalLink size={11} />
          </a>
        </div>
      </div>

      <div
        className={`mx-auto rounded-3xl overflow-hidden border border-[#C59B27]/30 shadow-2xl bg-white transition-all ${
          previewViewport === "mobile" ? "max-w-[390px]" : "w-full"
        }`}
      >
        <div className="bg-white/95 border-b border-[#E4E7EC] px-4 py-2.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="bg-[#080808] border border-[#C59B27]/30 px-2.5 py-1 rounded-lg shrink-0">
              <img
                src="/images/logo-full.png"
                alt="Bird Hills Tech"
                className="h-5 w-auto object-contain"
              />
            </div>
            {previewViewport === "desktop" && (
              <div className="hidden lg:flex items-center gap-3 text-[11px] font-semibold text-[#0D0D0D] truncate">
                <span>Custom Software</span>
                <span>Growth Marketing</span>
                <span>AI &amp; Automation</span>
                <span className="text-[#C59B27] font-bold flex items-center gap-0.5">
                  <Zap size={10} /> Campaign
                </span>
                <span>Work</span>
                <span>Pricing</span>
              </div>
            )}
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="hidden sm:inline-block px-2 py-1 rounded-lg border border-[#E4E7EC] text-[10px] font-bold text-[#0D0D0D]">
              BirdHost Cloud ↗
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-gradient-to-r from-[#D4AF37] to-[#C59B27] text-white text-[10px] font-bold">
              Book Consultation
            </span>
          </div>
        </div>

        <LivePageVisualCanvas
          activeSlug={activeSlug}
          siteScope={siteScope}
          form={form}
          focusedTarget={focusedTarget}
          onSelectTarget={handleCanvasTargetSelect}
          siteContext={siteContext}
        />
      </div>
    </div>
  );

  return (
    <div className="space-y-4 w-full min-w-0 overflow-x-clip">
      <div className="bg-[#080808] text-white rounded-3xl p-4 sm:p-5 border border-[#C59B27]/40 shadow-xl flex flex-col xl:flex-row xl:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-widest bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/40">
              WordPress 1-to-1 Visual Builder
            </span>
            <span className="text-[11px] text-neutral-400">
              Click any section on your live page to edit text, images &amp; publish immediately
            </span>
          </div>
          <h1 className="text-lg sm:text-xl font-extrabold mt-1">
            Visual Page Studio — {form.title}{" "}
            <span className="text-[#D4AF37] font-mono text-xs sm:text-sm font-bold">
              ({publicPath})
            </span>
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl bg-white/10 p-1 border border-white/15">
            <button
              type="button"
              onClick={() => setWorkspaceMode("visual")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                workspaceMode === "visual"
                  ? "bg-white text-[#080808]"
                  : "text-neutral-300 hover:text-white"
              }`}
            >
              <LayoutTemplate size={13} />
              <span>1-to-1 Visual Editor</span>
            </button>
            <button
              type="button"
              onClick={() => setWorkspaceMode("full_preview")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                workspaceMode === "full_preview"
                  ? "bg-white text-[#080808]"
                  : "text-neutral-300 hover:text-white"
              }`}
            >
              <Eye size={13} />
              <span>Full Page View</span>
            </button>
            <button
              type="button"
              onClick={() => setWorkspaceMode("outline")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                workspaceMode === "outline"
                  ? "bg-white text-[#080808]"
                  : "text-neutral-300 hover:text-white"
              }`}
            >
              <Layers size={13} />
              <span>All Pages &amp; SEO</span>
            </button>
          </div>

          <div className="inline-flex rounded-xl bg-white/10 p-1 border border-white/15">
            <button
              type="button"
              onClick={() => handleScopeSwitch("ae")}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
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
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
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
            onClick={() => handleSave()}
            disabled={isSaving}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C59B27] hover:brightness-105 text-[#080808] text-xs font-extrabold shadow-md cursor-pointer disabled:opacity-50"
          >
            <Save size={14} />
            <span>{isSaving ? "Publishing..." : "Publish Live"}</span>
          </button>

          <button
            type="button"
            onClick={() => setIsNewPageOpen(true)}
            className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-bold cursor-pointer"
          >
            <Plus size={14} />
            <span>New Page</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-[#E4E7EC] px-3.5 py-2.5 shadow-2xs flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#C59B27] mr-1">
            Core Pages:
          </span>
          {coreQuickPages.map((p) => {
            const isSelected = p.slug === activeSlug;
            const isCustomized = dbRecords.some(
              (r) => r.slug === `${siteScope}:${p.slug}` || r.slug === p.slug
            );
            return (
              <button
                key={p.slug}
                type="button"
                onClick={() => selectPage(p.slug)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  isSelected
                    ? "bg-[#080808] text-[#D4AF37] shadow-2xs"
                    : "bg-[#FAF8F5] text-[#080808] hover:bg-[#C59B27]/15 border border-[#E4E7EC]"
                }`}
              >
                <span>{p.title}</span>
                {isCustomized && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setIsPageDrawerOpen(true)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FAF8F5] hover:bg-[#C59B27]/15 border border-[#C59B27]/40 text-xs font-bold text-[#080808] cursor-pointer shrink-0"
        >
          <FolderOpen size={13} className="text-[#C59B27]" />
          <span>All {allPages.length} Pages (Services &amp; Sub-Pages)</span>
        </button>
      </div>

      {successMessage && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center gap-2 text-xs font-semibold text-emerald-800 shadow-2xs">
          <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}
      {errorMessage && (
        <div className="p-3 bg-rose-50 border border-rose-200 rounded-2xl flex items-center gap-2 text-xs font-semibold text-rose-800 shadow-2xs">
          <AlertCircle size={16} className="text-rose-600 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {workspaceMode === "full_preview" ? (
        <div className="w-full">{renderBrowserCanvasFrame()}</div>
      ) : workspaceMode === "visual" ? (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
          <form
            onSubmit={handleSave}
            className="xl:col-span-5 min-w-0 space-y-4 xl:sticky xl:top-4 xl:max-h-[calc(100vh-2rem)] xl:overflow-y-auto xl:pr-1"
          >
            <div className="bg-white rounded-2xl border border-[#E4E7EC] p-2 shadow-2xs grid grid-cols-4 gap-1">
              {[
                { id: "hero", label: "Hero Banner" },
                { id: "sections", label: `Sections (${form.sections.length})` },
                { id: "body_faq", label: "Body & FAQs" },
                { id: "seo", label: `SEO (${seoScore}%)` },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setInspectorTab(tab.id as any)}
                  className={`py-2 px-2 rounded-xl text-[11px] font-extrabold transition-all cursor-pointer truncate ${
                    inspectorTab === tab.id
                      ? "bg-[#080808] text-[#D4AF37]"
                      : "text-slate-600 hover:bg-[#FAF8F5]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {inspectorTab === "hero" && renderHeroAndImagesEditor()}

            {inspectorTab === "sections" && (
              <SectionVisualBuilder
                sections={form.sections}
                onChange={(sections) => setForm((prev) => ({ ...prev, sections }))}
                expandedSectionId={expandedSectionId}
                onExpandSection={(id) => {
                  setExpandedSectionId(id);
                  if (id) setFocusedTarget({ kind: "section", sectionId: id });
                }}
                onPreviewSection={(id) => {
                  setExpandedSectionId(id);
                  setFocusedTarget({ kind: "section", sectionId: id });
                }}
              />
            )}

            {inspectorTab === "body_faq" && renderBodyAndFaqEditor()}

            {inspectorTab === "seo" && renderSeoAndPublishPanel()}

            <button
              type="submit"
              disabled={isSaving}
              className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-[#D4AF37] via-[#C59B27] to-[#B38728] hover:brightness-105 text-[#080808] text-xs font-extrabold shadow-lg flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
            >
              <Save size={15} />
              <span>{isSaving ? "Publishing Changes..." : `Publish "${form.title}" Live`}</span>
            </button>
          </form>

          <div className="xl:col-span-7 min-w-0">{renderBrowserCanvasFrame()}</div>
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
          <div className="xl:col-span-3 min-w-0 bg-white rounded-2xl border border-[#E4E7EC] p-4 shadow-2xs space-y-3 xl:sticky xl:top-4">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search pages or URLs..."
                className="w-full pl-8 pr-3 py-2 rounded-xl border border-[#E4E7EC] bg-[#FAF8F5] text-xs text-[#080808]"
              />
            </div>
            <div className="max-h-[480px] overflow-y-auto space-y-1.5 pr-1">
              {filteredPages.map((p) => {
                const isSelected = p.slug === activeSlug;
                return (
                  <button
                    key={p.slug}
                    type="button"
                    onClick={() => selectPage(p.slug)}
                    className={`w-full text-left p-2.5 rounded-xl border cursor-pointer ${
                      isSelected
                        ? "bg-[#080808] text-white border-[#C59B27]"
                        : "bg-white border-[#E4E7EC] hover:bg-[#FAF8F5]"
                    }`}
                  >
                    <div className="text-xs font-bold truncate">{p.title}</div>
                    <div className="text-[10px] font-mono text-[#C59B27] truncate">{p.publicPath}</div>
                  </button>
                );
              })}
            </div>
          </div>

          <form onSubmit={handleSave} className="xl:col-span-6 min-w-0 space-y-5">
            {renderHeroAndImagesEditor()}
            <SectionVisualBuilder
              sections={form.sections}
              onChange={(sections) => setForm((prev) => ({ ...prev, sections }))}
              expandedSectionId={expandedSectionId}
              onExpandSection={setExpandedSectionId}
              onPreviewSection={(id) => {
                setExpandedSectionId(id);
                setFocusedTarget({ kind: "section", sectionId: id });
                setInspectorTab("sections");
                setWorkspaceMode("visual");
              }}
            />
            {renderBodyAndFaqEditor()}
          </form>

          <div className="xl:col-span-3 min-w-0 space-y-4 xl:sticky xl:top-4">
            {renderSeoAndPublishPanel()}
            <button
              type="button"
              onClick={() => handleSave()}
              disabled={isSaving}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C59B27] text-[#080808] text-xs font-extrabold shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <Save size={15} />
              <span>{isSaving ? "Publishing..." : "Publish / Update Page"}</span>
            </button>
          </div>
        </div>
      )}

      {isPageDrawerOpen && (
        <div className="fixed inset-0 z-50 bg-[#050505]/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[85vh] flex flex-col overflow-hidden shadow-2xl border border-[#C59B27]/30">
            <div className="p-5 bg-[#080808] text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Globe size={18} className="text-[#D4AF37]" />
                <div>
                  <h3 className="text-sm font-extrabold">
                    All Editable Website Pages ({allPages.length})
                  </h3>
                  <p className="text-[11px] text-neutral-400">
                    Select any Core Page, Service Hub, Sub-Service, or Custom Landing Page
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsPageDrawerOpen(false)}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <div className="p-4 border-b border-[#E4E7EC] space-y-3 bg-[#FAF8F5]">
              <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by page name or URL slug (e.g. whatsapp-ai-bots, pricing, about)..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#E4E7EC] bg-white text-xs text-[#080808] focus:outline-none focus:border-[#C59B27]"
                />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(["All", "Core Pages", "Services", "Sub-Services", "Custom Pages"] as const).map(
                  (grp) => (
                    <button
                      key={grp}
                      type="button"
                      onClick={() => setGroupFilter(grp)}
                      className={`px-3 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                        groupFilter === grp
                          ? "bg-[#080808] text-[#D4AF37]"
                          : "bg-white text-slate-600 border border-[#E4E7EC] hover:bg-slate-50"
                      }`}
                    >
                      {grp}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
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
                    className={`text-left p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-2 ${
                      isSelected
                        ? "bg-[#080808] text-white border-[#C59B27]"
                        : "bg-white border-[#E4E7EC] hover:border-[#C59B27]/50 hover:bg-[#FAF8F5]"
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold truncate">{p.title}</span>
                        {isCustomized && (
                          <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                        )}
                      </div>
                      <div
                        className={`text-[10px] font-mono truncate mt-0.5 ${
                          isSelected ? "text-[#D4AF37]" : "text-neutral-500"
                        }`}
                      >
                        {p.publicPath}
                      </div>
                    </div>
                    <ChevronRight size={14} className="text-[#C59B27] shrink-0" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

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
                placeholder="e.g. Custom ERP Software Solutions"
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
                  placeholder="custom-erp-software"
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
