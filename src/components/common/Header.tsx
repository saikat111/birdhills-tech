"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  ChevronDown,
  Code2,
  Globe,
  TrendingUp,
  Server,
  Sparkles,
  Calendar,
  Layers,
  ArrowRight,
  ShieldCheck,
  UserCheck,
  Zap,
} from "lucide-react";
import Logo from "./Logo";
import { getClientPortalUrl } from "@/lib/whmcs";

// 3 Core Pillars for the upcoming 4-month commercial focus (UAE Platform)
export const CORE_SERVICES_NAV = [
  {
    id: "domain-hosting",
    name: "Domain & Hosting",
    href: "/hosting",
    icon: Server,
    badge: "Official .ae & Cloud",
    tagline: "Accredited .ae domains, NVMe cloud hosting & UAE email",
    subItems: [
      { title: "Domain Registration (.ae & .com)", href: "/domains", desc: "Instant registration with DNSSEC security" },
      { title: "Domain Transfer", href: "/domains/transfer", desc: "Zero-downtime automated domain migration" },
      { title: "UAE Cloud Web Hosting", href: "/hosting", desc: "Sub-15ms GCC latency with NVMe SSD" },
      { title: "Corporate Business Email", href: "/hosting/email", desc: "Branded corporate inboxes with DKIM/SPF" },
      { title: "SSL & Security", href: "/hosting/security", desc: "Free automatic SSL certificates & DDoS protection" },
      { title: "DNS Management", href: "/domains/dns", desc: "Anycast low-latency GCC DNS routing" },
      { title: "Free Website Migration", href: "/hosting/migration", desc: "Free zero-downtime website & database transfer" },
      { title: "Managed Backups", href: "/hosting/maintenance", desc: "Automated daily cloud backups & maintenance" },
    ],
  },
  {
    id: "custom-software",
    name: "Custom Software",
    href: "/services/web-development",
    icon: Code2,
    badge: "Sub-Second Speed",
    tagline: "Bespoke business websites, Next.js web applications & portals",
    subItems: [
      { title: "Business Websites", href: "/services/web-development/business-websites", desc: "Enterprise corporate web architecture in Dubai" },
      { title: "Next.js Web Applications", href: "/services/web-development/custom-development", desc: "Type-safe, reactive modern SaaS platforms" },
      { title: "WordPress & Headless CMS", href: "/services/web-development/wordpress", desc: "Optimized, secure CMS infrastructure" },
      { title: "E-Commerce Platforms", href: "/services/web-development/ecommerce", desc: "High-converting online store engineering with Apple Pay" },
      { title: "Landing Pages", href: "/services/web-development/landing-pages", desc: "High-converting single-page campaigns" },
      { title: "Platform Redesign", href: "/services/web-development/redesign", desc: "Modernize legacy systems with zero data loss" },
      { title: "Support & Maintenance", href: "/services/web-development/support", desc: "Continuous technical monitoring & SLAs" },
    ],
  },
  {
    id: "growth-marketing",
    name: "Growth Marketing",
    href: "/services/digital-marketing",
    icon: TrendingUp,
    badge: "High ROAS",
    tagline: "Google Search Ads, Dubai Maps 3-Pack & AI Search",
    subItems: [
      { title: "Google Search Ads", href: "/services/digital-marketing/google-ads", desc: "High-intent commercial search campaigns in UAE" },
      { title: "Meta & Social Ads", href: "/services/digital-marketing/meta-ads", desc: "Targeted B2B and consumer social funnels" },
      { title: "Local SEO (Dubai Maps 3-Pack)", href: "/services/google-business-profile-local-seo", desc: "Dominate Google Maps in Dubai & UAE" },
      { title: "AI Search (AEO & GEO)", href: "/services/ai-seo-search", desc: "Citations in ChatGPT, Gemini & Perplexity" },
      { title: "B2B Lead Generation", href: "/services/digital-marketing/lead-gen", desc: "Predictable enterprise prospect acquisition" },
      { title: "AI Automation & Chatbots", href: "/services/ai-automation", desc: "24/7 autonomous WhatsApp lead qualifiers" },
      { title: "CRM & Funnel Automation", href: "/services/crm-marketing-automation", desc: "Automated routing & follow-up cadences" },
      { title: "Analytics & CRO", href: "/services/analytics-cro", desc: "Server-side tracking & conversion lift" },
    ],
  },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileExpandedService, setMobileExpandedService] = useState<string | null>("domain-hosting");
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const handleMouseEnter = (id: string) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setActiveDropdown(id);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  };

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const clientPortalUrl = getClientPortalUrl();

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-[#E4E7EC] py-3"
            : "bg-white/90 backdrop-blur-sm border-b border-slate-100 py-3.5 sm:py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            {/* Left Group: Brand Logo & Navigation */}
            <div className="flex items-center gap-6 xl:gap-8">
              <Logo />

              {/* Desktop Navigation: 3 Core Pillars + Quick Links */}
              <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
                {CORE_SERVICES_NAV.map((service, index) => {
                  const isActive =
                    pathname === service.href ||
                    (service.href !== "/" && pathname.startsWith(service.href));
                  const isOpen = activeDropdown === service.id;
                  const Icon = service.icon;

                  return (
                    <div
                      key={service.id}
                      className="relative"
                      onMouseEnter={() => handleMouseEnter(service.id)}
                      onMouseLeave={handleMouseLeave}
                    >
                      <Link
                        href={service.href}
                        className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs xl:text-[13px] font-semibold rounded-lg transition-colors whitespace-nowrap ${
                          isActive || isOpen
                            ? "text-[#C59B27] bg-[#FAF8F5] font-bold"
                            : "text-[#0B0F19] hover:text-[#C59B27] hover:bg-slate-50"
                        }`}
                      >
                        <Icon size={14} className={isOpen || isActive ? "text-[#C59B27]" : "text-slate-400"} />
                        <span>{service.name}</span>
                        <ChevronDown
                          size={12}
                          className={`transition-transform duration-200 ${
                            isOpen ? "rotate-180 text-[#C59B27]" : "text-slate-400"
                          }`}
                        />
                      </Link>

                      {/* Structured Sub-Menu Dropdown */}
                      {isOpen && (
                        <div
                          className={`absolute top-full pt-2 z-50 animate-in fade-in zoom-in-95 duration-150 ${
                            index === 0 ? "left-0" : index === 1 ? "left-1/2 -translate-x-1/2" : "right-0"
                          }`}
                        >
                          <div className="bg-white rounded-2xl border border-[#C59B27]/30 shadow-2xl p-5 w-[460px] overflow-hidden">
                            {/* Header Banner */}
                            <div className="flex items-start justify-between gap-3 pb-3 mb-3 border-b border-slate-100">
                              <div className="flex items-center gap-2.5">
                                <div className="w-8 h-8 rounded-lg bg-[#C59B27]/10 flex items-center justify-center text-[#C59B27]">
                                  <Icon size={16} />
                                </div>
                                <div>
                                  <div className="text-xs font-bold text-[#070B14]">
                                    {service.name}
                                  </div>
                                  <div className="text-[11px] text-[#667085] leading-tight">
                                    {service.tagline}
                                  </div>
                                </div>
                              </div>
                              <span className="text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-[#C59B27]/15 text-[#B38728] border border-[#C59B27]/25 shrink-0">
                                {service.badge}
                              </span>
                            </div>

                            {/* Sub-menu Grid */}
                            <div className="grid grid-cols-2 gap-1.5">
                              {service.subItems.map((item) => (
                                <Link
                                  key={item.title}
                                  href={item.href}
                                  className="flex flex-col px-2.5 py-2 rounded-lg text-left hover:bg-[#FAF8F5] transition-all group/item border border-transparent hover:border-[#C59B27]/15"
                                >
                                  <span className="text-xs font-bold text-[#0B0F19] group-hover/item:text-[#C59B27] flex items-center gap-1.5 transition-colors">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#C59B27]/40 group-hover/item:bg-[#C59B27] shrink-0" />
                                    {item.title}
                                  </span>
                                  <span className="text-[10px] text-[#667085] line-clamp-1 mt-0.5 pl-3">
                                    {item.desc}
                                  </span>
                                </Link>
                              ))}
                            </div>

                            {/* Bottom Actions */}
                            <div className="mt-3.5 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px]">
                              <Link
                                href={service.href}
                                className="font-bold text-[#C59B27] hover:text-[#B38728] inline-flex items-center gap-1 group/link"
                              >
                                <span>Overview & Pricing (AED)</span>
                                <ArrowRight size={12} className="transition-transform group-hover/link:translate-x-0.5" />
                              </Link>
                              {service.id === "domain-hosting" && (
                                <a
                                  href={clientPortalUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-slate-500 hover:text-[#C59B27] font-semibold inline-flex items-center gap-1"
                                >
                                  <UserCheck size={11} className="text-[#C59B27]" />
                                  <span>WHMCS Client Area</span>
                                </a>
                              )}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}

                {/* Direct Page Links */}
                <Link
                  href="/campaign"
                  className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs xl:text-[13px] font-bold rounded-lg transition-colors whitespace-nowrap ${
                    pathname === "/campaign"
                      ? "text-[#C59B27] bg-[#FAF8F5]"
                      : "text-[#0B0F19] hover:text-[#C59B27] hover:bg-slate-50"
                  }`}
                >
                  <Zap size={13} className="text-[#C59B27]" />
                  <span>Campaign Offer</span>
                  <span className="text-[9px] font-extrabold px-1.5 py-0.2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#C59B27] text-white uppercase tracking-wider">
                    Promo
                  </span>
                </Link>

                <Link
                  href="/pricing"
                  className={`inline-flex items-center px-3 py-2 text-xs xl:text-[13px] font-semibold rounded-lg transition-colors whitespace-nowrap ${
                    pathname === "/pricing"
                      ? "text-[#C59B27] bg-[#FAF8F5] font-bold"
                      : "text-[#0B0F19] hover:text-[#C59B27] hover:bg-slate-50"
                  }`}
                >
                  Pricing (AED)
                </Link>

                <Link
                  href="/work"
                  className={`inline-flex items-center px-3 py-2 text-xs xl:text-[13px] font-semibold rounded-lg transition-colors whitespace-nowrap ${
                    pathname === "/work"
                      ? "text-[#C59B27] bg-[#FAF8F5] font-bold"
                      : "text-[#0B0F19] hover:text-[#C59B27] hover:bg-slate-50"
                  }`}
                >
                  Case Studies
                </Link>
              </nav>
            </div>

            {/* Right Group: Client Area + Consultation CTAs */}
            <div className="hidden lg:flex items-center gap-2.5">
              {/* Regional Platform Switcher */}
              <a
                href="https://birdhillstech.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:text-[#C59B27] bg-[#FAF8F5] border border-[#E4E7EC] hover:border-[#C59B27]/40 rounded-xl transition-all hover:bg-white"
                title="Switch to Bird Hills Tech Global Platform"
              >
                <Globe size={13} className="text-[#C59B27]" />
                <span className="hidden xl:inline">Global (USD)</span>
              </a>

              {/* WHMCS Client Area Portal Shortcut */}
              <a
                href={clientPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-[#0B0F19] hover:text-[#C59B27] bg-white border border-[#E4E7EC] hover:border-[#C59B27]/40 rounded-xl transition-all shadow-2xs"
                title="Access WHMCS Billing, Domains & Support Portal"
              >
                <UserCheck size={13} className="text-[#C59B27]" />
                <span>Client Portal</span>
              </a>

              {/* Primary Consultation Shortcut */}
              <Link
                href="/book-a-meeting"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold text-white bg-gradient-to-r from-[#D4AF37] via-[#C59B27] to-[#B38728] hover:brightness-105 rounded-xl transition-all shadow-md shadow-[#C59B27]/20"
              >
                <Calendar size={13} />
                <span>Book Consultation</span>
              </Link>
            </div>

            {/* Mobile / Tablet Menu Button */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              className="lg:hidden p-2 rounded-xl text-[#0B0F19] hover:bg-slate-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C59B27]"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Responsive Mobile / Tablet Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-white lg:hidden flex flex-col pt-20 px-4 sm:px-6 pb-6 overflow-y-auto animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="flex-1 flex flex-col justify-between max-w-lg mx-auto w-full">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <span className="text-[11px] font-extrabold tracking-wider text-[#C59B27] uppercase">
                  CORE SERVICES & SOLUTIONS (UAE)
                </span>
                <span className="text-[10px] text-slate-400 font-semibold">
                  Touch to expand
                </span>
              </div>

              {/* Mobile Accordions for 3 Core Pillars */}
              <div className="space-y-2">
                {CORE_SERVICES_NAV.map((service) => {
                  const isExpanded = mobileExpandedService === service.id;
                  const Icon = service.icon;

                  return (
                    <div
                      key={service.id}
                      className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50/50"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setMobileExpandedService(isExpanded ? null : service.id)
                        }
                        className="w-full flex items-center justify-between p-3.5 text-left font-bold text-sm text-[#0B0F19] hover:text-[#C59B27] transition-colors"
                      >
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-lg bg-[#C59B27]/10 flex items-center justify-center text-[#C59B27]">
                            <Icon size={15} />
                          </div>
                          <span>{service.name}</span>
                        </div>
                        <ChevronDown
                          size={15}
                          className={`text-slate-400 transition-transform duration-200 ${
                            isExpanded ? "rotate-180 text-[#C59B27]" : ""
                          }`}
                        />
                      </button>

                      {isExpanded && (
                        <div className="px-3 pb-3 pt-1 space-y-1 bg-white border-t border-slate-100">
                          <Link
                            href={service.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="block px-3 py-2 text-xs font-extrabold text-[#C59B27] bg-[#FAF8F5] rounded-lg mb-1"
                          >
                            Explore All {service.name} →
                          </Link>
                          {service.subItems.map((sub) => (
                            <Link
                              key={sub.title}
                              href={sub.href}
                              onClick={() => setIsMobileMenuOpen(false)}
                              className="flex flex-col px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 hover:text-[#C59B27] hover:bg-slate-50 transition-colors"
                            >
                              <span>{sub.title}</span>
                              <span className="text-[10px] text-slate-400 font-normal">
                                {sub.desc}
                              </span>
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Direct Navigation Links on Mobile */}
              <div className="pt-2 border-t border-slate-100 flex flex-col space-y-1">
                <Link
                  href="/campaign"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-between text-sm font-bold text-[#C59B27] py-2 px-3 rounded-lg bg-[#FAF8F5]"
                >
                  <span className="flex items-center gap-2">
                    <Zap size={14} className="text-[#C59B27]" />
                    Campaign Special Offer
                  </span>
                  <span className="text-[9px] font-extrabold px-1.5 py-0.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#C59B27] text-white uppercase">
                    Promo
                  </span>
                </Link>
                <Link
                  href="/pricing"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-sm font-semibold text-[#0B0F19] py-2 px-3 rounded-lg hover:bg-slate-50"
                >
                  Pricing Packages (AED)
                </Link>
                <Link
                  href="/work"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-sm font-semibold text-[#0B0F19] py-2 px-3 rounded-lg hover:bg-slate-50"
                >
                  Case Studies & Portfolio
                </Link>
                <Link
                  href="/about"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-sm font-semibold text-[#0B0F19] py-2 px-3 rounded-lg hover:bg-slate-50"
                >
                  About Us (Dubai, UAE)
                </Link>
                <Link
                  href="/contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-sm font-semibold text-[#0B0F19] py-2 px-3 rounded-lg hover:bg-slate-50"
                >
                  Contact & Inquiry
                </Link>
              </div>
            </div>

            {/* Mobile Bottom Actions */}
            <div className="pt-6 border-t border-slate-200 mt-6 space-y-2.5">
              <a
                href={clientPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-bold text-[#0B0F19] bg-slate-100 hover:bg-slate-200 transition-colors"
              >
                <UserCheck size={14} className="text-[#C59B27]" />
                <span>WHMCS Client Area Login</span>
              </a>

              <Link
                href="/book-a-meeting"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-[#D4AF37] via-[#C59B27] to-[#B38728] shadow-md shadow-[#C59B27]/20"
              >
                <Calendar size={14} />
                <span>Book Strategy Consultation</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Header;
