import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function htmlFor(pathname) {
  const outputName = pathname === "/" ? "index.html" : `${pathname.slice(1)}/index.html`;
  return readFile(new URL(`../dist/client/${outputName}`, import.meta.url), "utf8");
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
