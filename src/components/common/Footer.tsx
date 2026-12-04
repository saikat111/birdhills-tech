"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, MessageCircle, MapPin, Mail, ArrowUpRight, Server, Zap } from "lucide-react";
import Logo from "./Logo";
import { BIRDHOST_URL } from "@/lib/whmcs";

interface FooterProps {
  settings?: Record<string, string>;
}

export function Footer({ settings = {} }: FooterProps) {
  const pathname = usePathname();

  const phone = settings["phone"] || "+971 52 440 5785";
  const email = settings["email"] || "contact@birdhillstech.com";
  const address = settings["address"] || "Deira - Stone Building - Dubai, UAE";
  const whatsapp = settings["whatsapp"] || "+971 52 440 5785";
  const companyName = settings["company_name"] || "Bird Hills Tech Dubai";
  const cleanPhone = phone.replace(/[^0-9+]/g, "");
  const cleanWhatsapp = whatsapp.replace(/[^0-9]/g, "");

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="bg-[#080808] text-neutral-300 border-t border-[#C59B27]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/10">
          {/* Brand Col */}
          <div className="lg:col-span-4 space-y-4">
            <Logo variant="white" />
            <p className="text-sm text-neutral-400 max-w-sm leading-relaxed">
              Bird Hills Tech combines custom software engineering, creative brand architecture, and commercial performance marketing to build measurable growth in Dubai and the UAE.
            </p>
            <div className="p-3.5 rounded-xl bg-[#121212] border border-[#C59B27]/30 space-y-1.5 max-w-sm">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#D4AF37] flex items-center gap-1.5">
                <Server size={12} />
                <span>BirdHost · A Bird Hills Company</span>
              </div>
              <p className="text-xs text-neutral-400 leading-snug">
                Looking to buy domains or high-speed cloud hosting? Visit our official cloud division.
              </p>
              <a
                href={BIRDHOST_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#D4AF37] hover:underline"
              >
                <span>Shop Domains &amp; Hosting on BirdHost.cloud</span>
                <ArrowUpRight size={12} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-extrabold tracking-wider text-[#D4AF37] uppercase">
              Company &amp; Divisions
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <Link href="/" className="hover:text-[#D4AF37] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#D4AF37] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-[#D4AF37] transition-colors">
                  Blog &amp; Insights
                </Link>
              </li>
              <li>
                <Link href="/work" className="hover:text-[#D4AF37] transition-colors">
                  Case Studies &amp; Work
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-[#D4AF37] transition-colors">
                  Pricing Packages (AED)
                </Link>
              </li>
              <li>
                <Link href="/campaign" className="text-[#D4AF37] font-bold hover:underline transition-colors flex items-center gap-1">
                  <Zap size={11} />
                  <span>Software &amp; Ads Campaign</span>
                </Link>
              </li>
              <li>
                <a
                  href={BIRDHOST_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#D4AF37] transition-colors flex items-center gap-1 font-semibold"
                >
                  <Server size={11} className="text-[#D4AF37]" />
                  <span>BirdHost Cloud &amp; Domains</span>
                  <ArrowUpRight size={11} />
                </a>
              </li>
              <li>
                <a
                  href="https://birdhillstech.com/?region=global"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-300 hover:text-[#D4AF37] transition-colors flex items-center gap-1 font-semibold"
                >
                  <span>Global Edition</span>
                  <ArrowUpRight size={11} />
                </a>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#D4AF37] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Core Agency Services */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-extrabold tracking-wider text-[#D4AF37] uppercase">
              Agency Practice Areas
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/services/web-development" className="hover:text-[#D4AF37] transition-colors">
                  Custom Software &amp; Web Development
                </Link>
              </li>
              <li>
                <Link href="/services/digital-marketing" className="hover:text-[#D4AF37] transition-colors">
                  Performance Digital Marketing
                </Link>
              </li>
              <li>
                <Link href="/services/google-business-profile-local-seo" className="hover:text-[#D4AF37] transition-colors">
                  Google Business Profile &amp; Local SEO
                </Link>
              </li>
              <li>
                <Link href="/services/ai-seo-search" className="hover:text-[#D4AF37] transition-colors">
                  AI SEO &amp; Search (AEO &amp; GEO)
                </Link>
              </li>
              <li>
                <Link href="/services/ai-automation" className="hover:text-[#D4AF37] transition-colors">
                  AI Automation &amp; WhatsApp Bots
                </Link>
              </li>
              <li>
                <Link href="/services/crm-marketing-automation" className="hover:text-[#D4AF37] transition-colors">
                  CRM &amp; Marketing Automation
                </Link>
              </li>
              <li>
                <Link href="/services/branding-creative" className="hover:text-[#D4AF37] transition-colors">
                  Branding &amp; Creative Design
                </Link>
              </li>
              <li>
                <Link href="/services/analytics-cro" className="hover:text-[#D4AF37] transition-colors">
                  Analytics &amp; CRO Funnels
                </Link>
              </li>
              <li>
                <a
                  href={BIRDHOST_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#D4AF37] hover:underline transition-colors inline-flex items-center gap-1 font-semibold"
                >
                  <span>Cloud Hosting &amp; Domains (BirdHost ↗)</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Location */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-extrabold tracking-wider text-[#D4AF37] uppercase">
              UAE &amp; GCC Operations
            </h3>
            <div className="space-y-3 text-xs sm:text-sm text-neutral-400">
              <div className="flex items-start gap-2.5">
                <MapPin size={16} className="text-[#D4AF37] shrink-0 mt-0.5" />
                <span className="leading-snug">{address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone size={15} className="text-[#D4AF37] shrink-0" />
                <a href={`tel:${cleanPhone}`} className="hover:text-white transition-colors">
                  {phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail size={15} className="text-[#D4AF37] shrink-0" />
                <a href={`mailto:${email}`} className="hover:text-white transition-colors">
                  {email}
                </a>
              </div>
              <div className="pt-2">
                <a
                  href={`https://wa.me/${cleanWhatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#25D366] hover:bg-[#1ebd59] text-white text-xs font-bold shadow-sm transition-all"
                >
                  <MessageCircle size={14} />
                  <span>Chat on WhatsApp</span>
                  <ArrowUpRight size={13} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-400">
          <div>
            © {new Date().getFullYear()} {companyName}. All rights reserved. Cloud division powered by{" "}
            <a href={BIRDHOST_URL} target="_blank" rel="noopener noreferrer" className="text-[#D4AF37] hover:underline">
              BirdHost
            </a>
            .
          </div>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-[#D4AF37] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#D4AF37] transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
