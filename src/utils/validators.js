/**
 * Shared Input Validation & URL Sanitization Helpers
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(email) {
  return EMAIL_RE.test(String(email || "").trim());
}

/**
 * Allows only safe http(s) URLs or root-relative paths; blocks javascript:/data:/vbscript:.
 */
export function isSafeHttpUrl(url, allowRelative = true) {
  const raw = String(url || "").trim();
  if (!raw) return true;
  if (allowRelative && raw.startsWith("/") && !raw.startsWith("//")) return true;
  try {
    const parsed = new URL(raw);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function clampInt(value, min, max, fallback) {
  const n = Number.parseInt(value, 10);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, n));
}

export function clampFloat(value, min, max, fallback) {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, n));
}
