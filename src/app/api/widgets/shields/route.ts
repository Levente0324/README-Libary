import { NextRequest } from "next/server";
import { proxyFetch } from "@/lib/api-helpers";

const ALLOWED_STYLES = [
  "flat",
  "flat-square",
  "plastic",
  "for-the-badge",
  "social",
];

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const badge = searchParams.get("badge") || "GitHub-Follow";
  const style = ALLOWED_STYLES.includes(searchParams.get("style") || "")
    ? searchParams.get("style")!
    : "for-the-badge";
  const color = (searchParams.get("color") || "8B5CF6")
    .replace("#", "")
    .slice(0, 6);
  const logo = (searchParams.get("logo") || "github").slice(0, 30);
  const logoColor = (searchParams.get("logoColor") || "white").slice(0, 20);

  const externalUrl = `https://img.shields.io/badge/${encodeURIComponent(badge)}-${color}?style=${style}&logo=${encodeURIComponent(logo)}&logoColor=${encodeURIComponent(logoColor)}`;
  return proxyFetch(externalUrl, "Badge unavailable");
}
