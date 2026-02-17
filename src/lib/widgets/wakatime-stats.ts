import { Widget } from "./types";

export const wakatimeStatsWidget: Widget = {
  id: "wakatime-stats",
  name: "WakaTime Coding Stats",
  description:
    "Display your weekly coding activity from WakaTime — languages, editors, and time spent coding.",
  category: "stats",
  icon: "⏱️",
  fields: [
    {
      key: "username",
      label: "WakaTime Username",
      type: "text",
      defaultValue: "yourusername",
      placeholder: "yourusername",
    },
    {
      key: "layout",
      label: "Layout",
      type: "select",
      defaultValue: "compact",
      options: [
        { label: "Compact", value: "compact" },
        { label: "Default", value: "default" },
      ],
    },
    {
      key: "langs_count",
      label: "Number of Languages",
      type: "slider",
      defaultValue: 5,
      min: 1,
      max: 10,
      step: 1,
    },
    {
      key: "hide_border",
      label: "Hide Border",
      type: "toggle",
      defaultValue: false,
    },
  ],
  generateMarkdown: (values) => {
    const { username, layout, langs_count, hide_border } = values;
    const params = new URLSearchParams({
      username: username as string,
      layout: layout as string,
      langs_count: String(langs_count),
    });
    if (hide_border) params.append("hide_border", "true");
    const url = `https://github-readme-stats.vercel.app/api/wakatime?${params.toString()}`;
    return `![WakaTime Stats](${url})`;
  },
  previewUrl: (values) => {
    const { username, layout, langs_count, hide_border } = values;
    const params = new URLSearchParams({
      username: username as string,
      layout: layout as string,
      langs_count: String(langs_count),
    });
    if (hide_border) params.append("hide_border", "true");
    return `https://github-readme-stats.vercel.app/api/wakatime?${params.toString()}`;
  },
};
