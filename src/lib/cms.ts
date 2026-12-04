import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { ALL_SERVICE_SUB_SERVICES } from "@/data/services";

export type SiteRegion = "ae" | "global";

export interface ManagedFaqItem {
  question: string;
  answer: string;
}

export interface ManagedImageBlock {
  id: string;
  label: string;
  url: string;
  alt: string;
  caption?: string;
}

export type VisualSectionType =
  | "split_feature"
  | "cards_grid"
  | "stats_bar"
  | "cta_banner"
  | "gallery_grid"
  | "rich_text";

export interface VisualSectionCardItem {
  id: string;
  title: string;
  subtitle?: string;
  badge?: string;
  image?: string;
  link?: string;
  ctaText?: string;
  price?: string;
  billing?: string;
  bullets?: string[];
}

export interface VisualSectionStatItem {
  id: string;
  value: string;
  label: string;
  note?: string;
}

export interface VisualComparisonRow {
  id: string;
  criterion: string;
  traditional: string;
  birdhills: string;
}

export interface VisualSectionBlock {
  id: string;
  sectionKey?: string;
  type: VisualSectionType;
  label: string;
  visible: boolean;
  theme?: "light" | "dark" | "cream";
  eyebrow?: string;
  headline?: string;
  subcopy?: string;
  bodyHtml?: string;
  image?: string;
  imageAlt?: string;
  imagePosition?: "left" | "right";
  ctaText?: string;
  ctaLink?: string;
  showWhatsApp?: boolean;
  bannerEyebrow?: string;
  bannerTitle?: string;
  bannerCopy?: string;
  bannerCtaText?: string;
  bannerCtaLink?: string;
  cards?: VisualSectionCardItem[];
  stats?: VisualSectionStatItem[];
  images?: ManagedImageBlock[];
  comparisonRows?: VisualComparisonRow[];
}

export interface ManagedPageContentData {
  slug: string;
  title: string;
  status: "published" | "draft";
  isCustomPage?: boolean;
  heroEyebrow?: string;
  heroHeadline?: string;
  heroSubcopy?: string;
  heroImage?: string;
  secondaryImage?: string;
  bodyHtml?: string;
  ctaText?: string;
  ctaLink?: string;
  sections?: VisualSectionBlock[];
  galleryImages?: ManagedImageBlock[];
  faqs?: ManagedFaqItem[];
  seoTitle?: string;
  seoDescription?: string;
  focusKeyword?: string;
  keywords?: string;
  canonicalUrl?: string;
  robots?: "index, follow" | "noindex, follow" | "noindex, nofollow";
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  schemaType?: string;
}

export interface PageRegistryEntry {
  slug: string;
  publicPath: string;
  title: string;
  group: "Core Pages" | "Services" | "Sub-Services";
  defaultHeroImage?: string;
  defaultEyebrow?: string;
  defaultHeadline?: string;
  defaultSubcopy?: string;
  defaultSeoTitle?: string;
  defaultSeoDescription?: string;
}

export function getActiveRegion(): SiteRegion {
  const envRegion = (process.env.NEXT_PUBLIC_REGION || "ae").toLowerCase();
  return envRegion === "global" ? "global" : "ae";
}

export function getSiteBaseUrl(region: SiteRegion = getActiveRegion()): string {
  return region === "ae" ? "https://ae.birdhillstech.com" : "https://birdhillstech.com";
}

export function getSiteBrandName(region: SiteRegion = getActiveRegion()): string {
  return region === "ae" ? "Bird Hills Tech Dubai" : "Bird Hills Tech Global";
}

