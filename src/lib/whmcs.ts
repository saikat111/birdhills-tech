/**
 * WHMCS & Namecheap Reseller Integration Utilities
 * Handles seamless routing between the Next.js marketing frontends and WHMCS client/order portals.
 */

export function getWhmcsBaseUrl(): string {
  const url = process.env.NEXT_PUBLIC_WHMCS_URL;
  if (url && url.trim().length > 0 && !url.includes("example.com")) {
    return url.replace(/\/$/, "");
  }
  return "https://billing.birdhillstech.com";
}

export function isWhmcsConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_WHMCS_URL;
  return Boolean(url && url.trim().length > 0 && !url.includes("example.com"));
}

export function getClientPortalUrl(): string {
  const baseUrl = getWhmcsBaseUrl();
  return `${baseUrl}/clientarea.php`;
}

export function getDomainRegisterUrl(domain?: string): string {
  const baseUrl = getWhmcsBaseUrl();
  if (domain && domain.trim().length > 0) {
    const cleanDomain = domain.trim().toLowerCase().replace(/^https?:\/\//, "");
    return `${baseUrl}/cart.php?a=add&domain=register&query=${encodeURIComponent(cleanDomain)}`;
  }
  return `${baseUrl}/cart.php?a=add&domain=register`;
}

export function getDomainTransferUrl(domain?: string): string {
  const baseUrl = getWhmcsBaseUrl();
  if (domain && domain.trim().length > 0) {
    const cleanDomain = domain.trim().toLowerCase().replace(/^https?:\/\//, "");
    return `${baseUrl}/cart.php?a=add&domain=transfer&query=${encodeURIComponent(cleanDomain)}`;
  }
  return `${baseUrl}/cart.php?a=add&domain=transfer`;
}

/**
 * Maps hosting plan slugs to WHMCS Product IDs (pids)
 */
const HOSTING_PID_MAP: Record<string, number> = {
  "cloud-starter": 1,
  "cloud-business": 2,
  "cloud-enterprise": 3,
  "vps-starter": 4,
  "vps-pro": 5,
  "wordpress-pro": 6,
};

export function getHostingOrderUrl(slug: string, planName?: string): string {
  const pid = HOSTING_PID_MAP[slug] || 1;
  const baseUrl = getWhmcsBaseUrl();
  
  // Direct WHMCS product cart order link
  return `${baseUrl}/cart.php?a=add&pid=${pid}`;
}
