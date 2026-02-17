import { Widget } from "./types";

export const githubMetricsWidget: Widget = {
  id: "github-metrics",
  name: "GitHub Detailed Metrics",
  description:
    "Comprehensive GitHub metrics including languages, habits, achievements, and more in a single detailed card.",
  category: "stats",
  icon: "📈",
  fields: [
    {
      key: "username",
      label: "GitHub Username",
      type: "text",
      defaultValue: "yourusername",
      placeholder: "yourusername",
    },
    {
      key: "template",
      label: "Template",
      type: "select",
      defaultValue: "classic",
      options: [
        { label: "Classic", value: "classic" },
        { label: "Terminal", value: "terminal" },
        { label: "Repository", value: "repository" },
      ],
    },
  ],
  generateMarkdown: (values) => {
    const { username, template } = values;
    const url = `https://metrics.lecoq.io/${username}?template=${template}&base=header%2C%20activity%2C%20community%2C%20repositories%2C%20metadata&config.timezone=America%2FNew_York`;
    return `![Metrics](${url})`;
  },
  previewUrl: (values) => {
    const { username, template } = values;
    return `https://metrics.lecoq.io/${username}?template=${template}&base=header%2C%20activity%2C%20community%2C%20repositories%2C%20metadata&config.timezone=America%2FNew_York`;
  },
};
