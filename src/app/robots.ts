//src\app\robots.ts
import type { MetadataRoute } from "next";

const siteUrl = "https://www.saturdayworkshops.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/api/",
    },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}