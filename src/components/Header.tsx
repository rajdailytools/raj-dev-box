import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Moon, Search, Sun, X, Bookmark, ArrowRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useApp } from '../context/AppContext';
import { TOOL_CATEGORIES } from '../data/tools';

export function Header() {
  const { darkMode, toggleDarkMode, setSearchOpen, bookmarks } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { to: '/tools', label: 'Tools' },
    { to: '/categories', label: 'Categories' },
    { to: '/articles', label: 'Articles' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-40 h-[68px] bg-white/95 dark:bg-[#100B24]/95 backdrop-blur-md border-b border-violet-100 dark:border-violet-900/50 transition-colors">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Zone 1: Brand Lockup (Exact RajToolBox left position) */}
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] rounded-xl"
          aria-label="RajDevBox Home"
        >
          <BrandLogo size="md" />
        </Link>

        {/* Zone 2: Clean Desktop Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-[15px] font-semibold"
        >
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `whitespace-nowrap shrink-0 transition-colors hover:text-[#7C3AED] dark:hover:text-[#A78BFA] ${
                  isActive
                    ? 'text-[#7C3AED] dark:text-[#A78BFA]'
                    : 'text-[#1E1B4B]/80 dark:text-slate-300'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Exact RajToolBox Right Controls (Search, Theme Toggle, Mobile Hamburger) */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search developer tools and articles"
            title="Search (Ctrl+K)"
            className="w-11 h-11 rounded-2xl bg-white dark:bg-[#171133] border border-violet-200/80 dark:border-violet-800/70 text-[#7C3AED] dark:text-[#A78BFA] flex items-center justify-center shadow-sm hover:border-[#7C3AED] hover:bg-[#F5F3FF] dark:hover:bg-violet-950/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]"
          >
            <Search className="w-[18px] h-[18px]" />
          </button>

          <button
            type="button"
            onClick={toggleDarkMode}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            title={darkMode ? 'Light mode' : 'Dark mode'}
            className="w-11 h-11 rounded-2xl bg-white dark:bg-[#171133] border border-violet-200/80 dark:border-violet-800/70 text-[#7C3AED] dark:text-[#A78BFA] flex items-center justify-center shadow-sm hover:border-[#7C3AED] hover:bg-[#F5F3FF] dark:hover:bg-violet-950/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]"
          >
            {darkMode ? <Sun className="w-[18px] h-[18px]" /> : <Moon className="w-[18px] h-[18px]" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden w-11 h-11 rounded-2xl bg-white dark:bg-[#171133] border border-violet-200/80 dark:border-violet-800/70 text-[#1E1B4B] dark:text-white flex items-center justify-center shadow-sm hover:border-[#7C3AED] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white dark:bg-[#150F30] border-b border-violet-100 dark:border-violet-900/60 shadow-xl max-h-[calc(100vh-68px)] overflow-y-auto">
          <div className="px-4 py-5 space-y-6">
            <div className="grid grid-cols-2 gap-2">
              {navLinks.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-3 rounded-2xl bg-[#F5F3FF] dark:bg-[#1D1640] text-sm font-semibold text-[#1E1B4B] dark:text-white hover:text-[#7C3AED] dark:hover:text-[#A78BFA] transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              {bookmarks.length > 0 && (
                <Link
                  to="/tools?saved=true"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-3 rounded-2xl bg-violet-100/70 dark:bg-violet-950/80 text-sm font-semibold text-[#7C3AED] dark:text-[#A78BFA] flex items-center gap-2"
                >
                  <Bookmark className="w-4 h-4 fill-current" />
                  <span>Saved ({bookmarks.length})</span>
                </Link>
              )}
            </div>

            <div>
              <p className="text-xs font-bold tracking-wider uppercase text-[#7C3AED] dark:text-[#A78BFA] mb-3 px-1">
                Tool Categories
              </p>
              <div className="space-y-1">
                {TOOL_CATEGORIES.map((cat) => (
                  <Link
                    key={cat.slug}
                    to={`/category/${cat.slug}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-[#F5F3FF] dark:hover:bg-violet-950/50 transition-colors"
                  >
                    <span>{cat.name}</span>
                    <ArrowRight className="w-4 h-4 text-[#7C3AED] dark:text-[#A78BFA]" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
