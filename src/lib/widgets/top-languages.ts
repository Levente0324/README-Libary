import { Widget } from "./types";

export const topLanguagesWidget: Widget = {
  id: "top-languages",
  name: "Top Languages Card",
  description:
    "Display your most used programming languages in a beautiful card layout.",
  category: "stats",
  icon: "💻",
  fields: [
    {
      key: "username",
      label: "GitHub Username",
      type: "text",
      defaultValue: "octocat",
      placeholder: "Enter your GitHub username",
    },
    {
      key: "theme",
      label: "Theme",
      type: "select",
      defaultValue: "radical",
      options: [
        { label: "Radical", value: "radical" },
        { label: "Dark", value: "dark" },
        { label: "Tokyonight", value: "tokyonight" },
        { label: "Onedark", value: "onedark" },
        { label: "Dracula", value: "dracula" },
        { label: "Synthwave", value: "synthwave" },
      ],
    },
    {
      key: "layout",
      label: "Layout",
      type: "select",
      defaultValue: "compact",
      options: [
        { label: "Default", value: "default" },
        { label: "Compact", value: "compact" },
        { label: "Donut", value: "donut" },
        { label: "Donut Vertical", value: "donut-vertical" },
        { label: "Pie", value: "pie" },
      ],
    },
    {
      key: "hideBorder",
      label: "Hide Border",
      type: "toggle",
      defaultValue: false,
    },
    {
      key: "langCount",
      label: "Number of Languages",
      type: "slider",
      defaultValue: 8,
      min: 1,
      max: 20,
      step: 1,
    },
  ],
  previewUrl: (values) => {
    const params = new URLSearchParams();
    params.set("username", String(values.username || "octocat"));
    params.set("theme", String(values.theme || "radical"));
    params.set("layout", String(values.layout || "compact"));
    params.set("langs_count", String(values.langCount || 8));
    if (values.hideBorder) params.set("hide_border", "true");
    return `/api/widgets/top-langs?${params.toString()}`;
  },
  generateMarkdown: (values) => {
    const params = new URLSearchParams();
    params.set("username", String(values.username || "octocat"));
    params.set("theme", String(values.theme || "radical"));
    params.set("layout", String(values.layout || "compact"));
    params.set("langs_count", String(values.langCount || 8));
    if (values.hideBorder) params.set("hide_border", "true");

    return `![Top Languages](https://github-readme-stats.vercel.app/api/top-langs/?${params.toString()})`;
  },
};
