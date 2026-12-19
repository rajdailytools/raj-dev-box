import React, { useState } from 'react';
import { CheckCircle2, Mail } from 'lucide-react';
import {
  CONTACT_EMAIL,
  FOUNDER_NAME,
  NETWORK_NAME,
  SITE_NAME,
  SITE_URL,
  SeoHead,
  buildBreadcrumbSchema,
} from '../components/SeoHead';

function PageShell({
  title,
  path,
  description,
  heading,
  children,
}: {
  title: string;
  path: string;
  description: string;
  heading: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <SeoHead
        title={`${title} | ${SITE_NAME}`}
        description={description}
        path={path}
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: heading, path },
          ]),
        ]}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-6">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1220] dark:text-white">
          {heading}
        </h1>
        <div className="rounded-[24px] border border-[#DCE4EF] dark:border-slate-800 bg-white dark:bg-[#111827] p-6 sm:p-10 space-y-5 text-sm sm:text-[15px] leading-relaxed text-[#64748B] dark:text-slate-300">
          {children}
        </div>
      </div>
    </>
  );
}

export function AboutPage() {
  return (
    <PageShell
      title="About Us"
      path="/about"
      description="Learn about RajDevBox, founded by Raj Singh Sengar as part of the RajToolBox Network — a fast, tools-only developer utility platform."
      heading="About RajDevBox"
    >
      <p>
        <strong className="text-[#172033] dark:text-white">RajDevBox</strong> ({SITE_URL}) is a free, privacy-first, tools-only developer utilities platform founded by{' '}
        <strong className="text-[#172033] dark:text-white">{FOUNDER_NAME}</strong> as part of the{' '}
        <strong className="text-[#172033] dark:text-white">{NETWORK_NAME}</strong>.
      </p>
      <p>
        Our mission is simple: help programmers, web developers, QA engineers, and data analysts format, validate, convert, encode, decode, diff, and minify code instantaneously inside their browser—without sign-ups, bloated ads, or uploading confidential payloads to third-party servers.
      </p>
      <p>
        Across 10 developer regions (India, United States, United Kingdom, Canada, Australia, Germany, France, United Arab Emirates, Singapore, and Japan), RajDevBox pairs regional locale and timezone context with 29 fast client-side utilities.
      </p>
      <p>
        As part of our network standard, <strong className="text-[#172033] dark:text-white">rajdevbox.online</strong> focuses exclusively on functional developer tools. Long-form tutorials, guides, and programming references are organized separately on RajDevBox.info.
      </p>
    </PageShell>
  );
}

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <PageShell
      title="Contact Us"
      path="/contact"
      description="Contact RajDevBox and founder Raj Singh Sengar for tool requests, bug reports, or partnerships."
      heading="Contact Us"
    >
      <p>
        Have a suggestion for a new developer utility, spotted an edge case in a formatter, or want to reach our team? Write to us directly at{' '}
        <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex items-center gap-1 font-semibold text-[#2563EB] dark:text-[#22D3EE] hover:underline">
          <Mail className="w-4 h-4" />
          {CONTACT_EMAIL}
        </a>
        .
      </p>

      {submitted ? (
        <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50 dark:bg-emerald-950/30 p-5 text-emerald-700 dark:text-emerald-300 flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-bold">Thank you, {name}!</p>
            <p className="text-xs sm:text-sm">
              Your note has been recorded locally in this preview. For live email delivery, please email {CONTACT_EMAIL} directly.
            </p>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 pt-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block space-y-1 text-xs font-semibold text-[#172033] dark:text-slate-200">
              <span>Name</span>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-[#DCE4EF] dark:border-slate-700 bg-[#F4F8FF] dark:bg-[#0B1220] px-3 py-2.5 text-sm text-[#172033] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/50"
              />
            </label>
            <label className="block space-y-1 text-xs font-semibold text-[#172033] dark:text-slate-200">
              <span>Email</span>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-[#DCE4EF] dark:border-slate-700 bg-[#F4F8FF] dark:bg-[#0B1220] px-3 py-2.5 text-sm text-[#172033] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/50"
              />
            </label>
          </div>
          <label className="block space-y-1 text-xs font-semibold text-[#172033] dark:text-slate-200">
            <span>Message</span>
            <textarea
              required
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full rounded-xl border border-[#DCE4EF] dark:border-slate-700 bg-[#F4F8FF] dark:bg-[#0B1220] px-3 py-2.5 text-sm text-[#172033] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/50"
            />
          </label>
          <button
            type="submit"
            className="rounded-xl bg-gradient-to-r from-[#2563EB] to-[#8B5CF6] hover:from-[#1D4ED8] hover:to-[#7C3AED] px-5 py-2.5 text-sm font-bold text-white"
          >
            Send Message
          </button>
        </form>
      )}
    </PageShell>
  );
}

export function PrivacyPolicyPage() {
  return (
    <PageShell
      title="Privacy Policy"
      path="/privacy-policy"
      description="Privacy policy detailing client-side code processing and localStorage preferences on RajDevBox."
      heading="Privacy Policy"
    >
      <p>
        All code, JSON, XML, SQL, CSV, text diffs, Base64 strings, hashes, and JWT tokens entered into RajDevBox tools are processed <strong>strictly inside your browser</strong>. We do not transmit, log, or store your tool inputs on any backend server.
      </p>
      <h2 className="text-lg font-bold text-[#0B1220] dark:text-white">Local Browser Storage (localStorage)</h2>
      <p>To remember your UI preferences without cookies or accounts, RajDevBox optionally stores only the following keys on your device:</p>
      <ul className="list-disc pl-5 space-y-1.5 font-mono text-xs sm:text-sm">
        <li><code>rajdevbox_theme</code> — Light or dark mode preference.</li>
        <li><code>rajdevbox_bookmarks</code> — Your bookmarked tool slugs.</li>
        <li><code>rajdevbox_remember_country</code> — Whether you opted in to "Remember My Country".</li>
        <li><code>rajdevbox_country</code> — Your selected developer region slug (stored only when opted in).</li>
      </ul>
      <p>
        You may clear these keys at any time through your browser settings or via the "All Countries" control on RajDevBox.
      </p>
      <p>
        Questions? Contact <a href={`mailto:${CONTACT_EMAIL}`} className="text-[#2563EB] dark:text-[#22D3EE] hover:underline">{CONTACT_EMAIL}</a>.
      </p>
    </PageShell>
  );
}

export function TermsPage() {
  return (
    <PageShell
      title="Terms and Conditions"
      path="/terms"
      description="Terms and conditions for using RajDevBox free online developer tools."
      heading="Terms and Conditions"
    >
      <p>
        By accessing {SITE_URL}, you agree to use these free client-side developer utilities responsibly and in compliance with applicable laws.
      </p>
      <p>
        Tools are provided "as is" without warranties of any kind. Always verify formatted, minified, converted, or decoded outputs before deploying them into production systems, financial applications, or security-sensitive environments.
      </p>
      <p>
        Note that the JWT Decoder inspects Base64URL payloads locally only and does not cryptographically verify token signatures.
      </p>
    </PageShell>
  );
}

export function DisclaimerPage() {
  return (
    <PageShell
      title="Disclaimer"
      path="/disclaimer"
      description="Important technical disclaimer regarding client-side formatting, JWT inspection, and hashing on RajDevBox."
      heading="Disclaimer"
    >
      <p>
        RajDevBox is a tools-only developer utility platform maintained by {FOUNDER_NAME} ({NETWORK_NAME}). Outputs generated by client-side parsers, formatters, minifiers, converters, and regular expression testers should be reviewed before production release.
      </p>
      <p>
        Base64 encoding, URL encoding, and HTML entity escaping are reversible text transformations—never encryption. Cryptographic SHA hashes are strictly one-way digests.
      </p>
    </PageShell>
  );
}
