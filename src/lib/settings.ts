import { prisma } from "./prisma";

export interface SiteSettings {
  site_title: string;
  site_description: string;
  site_keywords: string;
  google_indexing: string;
  company_name: string;
  tagline: string;
  address: string;
  phone: string;
  whatsapp: string;
  email: string;
  website: string;
  working_hours: string;
  linkedin_url: string;
  twitter_url: string;
  instagram_url: string;
  github_url: string;
  facebook_url: string;
  youtube_url: string;
  ai_bot_name: string;
  ai_welcome_message: string;
  ai_qualification_notes: string;
  lead_notification_email: string;
  [key: string]: string;
}

export const defaultSettings: SiteSettings = {
  site_title: "Bird Hills Tech Dubai | Enterprise Web Engineering, Branding & Digital Growth in UAE",
  site_description:
    "Bird Hills Tech delivers Digital Marketing, AI Business Automation, Web Development, Domain & Hosting Services for smarter, scalable business growth across Dubai and the UAE.",
  site_keywords:
    "Web Development Company in Dubai, Digital Marketing Agency Dubai, AI Business Automation, Domain and Hosting Services Dubai, .ae Domain Registrar, Bird Hills Tech",
  google_indexing: "enabled",
  company_name: "Bird Hills Tech Dubai",
  tagline: "Technology × Creative × Growth",
  address: "Deira - Stone Building - 122 7th A Street - Al Baraha - Dubai, UAE",
  phone: "+971 52 440 5785",
  whatsapp: "+971 52 440 5785",
  email: "contact@birdhillstech.com",
  website: "https://ae.birdhillstech.com",
  working_hours: "Monday – Saturday: 9:00 AM – 6:00 PM (GST / Dubai Time)",
  linkedin_url: "https://linkedin.com/company/birdhillstech",
  twitter_url: "https://twitter.com/birdhillstech",
  instagram_url: "https://instagram.com/birdhillstech",
  github_url: "https://github.com/saikat111/birdhills-tech",
  facebook_url: "https://facebook.com/birdhillstech",
  youtube_url: "https://youtube.com/@birdhillstech",
  ai_bot_name: "Bird Hills Dubai AI",
  ai_welcome_message: "Welcome to Bird Hills Tech UAE. Tell us what software, hosting, or marketing you need.",
  ai_qualification_notes:
    "Prioritize commercial budget in AED, timeline, UAE/GCC operational scope, and corporate requirements.",
  lead_notification_email: "birdhillstech@gmail.com",
};

export async function getSiteSettings(): Promise<SiteSettings> {
  const currentRegion = (process.env.NEXT_PUBLIC_REGION || "ae").toLowerCase();
  try {
    const records = await prisma.siteSetting.findMany();
    const map: Record<string, string> = { ...defaultSettings };
    
    // First pass: apply generic un-prefixed keys
    records.forEach((r) => {
      if (r.value !== undefined && r.value !== null && !r.key.includes(":")) {
        map[r.key] = r.value;
      }
    });

    // Second pass: apply region-scoped keys (e.g. "ae:site_title" or "global:site_title")
    const prefix = `${currentRegion}:`;
    records.forEach((r) => {
      if (r.value !== undefined && r.value !== null && r.key.startsWith(prefix)) {
        const cleanKey = r.key.slice(prefix.length);
        map[cleanKey] = r.value;
      }
    });

    return map as SiteSettings;
  } catch (err) {
    console.error("Error fetching site settings from DB:", err);
    return defaultSettings;
  }
}
