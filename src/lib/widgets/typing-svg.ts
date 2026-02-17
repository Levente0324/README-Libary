import { Widget } from "./types";

export const typingSvgWidget: Widget = {
  id: "typing-svg",
  name: "Typing SVG Header",
  description:
    "Add an animated typing effect header to your GitHub profile README. Eye-catching and customizable.",
  category: "headers",
  icon: "✨",
  fields: [
    {
      key: "lines",
      label: "Text Lines (separate with ;)",
      type: "text",
      defaultValue: "Hello World!;I'm a Developer;Welcome to my profile",
      placeholder: "Line 1;Line 2;Line 3",
    },
    {
      key: "font",
      label: "Font Style",
      type: "select",
      defaultValue: "Fira+Code",
      options: [
        { label: "Fira Code", value: "Fira+Code" },
        { label: "Roboto Mono", value: "Roboto+Mono" },
        { label: "Source Code Pro", value: "Source+Code+Pro" },
        { label: "JetBrains Mono", value: "JetBrains+Mono" },
        { label: "Inter", value: "Inter" },
      ],
    },
    {
      key: "color",
      label: "Text Color",
      type: "color",
      defaultValue: "#8B5CF6",
    },
    {
      key: "size",
      label: "Font Size",
      type: "slider",
      defaultValue: 28,
      min: 14,
      max: 60,
      step: 2,
    },
    {
      key: "center",
      label: "Center Text",
      type: "toggle",
      defaultValue: true,
    },
    {
      key: "vCenter",
      label: "Vertical Center",
      type: "toggle",
      defaultValue: true,
    },
    {
      key: "duration",
      label: "Typing Duration (ms)",
      type: "slider",
      defaultValue: 3000,
      min: 1000,
      max: 8000,
      step: 500,
    },
    {
      key: "pause",
      label: "Pause Duration (ms)",
      type: "slider",
      defaultValue: 1000,
      min: 0,
      max: 5000,
      step: 250,
    },
    {
      key: "width",
      label: "Width (px)",
      type: "slider",
      defaultValue: 435,
      min: 200,
      max: 800,
      step: 5,
    },
    {
      key: "height",
      label: "Height (px)",
      type: "slider",
      defaultValue: 50,
      min: 20,
      max: 150,
      step: 5,
    },
  ],
  previewUrl: (values) => {
    const lines = String(values.lines || "Hello World!");
    const params = new URLSearchParams();
    params.set(
      "lines",
      lines
        .split(";")
        .map((l) => l.trim())
        .join(";"),
    );
    params.set("font", String(values.font || "Fira+Code"));
    params.set("color", String(values.color || "#8B5CF6").replace("#", ""));
    params.set("size", String(values.size || 28));
    params.set("duration", String(values.duration || 3000));
    params.set("pause", String(values.pause || 1000));
    params.set("width", String(values.width || 435));
    params.set("height", String(values.height || 50));
    if (values.center) params.set("center", "true");
    if (values.vCenter) params.set("vCenter", "true");
    return `/api/widgets/typing?${params.toString()}`;
  },
  generateMarkdown: (values) => {
    const lines = String(values.lines || "Hello World!");
    const params = new URLSearchParams();
    params.set(
      "lines",
      lines
        .split(";")
        .map((l) => l.trim())
        .join(";"),
    );
    params.set("font", String(values.font || "Fira+Code"));
    params.set("color", String(values.color || "#8B5CF6").replace("#", ""));
    params.set("size", String(values.size || 28));
    params.set("duration", String(values.duration || 3000));
    params.set("pause", String(values.pause || 1000));
    params.set("width", String(values.width || 435));
    params.set("height", String(values.height || 50));
    if (values.center) params.set("center", "true");
    if (values.vCenter) params.set("vCenter", "true");

    return `[![Typing SVG](https://readme-typing-svg.demolab.com?${params.toString()})](https://git.io/typing-svg)`;
  },
};
