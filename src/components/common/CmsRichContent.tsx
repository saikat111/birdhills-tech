import React from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import type { ManagedPageContentData, VisualSectionBlock } from "@/lib/cms";

interface VisualSectionsRendererProps {
  sections?: VisualSectionBlock[] | null;
}

function getThemeWrapper(theme?: "light" | "dark" | "cream"): {
  wrapper: string;
  eyebrow: string;
  heading: string;
  subcopy: string;
  card: string;
  prose: string;
} {
  if (theme === "dark") {
    return {
      wrapper: "bg-[#080808] text-white border-y border-white/10",
      eyebrow: "bg-[#C59B27]/15 text-[#D4AF37] border-[#C59B27]/35",
      heading: "text-white",
      subcopy: "text-neutral-300",
      card: "bg-[#12100B] border-white/10 text-white",
      prose:
        "prose-invert [&_h2]:text-white [&_h3]:text-white [&_p]:text-neutral-300 [&_li]:text-neutral-300",
    };
  }
  if (theme === "cream") {
    return {
      wrapper: "bg-[#FAF8F5] text-[#080808] border-y border-[#E4E7EC]",
      eyebrow: "bg-[#C59B27]/15 text-[#9A7418] border-[#C59B27]/35",
      heading: "text-[#080808]",
      subcopy: "text-slate-600",
      card: "bg-white border-[#E4E7EC] text-[#080808]",
      prose:
        "prose-slate [&_h2]:text-[#080808] [&_h3]:text-[#080808] [&_p]:text-slate-700",
    };
  }
  return {
    wrapper: "bg-white text-[#080808] border-y border-[#E4E7EC]",
    eyebrow: "bg-[#C59B27]/10 text-[#9A7418] border-[#C59B27]/30",
    heading: "text-[#080808]",
    subcopy: "text-slate-600",
    card: "bg-[#FAF8F5] border-[#E4E7EC] text-[#080808]",
    prose:
      "prose-slate [&_h2]:text-[#080808] [&_h3]:text-[#080808] [&_p]:text-slate-700",
  };
}

