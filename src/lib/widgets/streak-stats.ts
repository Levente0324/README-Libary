import { Widget } from "./types";

export const streakStatsWidget: Widget = {
  id: "streak-stats",
  name: "GitHub Streak Stats",
  description:
    "Show your contribution streak with a fiery stats card. Keep that streak going!",
  category: "stats",
  icon: "🔥",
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
        { label: "Highcontrast", value: "highcontrast" },
        { label: "Tokyonight", value: "tokyonight" },
        { label: "Onedark", value: "onedark" },
        { label: "Cobalt", value: "cobalt" },
        { label: "Dracula", value: "dracula" },
        { label: "Prussian", value: "prussian" },
        { label: "Monokai", value: "monokai" },
        { label: "Vue", value: "vue" },
      ],
    },
    {
      key: "hideBorder",
      label: "Hide Border",
      type: "toggle",
      defaultValue: false,
    },
  ],
  previewUrl: (values) => {
    const params = new URLSearchParams();
    params.set("user", String(values.username || "octocat"));
    params.set("theme", String(values.theme || "radical"));
    if (values.hideBorder) params.set("hide_border", "true");
    return `/api/widgets/streak?${params.toString()}`;
  },
  generateMarkdown: (values) => {
    const params = new URLSearchParams();
    params.set("user", String(values.username || "octocat"));
    params.set("theme", String(values.theme || "radical"));
    if (values.hideBorder) params.set("hide_border", "true");

    return `![GitHub Streak](https://streak-stats.demolab.com?${params.toString()})`;
  },
};
