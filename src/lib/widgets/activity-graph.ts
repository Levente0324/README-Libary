import { Widget } from "./types";

export const activityGraphWidget: Widget = {
  id: "activity-graph",
  name: "Activity Graph",
  description:
    "Visualize your GitHub contribution activity as a beautiful graph. Shows commit patterns over time.",
  category: "stats",
  icon: "📈",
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
      defaultValue: "react-dark",
      options: [
        { label: "React Dark", value: "react-dark" },
        { label: "GitHub Compact", value: "github-compact" },
        { label: "Rogue", value: "rogue" },
        { label: "Merko", value: "merko" },
        { label: "Dracula", value: "dracula" },
        { label: "Tokyo Night", value: "tokyo-night" },
        { label: "Nord", value: "nord" },
        { label: "Coral", value: "coral" },
        { label: "High Contrast", value: "high-contrast" },
        { label: "Minimal", value: "minimal" },
      ],
    },
    {
      key: "hideBorder",
      label: "Hide Border",
      type: "toggle",
      defaultValue: false,
    },
    {
      key: "area",
      label: "Fill Area Under Line",
      type: "toggle",
      defaultValue: true,
    },
  ],
  previewUrl: (values) => {
    const params = new URLSearchParams();
    params.set("username", String(values.username || "octocat"));
    params.set("theme", String(values.theme || "react-dark"));
    if (values.hideBorder) params.set("hide_border", "true");
    if (values.area) params.set("area", "true");
    return `/api/widgets/activity-graph?${params.toString()}`;
  },
  generateMarkdown: (values) => {
    const params = new URLSearchParams();
    params.set("username", String(values.username || "octocat"));
    params.set("theme", String(values.theme || "react-dark"));
    if (values.hideBorder) params.set("hide_border", "true");
    if (values.area) params.set("area", "true");
    return `![Activity Graph](https://github-readme-activity-graph.vercel.app/graph?${params.toString()})`;
  },
};
