import { Widget } from "./types";

export const visitorCounterWidget: Widget = {
  id: "visitor-counter",
  name: "Profile Visitor Counter",
  description:
    "Track and display the number of visitors to your GitHub profile with a sleek counter badge.",
  category: "stats",
  icon: "👁️",
  fields: [
    {
      key: "username",
      label: "GitHub Username",
      type: "text",
      defaultValue: "yourusername",
      placeholder: "yourusername",
    },
    {
      key: "color",
      label: "Counter Color",
      type: "select",
      defaultValue: "blue",
      options: [
        { label: "Blue", value: "blue" },
        { label: "Green", value: "green" },
        { label: "Red", value: "red" },
        { label: "Orange", value: "orange" },
        { label: "Purple", value: "blueviolet" },
        { label: "Yellow", value: "yellow" },
        { label: "Pink", value: "ff69b4" },
      ],
    },
    {
      key: "style",
      label: "Badge Style",
      type: "select",
      defaultValue: "flat",
      options: [
        { label: "Flat", value: "flat" },
        { label: "Flat Square", value: "flat-square" },
        { label: "Plastic", value: "plastic" },
        { label: "For the Badge", value: "for-the-badge" },
      ],
    },
    {
      key: "label",
      label: "Custom Label",
      type: "text",
      defaultValue: "Profile Views",
      placeholder: "Profile Views",
    },
  ],
  generateMarkdown: (values) => {
    const { username, color, style, label } = values;
    const url = `https://komarev.com/ghpvc/?username=${username}&color=${color}&style=${style}&label=${encodeURIComponent(label as string)}`;
    return `![${label}](${url})`;
  },
  previewUrl: (values) => {
    const { username, color, style, label } = values;
    return `https://komarev.com/ghpvc/?username=${username}&color=${color}&style=${style}&label=${encodeURIComponent(label as string)}`;
  },
};
