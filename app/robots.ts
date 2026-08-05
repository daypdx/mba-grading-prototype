import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://daypdx.github.io/mba-grading-prototype";
  return { rules: { userAgent: "*", disallow: "/" }, sitemap: `${siteUrl}/sitemap.xml` };
}