export function VisualSectionsRenderer({
  sections,
}: VisualSectionsRendererProps) {
  if (!sections || sections.length === 0) return null;

  const visibleSections = sections.filter((s) => s.visible !== false);
  if (visibleSections.length === 0) return null;

  return (
    <div className="w-full">
      {visibleSections.map((section) => {
        const t = getThemeWrapper(section.theme);

        if (section.type === "split_feature") {
          const imgLeft = section.imagePosition === "left";
          return (
            <section
              key={section.id}
              className={`py-14 sm:py-20 ${t.wrapper}`}
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                  <div
                    className={`lg:col-span-6 space-y-5 ${
                      imgLeft ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    {section.eyebrow && (
                      <div
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[11px] font-extrabold uppercase tracking-widest ${t.eyebrow}`}
                      >
                        <Sparkles size={12} />
                        <span>{section.eyebrow}</span>
                      </div>
                    )}
                    {section.headline && (
                      <h2
                        className={`text-2xl sm:text-4xl font-extrabold tracking-tight leading-[1.15] ${t.heading}`}
                      >
                        {section.headline}
                      </h2>
                    )}
                    {section.subcopy && (
                      <p className={`text-base sm:text-lg leading-relaxed ${t.subcopy}`}>
                        {section.subcopy}
                      </p>
                    )}
                    {section.bodyHtml && (
                      <div
                        className={`prose max-w-none text-sm sm:text-base leading-relaxed ${t.prose} [&_ul]:list-disc [&_ul]:pl-5 [&_a]:text-[#C59B27] [&_a]:underline`}
                        dangerouslySetInnerHTML={{ __html: section.bodyHtml }}
                      />
                    )}
                    {(section.ctaText || section.showWhatsApp) && (
                      <div className="flex flex-wrap items-center gap-3 pt-2">
                        {section.ctaText && (
                          <Link
                            href={section.ctaLink || "/contact"}
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C59B27] text-[#080808] text-sm font-extrabold shadow-md hover:brightness-105"
                          >
                            <span>{section.ctaText}</span>
                            <ArrowRight size={15} />
                          </Link>
                        )}
                        {section.showWhatsApp && (
                          <a
                            href="https://wa.me/971524405785"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold"
                          >
                            <MessageCircle size={15} />
                            <span>WhatsApp Lead Desk</span>
                          </a>
                        )}
                      </div>
                    )}
                  </div>

                  <div
                    className={`lg:col-span-6 ${
                      imgLeft ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="rounded-3xl overflow-hidden border border-[#C59B27]/30 shadow-xl bg-[#12100B] aspect-[16/11]">
                      {section.image ? (
                        <img
                          src={section.image}
                          alt={section.imageAlt || section.headline || section.label}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-xs text-neutral-400 p-6 text-center">
                          Select or upload a section image in the Visual Builder
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        }

        if (section.type === "cards_grid") {
          const cards = section.cards || [];
          return (
            <section
              key={section.id}
              className={`py-14 sm:py-20 ${t.wrapper}`}
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
                {(section.eyebrow || section.headline || section.subcopy) && (
                  <div className="max-w-3xl mx-auto text-center space-y-3">
                    {section.eyebrow && (
                      <div
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[11px] font-extrabold uppercase tracking-widest ${t.eyebrow}`}
                      >
                        <span>{section.eyebrow}</span>
                      </div>
                    )}
                    {section.headline && (
                      <h2 className={`text-2xl sm:text-4xl font-extrabold tracking-tight ${t.heading}`}>
                        {section.headline}
                      </h2>
                    )}
                    {section.subcopy && (
                      <p className={`text-sm sm:text-base leading-relaxed ${t.subcopy}`}>
                        {section.subcopy}
                      </p>
                    )}
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {cards.map((card) => (
                    <div
                      key={card.id}
                      className={`rounded-2xl border overflow-hidden shadow-xs flex flex-col ${t.card}`}
                    >
                      {card.image && (
                        <div className="aspect-[16/10] bg-[#0D0D0D] overflow-hidden">
                          <img
                            src={card.image}
                            alt={card.title}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        </div>
                      )}
                      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                        <div className="space-y-2">
                          {card.badge && (
                            <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#C59B27]/15 text-[#C59B27] text-[10px] font-extrabold uppercase tracking-wider">
                              {card.badge}
                            </span>
                          )}
                          <h3 className={`text-lg font-extrabold ${t.heading}`}>{card.title}</h3>
                          {card.subtitle && (
                            <p className={`text-sm leading-relaxed ${t.subcopy}`}>
                              {card.subtitle}
                            </p>
                          )}
                        </div>
                        {card.link && (
                          <Link
                            href={card.link}
                            className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#C59B27] hover:underline"
                          >
                            <span>Explore Details</span>
                            <ArrowRight size={13} />
                          </Link>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          );
        }

        if (section.type === "stats_bar") {
          const stats = section.stats || [];
          return (
            <section
              key={section.id}
              className={`py-12 sm:py-16 ${t.wrapper}`}
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
                {section.headline && (
                  <div className="text-center space-y-2">
                    {section.eyebrow && (
                      <div className="text-[11px] font-extrabold uppercase tracking-widest text-[#C59B27]">
                        {section.eyebrow}
                      </div>
                    )}
                    <h2 className={`text-2xl sm:text-3xl font-extrabold ${t.heading}`}>
                      {section.headline}
                    </h2>
                  </div>
                )}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
                  {stats.map((st) => (
                    <div
                      key={st.id}
                      className={`p-6 rounded-2xl border text-center space-y-1.5 ${t.card}`}
                    >
                      <div className="text-3xl sm:text-4xl font-black text-[#C59B27]">
                        {st.value}
                      </div>
                      <div className={`text-sm font-bold ${t.heading}`}>{st.label}</div>
                      {st.note && <div className={`text-xs ${t.subcopy}`}>{st.note}</div>}
                    </div>
                  ))}
                </div>
              </div>
            </section>
          );
        }

        if (section.type === "cta_banner") {
          return (
            <section
              key={section.id}
              className={`relative py-16 sm:py-20 overflow-hidden bg-[#080808] text-white border-y border-white/10`}
            >
              {section.image && (
                <div className="absolute inset-0 z-0">
                  <img
                    src={section.image}
                    alt={section.imageAlt || section.headline || "Banner visual"}
                    className="w-full h-full object-cover opacity-25"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/90 via-[#080808]/80 to-[#080808]/90" />
                </div>
              )}
              <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-5 text-white">
                {section.eyebrow && (
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C59B27]/20 border border-[#C59B27]/40 text-[#D4AF37] text-[11px] font-extrabold uppercase tracking-widest">
                    <span>{section.eyebrow}</span>
                  </div>
                )}
                {section.headline && (
                  <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
                    {section.headline}
                  </h2>
                )}
                {section.subcopy && (
                  <p className="text-base sm:text-lg text-neutral-300 max-w-2xl mx-auto">
                    {section.subcopy}
                  </p>
                )}
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  {section.ctaText && (
                    <Link
                      href={section.ctaLink || "/contact"}
                      className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C59B27] text-[#080808] text-sm font-extrabold shadow-lg hover:brightness-105"
                    >
                      <span>{section.ctaText}</span>
                      <ArrowRight size={15} />
                    </Link>
                  )}
                  {section.showWhatsApp !== false && (
                    <a
                      href="https://wa.me/971524405785"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold"
                    >
                      <MessageCircle size={15} />
                      <span>Direct WhatsApp Quote</span>
                    </a>
                  )}
                </div>
              </div>
            </section>
          );
        }

        if (section.type === "gallery_grid") {
          const images = section.images || [];
          return (
            <section
              key={section.id}
              className={`py-14 sm:py-20 ${t.wrapper}`}
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
                {(section.eyebrow || section.headline) && (
                  <div className="text-center space-y-2 max-w-2xl mx-auto">
                    {section.eyebrow && (
                      <div className="text-[11px] font-extrabold uppercase tracking-widest text-[#C59B27]">
                        {section.eyebrow}
                      </div>
                    )}
                    {section.headline && (
                      <h2 className={`text-2xl sm:text-4xl font-extrabold ${t.heading}`}>
                        {section.headline}
                      </h2>
                    )}
                    {section.subcopy && (
                      <p className={`text-sm sm:text-base ${t.subcopy}`}>{section.subcopy}</p>
                    )}
                  </div>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {images.map((item) => (
                    <div
                      key={item.id}
                      className={`rounded-2xl overflow-hidden border shadow-xs ${t.card}`}
                    >
                      <div className="aspect-[16/10] bg-[#0D0D0D] overflow-hidden">
                        <img
                          src={item.url}
                          alt={item.alt || item.label}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      </div>
                      {(item.label || item.caption) && (
                        <div className="p-4 space-y-1">
                          {item.label && (
                            <h4 className={`text-sm font-bold ${t.heading}`}>{item.label}</h4>
                          )}
                          {item.caption && (
                            <p className={`text-xs ${t.subcopy}`}>{item.caption}</p>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </section>
          );
        }

        // rich_text default block
        return (
          <section
            key={section.id}
            className={`py-14 sm:py-20 ${t.wrapper}`}
          >
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
              {(section.eyebrow || section.headline) && (
                <div className="space-y-2">
                  {section.eyebrow && (
                    <div className="text-[11px] font-extrabold uppercase tracking-widest text-[#C59B27]">
                      {section.eyebrow}
                    </div>
                  )}
                  {section.headline && (
                    <h2 className={`text-2xl sm:text-4xl font-extrabold ${t.heading}`}>
                      {section.headline}
                    </h2>
                  )}
                </div>
              )}
              {section.bodyHtml && (
                <div
                  className={`prose max-w-none leading-relaxed ${t.prose} [&_h2]:text-2xl sm:[&_h2]:text-3xl [&_h2]:font-extrabold [&_h2]:mt-6 [&_h2]:mb-3 [&_h3]:text-xl [&_h3]:font-bold [&_h3]:mt-5 [&_h3]:mb-2 [&_a]:text-[#C59B27] [&_a]:font-semibold [&_a]:underline [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_blockquote]:border-l-4 [&_blockquote]:border-[#C59B27] [&_blockquote]:pl-4 [&_blockquote]:italic`}
                  dangerouslySetInnerHTML={{ __html: section.bodyHtml }}
                />
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}

interface CmsRichContentProps {
  data?: ManagedPageContentData | null;
  theme?: "light" | "dark";
  excludeSectionKeys?: string[];
}

export function CmsRichContent({
  data,
  theme = "light",
  excludeSectionKeys = [],
}: CmsRichContentProps) {
  if (!data) return null;
  const excludeSet = new Set(excludeSectionKeys);
  const filteredSections = (data.sections || []).filter(
    (s) => s.visible !== false && (!s.sectionKey || !excludeSet.has(s.sectionKey))
  );
  const hasBody = Boolean(
    data.bodyHtml && data.bodyHtml.replace(/<[^>]+>/g, "").trim().length > 0
  );
  const hasSecondary = Boolean(data.secondaryImage);
  const hasGallery = Boolean(data.galleryImages && data.galleryImages.length > 0);
  const hasSections = filteredSections.length > 0;

  if (!hasBody && !hasSecondary && !hasGallery && !hasSections) {
    return null;
  }

  const isDark = theme === "dark";

  return (
    <div className="w-full">
      {hasSections && <VisualSectionsRenderer sections={filteredSections} />}

      {(hasBody || hasSecondary || hasGallery) && (
        <section
          className={`py-14 sm:py-20 ${
            isDark
              ? "bg-[#080808] text-white border-y border-white/10"
              : "bg-white text-[#0D0D0D] border-y border-[#E4E7EC]"
          }`}
        >
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            {hasSecondary && data.secondaryImage && (
              <div className="rounded-3xl overflow-hidden border border-[#C59B27]/30 shadow-xl bg-[#080808]">
                <img
                  src={data.secondaryImage}
                  alt={data.heroHeadline || data.title}
                  className="w-full max-h-[460px] object-cover"
                />
              </div>
            )}

            {hasBody && data.bodyHtml && (
              <div
                className={`prose max-w-none leading-relaxed ${
                  isDark
                    ? "prose-invert [&_h2]:text-white [&_h3]:text-white [&_p]:text-neutral-300"
                    : "prose-slate [&_h2]:text-[#080808] [&_h3]:text-[#080808] [&_p]:text-slate-700"
                } [&_h2]:text-2xl sm:[&_h2]:text-3xl [&_h2]:font-extrabold [&_h2]:mt-6 [&_h2]:mb-3 [&_h3]:text-xl [&_h3]:font-bold [&_h3]:mt-5 [&_h3]:mb-2 [&_a]:text-[#C59B27] [&_a]:font-semibold [&_a]:underline [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_blockquote]:border-l-4 [&_blockquote]:border-[#C59B27] [&_blockquote]:pl-4 [&_blockquote]:italic`}
                dangerouslySetInnerHTML={{ __html: data.bodyHtml }}
              />
            )}

            {hasGallery && data.galleryImages && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
                {data.galleryImages.map((item) => (
                  <div
                    key={item.id}
                    className={`rounded-2xl overflow-hidden border ${
                      isDark ? "bg-[#12100B] border-white/10" : "bg-[#FAF8F5] border-[#E4E7EC]"
                    } shadow-sm`}
                  >
                    <div className="aspect-[16/10] bg-[#0D0D0D] overflow-hidden">
                      <img
                        src={item.url}
                        alt={item.alt || item.label}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    {(item.label || item.caption) && (
                      <div className="p-4 space-y-1">
                        {item.label && (
                          <h4
                            className={`text-sm font-bold ${
                              isDark ? "text-white" : "text-[#080808]"
                            }`}
                          >
                            {item.label}
                          </h4>
                        )}
                        {item.caption && (
                          <p
                            className={`text-xs ${
                              isDark ? "text-neutral-400" : "text-slate-600"
                            }`}
                          >
                            {item.caption}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}

export default CmsRichContent;
