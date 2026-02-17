import { Widget } from "./types";

export const shieldsBadgesWidget: Widget = {
  id: "shields-badges",
  name: "Custom Shields Badge",
  description:
    "Create custom badges with Shields.io — perfect for build status, version numbers, downloads, or any custom metric.",
  category: "social",
  icon: "🛡️",
  fields: [
    {
      key: "label",
      label: "Badge Label",
      type: "text",
      defaultValue: "build",
      placeholder: "build",
    },
    {
      key: "message",
      label: "Badge Message",
      type: "text",
      defaultValue: "passing",
      placeholder: "passing",
    },
    {
      key: "color",
      label: "Badge Color",
      type: "select",
      defaultValue: "brightgreen",
      options: [
        { label: "Bright Green", value: "brightgreen" },
        { label: "Green", value: "green" },
        { label: "Yellow Green", value: "yellowgreen" },
        { label: "Yellow", value: "yellow" },
        { label: "Orange", value: "orange" },
        { label: "Red", value: "red" },
        { label: "Blue", value: "blue" },
        { label: "Light Grey", value: "lightgrey" },
        { label: "Success", value: "success" },
        { label: "Important", value: "important" },
        { label: "Critical", value: "critical" },
        { label: "Informational", value: "informational" },
        { label: "Inactive", value: "inactive" },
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
        { label: "Social", value: "social" },
      ],
    },
    {
      key: "logo",
      label: "Logo (optional)",
      type: "text",
      defaultValue: "",
      placeholder: "github",
    },
  ],
  generateMarkdown: (values) => {
    const { label, message, color, style, logo } = values;
    const logoParam = logo ? `&logo=${encodeURIComponent(logo as string)}` : "";
    const url = `https://img.shields.io/badge/${encodeURIComponent(label as string)}-${encodeURIComponent(message as string)}-${color}?style=${style}${logoParam}`;
    return `![${label}](${url})`;
  },
  previewUrl: (values) => {
    const { label, message, color, style, logo } = values;
    const logoParam = logo ? `&logo=${encodeURIComponent(logo as string)}` : "";
    return `https://img.shields.io/badge/${encodeURIComponent(label as string)}-${encodeURIComponent(message as string)}-${color}?style=${style}${logoParam}`;
  },
};
