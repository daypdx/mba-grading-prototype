"use client";

import { FormEvent, useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

type NavItem = readonly [string, string];

function withBasePath(href: string) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  if (!href.startsWith("/")) return href;
  const path = href === "/" ? "/" : `${href.replace(/\/$/, "")}/`;
  return `${basePath}${path}`;
}

const announcementEvent = "mba-announcement-change";

function subscribeToAnnouncement(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(announcementEvent, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(announcementEvent, callback);
  };
}

export function Announcement({ expiresAt }: { expiresAt: string }) {
  const storageKey = `mba-announcement:${expiresAt}`;
  const getSnapshot = useCallback(
    () => Date.now() < new Date(expiresAt).getTime() && window.localStorage.getItem(storageKey) !== "dismissed",
    [expiresAt, storageKey],
  );
  const visible = useSyncExternalStore(subscribeToAnnouncement, getSnapshot, () => false);

  if (!visible) return null;

  return <aside className="announcement" aria-label="Prototype notice">
    <span>Prototype preview</span>
    <p>Pricing, claims, legal copy, and image rights await MBA approval.</p>
    <a href={withBasePath("/pricing")}>Review decisions <span aria-hidden="true">→</span></a>
    <button type="button" onClick={() => { window.localStorage.setItem(storageKey, "dismissed"); window.dispatchEvent(new Event(announcementEvent)); }} aria-label="Dismiss prototype notice">Close</button>
  </aside>;
}

export function MobileNav({ items, currentPath }: { items: readonly NavItem[]; currentPath: string }) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (open) firstLinkRef.current?.focus();
  }, [open]);

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape" && open) {
      event.preventDefault();
      setOpen(false);
      buttonRef.current?.focus();
    }
  }

  function onButtonKeyDown(event: React.KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setOpen((value) => !value);
    }
  }

  return <div className="mobile-menu" onKeyDown={onKeyDown}>
    <button ref={buttonRef} type="button" className="menu-button" aria-expanded={open} aria-controls="mobile-navigation" aria-label={`${open ? "Close" : "Open"} main navigation`} onClick={() => setOpen((value) => !value)} onKeyDown={onButtonKeyDown}>
      <span aria-hidden="true">{open ? "Close" : "Menu"}</span>
    </button>
    <nav id="mobile-navigation" aria-label="Mobile navigation" hidden={!open}>
      {items.map(([label, href], index) => <a ref={index === 0 ? firstLinkRef : undefined} key={href} href={withBasePath(href)} aria-current={currentPath === href ? "page" : undefined} onClick={() => setOpen(false)}>{label}</a>)}
      <a href="https://grading.mba/users/sign_in">Sign in</a>
      <a href="https://grading.mba/submissions">Start a submission</a>
    </nav>
  </div>;
}

export function VerifyForm() {
  const [error, setError] = useState("");

  function validate(event: FormEvent<HTMLFormElement>) {
    const form = event.currentTarget;
    const field = form.elements.namedItem("serial_number") as HTMLInputElement;
    if (!field.value.trim()) {
      event.preventDefault();
      setError("Enter a certificate number before opening live verification.");
      field.focus();
    } else {
      setError("");
    }
  }

  return <form action="https://grading.mba/serial-numbers" method="get" onSubmit={validate} noValidate>
    <label htmlFor="certificate-number">Certificate number <span aria-hidden="true">*</span><span className="sr-only"> required</span></label>
    <p id="certificate-instructions" className="field-instructions">Enter the number printed on the MBA label, or an eligible third-party certificate number associated with an MBA crossover record.</p>
    <div><input id="certificate-number" name="serial_number" inputMode="numeric" autoComplete="off" aria-invalid={Boolean(error)} aria-describedby={`certificate-instructions${error ? " certificate-error" : ""}`} aria-errormessage={error ? "certificate-error" : undefined} onChange={() => { if (error) setError(""); }} required/><button className="button" type="submit">Open live verification <span aria-hidden="true">↗</span></button></div>
    <p id="certificate-error" className="field-error" role="alert" aria-live="assertive">{error}</p>
    <p>Opens MBA’s current verification system. No sample customer data is stored here.</p>
  </form>;
}

type ContactErrors = Partial<Record<"name" | "email" | "message", string>>;

export function ContactForm() {
  const [errors, setErrors] = useState<ContactErrors>({});

  function clearError(field: keyof ContactErrors) {
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  function validate(event: FormEvent<HTMLFormElement>) {
    const form = event.currentTarget;
    const data = new FormData(form);
    const next: ContactErrors = {};
    if (!String(data.get("name") ?? "").trim()) next.name = "Enter your name.";
    const email = String(data.get("email") ?? "").trim();
    if (!email) next.email = "Enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Enter an email address in the format name@example.com.";
    if (!String(data.get("message") ?? "").trim()) next.message = "Describe how MBA can help.";
    if (Object.keys(next).length) {
      event.preventDefault();
      setErrors(next);
      const first = Object.keys(next)[0];
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    } else {
      setErrors({});
    }
  }

  const required = <><span aria-hidden="true">*</span><span className="sr-only"> required</span></>;
  return <form className="contact-form" action="mailto:info@mbadiamond.com" method="post" encType="text/plain" onSubmit={validate} noValidate>
    <h2>Start an inquiry</h2>
    <p id="required-instructions" className="field-instructions">Fields marked with an asterisk are required. This form opens your email application.</p>
    <div className="form-summary" role="alert" aria-live="assertive">{Object.keys(errors).length ? <><p>Please correct {Object.keys(errors).length} {Object.keys(errors).length === 1 ? "field" : "fields"}:</p><ul>{errors.name && <li><a href="#contact-name">Name</a></li>}{errors.email && <li><a href="#contact-email">Email</a></li>}{errors.message && <li><a href="#contact-message">How can MBA help?</a></li>}</ul></> : null}</div>
    <label htmlFor="contact-name">Name {required}</label><input id="contact-name" name="name" autoComplete="name" aria-invalid={Boolean(errors.name)} aria-describedby={`required-instructions${errors.name ? " contact-name-error" : ""}`} aria-errormessage={errors.name ? "contact-name-error" : undefined} onChange={() => clearError("name")} required/><p id="contact-name-error" className="field-error">{errors.name}</p>
    <label htmlFor="contact-email">Email {required}</label><input id="contact-email" name="email" type="email" autoComplete="email" aria-invalid={Boolean(errors.email)} aria-describedby={`required-instructions${errors.email ? " contact-email-error" : ""}`} aria-errormessage={errors.email ? "contact-email-error" : undefined} onChange={() => clearError("email")} required/><p id="contact-email-error" className="field-error">{errors.email}</p>
    <label htmlFor="contact-topic">Inquiry type</label><select id="contact-topic" name="topic"><option>Prospective customer / choosing a service</option><option>Existing order support</option><option>Accessibility assistance or alternate format</option><option>Certificate question</option><option>Pricing, shipping, or eligibility</option><option>Privacy request</option><option>Business submitter</option><option>Passport / assisted selling</option><option>Other</option></select>
    <label htmlFor="contact-message">How can MBA help? {required}</label><textarea id="contact-message" name="message" rows={5} aria-invalid={Boolean(errors.message)} aria-describedby={`required-instructions${errors.message ? " contact-message-error" : ""}`} aria-errormessage={errors.message ? "contact-message-error" : undefined} onChange={() => clearError("message")} required/><p id="contact-message-error" className="field-error">{errors.message}</p>
    <button className="button" type="submit">Open email draft</button><p className="form-help">This does not send or store data on this prototype. Your email app opens so you can review the message before sending.</p>
  </form>;
}
