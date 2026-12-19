import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Code2, Lock, Search, Sparkles, X, Zap } from 'lucide-react';
import {
  ASSETS,
  SeoHead,
  buildFaqSchema,
  buildOrganizationSchema,
  buildWebSiteSchema,
} from '../components/SeoHead';
import { CountryGrid } from '../components/CountryGrid';
import { ToolCard, ToolIcon } from '../components/ToolCard';
import { FaqAccordion } from '../components/FaqAccordion';
import { ResilientImage } from '../components/ResilientImage';
import {
  PUBLISHED_TOOLS,
  TOOL_CATEGORIES,
  filterTools,
  getToolsByCategory,
  type ToolDefinition,
} from '../data/tools';

const HOME_FAQS = [
  {
    question: 'Are all developer tools on RajDevBox free to use?',
    answer:
      'Yes. All 29 developer tools on RajDevBox are completely free with no accounts, sign-ups, or usage paywalls.',
  },
  {
    question: 'Does RajDevBox upload my code, JSON, or JWT tokens to a server?',
    answer:
      'No. Every formatter, validator, minifier, encoder, decoder, diff checker, converter, and hash generator executes strictly inside your browser memory.',
  },
  {
    question: 'How does the country selector work?',
    answer:
      'Select any of our 10 supported developer regions (India, USA, UK, Canada, Australia, Germany, France, UAE, Singapore, or Japan) to view localized timezone, date/number formatting context, and curated tool discovery. Saving your preference via "Remember My Country" stores it locally in your browser only.',
  },
  {
    question: 'Where can I find detailed programming tutorials and guides?',
    answer:
      'RajDevBox.online is a strictly tools-only platform for fast utility access. Long-form tutorials and developer guides are organized separately under RajDevBox.info.',
  },
];

function ToolSection({
  id,
  eyebrow,
  title,
  subtitle,
  tools,
  viewAllTo,
}: {
  id?: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  tools: ToolDefinition[];
  viewAllTo?: string;
}) {
  if (tools.length === 0) return null;
  return (
    <section id={id} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#2563EB] dark:text-[#22D3EE] mb-1.5">
            {eyebrow}
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1220] dark:text-white">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-1.5 text-sm text-[#64748B] dark:text-slate-300 max-w-2xl">
              {subtitle}
            </p>
          )}
        </div>
        {viewAllTo && (
          <Link
            to={viewAllTo}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] dark:text-[#22D3EE] hover:underline shrink-0"
          >
            View all
            <ArrowRight className="w-4 h-4" />
          </Link>
        )}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {tools.map((tool) => (
          <ToolCard key={tool.slug} tool={tool} />
        ))}
      </div>
    </section>
  );
}

