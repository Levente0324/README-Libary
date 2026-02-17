import { Widget } from "./types";

export const socialBadgesWidget: Widget = {
  id: "social-badges",
  name: "Social Badges Row",
  description:
    "Add a row of sleek social media badges to your README. Showcase your Twitter, LinkedIn, YouTube, and more.",
  category: "social",
  icon: "🔗",
  fields: [
    {
      key: "twitter",
      label: "Twitter/X Username",
      type: "text",
      defaultValue: "",
      placeholder: "@username",
    },
    {
      key: "linkedin",
      label: "LinkedIn Username",
      type: "text",
      defaultValue: "",
      placeholder: "username",
    },
    {
      key: "youtube",
      label: "YouTube Channel",
      type: "text",
      defaultValue: "",
      placeholder: "channel-name",
    },
    {
      key: "website",
      label: "Personal Website URL",
      type: "text",
      defaultValue: "",
      placeholder: "https://example.com",
    },
    {
      key: "email",
      label: "Email Address",
      type: "text",
      defaultValue: "",
      placeholder: "you@example.com",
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
        { label: "Social", value: "social" },
      ],
    },
    {
      key: "color",
      label: "Badge Color",
      type: "color",
      defaultValue: "#8B5CF6",
    },
  ],
  generateMarkdown: (values) => {
    const style = String(values.style || "for-the-badge");
    const color = String(values.color || "#8B5CF6").replace("#", "");
    const badges: string[] = [];

    if (values.twitter) {
      badges.push(
        `[![Twitter](https://img.shields.io/badge/Twitter-${encodeURIComponent(String(values.twitter))}-${color}?style=${style}&logo=x&logoColor=white)](https://x.com/${values.twitter})`,
      );
    }
    if (values.linkedin) {
      badges.push(
        `[![LinkedIn](https://img.shields.io/badge/LinkedIn-${encodeURIComponent(String(values.linkedin))}-${color}?style=${style}&logo=linkedin&logoColor=white)](https://linkedin.com/in/${values.linkedin})`,
      );
    }
    if (values.youtube) {
      badges.push(
        `[![YouTube](https://img.shields.io/badge/YouTube-${encodeURIComponent(String(values.youtube))}-${color}?style=${style}&logo=youtube&logoColor=white)](https://youtube.com/@${values.youtube})`,
      );
    }
    if (values.website) {
      badges.push(
        `[![Website](https://img.shields.io/badge/Website-Visit-${color}?style=${style}&logo=google-chrome&logoColor=white)](${values.website})`,
      );
    }
    if (values.email) {
      badges.push(
        `[![Email](https://img.shields.io/badge/Email-Contact-${color}?style=${style}&logo=gmail&logoColor=white)](mailto:${values.email})`,
      );
    }

    return badges.length > 0
      ? badges.join(" ")
      : "<!-- Add your social links above -->";
  },
};
