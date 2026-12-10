import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ChevronRight, Mail, Send, Shield, Terminal } from 'lucide-react';
import {
  CONTACT_EMAIL,
  FOUNDER_NAME,
  NETWORK_NAME,
  SITE_NAME,
  SITE_URL,
  SeoHead,
  buildBreadcrumbSchema,
  buildOrganizationSchema,
} from '../components/SeoHead';

function InfoPageShell({
  title,
  eyebrow,
  description,
  path,
  children,
}: {
  title: string;
  eyebrow: string;
  description: string;
  path: string;
  children: React.ReactNode;
}) {
  const schemas = useMemo(
    () => [
      buildOrganizationSchema(),
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: title, path },
      ]),
    ],
    [title, path]
  );

  return (
    <>
      <SeoHead title={`${title} | ${SITE_NAME}`} description={description} path={path} schemas={schemas} />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
          <Link to="/" className="hover:text-[#7C3AED] dark:hover:text-[#A78BFA]">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#1E1B4B] dark:text-white font-semibold">{title}</span>
        </nav>

        <header className="space-y-3">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#7C3AED] dark:text-[#A78BFA]">
            {eyebrow}
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1E1B4B] dark:text-white">
            {title}
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">{description}</p>
        </header>

        <div className="rounded-[26px] bg-white dark:bg-[#171133] border border-violet-100 dark:border-violet-900/50 p-6 sm:p-10 shadow-sm space-y-6 text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
          {children}
        </div>
      </div>
    </>
  );
}

