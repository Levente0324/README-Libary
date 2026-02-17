"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import type { WidgetCategory } from "@/lib/widgets/types";

const categories: { value: WidgetCategory; label: string; color: string }[] = [
  { value: "all", label: "All Widgets", color: "#e2e8f0" },
  { value: "stats", label: "Stats", color: "#22d3ee" },
  { value: "social", label: "Social", color: "#f59e0b" },
  { value: "headers", label: "Headers", color: "#a78bfa" },
  { value: "skills", label: "Skills", color: "#34d399" },
  { value: "fun", label: "Fun", color: "#f59e0b" },
  { value: "animated", label: "Animated", color: "#22d3ee" },
  { value: "popular", label: "Popular", color: "#a78bfa" },
  { value: "new", label: "New", color: "#34d399" },
];

interface FiltersSidebarProps {
  search: string;
  onSearchChange: (v: string) => void;
  activeCategory: WidgetCategory;
  onCategoryChange: (c: WidgetCategory) => void;
}

export function FiltersSidebar({
  search,
  onSearchChange,
  activeCategory,
  onCategoryChange,
}: FiltersSidebarProps) {
  return (
    <aside className="w-full lg:w-56 shrink-0">
      <div className="premium-card p-5 sticky top-28">
        <div className="shimmer-line" />

        {/* Search */}
        <div className="relative mb-6">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-white/25" />
          <Input
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search widgets..."
            className="pl-10 bg-white/[0.03] border-white/6 text-white placeholder:text-white/25 rounded-xl focus:border-[#22d3ee]/30 transition-colors"
          />
        </div>

        {/* Category filters */}
        <p className="text-[11px] font-semibold uppercase tracking-wider text-white/20 mb-3 px-1">
          Categories
        </p>
        <div className="flex flex-col gap-1">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => onCategoryChange(cat.value)}
              className={`group flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm transition-all duration-200 text-left ${
                activeCategory === cat.value
                  ? "bg-white/6 text-white"
                  : "text-white/35 hover:text-white/60 hover:bg-white/[0.03]"
              }`}
            >
              <span
                className="w-2 h-2 rounded-full shrink-0 transition-transform duration-200 group-hover:scale-125"
                style={{
                  background:
                    activeCategory === cat.value ? cat.color : `${cat.color}30`,
                }}
              />
              {cat.label}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}
