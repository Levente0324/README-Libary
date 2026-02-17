import { Widget } from "./types";

export const holopinBadgesWidget: Widget = {
  id: "holopin-badges",
  name: "Holopin Badge Board",
  description:
    "Display your collected Holopin badges — achievements from hackathons, events, and contributions.",
  category: "fun",
  icon: "🏆",
  fields: [
    {
      key: "username",
      label: "Holopin Username",
      type: "text",
      defaultValue: "yourusername",
      placeholder: "yourusername",
    },
  ],
  generateMarkdown: (values) => {
    const { username } = values;
    const url = `https://holopin.me/${username}`;
    return `[![Holopin Badge Board](https://holopin.io/api/user/board?user=${username})](${url})`;
  },
  previewUrl: (values) => {
    const { username } = values;
    return `https://holopin.io/api/user/board?user=${username}`;
  },
};
