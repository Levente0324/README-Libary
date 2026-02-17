import { Widget } from "./types";

export const stackoverflowStatsWidget: Widget = {
  id: "stackoverflow-stats",
  name: "StackOverflow Stats",
  description:
    "Show your StackOverflow reputation, badges, and activity with a sleek card.",
  category: "stats",
  icon: "📚",
  fields: [
    {
      key: "userid",
      label: "StackOverflow User ID",
      type: "text",
      defaultValue: "123456",
      placeholder: "123456",
    },
    {
      key: "theme",
      label: "Theme",
      type: "select",
      defaultValue: "dark",
      options: [
        { label: "Dark", value: "dark" },
        { label: "Light", value: "light" },
      ],
    },
  ],
  generateMarkdown: (values) => {
    const { userid, theme } = values;
    const url = `https://stackoverflow-readme-profile.johannchopin.fr/${theme}/${userid}.svg`;
    return `![StackOverflow](${url})`;
  },
  previewUrl: (values) => {
    const { userid, theme } = values;
    return `https://stackoverflow-readme-profile.johannchopin.fr/${theme}/${userid}.svg`;
  },
};
