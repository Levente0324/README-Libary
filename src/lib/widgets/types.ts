export type WidgetFieldType = "text" | "color" | "toggle" | "select" | "slider";

export interface WidgetFieldOption {
  label: string;
  value: string;
}

export interface WidgetField {
  key: string;
  label: string;
  type: WidgetFieldType;
  defaultValue: string | number | boolean;
  placeholder?: string;
  options?: WidgetFieldOption[];
  min?: number;
  max?: number;
  step?: number;
}

export interface Widget {
  id: string;
  name: string;
  description: string;
  category: WidgetCategory;
  icon: string;
  fields: WidgetField[];
  generateMarkdown: (
    values: Record<string, string | number | boolean>,
  ) => string;
  /** Returns a proxy API URL for live image preview. */
  previewUrl?: (values: Record<string, string | number | boolean>) => string;
  generatePreviewHtml?: (
    values: Record<string, string | number | boolean>,
  ) => string;
}

export type WidgetCategory =
  | "all"
  | "stats"
  | "social"
  | "headers"
  | "skills"
  | "fun"
  | "animated"
  | "popular"
  | "new";

export interface CategoryInfo {
  id: WidgetCategory;
  label: string;
  icon: string;
}

export const categories: CategoryInfo[] = [
  { id: "all", label: "All Widgets", icon: "🎯" },
  { id: "stats", label: "Stats", icon: "📊" },
  { id: "social", label: "Social", icon: "🔗" },
  { id: "headers", label: "Headers", icon: "✨" },
  { id: "skills", label: "Skills", icon: "🛠️" },
  { id: "fun", label: "Fun", icon: "🎮" },
  { id: "animated", label: "Animated", icon: "🎬" },
  { id: "popular", label: "Popular", icon: "🔥" },
  { id: "new", label: "New", icon: "🆕" },
];
