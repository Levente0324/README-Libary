import { Widget } from "./types";

export const github3DContribWidget: Widget = {
  id: "github-3d-contrib",
  name: "3D Contribution Calendar",
  description:
    "A stunning 3D visualization of your GitHub contributions over the past year.",
  category: "stats",
  icon: "🎨",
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
        { label: "Blue", value: "blue" },
        { label: "Green", value: "green" },
        { label: "Red", value: "red" },
      ],
    },
  ],
  generateMarkdown: (values) => {
    const { username, theme } = values;
    const url = `https://github-readme-3d-contrib-graph.vercel.app/api/${username}?theme=${theme}`;
    return `![3D Contributions](${url})`;
  },
  previewUrl: (values) => {
    const { username, theme } = values;
    return `https://github-readme-3d-contrib-graph.vercel.app/api/${username}?theme=${theme}`;
  },
};
