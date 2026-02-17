"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import Link from "next/link";
import type { Widget } from "@/lib/widgets/types";

const categoryColors: Record<string, string> = {
  stats: "#22d3ee",
  streak: "#f59e0b",
  languages: "#a78bfa",
  trophies: "#34d399",
  activity: "#22d3ee",
  typing: "#a78bfa",
  skills: "#34d399",
  social: "#f59e0b",
};

interface WidgetCardProps {
  widget: Widget;
  index: number;
}

export function WidgetCard({ widget, index }: WidgetCardProps) {
  const color = categoryColors[widget.category] || "#22d3ee";

  // Compute default values for preview URL
  const defaultValues: Record<string, string | number | boolean> = {};
  for (const field of widget.fields) {
    defaultValues[field.key] = field.defaultValue;
  }
  const previewSrc = widget.previewUrl
    ? widget.previewUrl(defaultValues)
    : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay: Math.min(index * 0.04, 0.3),
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <Link href={`/widget/${widget.id}`}>
        <div className="premium-card p-5 h-full group cursor-pointer">
          <div className="shimmer-line" />

          {/* Category pill */}
          <div className="flex items-center justify-between mb-4">
            <span
              className="px-2.5 py-1 rounded-lg text-[11px] font-semibold uppercase tracking-wider"
              style={{
                color: color,
                background: `${color}10`,
              }}
            >
              {widget.category}
            </span>
            <ExternalLink className="w-3.5 h-3.5 text-white/15 group-hover:text-white/40 transition-colors" />
          </div>

          {/* Preview */}
          <div className="rounded-xl overflow-hidden bg-[#050508] border border-white/[0.03] mb-4 p-3 flex items-center justify-center min-h-[100px]">
            {previewSrc ? (
              <img
                src={previewSrc}
                alt={widget.name}
                className="max-w-full h-auto rounded-lg opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                loading="lazy"
              />
            ) : (
              <span className="text-3xl">{widget.icon}</span>
            )}
          </div>

          {/* Info */}
          <h3 className="text-sm font-semibold text-white group-hover:text-white transition-colors">
            {widget.name}
          </h3>
        </div>
      </Link>
    </motion.div>
  );
}
