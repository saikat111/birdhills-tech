"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Edit3, Image as ImageIcon, LayoutDashboard, Sparkles } from "lucide-react";

const KNOWN_BUILT_IN_PREFIXES = [
  "/",
  "/about",
  "/contact",
  "/pricing",
  "/work",
  "/campaign",
  "/book-a-meeting",
  "/services",
  "/privacy-policy",
  "/terms",
];

export function AdminEditBar() {
  const pathname = usePathname();
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    if (!pathname || pathname.startsWith("/admin")) return;
    fetch("/api/admin/auth/session", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => {
        if (d.authenticated) setIsAdmin(true);
      })
      .catch(() => {});
  }, [pathname]);

  if (!isAdmin || !pathname || pathname.startsWith("/admin")) {
    return null;
  }

  let targetPageSlug = "homepage";
  if (pathname !== "/") {
    const clean = pathname.replace(/^\/+|\/+$/g, "");
    const isBuiltIn =
      KNOWN_BUILT_IN_PREFIXES.some((p) => p !== "/" && (pathname === p || pathname.startsWith(`${p}/`)));
    targetPageSlug = isBuiltIn ? clean : `page:${clean}`;
  }

  const editHref = `/admin/content?page=${encodeURIComponent(targetPageSlug)}`;

  return (
    <div className="fixed bottom-4 left-4 z-50 hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-[#080808]/95 text-white border border-[#C59B27]/50 shadow-2xl backdrop-blur-md text-xs">
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#C59B27]/20 text-[#D4AF37] font-extrabold text-[10px]">
        <Sparkles size={10} />
        WP Studio
      </span>

      <Link
        href={editHref}
        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C59B27] text-[#080808] font-extrabold hover:brightness-105 transition-all"
      >
        <Edit3 size={12} />
        <span>Edit This Page &amp; SEO</span>
      </Link>

      <Link
        href="/admin/media"
        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white/10 hover:bg-white/20 font-semibold transition-colors"
      >
        <ImageIcon size={12} className="text-[#D4AF37]" />
        <span>Media</span>
      </Link>

      <Link
        href="/admin/dashboard"
        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white/10 hover:bg-white/20 font-semibold transition-colors"
      >
        <LayoutDashboard size={12} className="text-[#D4AF37]" />
        <span>Admin</span>
      </Link>
    </div>
  );
}

export default AdminEditBar;
