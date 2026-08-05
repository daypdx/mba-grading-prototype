import type { MetadataRoute } from "next";
import { routePages } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["/", ...Object.keys(routePages)];
  return routes.map((path) => ({ url: `https://mba-grading-redesign.dayzpdx.chatgpt.site${path === "/" ? "" : path}`, changeFrequency: "monthly", priority: path === "/" ? 1 : 0.7 }));
}
