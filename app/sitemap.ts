import type { MetadataRoute } from "next";
import { routePages } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["/", ...Object.keys(routePages)];
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://daypdx.github.io/mba-grading-prototype";
  return routes.map((path) => ({ url: `${siteUrl}${path === "/" ? "" : path}`, changeFrequency: "monthly", priority: path === "/" ? 1 : 0.7 }));
}
