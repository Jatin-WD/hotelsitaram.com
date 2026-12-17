import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const paths = ["", "/rooms", "/amenities", "/gallery", "/offers", "/nearby-attractions", "/about", "/contact", "/faq", "/booking", "/privacy-policy", "/terms", "/cancellation-policy", "/refund-policy"];
  return paths.map((path) => ({ url: `${base}${path}`, changeFrequency: path === "" ? "daily" : "weekly", priority: path === "" ? 1 : 0.7 }));
}
