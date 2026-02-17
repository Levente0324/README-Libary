"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface PreviewImageProps {
  /** Proxy URL or external URL for the widget image */
  src: string;
  /** Alt text */
  alt: string;
  /** Optional className */
  className?: string;
}

export function PreviewImage({ src, alt, className }: PreviewImageProps) {
  const [status, setStatus] = useState<"loading" | "loaded" | "error">(
    "loading",
  );
  const [currentSrc, setCurrentSrc] = useState(src);

  // Reset loading state when src changes
  if (src !== currentSrc) {
    setCurrentSrc(src);
    setStatus("loading");
  }

  const handleLoad = useCallback(() => {
    setStatus("loaded");
  }, []);

  const handleError = useCallback(() => {
    setStatus("error");
  }, []);

  return (
    <div className={`relative min-h-[120px] ${className || ""}`}>
      {/* Loading skeleton */}
      <AnimatePresence>
        {status === "loading" && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 rounded-xl overflow-hidden"
          >
            <div className="w-full h-full min-h-[120px] bg-gradient-to-r from-white/5 via-white/10 to-white/5 animate-pulse rounded-xl" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex items-center gap-2 text-app-muted text-sm">
                <svg
                  className="animate-spin h-4 w-4"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                Loading preview...
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Error state */}
      {status === "error" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center justify-center min-h-[120px] rounded-xl border border-white/10 bg-white/5"
        >
          <div className="text-center p-4">
            <p className="text-2xl mb-2">⚠️</p>
            <p className="text-app-muted text-sm">Preview unavailable</p>
            <p className="text-app-muted/60 text-xs mt-1">
              Check your username or try again
            </p>
          </div>
        </motion.div>
      )}

      {/* Actual image */}
      <motion.img
        key={currentSrc}
        src={currentSrc}
        alt={alt}
        onLoad={handleLoad}
        onError={handleError}
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{
          opacity: status === "loaded" ? 1 : 0,
          scale: status === "loaded" ? 1 : 0.98,
        }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="max-w-full rounded-lg"
        style={{
          display: status === "error" ? "none" : "block",
        }}
      />
    </div>
  );
}