/* 1. ABOUT US */
export function AboutPage() {
  return (
    <InfoPageShell
      title="About Us"
      eyebrow="RajToolBox Network"
      description="Learn about RajDevBox, our client-side privacy philosophy, and founder Raj Singh Sengar."
      path="/about"
    >
      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-[#1E1B4B] dark:text-white">
          Mission: Code Smarter. Build Faster.
        </h2>
        <p>
          <strong>RajDevBox</strong> ({SITE_URL}) is a dedicated suite of 18+ free online developer
          utilities created to make daily software engineering faster, cleaner, and strictly private.
          As the programming and web development branch of the <strong>{NETWORK_NAME}</strong>,
          RajDevBox shares the same distraction-free layout, mobile responsiveness, and local
          browser execution architecture pioneered by RajToolBox.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-[#1E1B4B] dark:text-white">
          Founder &amp; Stewardship
        </h2>
        <div className="p-5 rounded-2xl bg-[#F5F3FF] dark:bg-[#100B24] border border-violet-100 dark:border-violet-900/60 flex items-start gap-4">
          <div className="w-11 h-11 rounded-2xl bg-[#7C3AED] text-white flex items-center justify-center shrink-0">
            <Terminal className="w-5 h-5" />
          </div>
          <div>
            <p className="text-base font-bold text-[#1E1B4B] dark:text-white">{FOUNDER_NAME}</p>
            <p className="text-xs font-semibold text-[#7C3AED] dark:text-[#A78BFA]">
              Founder &amp; Creator &middot; {NETWORK_NAME}
            </p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Built with a commitment to fast, honest, client-side tools powered by real industry
              engines—Prettier, Terser, native Web Crypto API, and strict RFC parsers—without
              uploading developer source code to third-party servers.
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-[#1E1B4B] dark:text-white">
          What Makes RajDevBox Different
        </h2>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>100% Client-Side Execution:</strong> Formatting, validation, minification,
            encoding, regex matching, UUID generation, and SHA hashing run locally in your browser.
          </li>
          <li>
            <strong>Genuine Open Engines:</strong> Real Prettier AST formatting, real Terser ES6+
            minification, and hardware-accelerated Web Crypto SubtleCrypto digests.
          </li>
          <li>
            <strong>Zero Accounts or Tracking Paywalls:</strong> Open any utility immediately on
            desktop or mobile with optional local bookmarks and dark mode.
          </li>
        </ul>
      </section>
    </InfoPageShell>
  );
}

/* 2. CONTACT US */
export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Tool Feedback');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email address, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please provide a valid email address.');
      return;
    }
    setSubmitted(true);
  };

  return (
    <InfoPageShell
      title="Contact Us"
      eyebrow="Get in Touch"
      description="Reach out to Raj Singh Sengar and the RajDevBox team for bug reports, feature requests, or tool suggestions."
      path="/contact"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="p-5 rounded-2xl bg-[#F5F3FF] dark:bg-[#100B24] border border-violet-100 dark:border-violet-900/60 space-y-2">
          <Mail className="w-5 h-5 text-[#7C3AED] dark:text-[#A78BFA]" />
          <h2 className="text-base font-bold text-[#1E1B4B] dark:text-white">Direct Email</h2>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            For direct inquiries, bug reports, or partnership questions:
          </p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="inline-block font-mono text-sm font-semibold text-[#7C3AED] dark:text-[#A78BFA] hover:underline"
          >
            {CONTACT_EMAIL}
          </a>
        </div>

        <div className="p-5 rounded-2xl bg-[#F5F3FF] dark:bg-[#100B24] border border-violet-100 dark:border-violet-900/60 space-y-2">
          <Shield className="w-5 h-5 text-[#06B6D4]" />
          <h2 className="text-base font-bold text-[#1E1B4B] dark:text-white">Publisher Info</h2>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            Founder: <strong>{FOUNDER_NAME}</strong>
            <br />
            Platform: <strong>{SITE_NAME}</strong> ({NETWORK_NAME})
          </p>
        </div>
      </div>

      {submitted ? (
        <div className="p-6 rounded-2xl bg-emerald-50 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-900/60 space-y-3">
          <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300 font-bold text-base">
            <CheckCircle2 className="w-5 h-5" />
            <span>Message Prepared Successfully</span>
          </div>
          <p className="text-sm text-slate-700 dark:text-slate-200">
            Thank you, <strong>{name}</strong>. Because RajDevBox runs 100% client-side without
            collecting form data on a remote backend, click below to open your email client with
            your formatted message ready to send to {CONTACT_EMAIL}.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
                `[RajDevBox] ${topic} from ${name}`
              )}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-semibold"
            >
              <Send className="w-4 h-4" />
              <span>Send via Email Client</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setName('');
                setEmail('');
                setMessage('');
              }}
              className="px-4 py-2.5 rounded-2xl bg-white dark:bg-[#171133] border border-violet-200 dark:border-violet-800 text-xs font-semibold text-[#1E1B4B] dark:text-white"
            >
              Write Another Message
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 pt-2" noValidate>
          <h2 className="text-xl font-extrabold text-[#1E1B4B] dark:text-white">Send a Message</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="c-name" className="block text-xs font-semibold text-slate-500">
                Your Name
              </label>
              <input
                id="c-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Developer"
                className="w-full px-4 py-3 rounded-2xl bg-[#F5F3FF]/60 dark:bg-[#100B24] border border-violet-200 dark:border-violet-800 text-sm text-[#1E1B4B] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/40"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="c-email" className="block text-xs font-semibold text-slate-500">
                Email Address
              </label>
              <input
                id="c-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-2xl bg-[#F5F3FF]/60 dark:bg-[#100B24] border border-violet-200 dark:border-violet-800 text-sm text-[#1E1B4B] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/40"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="c-topic" className="block text-xs font-semibold text-slate-500">
              Topic
            </label>
            <select
              id="c-topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl bg-[#F5F3FF]/60 dark:bg-[#100B24] border border-violet-200 dark:border-violet-800 text-sm text-[#1E1B4B] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/40"
            >
              <option>Tool Feedback</option>
              <option>Bug Report</option>
              <option>Suggest a New Developer Tool</option>
              <option>General Inquiry</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="c-msg" className="block text-xs font-semibold text-slate-500">
              Message
            </label>
            <textarea
              id="c-msg"
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us how we can improve RajDevBox..."
              className="w-full px-4 py-3 rounded-2xl bg-[#F5F3FF]/60 dark:bg-[#100B24] border border-violet-200 dark:border-violet-800 text-sm text-[#1E1B4B] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/40"
            />
          </div>

          {error && <p className="text-xs font-semibold text-red-600 dark:text-red-400">{error}</p>}

          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-sm font-semibold shadow-md shadow-violet-600/20"
          >
            <Send className="w-4 h-4" />
            <span>Prepare Message</span>
          </button>
        </form>
      )}
    </InfoPageShell>
  );
}

