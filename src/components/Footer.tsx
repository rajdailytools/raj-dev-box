import React from 'react';
import { Link } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';
import { COUNTRIES, COUNTRY_FLAG_EMOJI } from '../data/countries';
import { TOOL_CATEGORIES } from '../data/tools';
import { FOUNDER_NAME, NETWORK_NAME, SITE_URL } from './SeoHead';

export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-[#0B1220] text-slate-300 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <Link to="/" className="inline-block">
              <BrandLogo />
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              Code Smarter. Build Faster. Fast, privacy-first, browser-based developer tools for formatting, validating, converting, encoding, decoding, and optimizing code.
            </p>
            <p className="text-xs text-slate-400">
              Founder: <span className="text-white font-semibold">{FOUNDER_NAME}</span>
              <br />
              Part of the <span className="text-[#22D3EE] font-semibold">{NETWORK_NAME}</span>
            </p>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              RajDevBox.online is a tools-only platform. Developer guides and long-form tutorials are managed separately on RajDevBox.info.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Popular Categories</h3>
            <ul className="space-y-2 text-sm">
              {TOOL_CATEGORIES.slice(0, 8).map((cat) => (
                <li key={cat.slug}>
                  <Link to={`/category/${cat.slug}`} className="text-slate-400 hover:text-[#22D3EE] transition-colors">
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Countries</h3>
            <ul className="grid grid-cols-2 gap-x-3 gap-y-2 text-sm">
              {COUNTRIES.map((country) => (
                <li key={country.slug}>
                  <Link
                    to={`/country/${country.slug}`}
                    className="inline-flex items-center gap-1.5 text-slate-400 hover:text-[#22D3EE] transition-colors"
                  >
                    <span aria-hidden="true">{COUNTRY_FLAG_EMOJI[country.slug]}</span>
                    <span className="truncate">{country.shortName}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Platform & Legal</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/tools" className="text-slate-400 hover:text-[#22D3EE] transition-colors">All Developer Tools</Link></li>
              <li><Link to="/categories" className="text-slate-400 hover:text-[#22D3EE] transition-colors">Browse Categories</Link></li>
              <li><Link to="/about" className="text-slate-400 hover:text-[#22D3EE] transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="text-slate-400 hover:text-[#22D3EE] transition-colors">Contact Us</Link></li>
              <li><Link to="/privacy-policy" className="text-slate-400 hover:text-[#22D3EE] transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="text-slate-400 hover:text-[#22D3EE] transition-colors">Terms & Conditions</Link></li>
              <li><Link to="/disclaimer" className="text-slate-400 hover:text-[#22D3EE] transition-colors">Disclaimer</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} RajDevBox ({SITE_URL.replace('https://', '')}). All rights reserved.</p>
          <p>100% Client-Side Processing · Zero Code Uploads</p>
        </div>
      </div>
    </footer>
  );
}
