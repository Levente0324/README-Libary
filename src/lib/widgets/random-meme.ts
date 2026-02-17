import { Widget } from "./types";

export const randomMemeWidget: Widget = {
  id: "random-meme",
  name: "Random Programming Meme",
  description:
    "Add some humor to your profile with a random programming meme that updates automatically.",
  category: "fun",
  icon: "😂",
  fields: [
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
    const { theme } = values;
    const url = `https://readme-jokes.vercel.app/api?theme=${theme}`;
    return `![Jokes Card](${url})`;
  },
  previewUrl: (values) => {
    const { theme } = values;
    return `https://readme-jokes.vercel.app/api?theme=${theme}`;
  },
};
