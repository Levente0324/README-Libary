import { Widget } from "./types";

export const trophiesWidget: Widget = {
  id: "trophies",
  name: "GitHub Trophies",
  description:
    "Display your GitHub achievements as beautiful trophy icons. Celebrate your milestones!",
  category: "stats",
  icon: "🏆",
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
        { label: "Flat", value: "flat" },
        { label: "One Dark", value: "onedark" },
        { label: "Dracula", value: "dracula" },
        { label: "Gruvbox", value: "gruvbox" },
        { label: "Monokai", value: "monokai" },
        { label: "Chalk", value: "chalk" },
        { label: "Nord", value: "nord" },
        { label: "Dark Hub", value: "darkhub" },
        { label: "Discord", value: "discord" },
        { label: "Algolia", value: "algolia" },
        { label: "Tokyo Night", value: "tokyonight" },
        { label: "Matrix", value: "matrix" },
      ],
    },
    {
      key: "column",
      label: "Columns",
      type: "slider",
      defaultValue: 6,
      min: 1,
      max: 12,
      step: 1,
    },
    {
      key: "row",
      label: "Max Rows",
      type: "slider",
      defaultValue: 3,
      min: 1,
      max: 5,
      step: 1,
    },
    {
      key: "noFrame",
      label: "Hide Frame",
      type: "toggle",
      defaultValue: false,
    },
    {
      key: "noBg",
      label: "Transparent Background",
      type: "toggle",
      defaultValue: false,
    },
  ],
  previewUrl: (values) => {
    const params = new URLSearchParams();
    params.set("username", String(values.username || "octocat"));
    params.set("theme", String(values.theme || "radical"));
    params.set("column", String(values.column || 6));
    params.set("row", String(values.row || 3));
    if (values.noFrame) params.set("no_frame", "true");
    if (values.noBg) params.set("no_bg", "true");
    return `/api/widgets/trophies?${params.toString()}`;
  },
  generateMarkdown: (values) => {
    const params = new URLSearchParams();
    params.set("username", String(values.username || "octocat"));
    params.set("theme", String(values.theme || "radical"));
    params.set("column", String(values.column || 6));
    params.set("row", String(values.row || 3));
    if (values.noFrame) params.set("no-frame", "true");
    if (values.noBg) params.set("no-bg", "true");
    return `![Trophies](https://github-profile-trophy.vercel.app/?${params.toString()})`;
  },
};
