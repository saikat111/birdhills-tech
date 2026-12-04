"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Image as ImageIcon,
  Trash2,
  Copy,
  Check,
  Search,
  UploadCloud,
  Loader2,
  Sparkles,
  AlertCircle,
  ExternalLink,
  Plus,
} from "lucide-react";

interface MediaItem {
  id: string;
  name: string;
  url: string;
  mimeType?: string | null;
  size?: number | null;
  createdAt?: string | Date;
}

interface MediaClientProps {
  initialMedia: MediaItem[];
}

export function MediaClient({ initialMedia }: MediaClientProps) {
  const [mediaList, setMediaList] = useState<MediaItem[]>(initialMedia);
  const [studioAssets, setStudioAssets] = useState<MediaItem[]>([]);
  const [tab, setTab] = useState<"uploaded" | "studio">("uploaded");
  const [search, setSearch] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetch("/api/admin/media")
      .then((r) => r.json())
      .then((data) => {
        if (data.studioAssets) setStudioAssets(data.studioAssets);
      })
      .catch(() => {});
  }, []);

  const handleFilesUpload = async (files: FileList | File[]) => {
    const fileArray = Array.from(files);
    if (fileArray.length === 0) return;

    setIsUploading(true);
    setError(null);
    setSuccessMsg(null);

    try {
      let uploadedCount = 0;
      for (const file of fileArray) {
        const formData = new FormData();
        formData.append("file", file);
        const res = await fetch("/api/admin/media/upload", {
          method: "POST",
          body: formData,
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || `Failed to upload ${file.name}`);
        setMediaList((prev) => [data.media, ...prev]);
        uploadedCount += 1;
      }
      setTab("uploaded");
      setSuccessMsg(`${uploadedCount} image${uploadedCount > 1 ? "s" : ""} uploaded to Media Library.`);
      setTimeout(() => setSuccessMsg(null), 4000);
    } catch (err: any) {
      setError(err.message || "Failed to upload image file");
    } finally {
      setIsUploading(false);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Delete "${name}" permanently?`)) return;
    try {
      const res = await fetch(`/api/admin/media/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      setMediaList((prev) => prev.filter((m) => m.id !== id));
    } catch {
      setError("Failed to delete image.");
    }
  };

  const copyToClipboard = (id: string, url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const formatBytes = (bytes?: number | null) => {
    if (!bytes) return "—";
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const activeItems = tab === "uploaded" ? mediaList : studioAssets;
  const filtered = activeItems.filter(
    (m) =>
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.url.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E4E7EC]">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#080808]">
            WordPress-Style Media Library
          </h1>
          <p className="text-xs sm:text-sm text-[#667085] mt-1">
            Upload any image format (JPG, PNG, WebP, SVG, GIF, AVIF, ICO, BMP, TIFF) and use across pages, heroes, and blog articles.
          </p>
        </div>

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={isUploading}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C59B27] hover:brightness-105 text-[#080808] text-xs font-extrabold shadow-sm cursor-pointer shrink-0"
        >
          {isUploading ? <Loader2 size={15} className="animate-spin" /> : <Plus size={15} />}
          <span>{isUploading ? "Uploading..." : "Upload New Images"}</span>
        </button>
      </div>

      {/* Dropzone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          if (e.dataTransfer.files) handleFilesUpload(e.dataTransfer.files);
        }}
        onClick={() => fileInputRef.current?.click()}
        className={`rounded-2xl border-2 border-dashed p-6 sm:p-8 text-center transition-all cursor-pointer ${
          dragOver
            ? "border-[#C59B27] bg-[#C59B27]/10"
            : "border-slate-300 bg-white hover:border-[#C59B27]"
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/*,.svg,.avif,.webp,.ico,.bmp,.tiff,.heic"
          className="hidden"
          onChange={(e) => {
            if (e.target.files) handleFilesUpload(e.target.files);
          }}
        />
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#080808] text-[#D4AF37] flex items-center justify-center shrink-0">
            {isUploading ? <Loader2 size={22} className="animate-spin" /> : <UploadCloud size={22} />}
          </div>
          <div className="text-center sm:text-left">
            <div className="text-sm font-bold text-[#080808]">
              Drag &amp; drop multiple images here, or click to browse
            </div>
            <div className="text-xs text-[#667085] mt-0.5">
              Instant local server &amp; database storage • Max 20MB per image • All image formats supported
            </div>
          </div>
        </div>
      </div>

      {error && (
        <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
          <AlertCircle size={15} />
          <span>{error}</span>
        </div>
      )}

      {successMsg && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
          <Check size={15} />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Filter & Tabs Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-3 rounded-2xl border border-[#E4E7EC]">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setTab("uploaded")}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              tab === "uploaded"
                ? "bg-[#080808] text-white"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <ImageIcon size={14} className={tab === "uploaded" ? "text-[#D4AF37]" : ""} />
            <span>Uploaded Media ({mediaList.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setTab("studio")}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              tab === "studio"
                ? "bg-[#080808] text-white"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <Sparkles size={14} className={tab === "studio" ? "text-[#D4AF37]" : ""} />
            <span>Studio 3D Assets ({studioAssets.length})</span>
          </button>
        </div>

        <div className="relative w-full sm:w-72">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter by filename or path..."
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#E4E7EC] text-xs text-[#080808] focus:outline-none focus:border-[#C59B27]"
          />
        </div>
      </div>

      {/* Visual Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#E4E7EC] p-12 text-center space-y-2">
          <ImageIcon size={36} className="mx-auto text-neutral-300" />
          <div className="text-sm font-bold text-slate-700">No images found</div>
          <p className="text-xs text-slate-500">
            Upload your first image above or switch to Studio 3D Assets.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-[#E4E7EC] overflow-hidden shadow-2xs hover:shadow-md hover:border-[#C59B27]/40 transition-all flex flex-col"
            >
              <div className="relative aspect-[16/10] bg-[#0D0D0D] overflow-hidden">
                <img
                  src={item.url}
                  alt={item.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-black/75 text-[10px] font-bold text-[#D4AF37]">
                  {item.mimeType?.replace("image/", "").toUpperCase() || "IMG"}
                </span>
              </div>

              <div className="p-3.5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <div className="text-xs font-bold text-[#080808] truncate" title={item.name}>
                    {item.name}
                  </div>
                  <div className="text-[10px] text-neutral-400 font-mono truncate mt-0.5">
                    {item.url}
                  </div>
                  <div className="text-[10px] text-slate-500 mt-1">
                    Size: {formatBytes(item.size)}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => copyToClipboard(item.id, item.url)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 px-2.5 rounded-lg bg-[#FAF8F5] hover:bg-[#C59B27]/15 border border-[#E4E7EC] text-[11px] font-bold text-[#080808] transition-colors cursor-pointer"
                  >
                    {copiedId === item.id ? (
                      <>
                        <Check size={12} className="text-emerald-600" />
                        <span className="text-emerald-700">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={12} className="text-[#C59B27]" />
                        <span>Copy URL</span>
                      </>
                    )}
                  </button>

                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="p-1.5 rounded-lg border border-[#E4E7EC] text-slate-500 hover:text-[#080808] hover:bg-slate-50"
                    title="Open full image"
                  >
                    <ExternalLink size={13} />
                  </a>

                  {tab === "uploaded" && (
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id, item.name)}
                      className="p-1.5 rounded-lg border border-rose-200 text-rose-600 hover:bg-rose-50 cursor-pointer"
                      title="Delete image"
                    >
                      <Trash2 size={13} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MediaClient;
