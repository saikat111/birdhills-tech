import type { SiteRegion, VisualSectionBlock, PageRegistryEntry } from "@/lib/cms";
import { ALL_SERVICE_SUB_SERVICES } from "@/data/services";
import { BIRDHOST_URL } from "@/lib/whmcs";

export function findManagedSection(
  sections: VisualSectionBlock[] | undefined | null,
  sectionKey: string
): VisualSectionBlock | undefined {
  if (!sections || sections.length === 0) return undefined;
  return sections.find((s) => s.sectionKey === sectionKey || s.id === sectionKey);
}

const NATIVE_HOMEPAGE_KEYS = new Set([
  "core_pillars",
  "campaign_banner",
  "comparison_matrix",
  "final_cta",
]);

export function getExtraHomepageSections(
  sections: VisualSectionBlock[] | undefined | null
): VisualSectionBlock[] {
  if (!sections) return [];
  return sections.filter(
    (s) => !s.sectionKey || !NATIVE_HOMEPAGE_KEYS.has(s.sectionKey)
  );
}

export function getDefaultPageSections(
  cleanSlug: string,
  region: SiteRegion,
  registryEntry?: PageRegistryEntry
): VisualSectionBlock[] {
  const isAe = region === "ae";
  const slug = cleanSlug.replace(/^(ae:|global:)/, "");

  if (slug === "homepage") {
    return [
      {
        id: "core_pillars",
        sectionKey: "core_pillars",
        type: "cards_grid",
        label: "Core Practice Areas (3 Pillar Cards + BirdHost Banner)",
        visible: true,
        theme: "cream",
        eyebrow: isAe ? "OUR 3 CORE PRACTICE AREAS IN UAE" : "OUR 3 CORE PRACTICE AREAS",
        headline: "Built for Sub-Second Speed & Revenue",
        subcopy:
          "We focus exclusively on the disciplines that scale ambitious businesses: bespoke software engineering, high-ROAS commercial marketing, and autonomous AI lead systems.",
        cards: [
          {
            id: "pillar-software",
            badge: "Sub-Second Speed",
            title: "Custom Software & Web Apps",
            subtitle: isAe
              ? "Enterprise Next.js web applications, custom CRMs, and e-commerce with Apple Pay in Dubai."
              : "Enterprise Next.js 16 web applications, custom CRM/ERP portals, and scalable SaaS platforms.",
            image: "/images/generated/hero_web_dev.jpg",
            price: isAe ? "AED 4,500" : "$1,250",
            billing: "custom scope",
            ctaText: "Explore Custom Software",
            link: "/services/web-development",
            bullets: [
              "Sub-0.8s Largest Contentful Paint (LCP)",
              "Type-Safe Next.js 16 + React 19 Architecture",
              "100% Intellectual Property & Source Ownership",
              "Zero Third-Party Plugin Bloat or Vulnerabilities",
              "Role-Based Access Control (RBAC) & Custom APIs",
            ],
          },
          {
            id: "pillar-marketing",
            badge: "High ROAS",
            title: isAe ? "Growth Marketing & Local SEO" : "Growth Marketing & SEO",
            subtitle: isAe
              ? "Google Search Ads, Dubai Maps 3-Pack, and Generative AI Search (AEO/GEO)."
              : "High-intent Google Ads, B2B lead generation, and generative AI search optimization.",
            image: "/images/generated/hero_marketing_telemetry.jpg",
            price: isAe ? "AED 1,500" : "$760",
            billing: "/ month",
            ctaText: isAe ? "Explore UAE Marketing Campaigns" : "Explore Marketing Campaigns",
            link: "/services/digital-marketing",
            bullets: [
              "Commercial High-Intent Keyword Targeting",
              "Server-Side Tracking (Meta CAPI & GA4)",
              isAe
                ? "Top-3 Google Maps Rankings in Dubai"
                : "Citations in ChatGPT, Gemini & Perplexity",
              "Strict Ad Waste Reduction & Negative Keyword Lists",
              "Transparent Weekly Revenue & Lead Attribution",
            ],
          },
          {
            id: "pillar-ai",
            badge: "24/7 Autonomous",
            title: "AI Agents & CRM Automation",
            subtitle:
              "24/7 autonomous WhatsApp sales bots, CRM pipelines, and automated n8n workflows.",
            image: "/images/generated/hero_ai_automation.jpg",
            price: isAe ? "AED 3,500" : "$950",
            billing: "turnkey setup",
            ctaText: "Explore AI & CRM Automation",
            link: "/services/ai-automation",
            bullets: [
              "24/7 Conversational WhatsApp Lead Qualification",
              "Automated HubSpot, Zoho & Custom CRM Sync",
              "n8n Event-Driven API & Invoice Workflows",
              "Instant Lead Routing & Calendar Reminders",
              "Zero-Retention Private Enterprise AI Privacy",
            ],
          },
        ],
        bannerEyebrow: "BIRDHOST.CLOUD · A BIRD HILLS TECH COMPANY",
        bannerTitle: "Looking to Buy Domains, Corporate Email, or NVMe Cloud Hosting?",
        bannerCopy: `Our dedicated cloud infrastructure company BirdHost handles all domain registrations (${
          isAe ? ".ae, " : ""
        }.com, .ai), VPS nodes, SSL certificates, and managed hosting plans with instant automated provisioning.`,
        bannerCtaText: "Buy on BirdHost.cloud",
        bannerCtaLink: BIRDHOST_URL,
      },
      {
        id: "campaign_banner",
        sectionKey: "campaign_banner",
        type: "cta_banner",
        label: "Limited Growth Campaign Banner",
        visible: true,
        theme: "dark",
        eyebrow: isAe ? "LIMITED UAE 2026 GROWTH CAMPAIGN" : "LIMITED 2026 GROWTH CAMPAIGN",
        headline: isAe
          ? "Save 20% on Custom Software + High-ROI Dubai Marketing"
          : "Save 20% on Custom Software + High-ROI Growth Marketing",
        subcopy:
          "Launch your custom Next.js 16 web platform and Google Ads growth funnel together—plus receive 1 Year Free Cloud Hosting & Domain provisioned through our cloud division, BirdHost.cloud.",
        image: "/images/generated/bird_hills_tech_banner_3d.jpg",
        imageAlt: "Bird Hills Tech Software & Growth Marketing Campaign Banner",
        ctaText: "Claim 20% Campaign Offer",
        ctaLink: "/campaign",
        bannerCtaText: "Buy Domains & Hosting (BirdHost.cloud)",
        bannerCtaLink: BIRDHOST_URL,
        showWhatsApp: false,
      },
      {
        id: "comparison_matrix",
        sectionKey: "comparison_matrix",
        type: "rich_text",
        label: "Executive Comparison Matrix (Bird Hills vs Agencies)",
        visible: true,
        theme: "light",
        eyebrow: "EXECUTIVE ADVANTAGE & COMPARISON",
        headline: "Why Global Enterprises Choose Bird Hills Tech Over Traditional Agencies",
        subcopy:
          "See the concrete difference between generic outsourced agencies and a dedicated technology, creative, and digital growth partner worldwide.",
        comparisonRows: [
          {
            id: "cmp-1",
            criterion: "Code & Asset Ownership",
            traditional:
              "Proprietary lock-in, withheld code repositories, recurring licensing fees.",
            birdhills:
              "Complete ownership transfer. You retain your code, databases, design tokens, and Git repos permanently.",
          },
          {
            id: "cmp-2",
            criterion: "Speed & User Experience",
            traditional:
              "Bloated 3-5s load times on mobile due to 40+ third-party WordPress plugins.",
            birdhills:
              "Ultra-fast loading (99+ Lighthouse performance). Built on Next.js with zero runtime bloat.",
          },
          {
            id: "cmp-3",
            criterion: "Marketing & Growth Attribution",
            traditional:
              "Reports vanity impressions, superficial clicks, and unverifiable bounce rates.",
            birdhills:
              "Closed-loop revenue tracking. Every dollar tied to verified leads in your CRM.",
          },
          {
            id: "cmp-4",
            criterion: "Hosting & Server Latency",
            traditional: "Shared legacy offshore servers with sluggish multi-second latency.",
            birdhills: "Pure NVMe edge cloud infrastructure with ultra-low global latency.",
          },
          {
            id: "cmp-5",
            criterion: "Senior Technical Accountability",
            traditional:
              "Outsourced offshore teams hiding behind impersonal ticket support queues.",
            birdhills:
              "Direct senior engineering advisory and dedicated strategic project directors worldwide.",
          },
          {
            id: "cmp-6",
            criterion: "AI & Automation Capabilities",
            traditional:
              "Generic robotic chatbots that fail to understand domain logic or business context.",
            birdhills:
              "Autonomous AI agents & WhatsApp Cloud API workflows trained strictly on your knowledge base.",
          },
        ],
      },
      {
        id: "final_cta",
        sectionKey: "final_cta",
        type: "cta_banner",
        label: "Final Conversion CTA Banner",
        visible: true,
        theme: "dark",
        eyebrow: "CONNECT WITH BIRD HILLS TECH · WORLDWIDE",
        headline: "Let's engineer your commercial advantage.",
        subcopy:
          "Whether you need a high-speed corporate web platform, custom domain solutions, automated AI workflows, or market-dominating SEO, let's talk about what's next.",
        ctaText: "Start a Project",
        ctaLink: "/contact",
        bannerCtaText: "Book a Meeting",
        bannerCtaLink: "/book-a-meeting",
        showWhatsApp: true,
      },
    ];
  }

  if (slug === "about") {
    return [
      {
        id: "about_philosophy",
        sectionKey: "about_philosophy",
        type: "split_feature",
        label: "Our Philosophy & Engineering Story",
        visible: true,
        theme: "light",
        eyebrow: "OUR PHILOSOPHY",
        headline:
          "Technology should not simply exist. It should create commercial momentum for the business behind it.",
        subcopy:
          "Bird Hills Tech bridges software architects, brand designers, and performance marketing specialists under one unified team with complete source ownership.",
        image: "/images/generated/page_about_office.jpg",
        imageAlt: "Bird Hills Tech Executive Offices",
        imagePosition: "right",
        ctaText: "Meet Our Engineering Team",
        ctaLink: "/contact",
        showWhatsApp: true,
      },
      {
        id: "about_standards",
        sectionKey: "about_standards",
        type: "cards_grid",
        label: "Core Standards & Safeguards",
        visible: true,
        theme: "cream",
        eyebrow: "BUILT FOR ENTERPRISE TRUST",
        headline: "How We Deliver Reliable Digital Assets",
        cards: [
          {
            id: "std-1",
            badge: "Architecture",
            title: "Next.js 16 & Edge Speed",
            subtitle: "Server-side rendering, strict TypeScript safety, and Core Web Vitals optimization.",
            image: "/images/generated/visual_code_editor.jpg",
            link: "/services/web-development",
          },
          {
            id: "std-2",
            badge: "Ownership",
            title: "100% IP & Repo Ownership",
            subtitle: "Full handover of repositories, cloud configurations, and design assets.",
            image: "/images/generated/visual_executive_growth.jpg",
            link: "/pricing",
          },
          {
            id: "std-3",
            badge: "Cloud Division",
            title: "BirdHost.cloud Infrastructure",
            subtitle: "Dedicated .ae/.com domains, NVMe cloud nodes, and zero-downtime migrations.",
            image: "/images/generated/hero_hosting_cloud.jpg",
            link: BIRDHOST_URL,
          },
        ],
      },
      {
        id: "final_cta",
        sectionKey: "final_cta",
        type: "cta_banner",
        label: "Final Conversion CTA Banner",
        visible: true,
        theme: "dark",
        eyebrow: "CONNECT WITH BIRD HILLS TECH",
        headline: "Let's engineer your commercial advantage.",
        subcopy: "Book a strategy briefing or connect directly with our senior leads on WhatsApp.",
        ctaText: "Start a Project",
        ctaLink: "/contact",
        showWhatsApp: true,
      },
    ];
  }

  if (slug === "campaign") {
    return [
      {
        id: "campaign_highlight",
        sectionKey: "campaign_highlight",
        type: "split_feature",
        label: "Campaign Overview Split",
        visible: true,
        theme: "dark",
        eyebrow: isAe ? "UAE SOFTWARE & MARKETING OFFER" : "GLOBAL SOFTWARE & MARKETING OFFER",
        headline: "Custom Software + Google Ads + AI WhatsApp Funnel (20% Off)",
        subcopy:
          "Built specifically for companies ready to convert ad spend into immediate WhatsApp consultations and high-speed custom web platforms.",
        image: "/images/generated/bird_hills_tech_banner_3d.jpg",
        imageAlt: "Growth Marketing & Software Bundle",
        imagePosition: "right",
        ctaText: "Claim 20% Offer Now",
        ctaLink: "/contact",
        showWhatsApp: true,
      },
      {
        id: "campaign_offers",
        sectionKey: "campaign_offers",
        type: "cards_grid",
        label: "Campaign Offer Packages",
        visible: true,
        theme: "cream",
        eyebrow: "CAMPAIGN BUNDLES",
        headline: "Choose Your High-ROI Growth Track",
        cards: [
          {
            id: "camp-1",
            badge: "Best Value",
            title: "Custom Software + Funnel Bundle",
            subtitle: "Conversion landing architecture, Next.js speed, and full CRM integration.",
            image: "/images/generated/hero_web_dev.jpg",
            price: isAe ? "AED 4,500" : "$1,250",
            billing: "custom scope",
            link: "/contact",
          },
          {
            id: "camp-2",
            badge: "Lead Engine",
            title: "Google Ads & Local SEO Sprint",
            subtitle: "Commercial search keywords, Maps 3-Pack authority, and negative keyword shields.",
            image: "/images/generated/hero_marketing_telemetry.jpg",
            price: isAe ? "AED 1,500" : "$760",
            billing: "/ month",
            link: "/services/digital-marketing",
          },
          {
            id: "camp-3",
            badge: "Instant Capture",
            title: "AI WhatsApp Lead Qualification",
            subtitle: "24/7 bilingual qualification workflows integrated directly to your sales team.",
            image: "/images/generated/hero_ai_automation.jpg",
            price: isAe ? "AED 3,500" : "$950",
            billing: "turnkey setup",
            link: "/services/ai-automation",
          },
        ],
      },
      {
        id: "final_cta",
        sectionKey: "final_cta",
        type: "cta_banner",
        label: "Final Conversion CTA Banner",
        visible: true,
        theme: "dark",
        eyebrow: "DIRECT WHATSAPP DESK",
        headline: "Launch Your Growth Campaign This Week",
        subcopy: "Message our senior strategy team directly on WhatsApp for immediate pricing.",
        ctaText: "Book a Strategy Call",
        ctaLink: "/contact",
        showWhatsApp: true,
      },
    ];
  }

  if (slug === "contact") {
    return [
      {
        id: "contact_advisory",
        sectionKey: "contact_advisory",
        type: "split_feature",
        label: "Direct Advisory & Support Channels",
        visible: true,
        theme: "light",
        eyebrow: "DIRECT CONSULTATION",
        headline: "Speak Directly With Senior Software & Growth Engineers",
        subcopy: isAe
          ? "Deira - Stone Building - Al Baraha - Dubai, UAE · Monday to Saturday 9:00 AM – 6:00 PM GST"
          : "Global Delivery Hubs: London · New York · Singapore · 24/7 Worldwide Support",
        image: "/images/generated/page_contact_support.jpg",
        imageAlt: "Bird Hills Tech Advisory Desk",
        imagePosition: "left",
        ctaText: "Schedule Video Call",
        ctaLink: "/book-a-meeting",
        showWhatsApp: true,
      },
    ];
  }

  if (slug === "pricing") {
    return [
      {
        id: "pricing_guarantee",
        sectionKey: "pricing_guarantee",
        type: "split_feature",
        label: "Zero-Lock-In & Scope Guarantee",
        visible: true,
        theme: "cream",
        eyebrow: "COMMERCIAL TRANSPARENCY",
        headline: "Fixed Milestones & Complete Code Ownership",
        subcopy:
          "Every package includes clean TypeScript architecture, Supabase/PostgreSQL scalability, technical SEO schema, and zero recurring licensing traps.",
        image: "/images/generated/page_pricing_guarantee.jpg",
        imageAlt: "Bird Hills Tech Ownership Guarantee",
        imagePosition: "right",
        ctaText: "Request Custom Quote",
        ctaLink: "/contact",
        showWhatsApp: true,
      },
      {
        id: "final_cta",
        sectionKey: "final_cta",
        type: "cta_banner",
        label: "Final Conversion CTA Banner",
        visible: true,
        theme: "dark",
        eyebrow: "CUSTOM ENTERPRISE SCOPE",
        headline: "Need a Tailored Enterprise Proposal?",
        subcopy: "Share your feature checklist and receive a milestone schedule within 24 hours.",
        ctaText: "Start a Project",
        ctaLink: "/contact",
        showWhatsApp: true,
      },
    ];
  }

  if (slug === "work") {
    return [
      {
        id: "work_metrics",
        sectionKey: "work_metrics",
        type: "stats_bar",
        label: "Verified Client Impact Metrics",
        visible: true,
        theme: "dark",
        eyebrow: "MEASURED OUTCOMES",
        headline: "Verified Performance Across Live Deployments",
        stats: [
          { id: "wm-1", value: "$25M+", label: "Transaction Volume Powered" },
          { id: "wm-2", value: "99+", label: "Average Performance Score" },
          { id: "wm-3", value: "4.2x", label: "Average B2B Campaign ROAS" },
          { id: "wm-4", value: "99.98%", label: "Cloud Uptime SLA" },
        ],
      },
      {
        id: "final_cta",
        sectionKey: "final_cta",
        type: "cta_banner",
        label: "Final Conversion CTA Banner",
        visible: true,
        theme: "dark",
        eyebrow: "START YOUR CASE STUDY",
        headline: "Let's engineer your commercial advantage.",
        subcopy: "Discuss your next platform or growth milestone with our team.",
        ctaText: "Start a Project",
        ctaLink: "/contact",
        showWhatsApp: true,
      },
    ];
  }

  // Services Hub
  if (slug === "services") {
    return [
      {
        id: "services_showcase",
        sectionKey: "services_showcase",
        type: "cards_grid",
        label: "Practice Areas Showcase",
        visible: true,
        theme: "cream",
        eyebrow: "PRACTICE AREAS",
        headline: "End-to-End Engineering, Growth & Automation",
        cards: [
          {
            id: "srv-1",
            badge: "Technology",
            title: "Custom Web & Software Engineering",
            subtitle: "Next.js 16 applications, portals, eCommerce, and enterprise systems.",
            image: "/images/generated/service_web_development.jpg",
            price: isAe ? "AED 4,500" : "$1,225",
            billing: "starting",
            link: "/services/web-development",
          },
          {
            id: "srv-2",
            badge: "Growth",
            title: "Digital Marketing & Google Ads",
            subtitle: "Targeted search acquisition, paid social, and conversion rate optimization.",
            image: "/images/generated/service_digital_marketing.jpg",
            price: isAe ? "AED 1,500" : "$760",
            billing: "/ month",
            link: "/services/digital-marketing",
          },
          {
            id: "srv-3",
            badge: "AI & CRM",
            title: "AI Agents & WhatsApp Automation",
            subtitle: "24/7 autonomous lead qualification and automated CRM pipelines.",
            image: "/images/generated/service_ai_automation.jpg",
            price: isAe ? "AED 3,500" : "$950",
            billing: "setup",
            link: "/services/ai-automation",
          },
        ],
      },
      {
        id: "final_cta",
        sectionKey: "final_cta",
        type: "cta_banner",
        label: "Final Conversion CTA Banner",
        visible: true,
        theme: "dark",
        eyebrow: "UNIFIED DELIVERY",
        headline: "Let's engineer your commercial advantage.",
        subcopy: "Combine engineering, design, and marketing under one accountable partner.",
        ctaText: "Book Consultation",
        ctaLink: "/book-a-meeting",
        showWhatsApp: true,
      },
    ];
  }

  // Sub-Service pages (services/<parent>/<subSlug>)
  if (slug.startsWith("services/")) {
    const parts = slug.split("/");
    const parentSlug = parts[1];
    const subSlug = parts[2];
    const subDetail =
      parentSlug && subSlug ? ALL_SERVICE_SUB_SERVICES[parentSlug]?.[subSlug] : undefined;

    if (subDetail) {
      return [
        {
          id: "sub_overview",
          sectionKey: "sub_overview",
          type: "split_feature",
          label: `${subDetail.title} Overview`,
          visible: true,
          theme: "light",
          eyebrow: subDetail.eyebrow || subDetail.parentName.toUpperCase(),
          headline: subDetail.approachHeadline || subDetail.heroHeadline,
          subcopy: subDetail.heroSubcopy,
          image: subDetail.heroImage || "/images/generated/hero_web_dev.jpg",
          imageAlt: subDetail.title,
          imagePosition: "right",
          ctaText: "Request Proposal",
          ctaLink: "/contact",
          showWhatsApp: true,
        },
        {
          id: "sub_features",
          sectionKey: "sub_features",
          type: "cards_grid",
          label: `${subDetail.title} Features`,
          visible: true,
          theme: "cream",
          eyebrow: "INCLUDED DELIVERABLES",
          headline: `What You Get With ${subDetail.title}`,
          cards: (subDetail.features || []).slice(0, 3).map((f, i) => ({
            id: `sf-${i}`,
            badge: `0${i + 1}`,
            title: f.title,
            subtitle: f.desc,
            link: "/contact",
          })),
        },
      ];
    }

    // Core Service parent page (e.g. services/web-development)
    return [
      {
        id: "service_overview",
        sectionKey: "service_overview",
        type: "split_feature",
        label: `${registryEntry?.title || "Service"} Visual Showcase`,
        visible: true,
        theme: "light",
        eyebrow: "CORE PRACTICE AREA",
        headline: registryEntry?.defaultHeadline || registryEntry?.title || "Enterprise Delivery",
        subcopy:
          registryEntry?.defaultSeoDescription ||
          "Engineered for measurable commercial performance, speed, and full ownership.",
        image: registryEntry?.defaultHeroImage || "/images/generated/hero_web_dev.jpg",
        imageAlt: registryEntry?.title || "Service visual",
        imagePosition: "right",
        ctaText: "Request Proposal",
        ctaLink: "/contact",
        showWhatsApp: true,
      },
      {
        id: "final_cta",
        sectionKey: "final_cta",
        type: "cta_banner",
        label: "Final Conversion CTA Banner",
        visible: true,
        theme: "dark",
        eyebrow: "START PROJECT",
        headline: `Launch Your ${registryEntry?.title || "Digital"} Initiative`,
        subcopy: "Speak with our senior architects for scope, timeline, and pricing.",
        ctaText: "Book Strategy Call",
        ctaLink: "/contact",
        showWhatsApp: true,
      },
    ];
  }

  return [];
}