export function HomePage() {
  const [query, setQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const navigate = useNavigate();

  const suggestions = useMemo(() => {
    if (!query.trim()) return [];
    return filterTools({ query, sort: 'relevant' }).slice(0, 7);
  }, [query]);

  const featuredTools = PUBLISHED_TOOLS.filter((t) => t.featured).slice(0, 6);
  const popularTools = PUBLISHED_TOOLS.filter((t) => t.popular).slice(0, 6);
  const recentTools = [...PUBLISHED_TOOLS]
    .filter((t) => t.latest)
    .sort((a, b) => b.dateAdded.localeCompare(a.dateAdded))
    .slice(0, 6);

  const formatTools = getToolsByCategory('code-formatters').slice(0, 6);
  const validationTools = getToolsByCategory('code-validators').slice(0, 6);
  const encodingTools = getToolsByCategory('encoding-decoding').slice(0, 6);
  const webDevTools = PUBLISHED_TOOLS.filter((t) =>
    ['html-minifier', 'css-minifier', 'javascript-minifier', 'color-code-converter', 'code-minifier', 'json-minifier'].includes(t.slug)
  );
  const dataConversionTools = getToolsByCategory('data-conversion').slice(0, 6);
  const textTools = getToolsByCategory('text-utilities').slice(0, 6);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(query.trim() ? `/tools?q=${encodeURIComponent(query.trim())}` : '/tools');
  };

  return (
    <>
      <SeoHead
        title="RajDevBox – Free Online Developer Tools for Every Programmer"
        description="Format, validate, convert, encode, decode and optimize code with 29 free, fast, client-side online developer tools across 10 developer regions."
        path="/"
        schemas={[buildOrganizationSchema(), buildWebSiteSchema(), buildFaqSchema(HOME_FAQS)]}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[#DCE4EF] dark:border-slate-800 bg-white dark:bg-[#0B1220]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#2563EB] dark:text-[#22D3EE]">
                <Sparkles className="w-4 h-4" />
                RajToolBox Network · 29 Browser-Side Utilities
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-[#0B1220] dark:text-white leading-[1.08]">
                Free Online Developer Tools
              </h1>

              <p className="text-base sm:text-lg text-[#64748B] dark:text-slate-300 leading-relaxed max-w-2xl">
                Code Smarter. Build Faster. Format, validate, convert, encode, decode, diff, and minify code locally in your browser with zero server uploads.
              </p>

              {/* Global Search Input with Autocomplete */}
              <div className="relative max-w-2xl">
                <form onSubmit={handleSubmit} className="relative flex items-center">
                  <Search className="w-5 h-5 text-[#06B6D4] absolute left-4 pointer-events-none" />
                  <input
                    type="text"
                    value={query}
                    onFocus={() => setSearchFocused(true)}
                    onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search developer tools, code formatters, validators and converters..."
                    className="w-full rounded-2xl border border-[#DCE4EF] dark:border-slate-700 bg-[#F4F8FF] dark:bg-[#111827] pl-12 pr-24 py-4 text-sm sm:text-[15px] text-[#172033] dark:text-white placeholder:text-[#64748B] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/50 focus:border-[#06B6D4]"
                    aria-label="Search developer tools"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery('')}
                      aria-label="Clear search query"
                      className="absolute right-[86px] p-1.5 text-[#64748B] hover:text-[#172033] dark:hover:text-white"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                  <button
                    type="submit"
                    className="absolute right-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#8B5CF6] hover:from-[#1D4ED8] hover:to-[#7C3AED] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition-all"
                  >
                    Search
                  </button>
                </form>

                {searchFocused && query.trim() && (
                  <div className="absolute left-0 right-0 mt-2 rounded-2xl border border-[#DCE4EF] dark:border-slate-700 bg-white dark:bg-[#111827] shadow-xl z-30 overflow-hidden">
                    {suggestions.length === 0 ? (
                      <div className="px-4 py-6 text-center text-xs text-[#64748B]">
                        No tools matched “{query}”. Try JSON, XML, SQL, JWT, CSV, or Diff.
                      </div>
                    ) : (
                      <ul className="divide-y divide-[#DCE4EF]/60 dark:divide-slate-800/60">
                        {suggestions.map((tool) => (
                          <li key={tool.slug}>
                            <Link
                              to={`/${tool.slug}`}
                              className="flex items-center gap-3 px-4 py-3 hover:bg-[#F4F8FF] dark:hover:bg-[#1E293B] transition-colors"
                            >
                              <div className="w-8 h-8 rounded-lg bg-[#0B1220] text-[#22D3EE] flex items-center justify-center shrink-0">
                                <ToolIcon name={tool.iconName} className="w-4 h-4" />
                              </div>
                              <div className="min-w-0 flex-1">
                                <p className="text-sm font-bold text-[#172033] dark:text-white truncate">
                                  {tool.name}
                                </p>
                                <p className="text-[11px] text-[#64748B] truncate">
                                  {tool.categoryLabel} · {tool.languages.slice(0, 3).join(', ')}
                                </p>
                              </div>
                              <ArrowRight className="w-4 h-4 text-[#64748B] shrink-0" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/tools"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0B1220] dark:bg-[#2563EB] hover:bg-[#1E293B] dark:hover:bg-[#1D4ED8] px-5 py-3 text-sm font-semibold text-white transition-colors"
                >
                  Browse All {PUBLISHED_TOOLS.length} Tools
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/categories"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#DCE4EF] dark:border-slate-700 bg-white dark:bg-[#111827] hover:border-[#06B6D4] px-5 py-3 text-sm font-semibold text-[#172033] dark:text-slate-100 transition-colors"
                >
                  View {TOOL_CATEGORIES.length} Categories
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-[24px] overflow-hidden border border-[#DCE4EF] dark:border-slate-800 shadow-2xl shadow-[#0B1220]/15 aspect-video bg-[#0B1220]">
                <ResilientImage
                  src={ASSETS.heroWorkspace}
                  alt="RajDevBox midnight navy developer workstation illustration"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* International 10-Country Selector */}
      <section id="countries" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-6">
        <div className="mb-6">
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#2563EB] dark:text-[#22D3EE] mb-1.5">
            International Platform
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1220] dark:text-white">
            Explore Developer Tools by Country
          </h2>
          <p className="mt-1.5 text-sm text-[#64748B] dark:text-slate-300 max-w-2xl">
            Choose your country to discover useful programming and developer utilities.
          </p>
        </div>
        <CountryGrid />
      </section>

      <ToolSection
        eyebrow="Handpicked"
        title="Featured Developer Tools"
        subtitle="Fast, privacy-first utilities relied on daily by full-stack and backend engineers."
        tools={featuredTools}
        viewAllTo="/tools"
      />

      {/* Browse by Category */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#2563EB] dark:text-[#22D3EE] mb-1.5">
              Organized Discovery
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1220] dark:text-white">
              Browse by Category
            </h2>
          </div>
          <Link to="/categories" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] dark:text-[#22D3EE] hover:underline">
            All categories
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {TOOL_CATEGORIES.map((cat) => {
            const count = getToolsByCategory(cat.slug).length;
            return (
              <Link
                key={cat.slug}
                to={`/category/${cat.slug}`}
                className="group rounded-2xl border border-[#DCE4EF] dark:border-slate-800 bg-white dark:bg-[#111827] p-5 hover:border-[#06B6D4] hover:-translate-y-0.5 transition-all"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#2563EB] dark:text-[#22D3EE]">
                    {cat.shortLabel}
                  </span>
                  <span className="text-xs font-mono text-[#64748B]">{count} tools</span>
                </div>
                <h3 className="text-base font-bold text-[#172033] dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-[#22D3EE] transition-colors">
                  {cat.name}
                </h3>
                <p className="mt-1.5 text-xs text-[#64748B] dark:text-slate-400 line-clamp-2">
                  {cat.description}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      <ToolSection
        eyebrow="Beautify"
        title="Code Formatting Tools"
        subtitle="Prettier-powered HTML/CSS/JS formatting alongside JSON, XML, and SQL beautifiers."
        tools={formatTools}
        viewAllTo="/category/code-formatters"
      />

      <ToolSection
        eyebrow="Verify"
        title="Code Validation Tools"
        subtitle="Catch JSON, XML, JWT, and regular expression errors before pushing to production."
        tools={validationTools}
        viewAllTo="/category/code-validators"
      />

      <ToolSection
        eyebrow="Transform"
        title="Encoding & Decoding Tools"
        subtitle="UTF-8 accurate Base64, URL encoding, HTML entities, and local JWT inspection."
        tools={encodingTools}
        viewAllTo="/category/encoding-decoding"
      />

      <ToolSection
        eyebrow="Optimize"
        title="Web Development & Minification"
        subtitle="Compress production HTML, CSS, JavaScript, JSON, and inspect accessible colors."
        tools={webDevTools}
        viewAllTo="/category/code-minifiers"
      />

      <ToolSection
        eyebrow="Convert"
        title="Data Conversion Tools"
        subtitle="Move cleanly between CSV, JSON, Unix epoch timestamps, and color models."
        tools={dataConversionTools}
        viewAllTo="/category/data-conversion"
      />

      <ToolSection
        eyebrow="Analyze & Refactor"
        title="Text & String Utilities"
        subtitle="Line diffs, UTF-8 byte counters, code identifier case conversion, and placeholder copy."
        tools={textTools}
        viewAllTo="/category/text-utilities"
      />

      <ToolSection
        eyebrow="Most Used"
        title="Popular Tools"
        tools={popularTools}
        viewAllTo="/tools?sort=relevant"
      />

      {recentTools.length > 0 && (
        <ToolSection
          eyebrow="Fresh Additions"
          title="Recently Added Tools"
          subtitle="Newly launched developer utilities expanding the RajDevBox toolkit."
          tools={recentTools}
          viewAllTo="/tools?sort=recent"
        />
      )}

      {/* Privacy & Workflow Visual Band */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-[24px] overflow-hidden border border-[#DCE4EF] dark:border-slate-800 bg-white dark:bg-[#111827]">
            <div className="aspect-video bg-[#0B1220]">
              <ResilientImage src={ASSETS.devWorkflow} alt="Client-side code pipeline illustration" />
            </div>
            <div className="p-6 space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#06B6D4]">
                <Zap className="w-4 h-4" /> Instant Execution
              </div>
              <h3 className="text-xl font-bold text-[#0B1220] dark:text-white">Zero Install, Zero Latency</h3>
              <p className="text-sm text-[#64748B] dark:text-slate-300 leading-relaxed">
                Open any utility directly in your browser using bundled Prettier, Terser, DOMParser, and Web Crypto engines with no backend round trips.
              </p>
            </div>
          </div>
          <div className="rounded-[24px] overflow-hidden border border-[#DCE4EF] dark:border-slate-800 bg-white dark:bg-[#111827]">
            <div className="aspect-video bg-[#0B1220]">
              <ResilientImage src={ASSETS.browserPrivacy} alt="Browser privacy and local processing shield" />
            </div>
            <div className="p-6 space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8B5CF6]">
                <Lock className="w-4 h-4" /> Local-Only Privacy
              </div>
              <h3 className="text-xl font-bold text-[#0B1220] dark:text-white">Your Code Never Leaves Your Device</h3>
              <p className="text-sm text-[#64748B] dark:text-slate-300 leading-relaxed">
                Decode JWTs, format private API responses, and compare configuration diffs strictly inside browser memory.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-8">
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#2563EB] dark:text-[#22D3EE] mb-1.5">
            Answers
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1220] dark:text-white">
            Frequently Asked Questions
          </h2>
        </div>
        <FaqAccordion items={HOME_FAQS} />
        <div className="mt-8 text-center">
          <Link
            to="/tools"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] dark:text-[#22D3EE] hover:underline"
          >
            <Code2 className="w-4 h-4" />
            Explore all {PUBLISHED_TOOLS.length} developer tools
          </Link>
        </div>
      </section>
    </>
  );
}
