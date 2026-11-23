/**
 * Lightweight, zero-dependency token validity helper strictly using Web APIs
 * (Safe for Next.js Edge Runtime, Cloudflare Workers, and Turbopack proxy/middleware)
 */

export function isTokenValidInMiddleware(token?: string | null): boolean {
  if (!token || typeof token !== "string") return false;
  const parts = token.trim().split(".");
  if (parts.length !== 2) return false;

  const [encodedPayload, signature] = parts;
  if (!encodedPayload || !signature || signature.length < 10) return false;

  try {
    // Decode base64url using standard Web API
    const base64 = encodedPayload.replace(/-/g, "+").replace(/_/g, "/");
    const jsonStr = atob(base64);
    const payload = JSON.parse(jsonStr);

    if (!payload.userId || !payload.exp) return false;
    if (typeof payload.exp === "number" && Date.now() > payload.exp) return false;

    return true;
  } catch {
    return false;
  }
}
