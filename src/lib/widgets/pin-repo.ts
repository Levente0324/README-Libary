import { Widget } from "./types";

export const pinRepoWidget: Widget = {
  id: "pin-repo",
  name: "Pinned Repository Card",
  description:
    "Highlight a specific repository with stats like stars, forks, and language breakdown.",
  category: "stats",
  icon: "📌",
  fields: [
    {
      key: "username",
      label: "GitHub Username",
      type: "text",
      defaultValue: "yourusername",
      placeholder: "yourusername",
    },
    {
      key: "repo",
      label: "Repository Name",
      type: "text",
      defaultValue: "repo-name",
      placeholder: "repo-name",
    },
    {
      key: "theme",
      label: "Theme",
      type: "select",
      defaultValue: "dark",
      options: [
        { label: "Dark", value: "dark" },
        { label: "Radical", value: "radical" },
        { label: "Merko", value: "merko" },
        { label: "Gruvbox", value: "gruvbox" },
        { label: "Tokyonight", value: "tokyonight" },
        { label: "Onedark", value: "onedark" },
        { label: "Cobalt", value: "cobalt" },
        { label: "Synthwave", value: "synthwave" },
        { label: "Dracula", value: "dracula" },
      ],
    },
  ],
  generateMarkdown: (values) => {
    const { username, repo, theme } = values;
    const url = `https://github-readme-stats.vercel.app/api/pin/?username=${username}&repo=${repo}&theme=${theme}`;
    return `[![${repo}](${url})](https://github.com/${username}/${repo})`;
  },
  previewUrl: (values) => {
    const { username, repo, theme } = values;
    return `https://github-readme-stats.vercel.app/api/pin/?username=${username}&repo=${repo}&theme=${theme}`;
  },
};
