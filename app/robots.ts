import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", disallow: "/" }, sitemap: "https://mba-grading-redesign.dayzpdx.chatgpt.site/sitemap.xml" };
}
