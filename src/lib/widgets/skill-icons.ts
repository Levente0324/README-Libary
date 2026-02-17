import { Widget } from "./types";

const availableIcons = [
  "javascript",
  "typescript",
  "react",
  "nextjs",
  "vue",
  "angular",
  "svelte",
  "nodejs",
  "python",
  "java",
  "go",
  "rust",
  "cpp",
  "cs",
  "php",
  "ruby",
  "swift",
  "kotlin",
  "dart",
  "flutter",
  "docker",
  "kubernetes",
  "aws",
  "gcp",
  "azure",
  "git",
  "github",
  "vscode",
  "figma",
  "tailwindcss",
  "sass",
  "html",
  "css",
  "mongodb",
  "postgresql",
  "mysql",
  "redis",
  "graphql",
  "firebase",
  "vercel",
  "linux",
  "nginx",
  "tensorflow",
  "pytorch",
  "prisma",
  "supabase",
  "electron",
];

export const skillIconsWidget: Widget = {
  id: "skill-icons",
  name: "Skill Icons Grid",
  description:
    "Showcase your tech stack with beautiful skill icons. Choose from 40+ technologies and frameworks.",
  category: "skills",
  icon: "🛠️",
  fields: [
    {
      key: "icons",
      label: "Skills (comma separated)",
      type: "text",
      defaultValue:
        "javascript,typescript,react,nextjs,nodejs,python,docker,git",
      placeholder: "react,nextjs,typescript,python...",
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
    {
      key: "perline",
      label: "Icons Per Line",
      type: "slider",
      defaultValue: 8,
      min: 3,
      max: 15,
      step: 1,
    },
    {
      key: "centered",
      label: "Center Alignment",
      type: "toggle",
      defaultValue: true,
    },
  ],
  generateMarkdown: (values) => {
    const icons = String(values.icons || "javascript,typescript,react")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
      .join(",");
    const theme = String(values.theme || "dark");
    const perline = String(values.perline || 8);

    const imgTag = `![Skills](https://skillicons.dev/icons?i=${icons}&theme=${theme}&perline=${perline})`;

    if (values.centered) {
      return `<div align="center">\n\n${imgTag}\n\n</div>`;
    }
    return imgTag;
  },
};

export { availableIcons };
