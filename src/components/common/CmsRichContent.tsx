import React from "react";
import type { ManagedPageContentData } from "@/lib/cms";

interface CmsRichContentProps {
  data?: ManagedPageContentData | null;
  theme?: "light" | "dark";
}

export function CmsRichContent({ data, theme = "light" }: CmsRichContentProps) {
  if (!data) return null;
  const hasBody = Boolean(data.bodyHtml && data.bodyHtml.replace(/<[^>]+>/g, "").trim().length > 0);
  const hasSecondary = Boolean(data.secondaryImage);
  const hasGallery = Boolean(data.galleryImages && data.galleryImages.length > 0);

  if (!hasBody && !hasSecondary && !hasGallery) {
    return null;
  }

  const isDark = theme === "dark";

  return (
    <section
      className={`py-14 sm:py-20 ${
        isDark ? "bg-[#070B14] text-white border-y border-white/10" : "bg-white text-[#0B0F19] border-y border-[#E4E7EC]"
      }`}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {hasSecondary && data.secondaryImage && (
          <div className="rounded-3xl overflow-hidden border border-[#C59B27]/30 shadow-xl bg-[#070B14]">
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
                ? "prose-invert [&_h2]:text-white [&_h3]:text-white [&_p]:text-slate-300"
                : "prose-slate [&_h2]:text-[#070B14] [&_h3]:text-[#070B14] [&_p]:text-slate-700"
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
                  isDark ? "bg-[#0B1730] border-white/10" : "bg-[#FAF8F5] border-[#E4E7EC]"
                } shadow-sm`}
              >
                <div className="aspect-[16/10] bg-slate-900 overflow-hidden">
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
                      <h4 className={`text-sm font-bold ${isDark ? "text-white" : "text-[#070B14]"}`}>
                        {item.label}
                      </h4>
                    )}
                    {item.caption && (
                      <p className={`text-xs ${isDark ? "text-slate-400" : "text-slate-600"}`}>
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
  );
}

export default CmsRichContent;
