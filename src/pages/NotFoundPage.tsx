import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Home, Search } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { TOOLS } from '../data/tools';
import { useApp } from '../context/AppContext';

export function NotFoundPage() {
  const { setSearchOpen } = useApp();

  return (
    <>
      <SeoHead
        title="404 Page Not Found | RajDevBox"
        description="The requested page could not be found on RajDevBox. Browse our 18 free client-side developer tools instead."
        path="/404"
        noindex
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center">
        <p className="text-xs font-extrabold tracking-widest uppercase text-[#7C3AED] dark:text-[#A78BFA]">
          Error 404
        </p>
        <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold text-[#1E1B4B] dark:text-white">
          Page Not Found
        </h1>
        <p className="mt-4 text-base text-slate-600 dark:text-slate-300 max-w-xl mx-auto leading-relaxed">
          The URL you requested doesn&rsquo;t exist on RajDevBox. Try searching our 18 developer
          tools or jump straight to a popular utility below.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-sm font-semibold shadow-md shadow-violet-600/20"
          >
            <Home className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-white dark:bg-[#171133] border border-violet-200 dark:border-violet-800 text-[#1E1B4B] dark:text-white text-sm font-semibold"
          >
            <Search className="w-4 h-4 text-[#7C3AED]" />
            <span>Search Tools</span>
          </button>
        </div>

        <div className="mt-12 rounded-[24px] bg-white dark:bg-[#171133] border border-violet-100 dark:border-violet-900/50 p-6 text-left">
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#7C3AED] dark:text-[#A78BFA] mb-4">
            Popular Developer Tools
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {TOOLS.slice(0, 6).map((t) => (
              <Link
                key={t.slug}
                to={`/${t.slug}`}
                className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#F5F3FF]/70 dark:bg-[#100B24] text-sm font-semibold text-[#1E1B4B] dark:text-slate-200 hover:text-[#7C3AED] dark:hover:text-[#A78BFA] transition-colors"
              >
                <span>{t.name}</span>
                <ArrowLeft className="w-4 h-4 rotate-180 text-[#7C3AED]" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
