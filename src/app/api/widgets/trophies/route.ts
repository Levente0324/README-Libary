import { NextRequest } from "next/server";
import {
  proxyFetch,
  validateUsername,
  validateTheme,
  validateBool,
} from "@/lib/api-helpers";

const ALLOWED_THEMES = [
  "flat",
  "onedark",
  "gruvbox",
  "dracula",
  "monokai",
  "chalk",
  "nord",
  "alduin",
  "darkhub",
  "juicyfresh",
  "buddhism",
  "oldie",
  "radical",
  "onestar",
  "discord",
  "algolia",
  "gitdimmed",
  "tokyonight",
  "matrix",
  "apprentice",
  "dark_dimmed",
  "dark_lover",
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
  const noFrame = validateBool(searchParams.get("no_frame"));
  const noBg = validateBool(searchParams.get("no_bg"));
  const column = Math.min(
    Math.max(parseInt(searchParams.get("column") || "6") || 6, 1),
    12,
  );
  const row = Math.min(
    Math.max(parseInt(searchParams.get("row") || "3") || 3, 1),
    5,
  );
  const margin_w = Math.min(
    Math.max(parseInt(searchParams.get("margin_w") || "0") || 0, 0),
    50,
  );

  const params = new URLSearchParams();
  params.set("username", username);
  params.set("theme", theme);
  params.set("column", String(column));
  params.set("row", String(row));
  params.set("margin-w", String(margin_w));
  if (noFrame) params.set("no-frame", "true");
  if (noBg) params.set("no-bg", "true");

  const externalUrl = `https://github-profile-trophy.vercel.app/?${params.toString()}`;
  return proxyFetch(externalUrl, "Trophies unavailable");
}