export const CORE_MANAGED_PAGES: PageRegistryEntry[] = [
  {
    slug: "homepage",
    publicPath: "/",
    title: "Homepage",
    group: "Core Pages",
    defaultHeroImage: "/images/generated/hero_web_dev.jpg",
    defaultEyebrow: "TECHNOLOGY × CREATIVE × GROWTH",
    defaultHeadline: "Your Dubai Digital Growth Partner",
    defaultSubcopy:
      "We combine web development, creative design and digital marketing to build powerful digital experiences and measurable business growth.",
    defaultSeoTitle: "Bird Hills Tech Dubai | Custom Software, Performance Marketing & AI Automation",
    defaultSeoDescription:
      "Bespoke Next.js 16 web applications, custom CRM & ERP portals, Google Maps 3-Pack SEO, and 24/7 AI WhatsApp automation in Dubai & UAE.",
  },
  {
    slug: "about",
    publicPath: "/about",
    title: "About Us",
    group: "Core Pages",
    defaultHeroImage: "/images/generated/page_about_hero.jpg",
    defaultEyebrow: "ABOUT BIRD HILLS TECH",
    defaultHeadline: "Built to bridge the divide between technology and growth.",
    defaultSubcopy:
      "Bird Hills Tech is a modern technology, creative, and digital growth firm. We engineer digital assets that command commercial authority and generate real business revenue worldwide.",
    defaultSeoTitle: "About Us | Bird Hills Tech Dubai",
    defaultSeoDescription:
      "Learn about Bird Hills Tech, uniting senior software engineers, creative designers, and performance marketing specialists.",
  },
  {
    slug: "campaign",
    publicPath: "/campaign",
    title: "Ads Campaign Landing Page",
    group: "Core Pages",
    defaultHeroImage: "/images/generated/bird_hills_tech_banner_3d.jpg",
    defaultEyebrow: "ENTERPRISE SOFTWARE ENGINEERING × GROWTH MARKETING · UAE 2026 CAMPAIGN",
    defaultHeadline: "Scale Your Revenue with Custom Software & High-ROI Marketing",
    defaultSubcopy:
      "We engineer bespoke Next.js 16 web applications, custom CRM platforms, and execute hyper-targeted Google Search & Meta Ads campaigns tailored to drive verified commercial revenue in Dubai & UAE.",
    defaultSeoTitle: "Custom Software & Performance Marketing Campaign | Bird Hills Tech",
    defaultSeoDescription:
      "Claim 20% off bespoke Next.js 16 software engineering, custom CRM portals, and high-ROI Google Ads with direct WhatsApp consultation.",
  },
  {
    slug: "services",
    publicPath: "/services",
    title: "Services Hub",
    group: "Core Pages",
    defaultHeroImage: "/images/generated/hero_web_dev.jpg",
    defaultEyebrow: "CORE PRACTICE DISCIPLINES · UAE & GCC",
    defaultHeadline: "Precision technology, bold creative & verified commercial growth.",
    defaultSubcopy:
      "From custom software and AI search to automated CRM pipelines and performance marketing—we build market-dominating digital operations for ambitious enterprises.",
    defaultSeoTitle: "Digital Services & Practice Areas | Bird Hills Tech Dubai",
    defaultSeoDescription:
      "Explore custom software development, Google Ads, Local SEO, AI automation, CRM pipelines, branding, and CRO analytics.",
  },
  {
    slug: "pricing",
    publicPath: "/pricing",
    title: "Pricing Packages",
    group: "Core Pages",
    defaultHeroImage: "/images/generated/visual_executive_growth.jpg",
    defaultEyebrow: "TRANSPARENT COMMERCIAL PRICING",
    defaultHeadline: "Predictable investments. Exceptional digital returns.",
    defaultSubcopy:
      "No hidden agency fees, bloated markups, or vendor lock-in. Explore our transparent investment tiers designed for ambitious businesses worldwide.",
    defaultSeoTitle: "Transparent Corporate Pricing (AED) | Bird Hills Tech Dubai",
    defaultSeoDescription:
      "Clear investment tiers for enterprise Next.js web development, custom software, and performance growth marketing.",
  },
  {
    slug: "work",
    publicPath: "/work",
    title: "Case Studies & Work",
    group: "Core Pages",
    defaultHeroImage: "/images/generated/page_work_hero.jpg",
    defaultEyebrow: "PROVEN RESULTS & CASE STUDIES",
    defaultHeadline: "Real engineering. Measurable commercial impact.",
    defaultSubcopy:
      "Explore selected digital experiences and custom platforms engineered across technology, creative brand architecture, and performance acquisition for ambitious global enterprises.",
    defaultSeoTitle: "Selected Work & Case Studies | Bird Hills Tech Dubai",
    defaultSeoDescription:
      "Explore our portfolio of enterprise web platforms, e-commerce stores, brand identities, and AI automation systems.",
  },
  {
    slug: "contact",
    publicPath: "/contact",
    title: "Contact & Inquiry",
    group: "Core Pages",
    defaultHeroImage: "/images/generated/page_contact_hero.jpg",
    defaultEyebrow: "DIRECT ENGAGEMENT",
    defaultHeadline: "Let's talk about your next digital milestone.",
    defaultSubcopy:
      "Whether you are planning an enterprise web application, corporate rebrand, or high-intent customer acquisition campaign, our team is ready to assist.",
    defaultSeoTitle: "Contact Us | Start a Project | Bird Hills Tech Dubai",
    defaultSeoDescription:
      "Get in touch with Bird Hills Tech. Discuss web development, custom software, or high-ROI digital marketing with our senior team.",
  },
  {
    slug: "book-a-meeting",
    publicPath: "/book-a-meeting",
    title: "Book a Strategy Meeting",
    group: "Core Pages",
    defaultHeroImage: "/images/generated/page_contact_hero.jpg",
    defaultEyebrow: "EXECUTIVE BRIEFING & STRATEGY",
    defaultHeadline: "Book a Strategic Consultation.",
    defaultSubcopy:
      "Schedule a dedicated 45-minute briefing with our senior technology directors and solution architects at our Dubai offices or via secure video conference.",
    defaultSeoTitle: "Book a Consultation | Bird Hills Tech Dubai",
    defaultSeoDescription:
      "Schedule an executive consultation with our senior software engineering and performance marketing leads.",
  },
  {
    slug: "privacy-policy",
    publicPath: "/privacy-policy",
    title: "Privacy Policy",
    group: "Core Pages",
  },
  {
    slug: "terms",
    publicPath: "/terms",
    title: "Terms of Service",
    group: "Core Pages",
  },
];

