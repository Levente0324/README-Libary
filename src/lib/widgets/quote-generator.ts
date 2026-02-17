import { Widget } from "./types";

export const quoteGeneratorWidget: Widget = {
  id: "quote-generator",
  name: "Random Dev Quote",
  description:
    "Display a random programming quote that updates automatically. Perfect for adding inspiration to your profile.",
  category: "fun",
  icon: "💭",
  fields: [
    {
      key: "theme",
      label: "Theme",
      type: "select",
      defaultValue: "radical",
      options: [
        { label: "Radical", value: "radical" },
        { label: "Merko", value: "merko" },
        { label: "Gruvbox", value: "gruvbox" },
        { label: "Tokyonight", value: "tokyonight" },
        { label: "Onedark", value: "onedark" },
        { label: "Cobalt", value: "cobalt" },
        { label: "Synthwave", value: "synthwave" },
        { label: "Highcontrast", value: "highcontrast" },
        { label: "Dracula", value: "dracula" },
        { label: "Monokai", value: "monokai" },
        { label: "Nord", value: "nord" },
        { label: "Nightowl", value: "nightowl" },
        { label: "Catppuccin", value: "catppuccin_mocha" },
      ],
    },
    {
      key: "layout",
      label: "Layout",
      type: "select",
      defaultValue: "default",
      options: [
        { label: "Default", value: "default" },
        { label: "Compact", value: "compact" },
      ],
    },
  ],
  generateMarkdown: (values) => {
    const { theme, layout } = values;
    const url = `https://quotes-github-readme.vercel.app/api?type=horizontal&theme=${theme}${layout === "compact" ? "&layout=compact" : ""}`;
    return `![Dev Quote](${url})`;
  },
  previewUrl: (values) => {
    const { theme, layout } = values;
    return `https://quotes-github-readme.vercel.app/api?type=horizontal&theme=${theme}${layout === "compact" ? "&layout=compact" : ""}`;
  },
};
