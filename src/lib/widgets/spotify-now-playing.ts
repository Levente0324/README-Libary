import { Widget } from "./types";

export const spotifyNowPlayingWidget: Widget = {
  id: "spotify-now-playing",
  name: "Spotify Now Playing",
  description:
    "Show what you're currently listening to on Spotify. Requires Vercel deployment and Spotify API setup.",
  category: "social",
  icon: "🎵",
  fields: [
    {
      key: "username",
      label: "Your Vercel Project URL",
      type: "text",
      defaultValue: "your-project.vercel.app",
      placeholder: "your-project.vercel.app",
    },
    {
      key: "theme",
      label: "Theme",
      type: "select",
      defaultValue: "default",
      options: [
        { label: "Default", value: "default" },
        { label: "Compact", value: "compact" },
        { label: "Natemoo-re", value: "natemoo-re" },
        { label: "Novatorem", value: "novatorem" },
      ],
    },
    {
      key: "background",
      label: "Background Color",
      type: "color",
      defaultValue: "#0d1117",
    },
  ],
  generateMarkdown: (values) => {
    const { username, theme, background } = values;
    const bg = (background as string).replace("#", "");
    const url = `https://${username}/api/spotify?theme=${theme}&background=${bg}`;
    return `![Spotify](${url})`;
  },
  previewUrl: () => {
    // Use a demo/placeholder since this requires user setup
    return "https://spotify-github-profile.vercel.app/api/view?uid=31l4r4rlqhqwmxqwqe5qkqwqwqw&cover_image=true&theme=default&show_offline=false&background_color=121212&interchange=false&bar_color=53b14f&bar_color_cover=false";
  },
};