export const SERVICE_MANAGED_PAGES: PageRegistryEntry[] = [
  {
    slug: "services/web-development",
    publicPath: "/services/web-development",
    title: "Custom Software & Web Development",
    group: "Services",
    defaultHeroImage: "/images/generated/service_web_development.jpg",
  },
  {
    slug: "services/digital-marketing",
    publicPath: "/services/digital-marketing",
    title: "Digital Marketing & Performance Ads",
    group: "Services",
    defaultHeroImage: "/images/generated/service_digital_marketing.jpg",
  },
  {
    slug: "services/google-business-profile-local-seo",
    publicPath: "/services/google-business-profile-local-seo",
    title: "Google Business Profile & Local SEO",
    group: "Services",
    defaultHeroImage: "/images/generated/service_local_seo.jpg",
  },
  {
    slug: "services/ai-seo-search",
    publicPath: "/services/ai-seo-search",
    title: "AI SEO & Search (AEO & GEO)",
    group: "Services",
    defaultHeroImage: "/images/generated/service_ai_seo.jpg",
  },
  {
    slug: "services/ai-automation",
    publicPath: "/services/ai-automation",
    title: "AI Automation & WhatsApp Bots",
    group: "Services",
    defaultHeroImage: "/images/generated/service_ai_automation.jpg",
  },
  {
    slug: "services/crm-marketing-automation",
    publicPath: "/services/crm-marketing-automation",
    title: "CRM & Marketing Automation",
    group: "Services",
    defaultHeroImage: "/images/generated/service_crm_marketing.jpg",
  },
  {
    slug: "services/branding-creative",
    publicPath: "/services/branding-creative",
    title: "Branding & Creative Design",
    group: "Services",
    defaultHeroImage: "/images/generated/service_branding_creative.jpg",
  },
  {
    slug: "services/analytics-cro",
    publicPath: "/services/analytics-cro",
    title: "Analytics & CRO Funnels",
    group: "Services",
    defaultHeroImage: "/images/generated/service_analytics_cro.jpg",
  },
];

export function getAllManagedPageRegistry(): PageRegistryEntry[] {
  const subPages: PageRegistryEntry[] = [];
  for (const [serviceSlug, subGroup] of Object.entries(ALL_SERVICE_SUB_SERVICES)) {
    for (const [subSlug, detail] of Object.entries(subGroup)) {
      subPages.push({
        slug: `services/${serviceSlug}/${subSlug}`,
        publicPath: `/services/${serviceSlug}/${subSlug}`,
        title: `${detail.title} (${detail.parentName})`,
        group: "Sub-Services",
        defaultHeroImage: detail.heroImage,
        defaultHeadline: detail.title,
        defaultSeoTitle: `${detail.title} | Bird Hills Tech`,
        defaultSeoDescription: detail.heroSubcopy,
      });
    }
  }

  return [...CORE_MANAGED_PAGES, ...SERVICE_MANAGED_PAGES, ...subPages];
}

export function normalizePageSlug(rawSlug: string): string {
  return rawSlug
    .trim()
    .toLowerCase()
    .replace(/^\/+|\/+$/g, "")
    .replace(/\s+/g, "-");
}

