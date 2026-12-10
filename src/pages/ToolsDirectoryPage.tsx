import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Bookmark, ChevronRight, Search, X } from 'lucide-react';
import { TOOL_CATEGORIES, TOOLS, ToolCategorySlug } from '../data/tools';
import { ToolCard } from '../components/ToolCard';
import { SeoHead, buildBreadcrumbSchema } from '../components/SeoHead';
import { useApp } from '../context/AppContext';

export function ToolsDirectoryPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const initialSaved = searchParams.get('saved') === 'true';

  const [query, setQuery] = useState(initialQuery);
  const [activeCategory, setActiveCategory] = useState<'all' | 'saved' | ToolCategorySlug>(
    initialSaved ? 'saved' : 'all'
  );
  const { bookmarks } = useApp();

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TOOLS.filter((tool) => {
      if (activeCategory === 'saved' && !bookmarks.includes(tool.slug)) return false;
      if (activeCategory !== 'all' && activeCategory !== 'saved' && tool.category !== activeCategory)
        return false;
      if (!q) return true;
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        tool.categoryLabel.toLowerCase().includes(q) ||
        tool.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [query, activeCategory, bookmarks]);

  const schemas = useMemo(
    () => [
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'All Tools', path: '/tools' },
      ]),
    ],
    []
  );

  return (
    <>
      <SeoHead
        title="All 18 Free Online Developer Tools | RajDevBox"
        description="Browse all 18 client-side developer tools on RajDevBox: JSON Formatter, Validator, HTML/CSS/JS Formatters & Minifiers, Base64, URL, UUID, Regex, Timestamp, SHA Hash & Color Converter."
        path="/tools"
        schemas={schemas}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400 mb-6">
          <Link to="/" className="hover:text-[#7C3AED] dark:hover:text-[#A78BFA]">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#1E1B4B] dark:text-white font-semibold">All Tools</span>
        </nav>

        <div className="max-w-3xl">
          <p className="text-xs font-extrabold tracking-wider uppercase text-[#7C3AED] dark:text-[#A78BFA]">
            Complete Developer Suite
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#1E1B4B] dark:text-white">
            All 18 Free Developer Tools
          </h1>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Every utility runs locally in your browser with real parsers, instant feedback, and
            zero server uploads.
          </p>
        </div>

        {/* Search & Category Filter Bar */}
        <div className="mt-8 space-y-4">
          <div className="relative max-w-xl">
            <Search className="w-5 h-5 text-[#7C3AED] dark:text-[#A78BFA] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                if (e.target.value) {
                  setSearchParams({ q: e.target.value }, { replace: true });
                } else {
                  setSearchParams({}, { replace: true });
                }
              }}
              placeholder="Filter tools by name, language, or task..."
              aria-label="Filter developer tools"
              className="w-full pl-12 pr-10 py-3.5 rounded-2xl bg-white dark:bg-[#171133] border border-violet-200 dark:border-violet-800/70 text-sm text-[#1E1B4B] dark:text-white placeholder:text-slate-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/40 focus:border-[#7C3AED]"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSearchParams({}, { replace: true });
                }}
                aria-label="Clear filter"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-[#1E1B4B] dark:hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap ${
                activeCategory === 'all'
                  ? 'bg-[#7C3AED] text-white shadow-sm'
                  : 'bg-white dark:bg-[#171133] text-slate-600 dark:text-slate-300 border border-violet-100 dark:border-violet-900/60 hover:border-[#7C3AED]'
              }`}
            >
              All Tools ({TOOLS.length})
            </button>

            {bookmarks.length > 0 && (
              <button
                type="button"
                onClick={() => setActiveCategory('saved')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap ${
                  activeCategory === 'saved'
                    ? 'bg-[#7C3AED] text-white shadow-sm'
                    : 'bg-white dark:bg-[#171133] text-slate-600 dark:text-slate-300 border border-violet-100 dark:border-violet-900/60 hover:border-[#7C3AED]'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5 fill-current" />
                <span>Saved ({bookmarks.length})</span>
              </button>
            )}

            {TOOL_CATEGORIES.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setActiveCategory(cat.slug)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap ${
                  activeCategory === cat.slug
                    ? 'bg-[#7C3AED] text-white shadow-sm'
                    : 'bg-white dark:bg-[#171133] text-slate-600 dark:text-slate-300 border border-violet-100 dark:border-violet-900/60 hover:border-[#7C3AED]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Results Grid */}
        <div className="mt-8">
          {filteredTools.length === 0 ? (
            <div className="rounded-[24px] bg-white dark:bg-[#171133] border border-violet-100 dark:border-violet-900/50 p-10 text-center">
              <p className="text-base font-bold text-[#1E1B4B] dark:text-white">
                No tools matched your filter
              </p>
              <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
                Clear the search box or switch back to All Tools to browse all 18 utilities.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setActiveCategory('all');
                  setSearchParams({}, { replace: true });
                }}
                className="mt-5 px-5 py-2.5 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-sm font-semibold transition-colors"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTools.map((tool) => (
                <ToolCard key={tool.slug} tool={tool} />
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
