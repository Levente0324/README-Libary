import { Widget } from "./types";

export const contributionSnakeWidget: Widget = {
  id: "contribution-snake",
  name: "Contribution Snake Animation",
  description:
    "An animated snake that eats your GitHub contributions. Creates a fun, eye-catching visualization of your activity.",
  category: "stats",
  icon: "🐍",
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
      defaultValue: "dark",
      options: [
        { label: "Dark", value: "dark" },
        { label: "Light", value: "light" },
        { label: "Ocean", value: "ocean" },
        { label: "Radical", value: "radical" },
        { label: "Gruvbox", value: "gruvbox" },
      ],
    },
  ],
  generateMarkdown: (values) => {
    const { username, theme } = values;
    const url = `https://raw.githubusercontent.com/Platane/snk/output/github-contribution-grid-snake-${theme}.svg`;
    return `![Snake animation](${url})`;
  },
  previewUrl: (values) => {
    const { theme } = values;
    return `https://raw.githubusercontent.com/Platane/snk/output/github-contribution-grid-snake-${theme}.svg`;
  },
};
