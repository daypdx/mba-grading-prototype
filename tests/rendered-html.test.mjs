import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function htmlFor(pathname) {
  const outputName = pathname === "/" ? "index.html" : `${pathname.slice(1)}/index.html`;
  return readFile(new URL(`../dist/client/${outputName}`, import.meta.url), "utf8");
}

function luminance(hex) {
  const channels = [1, 3, 5].map((start) => Number.parseInt(hex.slice(start, start + 2), 16) / 255);
  const linear = channels.map((channel) => channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4);
  return (0.2126 * linear[0]) + (0.7152 * linear[1]) + (0.0722 * linear[2]);
}

function contrast(first, second) {
  const [lighter, darker] = [luminance(first), luminance(second)].sort((a, b) => b - a);
  return (lighter + 0.05) / (darker + 0.05);
}

test("renders the accessible site shell", async () => {
  const html = await htmlFor("/");

  assert.match(html, /<html lang="en"/i);
  assert.equal((html.match(/<main\b/gi) ?? []).length, 1);
  assert.match(html, /<a class="skip" href="#main">Skip to content<\/a>/i);
  assert.match(html, /<header\b/i);
  assert.match(html, /<nav class="desktop-nav" aria-label="Primary navigation">/i);
  assert.match(html, /<main id="main" tabindex="-1">/i);
  assert.match(html, /<footer\b/i);
  assert.match(html, /aria-label="Open main navigation"/i);
  assert.match(html, /aria-controls="mobile-navigation"/i);
  assert.doesNotMatch(html, /<img(?![^>]*\balt=)[^>]*>/i);
  assert.match(html, /aria-label="Start online for Crossover Grading"/i);
  assert.doesNotMatch(html, /<div class="hero-visual" aria-label=/i);
});

test("identifies the current page in desktop and mobile navigation", async () => {
  const services = await htmlFor("/services");
  const matches = services.match(/aria-current="page"/gi) ?? [];

  assert.equal(matches.length, 2);
});

test("uses a warm, high-contrast action palette instead of blue", async () => {
  const css = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");
  const colors = {
    actionFill: "#e2bb70",
    actionSoft: "#f5ddac",
    actionText: "#21170a",
    actionBorder: "#805515",
    focusLight: "#fff3cf",
    focusWarm: "#805515",
    dark: "#11100e",
    cream: "#fffaf0",
  };

  assert.doesNotMatch(css, /#2f80ed/i);
  assert.match(css, /--action-fill:\s*#e2bb70/i);
  assert.match(css, /--focus-light:\s*#fff3cf/i);
  assert.ok(contrast(colors.actionText, colors.actionFill) >= 4.5);
  assert.ok(contrast(colors.actionText, colors.actionSoft) >= 4.5);
  assert.ok(contrast(colors.actionFill, colors.dark) >= 3);
  assert.ok(contrast(colors.actionBorder, colors.cream) >= 3);
  assert.ok(contrast(colors.focusLight, colors.dark) >= 3);
  assert.ok(contrast(colors.focusWarm, colors.cream) >= 3);
});

test("preserves the verified homepage contrast corrections", async () => {
  const css = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");

  assert.match(css, /\.steps p\s*\{[^}]*color:\s*#615a51/i);
  assert.match(css, /\.pricing-grid>div>p:not\(\.eyebrow\)\s*\{[^}]*color:\s*#21170a/i);
  assert.match(css, /\.pricing-grid \.example-card \.fine\s*\{[^}]*color:\s*#aaa39a/i);
  assert.ok(contrast("#615a51", "#ebe4d6") >= 4.5);
  assert.ok(contrast("#21170a", "#b28a4c") >= 4.5);
  assert.ok(contrast("#aaa39a", "#11100e") >= 4.5);
});

test("uses the complete telephone URI and blocks preview crawling", async () => {
  const [home, contact, accessibility, robots] = await Promise.all([
    htmlFor("/"),
    htmlFor("/contact"),
    htmlFor("/accessibility"),
    readFile(new URL("../public/robots.txt", import.meta.url), "utf8"),
  ]);

  assert.equal(home.match(/href="tel:\+15033447299"/gi)?.length, 1);
  assert.equal(contact.match(/href="tel:\+15033447299"/gi)?.length, 2);
  assert.equal(accessibility.match(/href="tel:\+15033447299"/gi)?.length, 2);
  assert.doesNotMatch(`${home}${contact}${accessibility}`, /tel:[^"']*\*/i);
  assert.equal(robots.replace(/\r\n/g, "\n"), "User-agent: *\nDisallow: /\n");
});

test("renders labeled forms with error-description hooks", async () => {
  const [verify, contact, controls] = await Promise.all([
    htmlFor("/verify"),
    htmlFor("/contact"),
    readFile(new URL("../app/accessibility-controls.tsx", import.meta.url), "utf8"),
  ]);

  assert.match(verify, /<label for="certificate-number">/i);
  assert.match(verify, /id="certificate-instructions"/i);
  assert.match(verify, /id="certificate-error"[^>]*role="alert"/i);
  assert.match(verify, /name="serial_number"/i);

  assert.match(contact, /<label for="contact-name">/i);
  assert.match(contact, /<label for="contact-email">/i);
  assert.match(contact, /<label for="contact-topic">/i);
  assert.match(contact, /<label for="contact-message">/i);
  assert.match(contact, /class="form-summary" role="alert"/i);
  assert.match(contact, /Accessibility assistance or alternate format/i);
  assert.match(controls, /aria-errormessage=/i);
  assert.match(controls, /href="#contact-name"/i);
  assert.match(controls, /clearError\("message"\)/i);
});

test("renders launch-decision content without overstating approval", async () => {
  const [pricing, accepted, accessibility] = await Promise.all([
    htmlFor("/pricing"),
    htmlFor("/accepted-items"),
    htmlFor("/accessibility"),
  ]);

  assert.match(pricing, /\$2,000 card calculation illustrations/i);
  assert.match(pricing, /Approval required/i);
  assert.match(pricing, /scope="col"/i);
  assert.match(pricing, /data-label="Standard"/i);

  assert.match(accepted, /single prototype matrix/i);
  assert.match(accepted, /Not yet confirmed/i);

  assert.match(accessibility, /working toward WCAG 2\.2 Level AA/i);
  assert.match(accessibility, /not a claim of full conformance/i);
  assert.match(accessibility, /NVDA, JAWS, and VoiceOver/i);
  assert.match(accessibility, /Last reviewed August 5, 2026/i);
});
