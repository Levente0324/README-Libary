import { NextResponse } from "next/server";

export const CACHE_HEADERS = {
  "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
};

/**
 * Generate a fallback SVG when an external API fails.
 */
export function fallbackSvg(message: string = "Preview unavailable"): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="120" viewBox="0 0 400 120">
  <rect width="400" height="120" rx="12" fill="#0F172A"/>
  <rect x="1" y="1" width="398" height="118" rx="11" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="1"/>
  <text x="200" y="55" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="14" fill="#94A3B8">⚠️</text>
  <text x="200" y="78" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="13" fill="#64748B">${message}</text>
</svg>`;
}

/**
 * Validate a GitHub username.
 */
export function validateUsername(username: string | null): string | null {
  if (!username) return null;
  const cleaned = username.trim().slice(0, 39);
  if (!/^[a-zA-Z0-9](?:[a-zA-Z0-9]|-(?=[a-zA-Z0-9])){0,38}$/.test(cleaned)) {
    return null;
  }
  return cleaned;
}

/**
 * Validate a theme name against an allow-list.
 */
export function validateTheme(
  theme: string | null,
  allowed: string[],
  fallback: string = "default",
): string {
  if (!theme) return fallback;
  return allowed.includes(theme) ? theme : fallback;
}

/**
 * Validate a boolean query param.
 */
export function validateBool(value: string | null): boolean {
  return value === "true" || value === "1";
}

/**
 * Fetch from an external widget API and return the response.
 * Returns a fallback SVG on any failure.
 */
export async function proxyFetch(
  externalUrl: string,
  fallbackMessage?: string,
): Promise<NextResponse> {
  try {
    const response = await fetch(externalUrl, {
      headers: {
        "User-Agent": "ReadMeWidgets/1.0",
      },
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      return svgResponse(fallbackSvg(fallbackMessage || "Service unavailable"));
    }

    const contentType = response.headers.get("content-type") || "image/svg+xml";
    const body = await response.arrayBuffer();

    return new NextResponse(body, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        ...CACHE_HEADERS,
      },
    });
  } catch {
    return svgResponse(fallbackSvg(fallbackMessage || "Request timed out"));
  }
}

function svgResponse(svg: string): NextResponse {
  return new NextResponse(svg, {
    status: 200,
    headers: {
      "Content-Type": "image/svg+xml",
      ...CACHE_HEADERS,
    },
  });
}
