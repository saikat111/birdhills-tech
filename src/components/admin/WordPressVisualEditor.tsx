"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Bold,
  Italic,
  Underline,
  Strikethrough,
  List,
  ListOrdered,
  Quote,
  Link2,
  Image as ImageIcon,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Undo2,
  Redo2,
  RemoveFormatting,
  Code,
  Eye,
  Sparkles,
  Plus,
} from "lucide-react";
import MediaPickerModal from "./MediaPickerModal";

interface WordPressVisualEditorProps {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
  minHeight?: string;
}

export function WordPressVisualEditor({
  value,
  onChange,
  placeholder = "Start writing your page content visually, add headings, lists, links, or click 'Add Media' to upload and insert images...",
  minHeight = "360px",
}: WordPressVisualEditorProps) {
  const [mode, setMode] = useState<"visual" | "code">("visual");
  const [isMediaOpen, setIsMediaOpen] = useState(false);
  const [linkPopoverOpen, setLinkPopoverOpen] = useState(false);
  const [linkUrl, setLinkUrl] = useState("https://");
  const [linkText, setLinkText] = useState("");
  const editorRef = useRef<HTMLDivElement>(null);
  const savedRangeRef = useRef<Range | null>(null);

  // Sync external value changes into editor when switching pages
  useEffect(() => {
    if (editorRef.current && editorRef.current.innerHTML !== value) {
      editorRef.current.innerHTML = value || "";
    }
  }, [value]);

  const saveSelection = () => {
    const selection = window.getSelection();
    if (selection && selection.rangeCount > 0 && editorRef.current?.contains(selection.anchorNode)) {
      savedRangeRef.current = selection.getRangeAt(0).cloneRange();
    }
  };

  const restoreSelection = () => {
    const selection = window.getSelection();
    if (selection && savedRangeRef.current) {
      selection.removeAllRanges();
      selection.addRange(savedRangeRef.current);
    } else if (editorRef.current) {
      editorRef.current.focus();
    }
  };

  const emitHtml = () => {
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  };

  const exec = (command: string, val?: string) => {
    restoreSelection();
    document.execCommand(command, false, val);
    emitHtml();
  };

  const insertHtmlAtCursor = (htmlSnippet: string) => {
    restoreSelection();
    if (document.queryCommandSupported("insertHTML")) {
      document.execCommand("insertHTML", false, htmlSnippet);
    } else if (editorRef.current) {
      editorRef.current.innerHTML += htmlSnippet;
    }
    emitHtml();
  };

  const handleInsertImage = ({ url, alt, caption }: { url: string; alt: string; caption?: string }) => {
    const safeAlt = (alt || "Visual asset").replace(/"/g, "&quot;");
    const captionHtml = caption
      ? `<figcaption style="text-align:center;font-size:12px;color:#64748b;margin-top:8px;">${caption}</figcaption>`
      : "";
    const figureHtml = `<figure style="margin:20px 0;"><img src="${url}" alt="${safeAlt}" style="max-width:100%;height:auto;border-radius:16px;border:1px solid #e2e8f0;" />${captionHtml}</figure><p><br/></p>`;
    insertHtmlAtCursor(figureHtml);
  };

  const handleInsertLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (!linkUrl.trim()) return;
    if (linkText.trim()) {
      insertHtmlAtCursor(
        `<a href="${linkUrl.trim()}" style="color:#C59B27;font-weight:600;text-decoration:underline;">${linkText.trim()}</a>`
      );
    } else {
      exec("createLink", linkUrl.trim());
    }
    setLinkPopoverOpen(false);
    setLinkUrl("https://");
    setLinkText("");
  };

  const handleInsertCtaBlock = () => {
    const ctaHtml = `<div style="margin:24px 0;padding:24px;border-radius:18px;background:#080808;color:#ffffff;border:1px solid rgba(197,155,39,0.45);"><p style="font-size:12px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;color:#D4AF37;margin:0 0 8px 0;">EXCLUSIVE OFFER</p><h3 style="font-size:20px;font-weight:800;color:#ffffff;margin:0 0 8px 0;">Ready to Launch Your Project?</h3><p style="font-size:14px;color:#cbd5e1;margin:0 0 14px 0;">Connect directly with our senior team on WhatsApp or schedule a free strategy call.</p><p style="margin:0;"><a href="/contact" style="display:inline-block;padding:10px 18px;border-radius:10px;background:#D4AF37;color:#080808;font-weight:800;font-size:13px;text-decoration:none;">Get Started Today →</a></p></div><p><br/></p>`;
    insertHtmlAtCursor(ctaHtml);
  };

  const plainText = (value || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  const wordCount = plainText ? plainText.split(" ").length : 0;

  return (
    <div className="rounded-2xl border border-[#E4E7EC] bg-white overflow-hidden shadow-2xs">
      {/* Top WordPress Bar: Add Media + Mode Switch */}
      <div className="px-3.5 py-2.5 bg-[#F8FAFC] border-b border-[#E4E7EC] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              saveSelection();
              setIsMediaOpen(true);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-[#FAF8F5] border border-[#C59B27]/40 text-xs font-extrabold text-[#080808] shadow-2xs transition-colors cursor-pointer"
          >
            <ImageIcon size={14} className="text-[#C59B27]" />
            <span>Add Media / Upload Image</span>
          </button>

          <button
            type="button"
            onClick={() => {
              saveSelection();
              handleInsertCtaBlock();
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-[#FAF8F5] border border-[#E4E7EC] text-xs font-bold text-[#080808] transition-colors cursor-pointer"
          >
            <Plus size={13} className="text-[#C59B27]" />
            <span>Insert CTA Block</span>
          </button>
        </div>

        {/* Visual / Code Tabs */}
        <div className="inline-flex rounded-lg bg-slate-200/70 p-0.5 border border-[#E4E7EC]">
          <button
            type="button"
            onClick={() => setMode("visual")}
            className={`inline-flex items-center gap-1 px-3 py-1 rounded-md text-xs font-bold transition-all cursor-pointer ${
              mode === "visual" ? "bg-white text-[#080808] shadow-2xs" : "text-slate-600"
            }`}
          >
            <Eye size={12} />
            <span>Visual</span>
          </button>
          <button
            type="button"
            onClick={() => setMode("code")}
            className={`inline-flex items-center gap-1 px-3 py-1 rounded-md text-xs font-bold transition-all cursor-pointer ${
              mode === "code" ? "bg-white text-[#080808] shadow-2xs" : "text-slate-600"
            }`}
          >
            <Code size={12} />
            <span>Code (HTML)</span>
          </button>
        </div>
      </div>

      {/* Formatting Toolbar (Visual Mode) */}
      {mode === "visual" && (
        <div className="px-3 py-2 bg-white border-b border-[#E4E7EC] flex flex-wrap items-center gap-1 relative">
          {/* Block Format Dropdown */}
          <select
            onChange={(e) => {
              exec("formatBlock", e.target.value);
              e.target.value = "p";
            }}
            defaultValue="p"
            className="px-2 py-1 rounded-lg border border-[#E4E7EC] text-xs font-semibold text-[#080808] bg-[#F8FAFC] focus:outline-none mr-1 cursor-pointer"
          >
            <option value="p">Paragraph</option>
            <option value="h2">Heading 2 (H2)</option>
            <option value="h3">Heading 3 (H3)</option>
            <option value="h4">Heading 4 (H4)</option>
            <option value="blockquote">Blockquote</option>
          </select>

          {[
            { icon: Bold, label: "Bold", cmd: "bold" },
            { icon: Italic, label: "Italic", cmd: "italic" },
            { icon: Underline, label: "Underline", cmd: "underline" },
            { icon: Strikethrough, label: "Strikethrough", cmd: "strikeThrough" },
          ].map((btn) => {
            const Icon = btn.icon;
            return (
              <button
                key={btn.cmd}
                type="button"
                title={btn.label}
                onMouseDown={(e) => {
                  e.preventDefault();
                  saveSelection();
                  exec(btn.cmd);
                }}
                className="p-1.5 rounded-lg text-slate-700 hover:bg-slate-100 hover:text-[#080808] transition-colors cursor-pointer"
              >
                <Icon size={15} />
              </button>
            );
          })}

          <div className="w-px h-4 bg-slate-200 mx-1" />

          {[
            { icon: List, label: "Bullet List", cmd: "insertUnorderedList" },
            { icon: ListOrdered, label: "Numbered List", cmd: "insertOrderedList" },
            { icon: Quote, label: "Quote Block", cmd: "formatBlock", val: "blockquote" },
          ].map((btn) => {
            const Icon = btn.icon;
            return (
              <button
                key={btn.label}
                type="button"
                title={btn.label}
                onMouseDown={(e) => {
                  e.preventDefault();
                  saveSelection();
                  exec(btn.cmd, btn.val);
                }}
                className="p-1.5 rounded-lg text-slate-700 hover:bg-slate-100 hover:text-[#080808] transition-colors cursor-pointer"
              >
                <Icon size={15} />
              </button>
            );
          })}

          <div className="w-px h-4 bg-slate-200 mx-1" />

          {[
            { icon: AlignLeft, label: "Align Left", cmd: "justifyLeft" },
            { icon: AlignCenter, label: "Align Center", cmd: "justifyCenter" },
            { icon: AlignRight, label: "Align Right", cmd: "justifyRight" },
          ].map((btn) => {
            const Icon = btn.icon;
            return (
              <button
                key={btn.cmd}
                type="button"
                title={btn.label}
                onMouseDown={(e) => {
                  e.preventDefault();
                  saveSelection();
                  exec(btn.cmd);
                }}
                className="p-1.5 rounded-lg text-slate-700 hover:bg-slate-100 hover:text-[#080808] transition-colors cursor-pointer"
              >
                <Icon size={15} />
              </button>
            );
          })}

          <div className="w-px h-4 bg-slate-200 mx-1" />

          {/* Gold Highlight */}
          <button
            type="button"
            title="Highlight Text in Brand Gold"
            onMouseDown={(e) => {
              e.preventDefault();
              saveSelection();
              exec("foreColor", "#C59B27");
            }}
            className="p-1.5 rounded-lg text-[#C59B27] hover:bg-[#FAF8F5] transition-colors cursor-pointer"
          >
            <Sparkles size={15} />
          </button>

          {/* Insert Link */}
          <button
            type="button"
            title="Insert / Edit Link"
            onClick={() => {
              saveSelection();
              setLinkPopoverOpen(!linkPopoverOpen);
            }}
            className="p-1.5 rounded-lg text-slate-700 hover:bg-slate-100 hover:text-[#080808] transition-colors cursor-pointer"
          >
            <Link2 size={15} />
          </button>

          <button
            type="button"
            title="Clear Formatting"
            onMouseDown={(e) => {
              e.preventDefault();
              saveSelection();
              exec("removeFormat");
            }}
            className="p-1.5 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <RemoveFormatting size={15} />
          </button>

          <div className="w-px h-4 bg-slate-200 mx-1" />

          <button
            type="button"
            title="Undo"
            onMouseDown={(e) => {
              e.preventDefault();
              exec("undo");
            }}
            className="p-1.5 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <Undo2 size={15} />
          </button>
          <button
            type="button"
            title="Redo"
            onMouseDown={(e) => {
              e.preventDefault();
              exec("redo");
            }}
            className="p-1.5 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <Redo2 size={15} />
          </button>

          {/* Link Popover */}
          {linkPopoverOpen && (
            <div className="absolute top-full left-3 mt-1 z-30 bg-white border border-[#C59B27]/40 rounded-xl shadow-xl p-3 w-72 space-y-2">
              <div className="text-[11px] font-bold text-[#080808]">Insert Link</div>
              <input
                type="text"
                value={linkUrl}
                onChange={(e) => setLinkUrl(e.target.value)}
                placeholder="https://... or /contact"
                className="w-full px-2.5 py-1.5 rounded-lg border border-[#E4E7EC] text-xs"
              />
              <input
                type="text"
                value={linkText}
                onChange={(e) => setLinkText(e.target.value)}
                placeholder="Link text (optional if text selected)"
                className="w-full px-2.5 py-1.5 rounded-lg border border-[#E4E7EC] text-xs"
              />
              <div className="flex justify-end gap-1.5">
                <button
                  type="button"
                  onClick={() => setLinkPopoverOpen(false)}
                  className="px-2.5 py-1 text-[11px] font-semibold text-slate-500 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleInsertLink}
                  className="px-3 py-1 rounded-lg bg-[#C59B27] text-white text-[11px] font-bold cursor-pointer"
                >
                  Apply Link
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Editor Body */}
      {mode === "visual" ? (
        <div
          ref={editorRef}
          contentEditable
          suppressContentEditableWarning
          onInput={emitHtml}
          onBlur={() => {
            saveSelection();
            emitHtml();
          }}
          data-placeholder={placeholder}
          style={{ minHeight }}
          className="p-5 sm:p-6 text-sm text-[#0D0D0D] leading-relaxed focus:outline-none prose prose-slate max-w-none [&_h2]:text-2xl [&_h2]:font-extrabold [&_h2]:mt-5 [&_h2]:mb-2 [&_h3]:text-xl [&_h3]:font-bold [&_h3]:mt-4 [&_h3]:mb-2 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_blockquote]:border-l-4 [&_blockquote]:border-[#C59B27] [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-slate-600 [&_a]:text-[#C59B27] [&_a]:underline empty:before:content-[attr(data-placeholder)] empty:before:text-neutral-400"
        />
      ) : (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          style={{ minHeight }}
          className="w-full p-5 font-mono text-xs bg-[#080808] text-emerald-300 focus:outline-none leading-relaxed"
          placeholder="<h2>Custom HTML Content</h2>..."
        />
      )}

      {/* Footer Status Bar */}
      <div className="px-4 py-2 bg-[#F8FAFC] border-t border-[#E4E7EC] flex items-center justify-between text-[11px] text-slate-500">
        <span>Word count: <strong className="text-[#080808]">{wordCount}</strong></span>
        <span>Visual WYSIWYG · Drag &amp; Drop Image Support Ready</span>
      </div>

      {/* Media Library Picker Modal */}
      <MediaPickerModal
        isOpen={isMediaOpen}
        onClose={() => setIsMediaOpen(false)}
        onSelect={handleInsertImage}
        title="Upload or Insert Image into Page Content"
        buttonLabel="Insert into Page"
      />
    </div>
  );
}

export default WordPressVisualEditor;
