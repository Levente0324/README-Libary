import { Widget } from "./types";

export const githubStatsWidget: Widget = {
  id: "github-stats",
  name: "GitHub Stats Card",
  description:
    "Display your GitHub statistics with a beautiful card showing stars, commits, PRs, and more.",
  category: "stats",
  icon: "📊",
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
        { label: "Merko", value: "merko" },
        { label: "Gruvbox", value: "gruvbox" },
        { label: "Tokyonight", value: "tokyonight" },
        { label: "Onedark", value: "onedark" },
        { label: "Cobalt", value: "cobalt" },
        { label: "Synthwave", value: "synthwave" },
        { label: "Dracula", value: "dracula" },
        { label: "Prussian", value: "prussian" },
      ],
    },
    {
      key: "showIcons",
      label: "Show Icons",
      type: "toggle",
      defaultValue: true,
    },
    {
      key: "hideRank",
      label: "Hide Rank",
      type: "toggle",
      defaultValue: false,
    },
    {
      key: "hideBorder",
      label: "Hide Border",
      type: "toggle",
      defaultValue: false,
    },
    {
      key: "includePrivate",
      label: "Include Private Contributions",
      type: "toggle",
      defaultValue: true,
    },
  ],
  previewUrl: (values) => {
    const params = new URLSearchParams();
    params.set("username", String(values.username || "octocat"));
    params.set("theme", String(values.theme || "radical"));
    if (values.showIcons) params.set("show_icons", "true");
    if (values.hideRank) params.set("hide_rank", "true");
    if (values.hideBorder) params.set("hide_border", "true");
    if (values.includePrivate) params.set("count_private", "true");
    return `/api/widgets/github-stats?${params.toString()}`;
  },
  generateMarkdown: (values) => {
    const params = new URLSearchParams();
    params.set("username", String(values.username || "octocat"));
    params.set("theme", String(values.theme || "radical"));
    if (values.showIcons) params.set("show_icons", "true");
    if (values.hideRank) params.set("hide_rank", "true");
    if (values.hideBorder) params.set("hide_border", "true");
    if (values.includePrivate) params.set("count_private", "true");

    return `![GitHub Stats](https://github-readme-stats.vercel.app/api?${params.toString()})`;
  },
};
