import { Widget } from "./types";

export const waveHeaderWidget: Widget = {
  id: "wave-header",
  name: "Wave SVG Header",
  description:
    "Add a colorful wave-shaped header banner to the top of your README.",
  category: "headers",
  icon: "🌊",
  fields: [
    {
      key: "text",
      label: "Header Text",
      type: "text",
      defaultValue: "Hello World 👋",
      placeholder: "Your header text",
    },
    {
      key: "color",
      label: "Background Color",
      type: "color",
      defaultValue: "#8B5CF6",
    },
    {
      key: "fontColor",
      label: "Text Color",
      type: "color",
      defaultValue: "#FFFFFF",
    },
    {
      key: "height",
      label: "Height",
      type: "slider",
      defaultValue: 200,
      min: 100,
      max: 400,
      step: 10,
    },
    {
      key: "fontSize",
      label: "Font Size",
      type: "slider",
      defaultValue: 40,
      min: 16,
      max: 80,
      step: 2,
    },
    {
      key: "animation",
      label: "Wave Animation",
      type: "select",
      defaultValue: "fadeIn",
      options: [
        { label: "Fade In", value: "fadeIn" },
        { label: "Scale Up", value: "scaleUp" },
        { label: "Slide Down", value: "slideDown" },
      ],
    },
  ],
  previewUrl: (values) => {
    const params = new URLSearchParams();
    params.set("text", String(values.text || "Hello World 👋"));
    params.set("color", String(values.color || "#8B5CF6").replace("#", ""));
    params.set(
      "fontColor",
      String(values.fontColor || "#FFFFFF").replace("#", ""),
    );
    params.set("height", String(values.height || 200));
    params.set("fontSize", String(values.fontSize || 40));
    params.set("animation", String(values.animation || "fadeIn"));
    params.set("section", "header");
    params.set("type", "waving");
    // No proxy route — use external URL directly for capsule-render (SVG images)
    return `https://capsule-render.vercel.app/api?${params.toString()}`;
  },
  generateMarkdown: (values) => {
    const params = new URLSearchParams();
    params.set("text", String(values.text || "Hello World 👋"));
    params.set("color", String(values.color || "#8B5CF6").replace("#", ""));
    params.set(
      "fontColor",
      String(values.fontColor || "#FFFFFF").replace("#", ""),
    );
    params.set("height", String(values.height || 200));
    params.set("fontSize", String(values.fontSize || 40));
    params.set("animation", String(values.animation || "fadeIn"));
    params.set("section", "header");
    params.set("type", "waving");

    return `![Header](https://capsule-render.vercel.app/api?${params.toString()})`;
  },
};
