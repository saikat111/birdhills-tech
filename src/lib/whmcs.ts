/**
 * BirdHost Cloud Integration Utilities
 * BirdHost (https://birdhost.cloud/) is the official Domain & Cloud Hosting subsidiary of Bird Hills Tech.
 */

export const BIRDHOST_URL = "https://birdhost.cloud/";

export function getWhmcsBaseUrl(): string {
  return "https://birdhost.cloud";
}

export function isWhmcsConfigured(): boolean {
  return true;
}

export function getClientPortalUrl(): string {
  return BIRDHOST_URL;
}

export function getDomainRegisterUrl(domain?: string): string {
  if (domain && domain.trim().length > 0) {
    const cleanDomain = domain.trim().toLowerCase().replace(/^https?:\/\//, "");
    return `https://birdhost.cloud/?domain=${encodeURIComponent(cleanDomain)}`;
  }
  return BIRDHOST_URL;
}

export function getDomainTransferUrl(_domain?: string): string {
  return BIRDHOST_URL;
}

export function getHostingOrderUrl(_slug: string, _planName?: string): string {
  return BIRDHOST_URL;
}
