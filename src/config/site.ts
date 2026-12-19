import { company } from "@/config/company";

/** Public address of the site: explicit setting, then the host's production URL, then local development. */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
  const url = explicit || (vercel ? `https://${vercel}` : "http://localhost:3000");
  return url.replace(/\/$/, "");
}

export const siteUrl = resolveSiteUrl();

export const absoluteUrl = (path = "/") => `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;

export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${company.whatsapp.number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
