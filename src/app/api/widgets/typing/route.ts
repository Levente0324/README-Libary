import { NextRequest } from "next/server";
import { proxyFetch } from "@/lib/api-helpers";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const lines = searchParams.get("lines") || "Hello+World";
  const font = searchParams.get("font") || "Fira+Code";
  const color = (searchParams.get("color") || "8B5CF6").replace("#", "");
  const size = Math.min(
    Math.max(parseInt(searchParams.get("size") || "28") || 28, 10),
    80,
  );
  const duration = Math.min(
    Math.max(parseInt(searchParams.get("duration") || "3000") || 3000, 500),
    10000,
  );
  const pause = Math.min(
    Math.max(parseInt(searchParams.get("pause") || "1000") || 1000, 0),
    5000,
  );
  const width = Math.min(
    Math.max(parseInt(searchParams.get("width") || "435") || 435, 100),
    1200,
  );
  const height = Math.min(
    Math.max(parseInt(searchParams.get("height") || "50") || 50, 20),
    200,
  );
  const center = searchParams.get("center") === "true";
  const vCenter = searchParams.get("vCenter") === "true";

  const params = new URLSearchParams();
  params.set("lines", lines);
  params.set("font", font);
  params.set("color", color);
  params.set("size", String(size));
  params.set("duration", String(duration));
  params.set("pause", String(pause));
  params.set("width", String(width));
  params.set("height", String(height));
  if (center) params.set("center", "true");
  if (vCenter) params.set("vCenter", "true");

  const externalUrl = `https://readme-typing-svg.demolab.com?${params.toString()}`;
  return proxyFetch(externalUrl, "Typing SVG unavailable");
}
