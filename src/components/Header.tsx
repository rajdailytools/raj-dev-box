import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useApp } from '../context/AppContext';
import { COUNTRY_FLAG_EMOJI } from '../data/countries';

const NAV_ITEMS = [
  { to: '/tools', label: 'Tools' },
  { to: '/categories', label: 'Categories' },
  { to: '/#countries', label: 'Countries' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export function Header() {
  const { darkMode, toggleDarkMode, setSearchOpen, preferredCountry } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#DCE4EF]/90 dark:border-slate-800 bg-white/90 dark:bg-[#0B1220]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="shrink-0 focus:outline-none">
          <BrandLogo />
        </Link>

        <nav className="hidden md:flex items-center gap-1 lg:gap-2" aria-label="Main navigation">
          {NAV_ITEMS.map((item) =>
            item.to.startsWith('/#') ? (
              <Link
                key={item.label}
                to={item.to}
                className="px-3 py-2 rounded-xl text-sm font-semibold text-[#172033] dark:text-slate-200 hover:text-[#2563EB] dark:hover:text-[#22D3EE] hover:bg-[#F4F8FF] dark:hover:bg-[#1E293B] transition-colors"
              >
                {item.label}
              </Link>
            ) : (
              <NavLink
                key={item.label}
                to={item.to}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-xl text-sm font-semibold transition-colors ${
                    isActive
                      ? 'text-[#2563EB] dark:text-[#22D3EE] bg-[#F4F8FF] dark:bg-[#1E293B]'
                      : 'text-[#172033] dark:text-slate-200 hover:text-[#2563EB] dark:hover:text-[#22D3EE] hover:bg-[#F4F8FF] dark:hover:bg-[#1E293B]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            )
          )}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          {preferredCountry && (
            <Link
              to={`/country/${preferredCountry}`}
              title="View selected country tools"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-[#DCE4EF] dark:border-slate-700 bg-[#F4F8FF] dark:bg-[#1E293B] px-2.5 py-1.5 text-xs font-semibold text-[#172033] dark:text-slate-100 hover:border-[#06B6D4] transition-colors"
            >
              <span>{COUNTRY_FLAG_EMOJI[preferredCountry]}</span>
              <span className="uppercase">{preferredCountry === 'usa' ? 'US' : preferredCountry === 'uk' ? 'UK' : preferredCountry.slice(0, 2)}</span>
            </Link>
          )}

          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl border border-[#DCE4EF] dark:border-slate-700 bg-[#F4F8FF] dark:bg-[#1E293B] px-3 py-2 text-xs font-semibold text-[#64748B] dark:text-slate-300 hover:border-[#06B6D4] hover:text-[#172033] dark:hover:text-white transition-colors"
            aria-label="Open tool search"
          >
            <Search className="w-4 h-4 text-[#2563EB] dark:text-[#22D3EE]" />
            <span className="hidden lg:inline">Search tools</span>
            <kbd className="hidden lg:inline rounded bg-white dark:bg-[#0B1220] px-1.5 py-0.5 text-[10px] border border-[#DCE4EF] dark:border-slate-700">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={toggleDarkMode}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="p-2 rounded-xl border border-[#DCE4EF] dark:border-slate-700 bg-white dark:bg-[#1E293B] text-[#172033] dark:text-slate-200 hover:border-[#06B6D4] transition-colors"
          >
            {darkMode ? <Sun className="w-4 h-4 text-[#22D3EE]" /> : <Moon className="w-4 h-4 text-[#2563EB]" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle mobile menu"
            className="md:hidden p-2 rounded-xl border border-[#DCE4EF] dark:border-slate-700 bg-white dark:bg-[#1E293B] text-[#172033] dark:text-slate-200"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#DCE4EF] dark:border-slate-800 bg-white dark:bg-[#0B1220] px-4 py-4 space-y-1">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 rounded-xl text-sm font-semibold text-[#172033] dark:text-slate-100 hover:bg-[#F4F8FF] dark:hover:bg-[#1E293B]"
            >
              {item.label}
            </Link>
          ))}
          {preferredCountry && (
            <Link
              to={`/country/${preferredCountry}`}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 rounded-xl text-sm font-semibold text-[#2563EB] dark:text-[#22D3EE]"
            >
              {COUNTRY_FLAG_EMOJI[preferredCountry]} Preferred Country
            </Link>
          )}
        </div>
      )}
    </header>
  );
}
