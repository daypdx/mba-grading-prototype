/* eslint-disable @next/next/no-img-element, jsx-a11y/alt-text */
import type { AnchorHTMLAttributes, ImgHTMLAttributes } from "react";
import type { Metadata } from "next";
import { Announcement, ContactForm, MobileNav, VerifyForm } from "./accessibility-controls";

type StaticImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "alt"> & { alt: string; priority?: boolean };

function withBasePath(href: string) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  if (!href.startsWith("/")) return href;
  const path = href === "/" ? "/" : `${href.replace(/\/$/, "")}/`;
  return `${basePath}${path}`;
}

function Link({ href, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  return <a {...props} href={withBasePath(href)} />;
}

function Image(props: StaticImageProps) {
  const { priority, ...imageProps } = props;
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const src = typeof imageProps.src === "string" && imageProps.src.startsWith("/")
    ? `${basePath}${imageProps.src}`
    : imageProps.src;
  void priority;
  return <img {...imageProps} src={src} />;
}

type PageData = {
  eyebrow: string;
  title: string;
  intro: string;
  bestFor?: string;
  receives?: string[];
  notice?: string;
  sections?: { title: string; body: string; bullets?: string[] }[];
};

export const routePages: Record<string, PageData> = {
  "/services": {
    eyebrow: "Find your path",
    title: "One collection. Five ways forward.",
    intro: "Start with the state of your card and the decision you need to make. This overview keeps physical grading, certification, second opinions, digital review, and selling support distinct.",
    notice: "Pricing and eligibility shown in this prototype are based on the public site captured August 3, 2026 and require MBA approval before launch.",
  },
  "/services/raw-grading": {
    eyebrow: "Raw cards → MBA holder",
    title: "A technical grade, a clear holder, and condition context.",
    intro: "MBA Raw Grading evaluates authenticity, alterations, and condition, then assigns an MBA grade and encapsulates eligible cards.",
    bestFor: "Collectors who want an eligible raw trading card graded and protected in an MBA holder.",
    receives: ["MBA technical grade", "Encapsulated card", "MBA Heat Map condition report", "High-resolution images and searchable certificate record"],
    notice: "Submission is described on the current site as available through approved business partners. Accepted-item scope and launch status need MBA approval.",
    sections: [
      { title: "What happens", body: "MBA reviews the card for authenticity, potential alteration, and physical condition before assigning an outcome under its standards." },
      { title: "Draft public-site pricing", body: "Standard mail order: $15 with a stated 20-day estimate. Immediate mail order: $50 with a stated 5-day estimate. Final Value Fee language remains under review." },
    ],
  },
  "/services/mba-certified": {
    eyebrow: "Raw cards → certification",
    title: "Authentication and a condition range, without a slab grade.",
    intro: "MBA-Certified is presented as a lower-cost path for eligible raw cards that do not need a technical slab grade.",
    bestFor: "Collectors who want authentication, condition context, and a tamper-evident presentation without full grading and encapsulation.",
    receives: ["Authenticity and alteration review", "Condition range", "MBA Heat Map", "High-resolution images and certificate record"],
    notice: "Claims about market-value outcomes and the exact guarantee are omitted pending substantiation and legal approval.",
    sections: [{ title: "Draft public-site pricing", body: "Standard: $4 with a stated 20-day estimate. Immediate: $50 with a stated 3-day estimate. Value-based total fees shown on the current site require confirmation." }],
  },
  "/services/crossover-grading": {
    eyebrow: "Already graded → MBA second opinion",
    title: "Keep the slab or preserve its provenance.",
    intro: "Crossover Grading gives owners of eligible third-party graded cards two distinct paths: add an MBA Diamond assessment while keeping the holder, or move the card into an MBA holder with a record of the prior grade.",
    bestFor: "Collectors comparing an existing grade with MBA standards.",
    receives: ["Independent MBA assessment", "MBA Heat Map", "Diamond label or MBA holder, depending on path", "Searchable report card"],
    notice: "Population-percentile and market-value claims are excluded pending documented methodology. Final Value Fee rules require owner approval.",
    sections: [
      { title: "Diamond Crossover", body: "The card remains in its third-party holder. Eligible outcomes may receive Bronze, Silver, Gold, or Black Diamond identification based on MBA's assessment." },
      { title: "Provenance Crossover", body: "MBA documents the third-party grade, then—when the selected minimum is met—moves the card into an MBA holder and preserves the prior grade in the report." },
    ],
  },
  "/services/digital-review": {
    eyebrow: "Images → directional review",
    title: "A digital second opinion before you ship—or buy.",
    intro: "Submit clear front, back, and detail images, or a listing link, for an opinion on crossover candidacy. No physical card is graded and no outcome is guaranteed.",
    bestFor: "Collectors screening purchases or preparing an in-hand Crossover Grading submission.",
    receives: ["Digital review of supplied images", "Directional crossover-candidate assessment", "No holder, grade, or certificate"],
    notice: "The captured site lists $10 / 2 days and $25 / 2 hours, subject to staff availability. Credit and promotion terms need MBA approval.",
  },
  "/services/passport": {
    eyebrow: "Graded cards → assisted selling",
    title: "A handoff from MBA service to the market.",
    intro: "Passport is described as assisted selling through marketplace partners, with eligible MBA submissions routed toward sale.",
    bestFor: "Owners who want help preparing and routing eligible cards for sale after MBA service.",
    receives: ["Assisted-sale coordination", "Post-sale accounting, as described by MBA", "Partner-marketplace routing"],
    notice: "Fees, custody, insurance, payment timing, partner roles, cancellation, and current partner approvals must be published before launch.",
  },
  "/pricing": {
    eyebrow: "Pricing & turnaround",
    title: "The fee you expect should be the fee you can explain.",
    intro: "This prototype separates turnaround fees from possible value-based fees and highlights every unresolved rule instead of guessing.",
    notice: "Draft reference only • captured August 3, 2026 • all prices, timelines, valuation rules, shipping, insurance, and eligibility need MBA owner approval.",
  },
  "/how-it-works": {
    eyebrow: "How it works",
    title: "From card to clear next step.",
    intro: "The exact path depends on the service. Direct submission and partner-only routes must be confirmed before launch.",
    sections: [
      { title: "1. Choose", body: "Match your item state and desired result to a service." },
      { title: "2. Prepare", body: "Review eligibility, capture required details, and protect the item for transit." },
      { title: "3. Submit", body: "Use MBA's live submission center or an approved partner when required." },
      { title: "4. Review", body: "MBA evaluates the item or supplied images under the selected service." },
      { title: "5. Receive", body: "View the outcome, report, images, and next actions available for that service." },
    ],
    notice: "Shipping address, insurance coverage, turnaround start point, and direct-vs-partner eligibility require operational approval.",
  },
  "/standards": {
    eyebrow: "Standards & grading scale",
    title: "A visible framework for a careful judgment.",
    intro: "MBA's current public standards describe a 10-point evaluation spanning authenticity, alteration, dimensions, print, centering, corners, edges, surface, focus, registration, and eye appeal.",
    sections: [
      { title: "Technical review", body: "The card is considered as a whole, with material flaws reflected in the final assessment and condition reporting." },
      { title: "Authentic outcomes", body: "Items that are genuine but not suited to a numerical grade may receive an Authentic designation. Unsupported items may receive No Holder, which is not an authenticity or condition judgment." },
      { title: "Subjectivity and review", body: "Professional grading involves judgment. Production copy should explain calibration, escalation, and reconsideration in neutral, consistent language." },
    ],
    notice: "Guarantee and remedy language is intentionally omitted until MBA and counsel approve one consistent version for marketing and Terms.",
  },
  "/heat-map": {
    eyebrow: "Condition report",
    title: "See where condition issues influence the assessment.",
    intro: "The MBA Heat Map uses a front-and-back grid to indicate the location of observed condition issues. MBA states that Heat Maps accompany its trading-card authentication services.",
    notice: "Example imagery is included for prototype review; MBA must confirm card-art, customer, and certificate reuse rights before production.",
  },
  "/verify": {
    eyebrow: "Certificate verification",
    title: "Look up an MBA report card and Heat Map.",
    intro: "Enter an MBA certificate number—or an eligible third-party certificate number associated with an MBA crossover record—in the live verification system.",
    notice: "This prototype does not query certificate data. The button below opens MBA's existing live verification route.",
  },
  "/about": {
    eyebrow: "About MBA",
    title: "Experience, made more transparent.",
    intro: "MBA presents itself as a founder-led authentication company focused on clear condition reporting and second-opinion services for collectors.",
    sections: [{ title: "Mike Baker", body: "MBA states that Mike Baker began professional grading work in 1991. Founder biography, titles, dates, and quantified experience claims require documentary support and owner approval before production publication." }],
    notice: "Founder photography is a prototype asset pending photographer-rights and subject-consent confirmation.",
  },
  "/faq": {
    eyebrow: "Help center",
    title: "Answers for the decision in front of you.",
    intro: "Start with the item you have and the outcome you need. Final answers about timing, eligibility, shipping, fees, and remedies remain subject to MBA approval.",
  },
  "/contact": {
    eyebrow: "Contact MBA",
    title: "Ask before you ship.",
    intro: "Pre-sale and service questions should not require an account. Reach MBA using the public contact details below.",
    notice: "Business hours and response-time commitment were not available in the audited public content and require MBA approval.",
  },
  "/careers": {
    eyebrow: "Careers",
    title: "Help collectors see more clearly.",
    intro: "MBA's careers information belongs here, outside the buyer-focused navigation. Current openings, locations, employment terms, and hiring cadence must be confirmed before publication.",
    notice: "No current role is represented as open in this prototype.",
  },
  "/privacy": {
    eyebrow: "Privacy",
    title: "Privacy policy under legal review.",
    intro: "MBA's current Privacy Policy contains conflicting age and minor-eligibility language when compared with its Terms. The production policy must be approved by counsel and published with a version date.",
    notice: "Prototype placeholder • not legal advice • do not use as production policy.",
    sections: [
      { title: "Applicability assessment", body: "MBA must document Oregon consumer volume, collected fields, processors and third parties, sale or targeted-advertising activity, profiling, sensitive data, retention, request procedures, Global Privacy Control handling, assessments, and processor contracts." },
      { title: "Minor eligibility", body: "The current sources conflict about use by people ages 13–17 and representations that users are at least 18. Counsel must approve one model across Privacy, Terms, account creation, and submission." },
      { title: "Privacy choices", body: "Whether a Do Not Sell or targeted-advertising opt-out and Global Privacy Control response is required depends on MBA's thresholds and actual processing practices. The decision and implementation must be documented." },
    ],
  },
  "/terms": {
    eyebrow: "Terms",
    title: "Terms under legal review.",
    intro: "The production Terms must align with approved pricing, Final Value Fee rules, eligibility, shipping, custody, insurance, service guarantees, remedies, and minor eligibility.",
    notice: "Prototype placeholder • effective date pending • not legal advice.",
    sections: [
      { title: "Effective date and consent", body: "The production Terms need a visible version and effective date, consistent age eligibility, and clear presentation of image, data, referral, and broker-contact permissions before submission." },
      { title: "Fees and valuation", body: "Counsel and MBA must approve the Final Value Fee basis, valuation method and timing, customer question path, service-fee credits, and promotion rules in language that matches the pricing page." },
      { title: "Custody, loss, and remedies", body: "Shipping and insurance responsibility, delay remedies, lost or damaged item compensation, liability caps, claim deadlines, guarantee scope, and appeal procedures must use one consistent rule across Terms, Standards, and marketing." },
    ],
  },
  "/accepted-items": {
    eyebrow: "Accepted items",
    title: "Check eligibility before you ship.",
    intro: "This is the single prototype matrix for item eligibility and submission path. Conflicting source statements are marked for approval instead of being presented as settled facts.",
    notice: "MBA must approve this matrix, name its owner, and add an approval date before launch.",
  },
  "/accessibility": {
    eyebrow: "Accessibility",
    title: "Access should not depend on how you browse.",
    intro: "MBA is working toward WCAG 2.2 Level AA as the design target for its public website and welcomes requests for assistance or alternate formats.",
    notice: "Last reviewed August 5, 2026. This statement describes a remediation target, not a claim of full conformance. Formal screen-reader and transactional testing remains required before launch.",
  },
};

export function routeMetadata(path: string): Metadata {
  const page = routePages[path];
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://daypdx.github.io/mba-grading-prototype";
  return {
    title: page ? `${page.eyebrow} | MBA Grading` : "MBA Grading",
    description: page?.intro ?? "Explore MBA Grading services and collector resources.",
    alternates: { canonical: `${siteUrl}${path}` },
    robots: { index: false, follow: true },
  };
}

const services = [
  { href: "/services/raw-grading", label: "Raw Grading", meta: "Raw card → MBA slab", copy: "Technical grading, encapsulation, and condition context.", price: "$15", time: "20 days", action: "Partner route" },
  { href: "/services/mba-certified", label: "MBA-Certified", meta: "Raw card → certified", copy: "Authentication and condition range without full slab grading.", price: "$4", time: "20 days", action: "Ask MBA" },
  { href: "/services/crossover-grading", label: "Crossover Grading", meta: "Graded card → second opinion", copy: "Keep the holder or preserve the prior grade in an MBA slab.", price: "$15", time: "20 days", action: "Start online" },
  { href: "/services/digital-review", label: "Digital Review", meta: "Images → directional review", copy: "Screen a purchase or potential crossover before in-hand review.", price: "$10", time: "2 days", action: "Start online" },
  { href: "/services/passport", label: "Passport", meta: "Eligible cards → assisted sale", copy: "Coordinate a sale path through MBA marketplace partners.", price: "Pending", time: "Pending", action: "Contact MBA" },
];

const nav = [
  ["Services", "/services"], ["Pricing", "/pricing"], ["How It Works", "/how-it-works"], ["Standards", "/standards"], ["Verify", "/verify"], ["About", "/about"], ["Help", "/faq"],
] as const;

function Header({ currentPath }: { currentPath: string }) {
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <Announcement expiresAt="2026-12-31T23:59:59-08:00" />
    <header className="site-header">
      <div className="shell nav-row">
        <Link href="/" className="brand" aria-label="MBA Grading home"><Image src="/assets/mba-wordmark.webp" alt="MBA" width={600} height={140} priority /></Link>
        <nav className="desktop-nav" aria-label="Primary navigation">{nav.map(([label, href]) => <Link key={href} href={href} aria-current={currentPath === href ? "page" : undefined}>{label}</Link>)}</nav>
        <div className="header-actions"><a className="text-link" href="https://grading.mba/users/sign_in">Sign in</a><a className="button button-small" href="https://grading.mba/submissions">Start a submission</a></div>
        <MobileNav items={nav} currentPath={currentPath} />
      </div>
    </header>
  </>;
}

function Footer() {
  return <footer className="footer"><div className="shell footer-grid">
    <div><Image className="footer-logo" src="/assets/mba-wordmark.webp" alt="MBA" width={600} height={140} /><p>Clearer grading paths for collectors.</p><p className="fine">Prototype based on MBA’s public site captured August 3, 2026.</p></div>
    <div><h2>Explore</h2><Link href="/services">Services</Link><Link href="/accepted-items">Accepted items</Link><Link href="/pricing">Pricing</Link><Link href="/standards">Standards</Link><Link href="/heat-map">Heat Map</Link></div>
    <div><h2>Support</h2><Link href="/verify">Verify a certificate</Link><Link href="/faq">FAQ</Link><Link href="/contact">Contact</Link><Link href="/accessibility">Accessibility</Link><Link href="/careers">Careers</Link></div>
    <div><h2>Legal</h2><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><a href="tel:+15033447299">(503) 344-7299</a><a href="mailto:info@mbadiamond.com">info@mbadiamond.com</a></div>
  </div><div className="shell footer-base"><span>© 2026 MBA Grading, Inc.</span><span>15532 SW Pacific Hwy Ste C1B #527, Tigard, OR 97224</span></div></footer>;
}

function ServiceGrid({ compact = false }: { compact?: boolean }) {
  return <div className={`service-grid ${compact ? "compact" : ""}`}>{services.map((s, index) => <article className="service-card" key={s.href}>
    <div className="service-index">0{index + 1}</div><p className="kicker">{s.meta}</p><h3>{s.label}</h3><p>{s.copy}</p>
    <dl><div><dt>From*</dt><dd>{s.price}</dd></div><div><dt>Estimate*</dt><dd>{s.time}</dd></div></dl>
    <Link href={s.href} aria-label={`${s.action} for ${s.label}`}>{s.action} <span aria-hidden="true">→</span></Link>
  </article>)}</div>;
}

function DraftBadge({ children }: { children: React.ReactNode }) { return <div className="draft-badge"><span>Approval required</span><p>{children}</p></div>; }

function Home() {
  return <>
    <section className="hero"><div className="shell hero-grid"><div className="hero-copy">
      <p className="eyebrow">Trading card grading, explained</p><h1>Know what you have.<br/><em>See why it matters.</em></h1>
      <p className="hero-lede">MBA brings grading, certification, second opinions, and condition reporting into one clearer path for collectors.</p>
      <div className="cta-row"><a className="button" href="https://grading.mba/submissions">Start a submission <span aria-hidden="true">↗</span></a><Link className="button button-ghost" href="/services">Compare services</Link></div>
      <p className="micro">Submission availability varies by service. Partner-only routes are labeled before you start.</p>
    </div><div className="hero-visual">
      <div className="orb"/><Image src="/assets/silver-diamond.webp" alt="MBA graded Tom Brady card beside a Silver Diamond certification card" width={800} height={630} priority />
      <span className="image-note">Prototype image • production rights review pending</span>
    </div></div></section>
    <section className="trust-strip"><div className="shell trust-grid"><div><strong>Condition context</strong><span>Heat Map reports</span></div><div><strong>Traceable records</strong><span>Certificate lookup</span></div><div><strong>Second opinions</strong><span>Physical or digital</span></div><div><strong>Clear next steps</strong><span>From raw card to sale</span></div></div></section>
    <section className="section shell"><div className="section-head"><div><p className="eyebrow">Choose your service</p><h2>Start with the card in your hand.</h2></div><p>Each route below separates the item you have, the result you receive, and what to do next.</p></div><ServiceGrid/><p className="table-note">*Draft prices and estimates captured from MBA’s public site on August 3, 2026. Approval required before launch.</p></section>
    <section className="section process-section"><div className="shell"><div className="section-head"><div><p className="eyebrow">A clearer process</p><h2>Five steps. No mystery.</h2></div><Link className="inline-link" href="/how-it-works">See the full process →</Link></div><ol className="steps">{[["01","Choose","Match the item and outcome to a service."],["02","Prepare","Confirm eligibility and protect the card."],["03","Submit","Use the live center or an approved partner."],["04","Review","MBA evaluates the card—or its images."],["05","Receive","View the report, record, and next action."]].map(([n,t,c])=><li key={n}><span>{n}</span><h3>{t}</h3><p>{c}</p></li>)}</ol></div></section>
    <section className="section shell heat-section"><div className="heat-copy"><p className="eyebrow">MBA Heat Map</p><h2>A grade is more useful when you can see the context.</h2><p>MBA’s front-and-back condition grid points to the areas that influenced an assessment, giving collectors a visual reference alongside the service result.</p><Link className="button button-dark" href="/heat-map">Explore the Heat Map</Link></div><div className="heat-visual"><figure><Image src="/assets/heatmap-front.webp" alt="Example front condition Heat Map with highlighted corner areas" width={450} height={600} loading="lazy"/><figcaption>Front</figcaption></figure><figure><Image src="/assets/heatmap-back.webp" alt="Example back condition Heat Map with highlighted corner areas" width={450} height={600} loading="lazy"/><figcaption>Back</figcaption></figure><span className="image-note">Prototype examples • rights review pending</span></div></section>
    <section className="section pricing-preview"><div className="shell pricing-grid"><div><p className="eyebrow">Pricing preview</p><h2>Separate the service fee from the unresolved fee rules.</h2><p>The current public site lists service fees and possible value-based adjustments. The audited language conflicts, so this prototype shows the gap instead of inventing an answer.</p></div><div className="example-card"><span>Worked example pending</span><h3>A $2,000 card at 3%</h3><div className="math"><p><small>If applied to total value</small>$60</p><p><small>If applied only above $1,000</small>$30</p></div><p className="fine">MBA must approve the basis, valuation source, timing, and dispute path.</p><Link href="/pricing">Review draft pricing →</Link></div></div></section>
    <section className="section story-section"><div className="shell story-grid"><div className="story-image"><Image src="/assets/mike-grading.webp" alt="Mike Baker inspecting a trading card" width={572} height={482} loading="lazy"/><span className="image-note">Prototype image • rights and consent review pending</span></div><div><p className="eyebrow">Founder-led expertise</p><h2>Experience should be specific—and verifiable.</h2><p>MBA states that Mike Baker began professional grading work in 1991. The production biography will publish only the titles, dates, and experience claims MBA can document and approve.</p><DraftBadge>Founder biography and quantified experience claims need substantiation.</DraftBadge><Link className="inline-link" href="/about">About MBA →</Link></div></div></section>
    <section className="section shell faq-home"><div className="section-head"><div><p className="eyebrow">Collector questions</p><h2>Before you submit.</h2></div><Link className="inline-link" href="/faq">All FAQs →</Link></div><div className="faq-list"><details><summary>Which service fits a raw card?</summary><p>Choose Raw Grading when you want a technical grade and MBA holder. Choose MBA-Certified when authentication and a condition range are the desired outcome. Eligibility and partner submission rules still require confirmation.</p></details><details><summary>Can MBA review a card already in a holder?</summary><p>Yes. Crossover Grading is the in-hand second-opinion path; Digital Review is directional and image-based. A digital opinion is not a grade or guarantee.</p></details><details><summary>Why can the final fee change?</summary><p>The current site includes value-based fees, but the basis is ambiguous. MBA must publish one approved rule with examples before launch.</p></details></div></section>
    <section className="final-cta"><div className="shell"><p className="eyebrow">Ready when the route is clear</p><h2>Make the next move with more context.</h2><div className="cta-row"><a className="button" href="https://grading.mba/submissions">Start a submission ↗</a><Link className="button button-ghost-light" href="/contact">Contact MBA</Link></div></div></section>
  </>;
}

function PricingPage() {
  return <div className="content-section"><DraftBadge>All figures below are unapproved reference data captured August 3, 2026. They must not be used as an authoritative quote.</DraftBadge><div className="table-wrap"><table><caption>Draft service fee and turnaround reference</caption><thead><tr><th scope="col">Service</th><th scope="col">Standard</th><th scope="col">Faster option</th><th scope="col">Value-based fee</th></tr></thead><tbody>
    <tr><th scope="row">Raw Grading</th><td data-label="Standard">$15 • 20 days</td><td data-label="Faster option">$50 • 5 days</td><td data-label="Value-based fee">Rule needs approval</td></tr><tr><th scope="row">MBA-Certified</th><td data-label="Standard">$4 • 20 days</td><td data-label="Faster option">$50 • 3 days</td><td data-label="Value-based fee">Tiered total shown on current site</td></tr><tr><th scope="row">Crossover Grading</th><td data-label="Standard">$15 • 20 days</td><td data-label="Faster option">$50 • 5 days</td><td data-label="Value-based fee">1–4% wording needs approval</td></tr><tr><th scope="row">Digital Review</th><td data-label="Standard">$10 • 2 days</td><td data-label="Faster option">$25 • 2 hours*</td><td data-label="Value-based fee">None stated</td></tr><tr><th scope="row">Passport</th><td data-label="Standard">Pending</td><td data-label="Faster option">Pending</td><td data-label="Value-based fee">Economics not disclosed</td></tr>
  </tbody></table></div><p className="table-note">*Immediate Digital Review is described as subject to staff availability. Turnaround start point, calendar/business-day basis, shipping time, insurance, and promotion terms are not yet approved.</p>
  <div className="table-wrap calculation-table"><table><caption>$2,000 card calculation illustrations — not approved charges</caption><thead><tr><th scope="col">Service level</th><th scope="col">If % uses total value</th><th scope="col">If % uses value above $1,000</th><th scope="col">Launch decision still needed</th></tr></thead><tbody>
    <tr><th scope="row">Raw Grading • 3%</th><td data-label="Total-value illustration">$60</td><td data-label="Excess-value illustration">$30</td><td data-label="Decision">Percentage basis and service-fee credit</td></tr>
    <tr><th scope="row">MBA-Certified</th><td data-label="Total-value illustration">$50 tier shown for values up to $2,500</td><td data-label="Excess-value illustration">Not stated as a percentage</td><td data-label="Decision">Tier selection, valuation, and base-fee treatment</td></tr>
    <tr><th scope="row">Crossover • Bronze 1%</th><td data-label="Total-value illustration">$20</td><td data-label="Excess-value illustration">$10</td><td data-label="Decision">Percentage basis and service-fee credit</td></tr>
    <tr><th scope="row">Crossover • Silver 2%</th><td data-label="Total-value illustration">$40</td><td data-label="Excess-value illustration">$20</td><td data-label="Decision">Percentage basis and service-fee credit</td></tr>
    <tr><th scope="row">Crossover • Gold 3%</th><td data-label="Total-value illustration">$60</td><td data-label="Excess-value illustration">$30</td><td data-label="Decision">Percentage basis and service-fee credit</td></tr>
    <tr><th scope="row">Crossover • Black 4%</th><td data-label="Total-value illustration">$80</td><td data-label="Excess-value illustration">$40</td><td data-label="Decision">Percentage basis and service-fee credit</td></tr>
    <tr><th scope="row">Provenance • prior Diamond 1%</th><td data-label="Total-value illustration">$20</td><td data-label="Excess-value illustration">$10</td><td data-label="Decision">Percentage basis and qualifying record</td></tr>
    <tr><th scope="row">Provenance • no prior Diamond 3%</th><td data-label="Total-value illustration">$60</td><td data-label="Excess-value illustration">$30</td><td data-label="Decision">Percentage basis, minimum grade, and return fee</td></tr>
    <tr><th scope="row">Digital Review</th><td data-label="Total-value illustration">$10 standard / $25 immediate</td><td data-label="Excess-value illustration">No FVF stated</td><td data-label="Decision">Credit terms and staff availability</td></tr>
    <tr><th scope="row">Passport</th><td data-label="Total-value illustration">Pending</td><td data-label="Excess-value illustration">Pending</td><td data-label="Decision">Fees, custody, insurance, partner role, and payout timing</td></tr>
  </tbody></table></div><p className="table-note">These are arithmetic comparisons, not prices MBA has approved. “Final charge” cannot be stated until MBA approves the percentage basis, valuation source and date, service-fee credits, shipping and insurance responsibility, delay remedies, claims process, and dispute path.</p>
  <div className="decision-grid"><article><span>Decision 01</span><h3>What does the percentage apply to?</h3><p>Total estimated value and value above a threshold produce different totals. Production copy must state one.</p></article><article><span>Decision 02</span><h3>Who sets market value?</h3><p>The source, valuation date, comparables, and customer question path must be published.</p></article><article><span>Decision 03</span><h3>When does turnaround begin?</h3><p>Receipt, intake, business days, pauses, shows, return shipping, delay remedies, and claim deadlines need shared definitions.</p></article></div></div>;
}

function HeatMapPage() { return <div className="content-section heat-detail"><div className="heat-pair"><figure><Image src="/assets/heatmap-front.webp" alt="Example MBA front Heat Map with highlighted condition areas" width={450} height={600}/><figcaption>Front condition map</figcaption></figure><figure><Image src="/assets/heatmap-back.webp" alt="Example MBA back Heat Map with highlighted condition areas" width={450} height={600}/><figcaption>Back condition map</figcaption></figure></div><div><h2>Read the map</h2><ol className="number-list"><li><span>01</span><p>Start with the front and back views.</p></li><li><span>02</span><p>Highlighted areas indicate the location of observed condition issues.</p></li><li><span>03</span><p>Use the map with the service result—not as a standalone grade.</p></li></ol><DraftBadge>Image reuse rights and customer permissions must be confirmed.</DraftBadge></div></div> }

function VerifyPage() { return <div className="content-section verify-box"><VerifyForm /></div> }

function ContactPage() { return <div className="content-section contact-grid"><div className="contact-card"><h2>Public contact</h2><a href="tel:+15033447299">(503) 344-7299</a><a href="mailto:info@mbadiamond.com">info@mbadiamond.com</a><address>15532 SW Pacific Hwy<br/>Ste C1B #527<br/>Tigard, OR 97224</address><dl className="contact-details"><div><dt>Operating hours</dt><dd>Confirmation pending</dd></div><div><dt>Expected response time</dt><dd>Confirmation pending</dd></div></dl><p className="fine">Confirm whether this is a service or shipping address before sending items.</p><div className="support-routes"><h3>Choose a support route</h3><a href="mailto:info@mbadiamond.com?subject=Prospective%20customer%20question">Prospective customer questions</a><a href="https://grading.mba/users/sign_in">Existing-order account support</a><a href="mailto:info@mbadiamond.com?subject=Accessibility%20assistance%20request">Accessibility assistance or alternate format</a><a href="mailto:info@mbadiamond.com?subject=Privacy%20request">Privacy request</a></div><DraftBadge>MBA must approve public operating hours and a measurable response-time target before launch.</DraftBadge></div><ContactForm /></div> }

function AcceptedItemsPage() { return <div className="content-section"><div className="table-wrap"><table><caption>Prototype accepted-item and submission matrix</caption><thead><tr><th scope="col">Item</th><th scope="col">Current prototype status</th><th scope="col">Submission route</th><th scope="col">Approval needed</th></tr></thead><tbody>
  <tr><th scope="row">Trading cards up to 360pt</th><td data-label="Status">Presented as accepted on the current public site</td><td data-label="Submission route">Approved business partner for Raw Grading; other routes require confirmation</td><td data-label="Approval needed">Item types, dimensions, direct-vs-partner eligibility</td></tr>
  <tr><th scope="row">Pins and related items</th><td data-label="Status">Conflicting current-site statements</td><td data-label="Submission route">Do not submit until confirmed</td><td data-label="Approval needed">Current launch status, sizes, holder availability</td></tr>
  <tr><th scope="row">Factory-sealed packs</th><td data-label="Status">Current page says “Coming Soon Q4 2026”</td><td data-label="Submission route">Not yet confirmed</td><td data-label="Approval needed">Launch date, eligible formats, packaging</td></tr>
  <tr><th scope="row">Wrappers and large flats</th><td data-label="Status">Current page says “Coming Soon Q4 2026”</td><td data-label="Submission route">Not yet confirmed</td><td data-label="Approval needed">Launch date and maximum dimensions</td></tr>
  <tr><th scope="row">Unsupported or out-of-scope items</th><td data-label="Status">May receive a No Holder outcome</td><td data-label="Submission route">Contact MBA before shipping</td><td data-label="Approval needed">Fees, return shipping, and whether authenticity is assessed</td></tr>
  </tbody></table></div><DraftBadge>This matrix replaces repeated eligibility claims in the prototype. MBA must approve it as the sole production source and keep Services, FAQ, submission rules, and Terms synchronized.</DraftBadge></div> }

function AccessibilityPage() { return <div className="content-section accessibility-statement"><section><h2>Our target</h2><p>MBA is designing its public website toward WCAG 2.2 Level AA. The current prototype includes semantic landmarks, keyboard-operable navigation, visible focus, labeled forms, responsive tables, reduced-motion support, and public contact routes.</p></section><section><h2>Browsers and assistive technology</h2><p>The design targets current versions of Chrome, Firefox, Safari, and Edge, along with common screen readers and mobile accessibility features. Formal compatibility testing with NVDA, JAWS, and VoiceOver remains a launch requirement and has not been represented as complete.</p></section><section><h2>Request assistance</h2><p>For help using the site, an alternate format, or another reasonable accommodation, email <a href="mailto:info@mbadiamond.com?subject=Accessibility%20assistance%20request">info@mbadiamond.com</a> or call <a href="tel:+15033447299">(503) 344-7299</a>. You do not need an account.</p><DraftBadge>MBA must approve a measurable accessibility-request response target before launch.</DraftBadge></section><section><h2>Tell us what happened</h2><p>Include the page or task, the browser or assistive technology used, and the format or assistance that would help. Do not include card, payment, or account secrets in an unencrypted email.</p></section></div> }

function FAQPage() { const faqs=[["How do I choose between Raw Grading and MBA-Certified?","Raw Grading is the holder-and-technical-grade route. MBA-Certified is positioned as authentication plus a condition range. Confirm item eligibility and submission path before sending."],["What is the difference between Crossover Grading and Digital Review?","Crossover Grading is an in-hand service with an official assessment. Digital Review uses supplied images for directional candidacy only and cannot guarantee an outcome."],["Can I submit every service directly?","No single rule is confirmed. Raw Grading is described as partner-only on the current site, while other routes link to the submission center. The accepted-item and eligibility matrix needs MBA approval."],["What does the turnaround estimate include?","The current site lists estimates but does not consistently define when the clock starts, business versus calendar days, or pauses. Those definitions are launch blockers."],["How does MBA calculate a Final Value Fee?","Current public language conflicts about whether a percentage applies to total estimated value or only value above a threshold. MBA must approve the basis, valuation source, and dispute path."],["Does Digital Review guarantee a Diamond result?","No. Image review is directional. Final determination requires an in-hand evaluation, which may reveal condition issues not visible in photos."],["Where can I verify a certificate?","Use the live Certificate Verification system. This prototype links there but does not copy or store certificate data."],["What happens if I disagree with an outcome?","Review and remedy language must match MBA's approved standards and Terms. This prototype does not invent a guarantee or claim process."]];return <div className="content-section faq-list wide">{faqs.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div> }

function GenericPage({ data, path }: { data: PageData; path: string }) {
  return <><section className="page-hero"><div className="shell"><p className="eyebrow">{data.eyebrow}</p><h1>{data.title}</h1><p>{data.intro}</p>{data.notice && <DraftBadge>{data.notice}</DraftBadge>}</div></section><div className="shell">
    {path === "/services" && <section className="content-section"><ServiceGrid/></section>}
    {path === "/pricing" && <PricingPage/>}
    {path === "/heat-map" && <HeatMapPage/>}
    {path === "/verify" && <VerifyPage/>}
    {path === "/contact" && <ContactPage/>}
    {path === "/faq" && <FAQPage/>}
    {path === "/accepted-items" && <AcceptedItemsPage/>}
    {path === "/accessibility" && <AccessibilityPage/>}
    {data.bestFor && <section className="content-section service-summary"><div><p className="eyebrow">Best for</p><h2>{data.bestFor}</h2></div><div><h2>What you receive</h2><ul>{data.receives?.map(x=><li key={x}>{x}</li>)}</ul></div></section>}
    {data.sections && <section className="content-section editorial-grid">{data.sections.map((s,i)=><article key={s.title}><span>0{i+1}</span><h2>{s.title}</h2><p>{s.body}</p>{s.bullets && <ul>{s.bullets.map(b=><li key={b}>{b}</li>)}</ul>}</article>)}</section>}
    {["/services/raw-grading","/services/mba-certified","/services/crossover-grading","/services/digital-review","/services/passport"].includes(path) && <section className="content-section service-next"><div><p className="eyebrow">Next step</p><h2>Confirm eligibility before sending.</h2><p>Use the live submission center when the service allows direct submission. Contact MBA for partner-only routes or unresolved item types.</p></div><div className="cta-row"><a className="button button-dark" href="https://grading.mba/submissions">Open submission center ↗</a><Link className="button button-outline" href="/contact">Contact MBA</Link></div></section>}
  </div></>;
}

export function SitePage({ path = "/" }: { path?: string }) {
  const data = routePages[path];
  return <div className="site"><Header currentPath={path}/><main id="main" tabIndex={-1}>{path === "/" ? <Home/> : data ? <GenericPage data={data} path={path}/> : <section className="page-hero"><div className="shell"><p className="eyebrow">404</p><h1>That page is not in this prototype.</h1><p>Return to the redesigned MBA Grading homepage or explore services.</p><div className="cta-row"><Link className="button" href="/">Go home</Link><Link className="button button-ghost" href="/services">View services</Link></div></div></section>}</main><Footer/></div>;
}