/* 3. PRIVACY POLICY */
export function PrivacyPolicyPage() {
  return (
    <InfoPageShell
      title="Privacy Policy"
      eyebrow="Client-Side Privacy First"
      description="How RajDevBox protects your privacy by running all 18 developer tools locally inside your browser."
      path="/privacy-policy"
    >
      <p className="text-xs font-semibold text-slate-400">Effective Date: January 1, 2026</p>

      <section className="space-y-2.5">
        <h2 className="text-xl font-extrabold text-[#1E1B4B] dark:text-white">
          1. Local Client-Side Code Processing
        </h2>
        <p>
          RajDevBox ({SITE_URL}), operated by {FOUNDER_NAME} as part of the {NETWORK_NAME}, is
          engineered so that all source code, JSON payloads, HTML/CSS/JavaScript snippets, Base64
          strings, URLs, regular expressions, UUIDs, timestamps, and cryptographic SHA hashes are
          processed strictly inside your local web browser. We do not transmit, log, or store
          user-entered source code on remote servers.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="text-xl font-extrabold text-[#1E1B4B] dark:text-white">
          2. Browser Local Storage
        </h2>
        <p>
          To enhance usability without requiring accounts or cookies, RajDevBox stores only two
          lightweight preferences in your browser&rsquo;s <code>localStorage</code>: your light/dark
          theme selection (<code>rajdevbox_theme</code>) and the list of tools you choose to
          bookmark (<code>rajdevbox_bookmarks</code>). You can clear this data at any time via your
          browser settings.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="text-xl font-extrabold text-[#1E1B4B] dark:text-white">
          3. External Fonts &amp; Contact Emails
        </h2>
        <p>
          Interface typography (Plus Jakarta Sans and JetBrains Mono) may load from Google Fonts.
          If you voluntarily send an email to {CONTACT_EMAIL}, we use your email solely to respond
          to your inquiry and never sell or rent contact details to third parties.
        </p>
      </section>
    </InfoPageShell>
  );
}

/* 4. TERMS AND CONDITIONS */
export function TermsPage() {
  return (
    <InfoPageShell
      title="Terms and Conditions"
      eyebrow="Usage Terms"
      description="Terms governing your use of RajDevBox online developer utilities and technical guides."
      path="/terms"
    >
      <p className="text-xs font-semibold text-slate-400">Effective Date: January 1, 2026</p>

      <section className="space-y-2.5">
        <h2 className="text-xl font-extrabold text-[#1E1B4B] dark:text-white">
          1. Acceptance of Terms
        </h2>
        <p>
          By accessing {SITE_URL} (&ldquo;RajDevBox&rdquo;), owned by {FOUNDER_NAME} under the{' '}
          {NETWORK_NAME}, you agree to these Terms and Conditions. All developer utilities and
          educational articles are provided free of charge for lawful personal, educational, and
          commercial engineering workflows.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="text-xl font-extrabold text-[#1E1B4B] dark:text-white">
          2. User Responsibility
        </h2>
        <p>
          You retain full ownership of any code or text processed through RajDevBox. Before
          deploying formatted, minified, or transformed code to production systems, you are
          responsible for testing outputs in your staging environment and keeping version-controlled
          backups of original source files.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="text-xl font-extrabold text-[#1E1B4B] dark:text-white">
          3. Intellectual Property
        </h2>
        <p>
          The RajDevBox brand identity, logo, original documentation, and 30 technical articles are
          copyrighted by {FOUNDER_NAME} ({NETWORK_NAME}). Open-source formatting and minification
          libraries (including Prettier and Terser) remain under their respective open-source
          licenses.
        </p>
      </section>
    </InfoPageShell>
  );
}

/* 5. DISCLAIMER */
export function DisclaimerPage() {
  return (
    <InfoPageShell
      title="Disclaimer"
      eyebrow="Technical Notice"
      description="Important technical disclaimers regarding client-side code utilities, minifiers, and cryptographic tools on RajDevBox."
      path="/disclaimer"
    >
      <section className="space-y-2.5">
        <h2 className="text-xl font-extrabold text-[#1E1B4B] dark:text-white">
          1. As-Is Utility Provision
        </h2>
        <p>
          All tools and guides on RajDevBox ({SITE_URL}), founded by {FOUNDER_NAME} as part of the{' '}
          {NETWORK_NAME}, are provided on an &ldquo;as is&rdquo; basis for developer productivity
          and educational reference. While we use respected open-source libraries such as Prettier,
          Terser, and native Web Crypto APIs, we make no warranty that every edge-case syntax or
          proprietary language extension will transform without review.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="text-xl font-extrabold text-[#1E1B4B] dark:text-white">
          2. Encoding vs. Security Advisory
        </h2>
        <p>
          Base64 and URL encoding are reversible data representation formats, not encryption.
          Similarly, SHA-256, SHA-384, and SHA-512 are one-way cryptographic hash functions intended
          for integrity checks—not standalone unsalted password storage. Always follow modern
          security standards when protecting credentials.
        </p>
      </section>
    </InfoPageShell>
  );
}
