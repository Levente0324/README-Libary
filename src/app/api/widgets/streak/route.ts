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
  "vue",
  "monokai",
  "burnt-neon",
  "ice-fire",
  "dark-smoky",
];

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const username = validateUsername(searchParams.get("user"));
  if (!username) {
    return proxyFetch("", "Invalid username");
  }

  const theme = validateTheme(
    searchParams.get("theme"),
    ALLOWED_THEMES,
    "radical",
  );
  const hideBorder = validateBool(searchParams.get("hide_border"));

  const params = new URLSearchParams();
  params.set("user", username);
  params.set("theme", theme);
  if (hideBorder) params.set("hide_border", "true");

  const externalUrl = `https://streak-stats.demolab.com?${params.toString()}`;
  return proxyFetch(externalUrl, "Streak Stats unavailable");
}
