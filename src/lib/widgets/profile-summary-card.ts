import { Widget } from "./types";

export const profileSummaryCardWidget: Widget = {
  id: "profile-summary-card",
  name: "GitHub Profile Summary",
  description:
    "An alternative stats card showing commits, reviews, issues, and contributions in a clean summary layout.",
  category: "stats",
  icon: "📊",
  fields: [
    {
      key: "username",
      label: "GitHub Username",
      type: "text",
      defaultValue: "yourusername",
      placeholder: "yourusername",
    },
    {
      key: "theme",
      label: "Theme",
      type: "select",
      defaultValue: "github_dark",
      options: [
        { label: "GitHub Dark", value: "github_dark" },
        { label: "GitHub", value: "github" },
        { label: "Dracula", value: "dracula" },
        { label: "Monokai", value: "monokai" },
        { label: "Gruvbox", value: "gruvbox" },
        { label: "Nord", value: "nord" },
        { label: "Solarized Dark", value: "solarized_dark" },
        { label: "Solarized Light", value: "solarized_light" },
        { label: "Radical", value: "radical" },
        { label: "Merko", value: "merko" },
        { label: "Vue", value: "vue" },
      ],
    },
  ],
  generateMarkdown: (values) => {
    const { username, theme } = values;
    const url = `https://github-profile-summary-cards.vercel.app/api/cards/profile-details?username=${username}&theme=${theme}`;
    return `![Profile Summary](${url})`;
  },
  previewUrl: (values) => {
    const { username, theme } = values;
    return `https://github-profile-summary-cards.vercel.app/api/cards/profile-details?username=${username}&theme=${theme}`;
  },
};