export function parsePageRecord(record: {
  slug: string;
  title: string;
  contentJson: string;
  seoTitle?: string | null;
  seoDescription?: string | null;
}): ManagedPageContentData {
  let parsed: Record<string, any> = {};
  try {
    parsed = JSON.parse(record.contentJson || "{}");
  } catch {
    parsed = {};
  }

  // Strip optional region prefix for normalized public slug
  const cleanSlug = record.slug.replace(/^(ae:|global:)/, "");

  return {
    slug: cleanSlug,
    title: record.title,
    status: parsed.status === "draft" ? "draft" : "published",
    isCustomPage: Boolean(parsed.isCustomPage) || cleanSlug.startsWith("page:"),
    heroEyebrow: parsed.heroEyebrow || undefined,
    heroHeadline: parsed.heroHeadline || undefined,
    heroSubcopy: parsed.heroSubcopy || undefined,
    heroImage: parsed.heroImage || undefined,
    secondaryImage: parsed.secondaryImage || undefined,
    bodyHtml: parsed.bodyHtml || undefined,
    ctaText: parsed.ctaText || undefined,
    ctaLink: parsed.ctaLink || undefined,
    sections: Array.isArray(parsed.sections) ? parsed.sections : undefined,
    galleryImages: Array.isArray(parsed.galleryImages) ? parsed.galleryImages : undefined,
    faqs: Array.isArray(parsed.faqs) ? parsed.faqs : undefined,
    seoTitle: record.seoTitle || parsed.seoTitle || undefined,
    seoDescription: record.seoDescription || parsed.seoDescription || undefined,
    focusKeyword: parsed.focusKeyword || undefined,
    keywords: parsed.keywords || undefined,
    canonicalUrl: parsed.canonicalUrl || undefined,
    robots: parsed.robots || "index, follow",
    ogTitle: parsed.ogTitle || undefined,
    ogDescription: parsed.ogDescription || undefined,
    ogImage: parsed.ogImage || undefined,
    schemaType: parsed.schemaType || undefined,
  };
}

export async function getManagedPageData(
  slug: string,
  region: SiteRegion = getActiveRegion()
): Promise<ManagedPageContentData | null> {
  const normalized = normalizePageSlug(slug) || "homepage";
  const scopedSlug = `${region}:${normalized}`;

  try {
    const records = await prisma.pageContent.findMany({
      where: {
        slug: {
          in: [scopedSlug, normalized],
        },
      },
    });

    const scopedMatch = records.find((r) => r.slug === scopedSlug);
    const genericMatch = records.find((r) => r.slug === normalized);
    const match = scopedMatch || genericMatch;

    if (!match) return null;
    return parsePageRecord(match);
  } catch {
    return null;
  }
}

export async function getPublishedCustomPages(region: SiteRegion = getActiveRegion()): Promise<ManagedPageContentData[]> {
  try {
    const prefix = `${region}:page:`;
    const records = await prisma.pageContent.findMany({
      where: {
        slug: {
          startsWith: prefix,
        },
      },
      orderBy: { updatedAt: "desc" },
    });

    return records
      .map(parsePageRecord)
      .filter((p) => p.status === "published")
      .map((p) => ({
        ...p,
        slug: p.slug.replace(/^page:/, ""),
      }));
  } catch {
    return [];
  }
}

export async function buildManagedMetadata(options: {
  slug: string;
  fallbackTitle: string;
  fallbackDescription: string;
  fallbackImage?: string;
  canonicalPath?: string;
  region?: SiteRegion;
}): Promise<Metadata> {
  const region = options.region || getActiveRegion();
  const baseUrl = getSiteBaseUrl(region);
  const siteName = getSiteBrandName(region);
  const cms = await getManagedPageData(options.slug, region);

  const title = cms?.seoTitle || options.fallbackTitle;
  const description = cms?.seoDescription || options.fallbackDescription;
  const canonicalUrl =
    cms?.canonicalUrl ||
    (options.canonicalPath
      ? `${baseUrl}${options.canonicalPath.startsWith("/") ? options.canonicalPath : `/${options.canonicalPath}`}`
      : baseUrl);
  const image = cms?.ogImage || cms?.heroImage || options.fallbackImage || "/images/generated/hero_web_dev.jpg";

  const keywords = cms?.keywords
    ? cms.keywords
        .split(",")
        .map((k) => k.trim())
        .filter(Boolean)
    : undefined;

  const robotsDirective = cms?.robots || "index, follow";
  const indexAllowed = !robotsDirective.includes("noindex");
  const followAllowed = !robotsDirective.includes("nofollow");

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        "en-AE": `https://ae.birdhillstech.com${options.canonicalPath || ""}`,
        "en-US": `https://birdhillstech.com${options.canonicalPath || ""}`,
        "x-default": `https://birdhillstech.com${options.canonicalPath || ""}`,
      },
    },
    robots: {
      index: indexAllowed,
      follow: followAllowed,
    },
    openGraph: {
      title: cms?.ogTitle || title,
      description: cms?.ogDescription || description,
      url: canonicalUrl,
      siteName,
      locale: region === "ae" ? "en_AE" : "en_US",
      type: "website",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: cms?.ogTitle || title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: cms?.ogTitle || title,
      description: cms?.ogDescription || description,
      images: [image],
    },
  };
}
