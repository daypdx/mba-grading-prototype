import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://mba-grading-redesign.dayzpdx.chatgpt.site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "MBA Grading", template: "%s" },
  description: "Clearer grading, certification, and second-opinion paths for trading card collectors.",
  robots: { index: false, follow: true, nocache: true },
  openGraph: {
    title: "MBA Grading | Know what you have. See why it matters.",
    description: "A clearer path through trading card grading, certification, crossover, and condition reporting.",
    type: "website",
    siteName: "MBA Grading",
    url: siteUrl,
    images: [{ url: `${siteUrl}/og.png`, width: 1536, height: 904, alt: "MBA Grading — Know what you have. See why it matters." }],
  },
  twitter: { card: "summary_large_image", title: "MBA Grading", description: "Trading card grading, explained.", images: [`${siteUrl}/og.png`] },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "MBA Grading, Inc.",
          url: "https://grading.mba",
          telephone: "+1-503-344-7299",
          email: "info@mbadiamond.com",
          address: { "@type": "PostalAddress", streetAddress: "15532 SW Pacific Hwy Ste C1B #527", addressLocality: "Tigard", addressRegion: "OR", postalCode: "97224", addressCountry: "US" }
        }) }} />
      </body>
    </html>
  );
}
