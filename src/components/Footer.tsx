import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Shield, ArrowRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { TOOL_CATEGORIES, TOOLS } from '../data/tools';
import { CONTACT_EMAIL, FOUNDER_NAME, NETWORK_NAME } from './SeoHead';

export function Footer() {
  const popularTools = TOOLS.filter((t) => t.popular).slice(0, 6);

  return (
    <footer className="bg-white dark:bg-[#140E2D] border-t border-violet-100 dark:border-violet-900/50 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Exact RajToolBox Brand, Tagline, Description, Email & Founder */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-block" aria-label="RajDevBox Home">
              <BrandLogo size="md" />
            </Link>

            <p className="text-[15px] font-medium text-slate-600 dark:text-slate-300">
              &ldquo;Code Smarter. Build Faster.&rdquo;
            </p>

            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400 max-w-sm">
              Powerful online developer tools for formatting, validating, converting, encoding and
              optimizing code. All code processing, hashing, and conversions run locally in your
              browser.
            </p>

            <div className="space-y-2.5 pt-1">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="flex items-center gap-2.5 text-sm text-slate-700 dark:text-slate-300 hover:text-[#7C3AED] dark:hover:text-[#A78BFA] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#7C3AED] dark:text-[#A78BFA] shrink-0" />
                <span className="underline underline-offset-4 decoration-violet-300 dark:decoration-violet-700">
                  {CONTACT_EMAIL}
                </span>
              </a>
              <p className="flex items-center gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                <Shield className="w-4 h-4 text-[#06B6D4] shrink-0" />
                <span>
                  Founder: {FOUNDER_NAME} &middot; {NETWORK_NAME}
                </span>
              </p>
            </div>
          </div>

          {/* Column 2: CATEGORIES (Exact RajToolBox heading + View All Categories link) */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-extrabold tracking-wider uppercase text-[#7C3AED] dark:text-[#A78BFA] mb-4">
              CATEGORIES
            </h2>
            <ul className="space-y-2.5 text-sm">
              {TOOL_CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/category/${cat.slug}`}
                    className="text-slate-600 dark:text-slate-300 hover:text-[#7C3AED] dark:hover:text-[#A78BFA] transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  to="/categories"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#7C3AED] dark:text-[#A78BFA] hover:underline"
                >
                  <span>View All Categories</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: POPULAR TOOLS */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-extrabold tracking-wider uppercase text-[#7C3AED] dark:text-[#A78BFA] mb-4">
              POPULAR TOOLS
            </h2>
            <ul className="space-y-2.5 text-sm">
              {popularTools.map((tool) => (
                <li key={tool.slug}>
                  <Link
                    to={`/${tool.slug}`}
                    className="text-slate-600 dark:text-slate-300 hover:text-[#7C3AED] dark:hover:text-[#A78BFA] transition-colors"
                  >
                    {tool.name}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  to="/tools"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#7C3AED] dark:text-[#A78BFA] hover:underline"
                >
                  <span>Explore All 18 Tools</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: RESOURCES & LEGAL */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-extrabold tracking-wider uppercase text-[#7C3AED] dark:text-[#A78BFA] mb-4">
              COMPANY &amp; LEGAL
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/articles"
                  className="text-slate-600 dark:text-slate-300 hover:text-[#7C3AED] dark:hover:text-[#A78BFA] transition-colors"
                >
                  Developer Guides (30)
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-slate-600 dark:text-slate-300 hover:text-[#7C3AED] dark:hover:text-[#A78BFA] transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-slate-600 dark:text-slate-300 hover:text-[#7C3AED] dark:hover:text-[#A78BFA] transition-colors"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  to="/privacy-policy"
                  className="text-slate-600 dark:text-slate-300 hover:text-[#7C3AED] dark:hover:text-[#A78BFA] transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/terms"
                  className="text-slate-600 dark:text-slate-300 hover:text-[#7C3AED] dark:hover:text-[#A78BFA] transition-colors"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link
                  to="/disclaimer"
                  className="text-slate-600 dark:text-slate-300 hover:text-[#7C3AED] dark:hover:text-[#A78BFA] transition-colors"
                >
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-12 pt-6 border-t border-violet-100 dark:border-violet-900/50 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>
            &copy; {new Date().getFullYear()} RajDevBox (rajdevbox.online). Founded by {FOUNDER_NAME}.
            All rights reserved.
          </p>
          <p>Part of the {NETWORK_NAME} &middot; 100% Client-Side Browser Utilities</p>
        </div>
      </div>
    </footer>
  );
}
