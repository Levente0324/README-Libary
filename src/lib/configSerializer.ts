/**
 * Encode widget config to a URL-safe base64 string.
 */
export function encodeConfig(
  values: Record<string, string | number | boolean>,
): string {
  try {
    const json = JSON.stringify(values);
    if (typeof window !== "undefined") {
      return btoa(encodeURIComponent(json));
    }
    return Buffer.from(encodeURIComponent(json)).toString("base64");
  } catch {
    return "";
  }
}

/**
 * Decode a base64-encoded config string back to values.
 */
export function decodeConfig(
  encoded: string,
): Record<string, string | number | boolean> | null {
  try {
    let json: string;
    if (typeof window !== "undefined") {
      json = decodeURIComponent(atob(encoded));
    } else {
      json = decodeURIComponent(
        Buffer.from(encoded, "base64").toString("utf-8"),
      );
    }
    return JSON.parse(json);
  } catch {
    return null;
  }
}

/**
 * Build a shareable URL for a widget with encoded config.
 */
export function buildShareUrl(
  widgetId: string,
  values: Record<string, string | number | boolean>,
): string {
  const config = encodeConfig(values);
  if (typeof window !== "undefined") {
    return `${window.location.origin}/widget/${widgetId}?config=${config}`;
  }
  return `/widget/${widgetId}?config=${config}`;
}
