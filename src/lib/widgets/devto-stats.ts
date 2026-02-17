import { Widget } from "./types";

export const devToStatsWidget: Widget = {
  id: "devto-stats",
  name: "Dev.to Blog Stats",
  description:
    "Display your latest blog posts from Dev.to with post titles, reactions, and comments.",
  category: "social",
  icon: "📝",
  fields: [
    {
      key: "username",
      label: "Dev.to Username",
      type: "text",
      defaultValue: "yourusername",
      placeholder: "yourusername",
    },
    {
      key: "count",
      label: "Number of Posts",
      type: "slider",
      defaultValue: 5,
      min: 1,
      max: 10,
      step: 1,
    },
  ],
  generateMarkdown: (values) => {
    const { username } = values;
    const url = `https://github-readme-stats.vercel.app/api/pin/?username=${username}&repo=dev.to&show_owner=true`;
    return `[![Dev.to](${url})](https://dev.to/${username})`;
  },
  previewUrl: () => {
    // Using a demo since this requires specific dev.to integration
    return "https://dev-to-uploads.s3.amazonaws.com/uploads/articles/8j7kvp660rqzt99zui8e.png";
  },
};
