import { Widget } from "./types";

export const blogPostCardsWidget: Widget = {
  id: "blog-post-cards",
  name: "Latest Blog Posts",
  description:
    "Display your latest blog posts from Medium, Dev.to, Hashnode, or your personal blog with automatic updates.",
  category: "social",
  icon: "✍️",
  fields: [
    {
      key: "source",
      label: "Blog Source",
      type: "select",
      defaultValue: "dev.to",
      options: [
        { label: "Dev.to", value: "dev.to" },
        { label: "Medium", value: "medium" },
        { label: "Hashnode", value: "hashnode" },
      ],
    },
    {
      key: "username",
      label: "Username",
      type: "text",
      defaultValue: "yourusername",
      placeholder: "yourusername",
    },
    {
      key: "limit",
      label: "Number of Posts",
      type: "slider",
      defaultValue: 5,
      min: 1,
      max: 10,
      step: 1,
    },
  ],
  generateMarkdown: (values) => {
    const { source, username } = values;
    return `<!-- BLOG-POST-LIST:START -->\n<!-- BLOG-POST-LIST:END -->\n\n<!-- Use GitHub Actions with blog-post-workflow to auto-update from ${source}/@${username} -->`;
  },
  previewUrl: () => {
    // This requires GitHub Actions setup, so using a placeholder
    return "https://user-images.githubusercontent.com/43953425/166334210-4c8d1f02-8f3f-4e5e-8e0e-2c5a5f5e5e5e.png";
  },
};
