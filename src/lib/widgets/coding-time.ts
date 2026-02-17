import { Widget } from "./types";

export const codingTimeWidget: Widget = {
  id: "coding-time",
  name: "Coding Time This Week",
  description:
    "Display how much time you've spent coding this week, tracked automatically via WakaTime or similar services.",
  category: "stats",
  icon: "⌚",
  fields: [
    {
      key: "username",
      label: "WakaTime Username",
      type: "text",
      defaultValue: "yourusername",
      placeholder: "yourusername",
    },
    {
      key: "theme",
      label: "Theme",
      type: "select",
      defaultValue: "dark",
      options: [
        { label: "Dark", value: "dark" },
        { label: "Light", value: "light" },
        { label: "Radical", value: "radical" },
        { label: "Merko", value: "merko" },
        { label: "Gruvbox", value: "gruvbox" },
      ],
    },
  ],
  generateMarkdown: (values) => {
    const { username, theme } = values;
    const url = `https://github-readme-stats.vercel.app/api/wakatime?username=${username}&theme=${theme}&layout=compact`;
    return `![Coding Time](${url})`;
  },
  previewUrl: (values) => {
    const { username, theme } = values;
    return `https://github-readme-stats.vercel.app/api/wakatime?username=${username}&theme=${theme}&layout=compact`;
  },
};
