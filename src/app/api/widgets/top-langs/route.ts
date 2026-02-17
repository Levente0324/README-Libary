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
];

const ALLOWED_LAYOUTS = [
  "default",
  "compact",
  "donut",
  "donut-vertical",
  "pie",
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
  const layout = ALLOWED_LAYOUTS.includes(searchParams.get("layout") || "")
    ? searchParams.get("layout")!
    : "compact";
  const hideBorder = validateBool(searchParams.get("hide_border"));
  const langsCount = Math.min(
    Math.max(parseInt(searchParams.get("langs_count") || "8") || 8, 1),
    20,
  );

  const params = new URLSearchParams();
  params.set("username", username);
  params.set("theme", theme);
  params.set("layout", layout);
  params.set("langs_count", String(langsCount));
  if (hideBorder) params.set("hide_border", "true");

  const externalUrl = `https://github-readme-stats.vercel.app/api/top-langs/?${params.toString()}`;
  return proxyFetch(externalUrl, "Top Languages unavailable");
}
