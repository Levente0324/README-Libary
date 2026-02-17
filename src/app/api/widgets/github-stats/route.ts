import { NextRequest } from "next/server";
import {
  proxyFetch,
  validateUsername,
  validateTheme,
  validateBool,
} from "@/lib/api-helpers";

const ALLOWED_THEMES = [
  "default",
  "dark",
  "radical",
  "merko",
  "gruvbox",
  "tokyonight",
  "onedark",
  "cobalt",
  "synthwave",
  "dracula",
  "prussian",
  "highcontrast",
  "transparent",
  "vue",
  "algolia",
  "nightowl",
  "buefy",
  "blue-green",
  "city-lights",
  "slateorange",
  "kacho-ga",
  "outrun",
  "ocean-dark",
  "shadow-red",
  "shadow-green",
  "shadow-blue",
];

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const username = validateUsername(searchParams.get("username"));
  if (!username) {
    return proxyFetch("", "Invalid username");
  }

  const theme = validateTheme(
    searchParams.get("theme"),
    ALLOWED_THEMES,
    "radical",
  );
  const showIcons = validateBool(searchParams.get("show_icons"));
  const hideRank = validateBool(searchParams.get("hide_rank"));
  const hideBorder = validateBool(searchParams.get("hide_border"));
  const countPrivate = validateBool(searchParams.get("count_private"));

  const params = new URLSearchParams();
  params.set("username", username);
  params.set("theme", theme);
  if (showIcons) params.set("show_icons", "true");
  if (hideRank) params.set("hide_rank", "true");
  if (hideBorder) params.set("hide_border", "true");
  if (countPrivate) params.set("count_private", "true");

  const externalUrl = `https://github-readme-stats.vercel.app/api?${params.toString()}`;
  return proxyFetch(externalUrl, "GitHub Stats unavailable");
}
