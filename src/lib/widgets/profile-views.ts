import { Widget } from "./types";

export const profileViewsWidget: Widget = {
  id: "profile-views",
  name: "Profile Views Counter",
  description:
    "Track and display how many people have visited your GitHub profile.",
  category: "fun",
  icon: "👁️",
  fields: [
    {
      key: "username",
      label: "GitHub Username",
      type: "text",
      defaultValue: "octocat",
      placeholder: "Enter your GitHub username",
    },
    {
      key: "color",
      label: "Badge Color",
      type: "color",
      defaultValue: "#8B5CF6",
    },
    {
      key: "style",
      label: "Badge Style",
      type: "select",
      defaultValue: "for-the-badge",
      options: [
        { label: "For The Badge", value: "for-the-badge" },
        { label: "Flat", value: "flat" },
        { label: "Flat Square", value: "flat-square" },
        { label: "Plastic", value: "plastic" },
      ],
    },
    {
      key: "label",
      label: "Label Text",
      type: "text",
      defaultValue: "PROFILE VIEWS",
      placeholder: "Custom label text",
    },
  ],
  previewUrl: (values) => {
    const color = String(values.color || "#8B5CF6").replace("#", "");
    const badge = `${encodeURIComponent(String(values.label || "PROFILE VIEWS"))}-${String(values.username || "octocat")}`;
    return `/api/widgets/shields?badge=${badge}&color=${color}&style=${values.style || "for-the-badge"}&logo=github&logoColor=white`;
  },
  generateMarkdown: (values) => {
    const color = String(values.color || "#8B5CF6").replace("#", "");
    return `![Profile Views](https://komarev.com/ghpvc/?username=${values.username || "octocat"}&color=${color}&style=${values.style || "for-the-badge"}&label=${encodeURIComponent(String(values.label || "PROFILE VIEWS"))})`;
  },
};
