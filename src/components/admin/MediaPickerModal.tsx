"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  X,
  UploadCloud,
  Image as ImageIcon,
  Search,
  Check,
  Loader2,
  Trash2,
  Link2,
  Sparkles,
  Copy,
  AlertCircle,
} from "lucide-react";

export interface MediaAssetItem {
  id: string;
  name: string;
  url: string;
  mimeType?: string | null;
  size?: number | null;
  source?: "uploaded" | "studio";
  createdAt?: string | Date;
}

interface MediaPickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (selection: { url: string; alt: string; caption?: string }) => void;
  title?: string;
  buttonLabel?: string;
}

export function MediaPickerModal({
  isOpen,
  onClose,
  onSelect,
  title = "WordPress-Style Media Library",
  buttonLabel = "Insert Selected Image",
}: MediaPickerModalProps) {
  const [activeTab, setActiveTab] = useState<"library" | "studio" | "upload" | "url">("library");
  const [uploadedMedia, setUploadedMedia] = useState<MediaAssetItem[]>([]);
  const [studioAssets, setStudioAssets] = useState<MediaAssetItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [selectedItem, setSelectedItem] = useState<MediaAssetItem | null>(null);
  const [altText, setAltText] = useState("");
  const [caption, setCaption] = useState("");
  const [externalUrl, setExternalUrl] = useState("");
  const [copiedUrl, setCopiedUrl] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const loadMedia = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/media", { cache: "no-store" });
      const data = await res.json();
      const uploaded = (data.media || []).map((m: any) => ({ ...m, source: "uploaded" as const }));
      const studio = (data.studioAssets || []).map((m: any) => ({ ...m, source: "studio" as const }));
      setUploadedMedia(uploaded);
      setStudioAssets(studio);

      if (uploaded.length > 0 && !selectedItem) {
        setSelectedItem(uploaded[0]);
        setAltText(uploaded[0].name || "");
      } else if (uploaded.length === 0 && studio.length > 0 && activeTab === "library") {
        setActiveTab("studio");
        setSelectedItem(studio[0]);
        setAltText(studio[0].name || "");
      }
    } catch {
      setError("Failed to load media library.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      loadMedia();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleFilesUpload = async (files: FileList | File[]) => {
    const fileArray = Array.from(files);
    if (fileArray.length === 0) return;

    setUploading(true);
    setError(null);
    let lastUploaded: MediaAssetItem | null = null;

    try {
      for (const file of fileArray) {
        const formData = new FormData();
        formData.append("file", file);
        const res = await fetch("/api/admin/media/upload", {
          method: "POST",
          body: formData,
        });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || `Failed to upload ${file.name}`);
        }
        const created: MediaAssetItem = { ...data.media, source: "uploaded" };
        lastUploaded = created;
        setUploadedMedia((prev) => [created, ...prev]);
      }

      if (lastUploaded) {
        setSelectedItem(lastUploaded);
        setAltText(lastUploaded.name.replace(/\.[^.]+$/, ""));
        setActiveTab("library");
      }
    } catch (err: any) {
      setError(err.message || "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteUploaded = async (item: MediaAssetItem) => {
    if (item.source !== "uploaded") return;
    if (!confirm(`Delete "${item.name}" permanently from Media Library?`)) return;

    try {
      const res = await fetch(`/api/admin/media/${item.id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      setUploadedMedia((prev) => prev.filter((m) => m.id !== item.id));
      if (selectedItem?.id === item.id) {
        setSelectedItem(null);
        setAltText("");
      }
    } catch {
      setError("Could not delete image.");
    }
  };

  const activeList = activeTab === "studio" ? studioAssets : uploadedMedia;
  const filteredList = activeList.filter(
    (m) =>
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.url.toLowerCase().includes(search.toLowerCase())
  );

  const handleConfirm = () => {
    if (activeTab === "url") {
      if (!externalUrl.trim()) return;
      onSelect({
        url: externalUrl.trim(),
        alt: altText.trim() || "Bird Hills Tech Visual",
        caption: caption.trim() || undefined,
      });
      onClose();
      return;
    }

    if (!selectedItem) return;
    onSelect({
      url: selectedItem.url,
      alt: altText.trim() || selectedItem.name || "Bird Hills Tech Visual",
      caption: caption.trim() || undefined,
    });
    onClose();
  };

  const formatBytes = (bytes?: number | null) => {
    if (!bytes) return "";
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  return (
    <div className="fixed inset-0 z-[100] bg-[#050505]/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6">
      <div className="bg-white rounded-2xl w-full max-w-6xl h-[86vh] flex flex-col overflow-hidden shadow-2xl border border-[#E4E7EC]">
        {/* Header Bar */}
        <div className="px-6 py-4 bg-[#080808] text-white flex items-center justify-between border-b border-[#C59B27]/30 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#C59B27]/20 border border-[#C59B27]/40 flex items-center justify-center text-[#D4AF37]">
              <ImageIcon size={17} />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-extrabold">{title}</h3>
              <p className="text-[11px] text-neutral-400">
                Upload all image types (JPG, PNG, WebP, SVG, GIF, AVIF, ICO) or insert from your library
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* WordPress Tabs */}
        <div className="px-6 pt-3 bg-[#F8FAFC] border-b border-[#E4E7EC] flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-1">
            {[
              { id: "upload", label: "Upload Files", icon: UploadCloud },
              { id: "library", label: `Media Library (${uploadedMedia.length})`, icon: ImageIcon },
              { id: "studio", label: `Studio 3D Assets (${studioAssets.length})`, icon: Sparkles },
              { id: "url", label: "Insert from URL", icon: Link2 },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold border-b-2 transition-all cursor-pointer rounded-t-lg ${
                    isActive
                      ? "border-[#C59B27] text-[#080808] bg-white"
                      : "border-transparent text-slate-500 hover:text-[#080808]"
                  }`}
                >
                  <Icon size={14} className={isActive ? "text-[#C59B27]" : "text-neutral-400"} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {(activeTab === "library" || activeTab === "studio") && (
            <div className="relative w-full sm:w-64 pb-2 sm:pb-0">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search images..."
                className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-white border border-[#E4E7EC] text-xs text-[#080808] focus:outline-none focus:border-[#C59B27]"
              />
            </div>
          )}
        </div>

        {/* Main Workspace */}
        <div className="flex-1 flex min-h-0 overflow-hidden">
          {/* Left Content Grid / Uploader */}
          <div className="flex-1 p-5 overflow-y-auto bg-white">
            {error && (
              <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
                <AlertCircle size={15} className="shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {activeTab === "upload" && (
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragOver(true);
                }}
                onDragLeave={() => setDragOver(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragOver(false);
                  if (e.dataTransfer.files) {
                    handleFilesUpload(e.dataTransfer.files);
                  }
                }}
                onClick={() => fileInputRef.current?.click()}
                className={`h-full min-h-[320px] rounded-2xl border-2 border-dashed flex flex-col items-center justify-center p-8 text-center transition-all cursor-pointer ${
                  dragOver
                    ? "border-[#C59B27] bg-[#C59B27]/5"
                    : "border-slate-300 bg-[#FAF8F5] hover:border-[#C59B27]"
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
                {uploading ? (
                  <div className="space-y-3">
                    <Loader2 size={44} className="text-[#C59B27] animate-spin mx-auto" />
                    <p className="text-sm font-bold text-[#080808]">
                      Uploading &amp; saving to Media Library...
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3 max-w-md">
                    <div className="w-16 h-16 rounded-2xl bg-[#080808] text-[#D4AF37] flex items-center justify-center mx-auto shadow-lg">
                      <UploadCloud size={30} />
                    </div>
                    <h4 className="text-base font-extrabold text-[#080808]">
                      Drop images anywhere to upload
                    </h4>
                    <p className="text-xs text-slate-500">
                      Or click to select files from your computer. Supports multiple files at once — JPG, PNG, WebP, SVG, GIF, AVIF, ICO, BMP, TIFF (Max 20MB per image).
                    </p>
                    <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C59B27] text-white text-xs font-bold shadow-sm">
                      Select Files
                    </span>
                  </div>
                )}
              </div>
            )}

            {(activeTab === "library" || activeTab === "studio") && (
              <>
                {loading ? (
                  <div className="h-64 flex items-center justify-center text-neutral-400 gap-2 text-xs">
                    <Loader2 size={18} className="animate-spin text-[#C59B27]" />
                    <span>Loading media assets...</span>
                  </div>
                ) : filteredList.length === 0 ? (
                  <div className="h-64 flex flex-col items-center justify-center text-center space-y-3">
                    <ImageIcon size={36} className="text-neutral-300" />
                    <div className="text-sm font-bold text-slate-600">
                      {activeTab === "library"
                        ? "No custom uploaded images yet"
                        : "No matching studio assets found"}
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab("upload")}
                      className="px-4 py-2 rounded-xl bg-[#C59B27] text-white text-xs font-bold cursor-pointer"
                    >
                      Upload Your First Image
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                    {filteredList.map((item) => {
                      const isSelected = selectedItem?.id === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setSelectedItem(item);
                            setAltText(item.name.replace(/\.[^.]+$/, ""));
                          }}
                          className={`group relative aspect-square rounded-xl overflow-hidden border-2 transition-all cursor-pointer bg-slate-100 text-left ${
                            isSelected
                              ? "border-[#C59B27] ring-2 ring-[#C59B27]/30"
                              : "border-slate-200 hover:border-[#C59B27]/60"
                          }`}
                        >
                          <img
                            src={item.url}
                            alt={item.name}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                          {isSelected && (
                            <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-[#C59B27] text-white flex items-center justify-center shadow-md">
                              <Check size={14} />
                            </div>
                          )}
                          <div className="absolute inset-x-0 bottom-0 p-1.5 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
                            <div className="text-[10px] font-semibold text-white truncate">
                              {item.name}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </>
            )}

            {activeTab === "url" && (
              <div className="max-w-lg mx-auto py-10 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Image URL
                  </label>
                  <input
                    type="url"
                    value={externalUrl}
                    onChange={(e) => setExternalUrl(e.target.value)}
                    placeholder="https://example.com/image.jpg"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E4E7EC] text-xs text-[#080808] focus:outline-none focus:border-[#C59B27]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    SEO Alt Text
                  </label>
                  <input
                    type="text"
                    value={altText}
                    onChange={(e) => setAltText(e.target.value)}
                    placeholder="Descriptive alt text for Google Image SEO"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E4E7EC] text-xs text-[#080808] focus:outline-none focus:border-[#C59B27]"
                  />
                </div>
                {externalUrl && (
                  <div className="rounded-xl overflow-hidden border border-[#E4E7EC] bg-slate-50 aspect-video">
                    <img
                      src={externalUrl}
                      alt={altText || "Preview"}
                      className="w-full h-full object-contain"
                    />
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right Attachment Details Sidebar (WordPress Inspector) */}
          {(activeTab === "library" || activeTab === "studio") && (
            <div className="hidden md:flex w-72 lg:w-80 border-l border-[#E4E7EC] bg-[#F8FAFC] p-5 flex-col justify-between overflow-y-auto shrink-0">
              {selectedItem ? (
                <div className="space-y-4">
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                    Attachment Details
                  </div>

                  <div className="rounded-xl overflow-hidden border border-[#E4E7EC] bg-white aspect-video">
                    <img
                      src={selectedItem.url}
                      alt={selectedItem.name}
                      className="w-full h-full object-contain bg-[#0D0D0D]"
                    />
                  </div>

                  <div className="text-xs space-y-1">
                    <div className="font-bold text-[#080808] break-all">{selectedItem.name}</div>
                    <div className="text-[11px] text-slate-500">
                      {selectedItem.mimeType || "image"} {selectedItem.size ? `• ${formatBytes(selectedItem.size)}` : ""}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      SEO Alt Text
                    </label>
                    <input
                      type="text"
                      value={altText}
                      onChange={(e) => setAltText(e.target.value)}
                      placeholder="Describe image for SEO & accessibility"
                      className="w-full px-3 py-2 rounded-lg bg-white border border-[#E4E7EC] text-xs text-[#080808] focus:outline-none focus:border-[#C59B27]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Caption (optional)
                    </label>
                    <input
                      type="text"
                      value={caption}
                      onChange={(e) => setCaption(e.target.value)}
                      placeholder="Optional caption below image"
                      className="w-full px-3 py-2 rounded-lg bg-white border border-[#E4E7EC] text-xs text-[#080808] focus:outline-none focus:border-[#C59B27]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      File URL
                    </label>
                    <div className="flex items-center gap-1.5">
                      <input
                        type="text"
                        readOnly
                        value={selectedItem.url}
                        className="flex-1 px-2.5 py-1.5 rounded-lg bg-slate-100 border border-[#E4E7EC] text-[11px] font-mono text-slate-600"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard.writeText(selectedItem.url);
                          setCopiedUrl(true);
                          setTimeout(() => setCopiedUrl(false), 1800);
                        }}
                        className="p-2 rounded-lg bg-white border border-[#E4E7EC] hover:border-[#C59B27] text-slate-600 cursor-pointer"
                        title="Copy URL"
                      >
                        {copiedUrl ? <Check size={13} className="text-emerald-600" /> : <Copy size={13} />}
                      </button>
                    </div>
                  </div>

                  {selectedItem.source === "uploaded" && (
                    <button
                      type="button"
                      onClick={() => handleDeleteUploaded(selectedItem)}
                      className="inline-flex items-center gap-1.5 text-[11px] font-bold text-rose-600 hover:underline pt-2 cursor-pointer"
                    >
                      <Trash2 size={12} />
                      <span>Delete Permanently</span>
                    </button>
                  )}
                </div>
              ) : (
                <div className="text-xs text-neutral-400 text-center my-auto">
                  Select an image to view details, edit SEO alt text, or insert into your page.
                </div>
              )}
            </div>
          )}
        </div>

        {/* Bottom Action Footer */}
        <div className="px-6 py-3.5 bg-[#F8FAFC] border-t border-[#E4E7EC] flex items-center justify-between gap-3 shrink-0">
          <div className="text-xs text-slate-500 truncate">
            {selectedItem
              ? `Selected: ${selectedItem.url}`
              : activeTab === "url" && externalUrl
              ? `External URL: ${externalUrl}`
              : "Choose an image or upload a new file"}
          </div>
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-[#E4E7EC] bg-white text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={activeTab === "url" ? !externalUrl.trim() : !selectedItem}
              onClick={handleConfirm}
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C59B27] hover:brightness-105 text-[#080808] text-xs font-extrabold shadow-sm disabled:opacity-40 cursor-pointer"
            >
              {buttonLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MediaPickerModal;
