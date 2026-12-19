import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, Search, SlidersHorizontal, X } from 'lucide-react';
import { SeoHead, buildBreadcrumbSchema } from '../components/SeoHead';
import { ToolCard } from '../components/ToolCard';
import { COUNTRIES, COUNTRY_FLAG_EMOJI, isCountrySlug, type CountrySlug } from '../data/countries';
import {
  PROGRAMMING_LANGUAGE_OPTIONS,
  TOOL_CATEGORIES,
  TOOL_TYPE_OPTIONS,
  filterTools,
  type ToolCategorySlug,
  type ToolSortOption,
  type ToolType,
} from '../data/tools';

export function ToolsDirectoryPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const query = searchParams.get('q') || '';
  const countryParam = searchParams.get('country') || 'all';
  const country: CountrySlug | 'all' = countryParam !== 'all' && isCountrySlug(countryParam) ? countryParam : 'all';
  const category = (searchParams.get('category') as ToolCategorySlug | 'all') || 'all';
  const language = searchParams.get('lang') || 'all';
  const toolType = (searchParams.get('type') as ToolType | 'all') || 'all';
  const sort = (searchParams.get('sort') as ToolSortOption) || 'relevant';

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'all' || (key === 'sort' && value === 'relevant')) {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next, { replace: true });
  };

  const clearAll = () => setSearchParams({}, { replace: true });

  const filtered = useMemo(
    () => filterTools({ query, country, category, language, toolType, sort }),
    [query, country, category, language, toolType, sort]
  );

  const activeFilters: { label: string; clear: () => void }[] = [];
  if (query) activeFilters.push({ label: `Search: "${query}"`, clear: () => updateParam('q', '') });
  if (country !== 'all') {
    const c = COUNTRIES.find((x) => x.slug === country);
    activeFilters.push({
      label: `Country: ${COUNTRY_FLAG_EMOJI[country]} ${c?.shortName || country}`,
      clear: () => updateParam('country', 'all'),
    });
  }
  if (category !== 'all') {
    const cat = TOOL_CATEGORIES.find((x) => x.slug === category);
    activeFilters.push({ label: `Category: ${cat?.name || category}`, clear: () => updateParam('category', 'all') });
  }
  if (language !== 'all') activeFilters.push({ label: `Language: ${language}`, clear: () => updateParam('lang', 'all') });
  if (toolType !== 'all') {
    const t = TOOL_TYPE_OPTIONS.find((x) => x.value === toolType);
    activeFilters.push({ label: `Type: ${t?.label || toolType}`, clear: () => updateParam('type', 'all') });
  }

  return (
    <>
      <SeoHead
        title="All Developer Tools – Search & Filter Directory | RajDevBox"
        description="Search and filter all 29 free browser-side developer tools by country, category, programming language, and tool type."
        path="/tools"
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Tools', path: '/tools' },
          ]),
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-6">
        <div className="space-y-2">
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#2563EB] dark:text-[#22D3EE]">
            Complete Directory
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1220] dark:text-white">
            Developer Tools Directory
          </h1>
          <p className="text-sm sm:text-base text-[#64748B] dark:text-slate-300 max-w-2xl">
            Combine search keywords, country, category, programming language, tool type, and sorting to find the exact utility you need.
          </p>
        </div>

        {/* Search + Mobile Filter Toggle */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#06B6D4] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => updateParam('q', e.target.value)}
              placeholder="Search developer tools, code formatters, validators and converters..."
              className="w-full rounded-2xl border border-[#DCE4EF] dark:border-slate-700 bg-white dark:bg-[#111827] pl-11 pr-10 py-3 text-sm text-[#172033] dark:text-white placeholder:text-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/50"
            />
            {query && (
              <button
                type="button"
                onClick={() => updateParam('q', '')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#64748B] hover:text-[#172033] dark:hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={() => setMobileFiltersOpen((v) => !v)}
            className="sm:hidden inline-flex items-center justify-center gap-2 rounded-2xl border border-[#DCE4EF] dark:border-slate-700 bg-white dark:bg-[#111827] px-4 py-3 text-sm font-semibold text-[#172033] dark:text-white"
          >
            <SlidersHorizontal className="w-4 h-4 text-[#2563EB] dark:text-[#22D3EE]" />
            Filters {activeFilters.length > 0 ? `(${activeFilters.length})` : ''}
          </button>
        </div>

        {/* Filter Controls */}
        <div
          className={`${
            mobileFiltersOpen ? 'grid' : 'hidden sm:grid'
          } grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 rounded-2xl border border-[#DCE4EF] dark:border-slate-800 bg-white dark:bg-[#111827] p-4`}
        >
          <label className="space-y-1 text-xs font-semibold text-[#64748B] dark:text-slate-400">
            <span>Country</span>
            <select
              value={country}
              onChange={(e) => updateParam('country', e.target.value)}
              className="w-full rounded-xl border border-[#DCE4EF] dark:border-slate-700 bg-[#F4F8FF] dark:bg-[#0B1220] px-3 py-2 text-xs font-semibold text-[#172033] dark:text-white"
            >
              <option value="all">All Countries</option>
              {COUNTRIES.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {COUNTRY_FLAG_EMOJI[c.slug]} {c.name}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-1 text-xs font-semibold text-[#64748B] dark:text-slate-400">
            <span>Category</span>
            <select
              value={category}
              onChange={(e) => updateParam('category', e.target.value)}
              className="w-full rounded-xl border border-[#DCE4EF] dark:border-slate-700 bg-[#F4F8FF] dark:bg-[#0B1220] px-3 py-2 text-xs font-semibold text-[#172033] dark:text-white"
            >
              <option value="all">All Categories</option>
              {TOOL_CATEGORIES.map((cat) => (
                <option key={cat.slug} value={cat.slug}>
                  {cat.name}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-1 text-xs font-semibold text-[#64748B] dark:text-slate-400">
            <span>Programming Language</span>
            <select
              value={language}
              onChange={(e) => updateParam('lang', e.target.value)}
              className="w-full rounded-xl border border-[#DCE4EF] dark:border-slate-700 bg-[#F4F8FF] dark:bg-[#0B1220] px-3 py-2 text-xs font-semibold text-[#172033] dark:text-white"
            >
              <option value="all">All Languages</option>
              {PROGRAMMING_LANGUAGE_OPTIONS.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-1 text-xs font-semibold text-[#64748B] dark:text-slate-400">
            <span>Tool Type</span>
            <select
              value={toolType}
              onChange={(e) => updateParam('type', e.target.value)}
              className="w-full rounded-xl border border-[#DCE4EF] dark:border-slate-700 bg-[#F4F8FF] dark:bg-[#0B1220] px-3 py-2 text-xs font-semibold text-[#172033] dark:text-white"
            >
              <option value="all">All Tools</option>
              {TOOL_TYPE_OPTIONS.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-1 text-xs font-semibold text-[#64748B] dark:text-slate-400">
            <span>Sort By</span>
            <select
              value={sort}
              onChange={(e) => updateParam('sort', e.target.value)}
              className="w-full rounded-xl border border-[#DCE4EF] dark:border-slate-700 bg-[#F4F8FF] dark:bg-[#0B1220] px-3 py-2 text-xs font-semibold text-[#172033] dark:text-white"
            >
              <option value="relevant">Most Relevant</option>
              <option value="recent">Recently Added</option>
              <option value="alpha">Alphabetical (A–Z)</option>
            </select>
          </label>
        </div>

        {/* Active Filter Summary */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#172033] dark:text-white">
              <Filter className="w-3.5 h-3.5 text-[#06B6D4]" />
              {filtered.length} {filtered.length === 1 ? 'tool' : 'tools'} found
            </span>
            {activeFilters.map((af) => (
              <button
                key={af.label}
                type="button"
                onClick={af.clear}
                className="inline-flex items-center gap-1 rounded-lg border border-[#DCE4EF] dark:border-slate-700 bg-white dark:bg-[#1E293B] px-2.5 py-1 font-semibold text-[#2563EB] dark:text-[#22D3EE] hover:border-rose-400 hover:text-rose-500 transition-colors"
              >
                {af.label}
                <X className="w-3 h-3" />
              </button>
            ))}
          </div>
          {activeFilters.length > 0 && (
            <button
              type="button"
              onClick={clearAll}
              className="text-xs font-semibold text-[#64748B] hover:text-[#2563EB] dark:hover:text-[#22D3EE] hover:underline"
            >
              Clear All Filters
            </button>
          )}
        </div>

        {/* Tool Results */}
        {filtered.length === 0 ? (
          <div className="rounded-[24px] border border-[#DCE4EF] dark:border-slate-800 bg-white dark:bg-[#111827] py-16 px-6 text-center space-y-3">
            <p className="text-lg font-bold text-[#0B1220] dark:text-white">No tools match your selected filters</p>
            <p className="text-sm text-[#64748B] max-w-md mx-auto">
              Try broadening your search keyword or clearing one of the active filters above.
            </p>
            <button
              type="button"
              onClick={clearAll}
              className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] px-4 py-2 text-xs font-bold text-white"
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {filtered.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
