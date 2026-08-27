/**
 * Site base URL — switches via env.
 * Local:  http://localhost:3000
 * Domain: https://yourdomain.com
 */
export function getBaseUrl() {
  const fromEnv =
    process.env.NEXT_PUBLIC_BASE_URL ||
    process.env.BASE_URL ||
    "";

  if (fromEnv) {
    return fromEnv.replace(/\/$/, "");
  }

  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }

  return "http://localhost:3000";
}

export function absoluteUrl(path = "/") {
  const base = getBaseUrl();
  if (!path || path === "/") return base;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export const siteConfig = {
  name: "RexCab",
  get baseUrl() {
    return getBaseUrl();
  },
};
