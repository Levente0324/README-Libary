import { NextRequest } from "next/server";
import {
  proxyFetch,
  validateUsername,
  validateTheme,
  validateBool,
} from "@/lib/api-helpers";

const ALLOWED_THEMES = [
  "default",
  "react-dark",
  "github-compact",
  "rogue",
  "merko",
  "gruvbox",
  "tokyo-night",
  "dracula",
  "nord",
  "github",
  "minimal",
  "xcode",
  "coral",
  "high-contrast",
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
    "react-dark",
  );
  const hideBorder = validateBool(searchParams.get("hide_border"));
  const area = validateBool(searchParams.get("area"));

  const params = new URLSearchParams();
  params.set("username", username);
  params.set("theme", theme);
  if (hideBorder) params.set("hide_border", "true");
  if (area) params.set("area", "true");

  const externalUrl = `https://github-readme-activity-graph.vercel.app/graph?${params.toString()}`;
  return proxyFetch(externalUrl, "Activity Graph unavailable");
}
