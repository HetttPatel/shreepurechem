import { company } from "@/config/company";

export const siteUrl = (process.env.SERVER_URL || "http://localhost:3000").replace(/\/$/, "");

export const absoluteUrl = (path = "/") => `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;

export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${company.whatsapp.number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
