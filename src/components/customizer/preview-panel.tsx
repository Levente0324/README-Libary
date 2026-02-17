"use client";

import ReactMarkdown from "react-markdown";
import { motion } from "framer-motion";
import { PreviewImage } from "@/components/PreviewImage";

interface PreviewPanelProps {
  markdown: string;
  /** Proxy-based preview URL for live image rendering */
  previewUrl?: string;
  /** Widget name for alt text */
  widgetName?: string;
}

export function PreviewPanel({
  markdown,
  previewUrl,
  widgetName,
}: PreviewPanelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="glass rounded-2xl p-6 sticky top-24"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-white">Preview</h3>
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500/60" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
          <div className="w-3 h-3 rounded-full bg-green-500/60" />
        </div>
      </div>

      <div className="bg-app-bg/60 rounded-xl p-6 min-h-[200px] overflow-auto">
        {/* Use PreviewImage when a proxy URL is available */}
        {previewUrl ? (
          <PreviewImage src={previewUrl} alt={widgetName || "Widget preview"} />
        ) : (
          <div className="markdown-preview">
            <ReactMarkdown
              components={{
                img: ({ src, alt, ...props }) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={src}
                    alt={alt || "preview"}
                    {...props}
                    style={{ maxWidth: "100%", borderRadius: 8 }}
                    loading="lazy"
                  />
                ),
                a: ({ href, children, ...props }) => (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    {...props}
                    style={{ color: "#8B5CF6" }}
                  >
                    {children}
                  </a>
                ),
              }}
            >
              {markdown}
            </ReactMarkdown>
          </div>
        )}
      </div>

      {/* Raw markdown */}
      <div className="mt-4">
        <p className="text-xs font-medium text-app-muted mb-2">
          Generated Markdown
        </p>
        <pre className="bg-app-bg/60 rounded-xl p-4 text-xs text-app-muted font-mono overflow-x-auto whitespace-pre-wrap break-all">
          {markdown}
        </pre>
      </div>
    </motion.div>
  );
}
