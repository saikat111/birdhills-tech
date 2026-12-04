import { SubServiceDetail } from "../subServicesData";
import { WEB_DEV_SUB_SERVICES } from "./webDevSubServices";
import { MARKETING_SUB_SERVICES } from "./marketingSubServices";
import { LOCAL_SEO_SUB_SERVICES } from "./localSeoSubServices";
import { AI_SEO_SUB_SERVICES } from "./aiSeoSubServices";
import { AI_AUTOMATION_SUB_SERVICES } from "./aiAutomationSubServices";
import { CRM_SUB_SERVICES } from "./crmSubServices";
import { BRANDING_SUB_SERVICES } from "./brandingSubServices";
import { ANALYTICS_SUB_SERVICES } from "./analyticsSubServices";

export {
  WEB_DEV_SUB_SERVICES,
  MARKETING_SUB_SERVICES,
  LOCAL_SEO_SUB_SERVICES,
  AI_SEO_SUB_SERVICES,
  AI_AUTOMATION_SUB_SERVICES,
  CRM_SUB_SERVICES,
  BRANDING_SUB_SERVICES,
  ANALYTICS_SUB_SERVICES,
};

export const ALL_SERVICE_SUB_SERVICES: Record<string, Record<string, SubServiceDetail>> = {
  "web-development": WEB_DEV_SUB_SERVICES,
  "digital-marketing": MARKETING_SUB_SERVICES,
  "google-business-profile-local-seo": LOCAL_SEO_SUB_SERVICES,
  "ai-seo-search": AI_SEO_SUB_SERVICES,
  "ai-automation": AI_AUTOMATION_SUB_SERVICES,
  "crm-marketing-automation": CRM_SUB_SERVICES,
  "branding-creative": BRANDING_SUB_SERVICES,
  "analytics-cro": ANALYTICS_SUB_SERVICES,
};

/**
 * Supports descriptive navigation URLs alongside canonical short sub-service slugs
 * so both link structures resolve natively with HTTP 200 and full CMS metadata.
 */
export const SUB_SERVICE_ALIASES: Record<string, Record<string, string>> = {
  "ai-automation": {
    "whatsapp-ai-bots": "whatsapp",
    "ai-sales-agents": "sales",
    "workflow-automation": "workflow",
    "ai-customer-support": "support",
  },
  "crm-marketing-automation": {
    "appointment-scheduling": "appointments",
  },
};

export function getServiceSubService(
  serviceSlug: string,
  subSlug: string
): SubServiceDetail | undefined {
  const serviceGroup = ALL_SERVICE_SUB_SERVICES[serviceSlug];
  if (!serviceGroup) return undefined;

  if (serviceGroup[subSlug]) {
    return serviceGroup[subSlug];
  }

  const canonicalKey = SUB_SERVICE_ALIASES[serviceSlug]?.[subSlug];
  if (canonicalKey && serviceGroup[canonicalKey]) {
    return {
      ...serviceGroup[canonicalKey],
      slug: subSlug,
    };
  }

  return undefined;
}

export function getAllServiceSubSlugs(): { slug: string; subSlug: string }[] {
  const result: { slug: string; subSlug: string }[] = [];
  const seen = new Set<string>();

  for (const [serviceSlug, subServices] of Object.entries(ALL_SERVICE_SUB_SERVICES)) {
    for (const subSlug of Object.keys(subServices)) {
      const key = `${serviceSlug}/${subSlug}`;
      if (!seen.has(key)) {
        seen.add(key);
        result.push({ slug: serviceSlug, subSlug });
      }
    }
  }

  for (const [serviceSlug, aliases] of Object.entries(SUB_SERVICE_ALIASES)) {
    const serviceGroup = ALL_SERVICE_SUB_SERVICES[serviceSlug];
    if (!serviceGroup) continue;
    for (const [aliasSlug, targetKey] of Object.entries(aliases)) {
      if (serviceGroup[targetKey]) {
        const key = `${serviceSlug}/${aliasSlug}`;
        if (!seen.has(key)) {
          seen.add(key);
          result.push({ slug: serviceSlug, subSlug: aliasSlug });
        }
      }
    }
  }

  return result;
}
