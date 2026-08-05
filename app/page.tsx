import type { Metadata } from "next";
import { SitePage } from "./site";

export const metadata: Metadata = {
  title: "MBA Grading | Trading Card Grading, Explained",
  description: "Compare MBA grading, certification, crossover, digital review, and assisted selling services with clearer condition context.",
  alternates: { canonical: process.env.NEXT_PUBLIC_SITE_URL ?? "https://daypdx.github.io/mba-grading-prototype" },
};

export default function Home() {
  return <SitePage />;
}
