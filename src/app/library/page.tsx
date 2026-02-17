"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { FiltersSidebar } from "@/components/library/filters-sidebar";
import { WidgetCard } from "@/components/library/widget-card";
import { getWidgetsByCategory, searchWidgets } from "@/lib/widgets/registry";
import type { WidgetCategory } from "@/lib/widgets/types";

export default function LibraryPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<WidgetCategory>("all");

  const filteredWidgets = useMemo(() => {
    const result = search
      ? searchWidgets(search)
      : getWidgetsByCategory(category);
    return result;
  }, [search, category]);

  return (
    <div className="min-h-screen pt-28 pb-16 relative">
      {/* Ambient background */}
      <div className="ambient-orb w-[500px] h-[500px] bg-[#22d3ee]/[0.02] top-[10%] right-[10%]" />
      <div className="ambient-orb w-[400px] h-[400px] bg-[#a78bfa]/[0.02] bottom-[20%] left-[5%]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-14"
        >
          <h1
            className="text-3xl sm:text-5xl font-bold mb-3 tracking-tight"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            Widget <span className="gradient-text">Library</span>
          </h1>
        </motion.div>

        {/* Layout */}
        <div className="flex flex-col lg:flex-row gap-8">
          <FiltersSidebar
            search={search}
            onSearchChange={(v) => {
              setSearch(v);
              if (v) setCategory("all");
            }}
            activeCategory={category}
            onCategoryChange={(c) => {
              setCategory(c);
              setSearch("");
            }}
          />

          {/* Grid */}
          <div className="flex-1">
            {filteredWidgets.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="premium-card p-14 text-center"
              >
                <div className="shimmer-line" />
                <p className="text-app-muted text-lg mb-1">No widgets found</p>
                <p className="text-white/20 text-sm">
                  Try a different search or category
                </p>
              </motion.div>
            ) : (
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {filteredWidgets.map((widget, i) => (
                  <WidgetCard key={widget.id} widget={widget} index={i} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
