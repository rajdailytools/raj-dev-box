import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Bookmark,
  CheckCircle2,
  Cpu,
  Layers,
  Lock,
  Search,
  ShieldCheck,
  Smartphone,
  Zap,
} from 'lucide-react';
import { TOOL_CATEGORIES, TOOLS, getToolsByCategory } from '../data/tools';
import { ARTICLES } from '../data/articles';
import { ToolCard, ToolIcon } from '../components/ToolCard';
import { FaqAccordion } from '../components/FaqAccordion';
import { ResilientImage } from '../components/ResilientImage';
import {
  ASSETS,
  SeoHead,
  buildFaqSchema,
  buildOrganizationSchema,
  buildWebSiteSchema,
} from '../components/SeoHead';
import { useApp } from '../context/AppContext';

const HOME_FAQS = [
  {
    question: 'Are all developer tools on RajDevBox completely free to use?',
    answer:
      'Yes. All 18 developer tools on RajDevBox are 100% free with no account registration, no usage caps, and no hidden paywalls.',
  },
  {
    question: 'Does RajDevBox send my source code or JSON data to any server?',
    answer:
      'No. Every formatter, validator, minifier, encoder, decoder, UUID generator, regex tester, and SHA hash generator executes strictly inside your browser using native Web APIs, Prettier, and Terser.',
  },
  {
    question: 'Which formatting and minification engines power RajDevBox?',
    answer:
      'RajDevBox runs genuine browser builds of Prettier for HTML, CSS, and JavaScript formatting, Terser for ES6+ JavaScript minification, native Web Crypto API for SHA-256/384/512 hashing and UUID v4 generation, and strict RFC 8259 JSON parsing.',
  },
  {
    question: 'Can I bookmark my most-used developer utilities?',
    answer:
      'Yes. Click the bookmark icon on any tool card to save it locally in your browser. Your saved tools appear immediately on the homepage and in the All Tools directory.',
  },
  {
    question: 'Who built RajDevBox and what is the RajToolBox Network?',
    answer:
      'RajDevBox was founded by Raj Singh Sengar as the dedicated programming and web development utilities platform within the RajToolBox Network.',
  },
];

export function HomePage() {
  const [heroQuery, setHeroQuery] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const { bookmarks } = useApp();

  const searchResults = useMemo(() => {
    const q = heroQuery.trim().toLowerCase();
    if (!q) return [];
    return TOOLS.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.categoryLabel.toLowerCase().includes(q) ||
        t.keywords.some((k) => k.toLowerCase().includes(q))
    );
  }, [heroQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchResults.length === 1) {
      navigate(`/${searchResults[0].slug}`);
    } else if (heroQuery.trim()) {
      navigate(`/tools?q=${encodeURIComponent(heroQuery.trim())}`);
    } else {
      navigate('/tools');
    }
  };

  const savedTools = useMemo(
    () => TOOLS.filter((t) => bookmarks.includes(t.slug)),
    [bookmarks]
  );
  const featuredTools = useMemo(() => TOOLS.filter((t) => t.featured), []);
  const popularTools = useMemo(() => TOOLS.filter((t) => t.popular), []);
  const formattingTools = useMemo(() => getToolsByCategory('code-formatters'), []);
  const minificationTools = useMemo(() => getToolsByCategory('code-minifiers'), []);
  const encodingTools = useMemo(() => getToolsByCategory('encoding-decoding'), []);
  const utilityTools = useMemo(
    () =>
      TOOLS.filter(
        (t) =>
          t.category === 'developer-utilities' ||
          t.category === 'code-validators' ||
          t.category === 'testing-tools' ||
          t.category === 'color-design-utilities'
      ),
    []
  );
  const latestTools = useMemo(() => TOOLS.filter((t) => t.latest), []);
  const featuredArticles = useMemo(() => ARTICLES.slice(0, 6), []);

  const schemas = useMemo(
    () => [
      buildWebSiteSchema(),
      buildOrganizationSchema(),
      buildFaqSchema(HOME_FAQS),
    ],
    []
  );

  return (
    <>
      <SeoHead
        title="RajDevBox – Free Online Developer Tools for Every Programmer"
        description="Format, validate, encode, decode and optimize your code with 18+ free, fast, client-side online developer tools on RajDevBox. Part of the RajToolBox Network."
        path="/"
        schemas={schemas}
      />

      {/* =====================================================================
          HERO SECTION — EXACT RAJTOOLBOX CENTERED ARCHITECTURE + HERO VISUAL
         ===================================================================== */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#F5F3FF]/70 to-[#F5F3FF] dark:from-[#150F30] dark:via-[#100B24] dark:to-[#100B24] pt-12 pb-16 sm:pt-16 sm:pb-20 border-b border-violet-100/80 dark:border-violet-900/40">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Exact RajToolBox Eyebrow */}
          <p className="text-xs sm:text-[13px] font-extrabold tracking-[0.14em] uppercase text-[#7C3AED] dark:text-[#A78BFA]">
            CLIENT-SIDE DEVELOPER UTILITIES
          </p>

          {/* Exact Prompt H1 with RajToolBox two-tone gradient split */}
          <h1 className="mt-4 text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight text-[#1E1B4B] dark:text-white leading-[1.12] max-w-4xl mx-auto">
            Free Online Developer Tools{' '}
            <span className="bg-gradient-to-r from-[#7C3AED] via-[#8B5CF6] to-[#06B6D4] bg-clip-text text-transparent">
              for Every Programmer
            </span>
          </h1>

          {/* Exact Prompt Subtitle */}
          <p className="mt-5 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Format, validate, encode, decode and optimize your code with powerful online developer
            utilities. All running privately in your browser.
          </p>

          {/* Exact RajToolBox Centered Pill Search Bar */}
          <div className="relative mt-8 max-w-xl mx-auto">
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center rounded-full bg-white dark:bg-[#171133] border border-violet-200/90 dark:border-violet-800/80 p-1.5 pl-5 shadow-lg shadow-violet-600/8 focus-within:ring-2 focus-within:ring-[#7C3AED]/40 focus-within:border-[#7C3AED] transition-all"
            >
              <Search className="w-5 h-5 text-[#7C3AED] dark:text-[#A78BFA] shrink-0" />
              <input
                type="search"
                value={heroQuery}
                onChange={(e) => {
                  setHeroQuery(e.target.value);
                  setDropdownOpen(true);
                }}
                onFocus={() => setDropdownOpen(true)}
                onBlur={() => setTimeout(() => setDropdownOpen(false), 180)}
                placeholder="Search 18+ free developer tools..."
                aria-label="Search developer tools"
                className="w-full bg-transparent px-3 py-2.5 text-sm sm:text-[15px] text-[#1E1B4B] dark:text-white placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="submit"
                className="px-6 py-2.5 rounded-full bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-sm font-semibold shadow-md shadow-violet-600/20 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Search
              </button>
            </form>

            {/* Instant Client-Side Search Results Dropdown */}
            {dropdownOpen && heroQuery.trim().length > 0 && (
              <div className="absolute left-0 right-0 mt-2 rounded-[22px] bg-white dark:bg-[#171133] border border-violet-200 dark:border-violet-800 shadow-2xl overflow-hidden text-left z-30">
                {searchResults.length === 0 ? (
                  <p className="px-5 py-4 text-sm text-slate-500 dark:text-slate-400">
                    No matching developer tools for &ldquo;{heroQuery}&rdquo;.
                  </p>
                ) : (
                  <ul className="divide-y divide-violet-100/80 dark:divide-violet-900/50 max-h-72 overflow-y-auto">
                    {searchResults.slice(0, 6).map((tool) => (
                      <li key={tool.slug}>
                        <Link
                          to={`/${tool.slug}`}
                          className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-[#F5F3FF] dark:hover:bg-violet-950/60 transition-colors"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="w-9 h-9 rounded-xl bg-[#F5F3FF] dark:bg-violet-950 text-[#7C3AED] dark:text-[#A78BFA] flex items-center justify-center shrink-0">
                              <ToolIcon name={tool.iconName} className="w-4 h-4" />
                            </span>
                            <div className="min-w-0">
                              <p className="text-sm font-bold text-[#1E1B4B] dark:text-white truncate">
                                {tool.name}
                              </p>
                              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                                {tool.description}
                              </p>
                            </div>
                          </div>
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#7C3AED] dark:text-[#A78BFA] shrink-0">
                            {tool.categoryLabel}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          {/* Exact RajToolBox CTA Buttons */}
          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              to="/tools"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-[15px] font-semibold shadow-lg shadow-violet-600/25 transition-all whitespace-nowrap"
            >
              <span>Explore All Tools ({TOOLS.length})</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#popular-tools"
              className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-2xl bg-white dark:bg-[#171133] border border-violet-200 dark:border-violet-800 text-[#1E1B4B] dark:text-white hover:border-[#7C3AED] text-[15px] font-semibold shadow-sm transition-all whitespace-nowrap"
            >
              Popular Tools
            </a>
          </div>

          {/* Exact RajToolBox Trust Strip (2x2 on mobile, 4-col on desktop) */}
          <div className="mt-10 pt-8 border-t border-violet-200/70 dark:border-violet-900/60 max-w-3xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
            <div className="flex items-center justify-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
              <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>100% In-Browser</span>
            </div>
            <div className="flex items-center justify-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
              <Zap className="w-4 h-4 text-amber-500 shrink-0" />
              <span>Zero Waiting Time</span>
            </div>
            <div className="flex items-center justify-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
              <Smartphone className="w-4 h-4 text-[#7C3AED] dark:text-[#A78BFA] shrink-0" />
              <span>Mobile Optimized</span>
            </div>
            <div className="flex items-center justify-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
              <Layers className="w-4 h-4 text-[#06B6D4] shrink-0" />
              <span>{TOOL_CATEGORIES.length} Categories</span>
            </div>
          </div>

          {/* MANDATORY HOMEPAGE HERO VISUAL */}
          <div className="mt-10 max-w-4xl mx-auto">
            <div className="rounded-[26px] overflow-hidden border border-violet-200/80 dark:border-violet-800/70 shadow-2xl shadow-violet-900/15 bg-[#100B24] aspect-video">
              <ResilientImage
                src={ASSETS.heroWorkspace}
                alt="Modern developer workspace with floating JSON and JavaScript code editor panels, command terminal interface, and purple-cyan lighting for RajDevBox"
                loading="eager"
                className="w-full h-full object-cover"
                aspectClassName="aspect-video"
                fallbackTitle="RajDevBox Developer Workspace"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-20 pt-12 sm:pt-16">
        {/* Saved Bookmarks Strip (only shown if user has bookmarked tools) */}
        {savedTools.length > 0 && (
          <section aria-labelledby="saved-tools-heading">
            <div className="flex items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-2.5">
                <Bookmark className="w-5 h-5 text-[#7C3AED] dark:text-[#A78BFA] fill-current" />
                <h2
                  id="saved-tools-heading"
                  className="text-2xl font-extrabold text-[#1E1B4B] dark:text-white"
                >
                  Your Bookmarked Tools
                </h2>
              </div>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Saved locally in browser
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {savedTools.map((tool) => (
                <ToolCard key={tool.slug} tool={tool} />
              ))}
            </div>
          </section>
        )}

        {/* Browse by Category Strip */}
        <section aria-labelledby="categories-strip-heading">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-extrabold tracking-wider uppercase text-[#7C3AED] dark:text-[#A78BFA]">
                Browse Categories
              </p>
              <h2
                id="categories-strip-heading"
                className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#1E1B4B] dark:text-white"
              >
                Developer Utility Categories
              </h2>
            </div>
            <Link
              to="/categories"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7C3AED] dark:text-[#A78BFA] hover:underline whitespace-nowrap"
            >
              <span>View All Categories</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TOOL_CATEGORIES.map((cat) => {
              const count = getToolsByCategory(cat.slug).length;
              return (
                <Link
                  key={cat.slug}
                  to={`/category/${cat.slug}`}
                  className="group rounded-[22px] bg-white dark:bg-[#171133] border border-violet-100 dark:border-violet-900/50 p-5 shadow-sm hover:shadow-lg hover:border-[#7C3AED]/60 hover:-translate-y-0.5 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold tracking-wider uppercase text-[#7C3AED] dark:text-[#A78BFA]">
                        {cat.shortLabel}
                      </span>
                      <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 tabular-nums">
                        {count} {count === 1 ? 'tool' : 'tools'}
                      </span>
                    </div>
                    <h3 className="mt-2 text-base font-bold text-[#1E1B4B] dark:text-white group-hover:text-[#7C3AED] dark:group-hover:text-[#A78BFA] transition-colors">
                      {cat.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400 line-clamp-2">
                      {cat.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* 1. Featured Developer Tools */}
        <section id="featured-tools" aria-labelledby="featured-heading">
          <SectionHeader
            eyebrow="Editor's Selection"
            title="Featured Developer Tools"
            subtitle="High-precision formatting, validation, minification, and cryptographic utilities ready in one click."
            actionTo="/tools"
            actionLabel="All 18 Tools"
            id="featured-heading"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </section>

        {/* 2. Popular Tools */}
        <section id="popular-tools" aria-labelledby="popular-heading">
          <SectionHeader
            eyebrow="Most Used"
            title="Popular Developer Tools"
            subtitle="Everyday utilities trusted for inspecting JSON APIs, testing regexes, encoding payloads, and hashing."
            actionTo="/tools"
            actionLabel="Browse Directory"
            id="popular-heading"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </section>

        {/* 3. Code Formatting Tools */}
        <section aria-labelledby="formatting-heading">
          <SectionHeader
            eyebrow="Code Formatters"
            title="Code Formatting Tools"
            subtitle="Beautify JSON, HTML, CSS, and JavaScript locally using Prettier and strict native parsers."
            actionTo="/category/code-formatters"
            actionLabel="Category View"
            id="formatting-heading"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {formattingTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </section>

        {/* 4. Minification Tools */}
        <section aria-labelledby="minification-heading">
          <SectionHeader
            eyebrow="Code Minifiers"
            title="Minification Tools"
            subtitle="Shrink HTML, CSS, JavaScript, and JSON payloads with genuine Terser compression and exact byte metrics."
            actionTo="/category/code-minifiers"
            actionLabel="Category View"
            id="minification-heading"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {minificationTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </section>

        {/* 5. Encoding and Decoding Tools */}
        <section aria-labelledby="encoding-heading">
          <SectionHeader
            eyebrow="Encoding & Decoding"
            title="Encoding & Decoding Tools"
            subtitle="UTF-8 safe Base64 and RFC 3986 URL percent encoding and decoding directly in your browser."
            actionTo="/category/encoding-decoding"
            actionLabel="Category View"
            id="encoding-heading"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {encodingTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </section>

        {/* 6. Developer Utilities, Validators, Testing & Color */}
        <section aria-labelledby="utilities-heading">
          <SectionHeader
            eyebrow="Utilities, Validation & Design"
            title="Developer Utilities"
            subtitle="Validate JSON, generate UUID v4 IDs, test regular expressions, convert Unix timestamps, compute SHA hashes, and convert CSS colors."
            actionTo="/category/developer-utilities"
            actionLabel="View Utilities"
            id="utilities-heading"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {utilityTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </section>

        {/* 7. Latest Tools */}
        <section aria-labelledby="latest-heading">
          <SectionHeader
            eyebrow="Recently Added"
            title="Latest Developer Tools"
            subtitle="Newest additions to the RajDevBox toolkit built with modern Web Crypto and ECMAScript APIs."
            actionTo="/tools"
            actionLabel="Explore All"
            id="latest-heading"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {latestTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </section>

        {/* 8. How RajDevBox Works (with studio workflow illustration) */}
        <section
          aria-labelledby="how-it-works-heading"
          className="rounded-[28px] bg-white dark:bg-[#171133] border border-violet-100 dark:border-violet-900/50 p-7 sm:p-10 lg:p-12 shadow-sm"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-xs font-extrabold tracking-wider uppercase text-[#7C3AED] dark:text-[#A78BFA]">
                  Three-Step Workflow
                </p>
                <h2
                  id="how-it-works-heading"
                  className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-[#1E1B4B] dark:text-white"
                >
                  How RajDevBox Works
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  Every utility on RajDevBox is engineered for speed and clarity—no installs, CLI
                  flags, or server round-trips required.
                </p>
              </div>

              <div className="space-y-5">
                {[
                  {
                    step: '01. Choose a Developer Tool',
                    desc: 'Search or browse 18 dedicated utilities spanning formatting, validation, minification, encoding, regex testing, timestamps, hashing, and colors.',
                  },
                  {
                    step: '02. Paste or Configure Locally',
                    desc: 'Insert your JSON, HTML, CSS, JavaScript, or string data and customize indentation, flags, or algorithms. Processing happens immediately in browser memory.',
                  },
                  {
                    step: '03. Copy or Download Clean Output',
                    desc: 'Inspect exact byte savings, match tables, or validation diagnostics, then copy to clipboard or export as a ready-to-use source file.',
                  },
                ].map((item) => (
                  <div key={item.step} className="flex items-start gap-3.5">
                    <CheckCircle2 className="w-5 h-5 text-[#7C3AED] dark:text-[#A78BFA] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-base font-bold text-[#1E1B4B] dark:text-white">
                        {item.step}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-[22px] overflow-hidden border border-violet-100 dark:border-violet-800/60 aspect-[4/3] bg-[#F5F3FF] dark:bg-[#100B24]">
                <ResilientImage
                  src={ASSETS.devWorkflow}
                  alt="Isometric illustration showing code blocks, brackets, and minified streams flowing through a precision formatting engine on RajDevBox"
                  aspectClassName="aspect-[4/3]"
                  fallbackTitle="Client-Side Code Processing"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 9. Why Use RajDevBox? (with browser privacy visual) */}
        <section
          aria-labelledby="why-use-heading"
          className="rounded-[28px] bg-white dark:bg-[#171133] border border-violet-100 dark:border-violet-900/50 p-7 sm:p-10 lg:p-12 shadow-sm"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="rounded-[22px] overflow-hidden border border-violet-100 dark:border-violet-800/60 aspect-[4/3] bg-[#100B24]">
                <ResilientImage
                  src={ASSETS.browserPrivacy}
                  alt="Illustration of a local browser cryptographic shield representing zero server uploads and private client-side execution on RajDevBox"
                  aspectClassName="aspect-[4/3]"
                  fallbackTitle="Zero-Upload Local Browser Privacy"
                />
              </div>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
              <div>
                <p className="text-xs font-extrabold tracking-wider uppercase text-[#06B6D4]">
                  Built for Real Engineering Work
                </p>
                <h2
                  id="why-use-heading"
                  className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-[#1E1B4B] dark:text-white"
                >
                  Why Use RajDevBox?
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  Unlike ad-cluttered web utilities that post your proprietary JSON or scripts to
                  unknown backends, RajDevBox follows the RajToolBox privacy-first architecture.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="p-4 rounded-2xl bg-[#F5F3FF] dark:bg-[#1D1640]/80">
                  <Lock className="w-5 h-5 text-[#7C3AED] dark:text-[#A78BFA] mb-2.5" />
                  <h3 className="text-sm font-bold text-[#1E1B4B] dark:text-white">
                    100% Local Execution
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    Your source code, API payloads, and hashes stay strictly inside your browser
                    tab with zero remote uploads.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#F5F3FF] dark:bg-[#1D1640]/80">
                  <Cpu className="w-5 h-5 text-[#06B6D4] mb-2.5" />
                  <h3 className="text-sm font-bold text-[#1E1B4B] dark:text-white">
                    Real Industry Engines
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    Powered by genuine Prettier, Terser, Web Crypto SubtleCrypto, and strict RFC
                    parsers—never fake outputs.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#F5F3FF] dark:bg-[#1D1640]/80">
                  <Zap className="w-5 h-5 text-amber-500 mb-2.5" />
                  <h3 className="text-sm font-bold text-[#1E1B4B] dark:text-white">
                    Instant Diagnostics
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    Clear line/column syntax errors, byte reduction telemetry, and WCAG contrast
                    metrics help you fix issues faster.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#F5F3FF] dark:bg-[#1D1640]/80">
                  <Smartphone className="w-5 h-5 text-emerald-500 mb-2.5" />
                  <h3 className="text-sm font-bold text-[#1E1B4B] dark:text-white">
                    Clean Light &amp; Dark UI
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    Designed with Plus Jakarta Sans and JetBrains Mono for effortless legibility on
                    desktop monitors and mobile screens alike.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 10. Developer Guides & Articles Preview */}
        <section aria-labelledby="guides-heading">
          <SectionHeader
            eyebrow="Knowledge Base"
            title="Developer Guides & Tutorials"
            subtitle="30 practical articles covering JSON validation, code minification, Base64, Regex, SHA-256, and frontend optimization."
            actionTo="/articles"
            actionLabel="All 30 Articles"
            id="guides-heading"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredArticles.map((article) => (
              <Link
                key={article.slug}
                to={`/articles/${article.slug}`}
                className="group rounded-[24px] bg-white dark:bg-[#171133] border border-violet-100 dark:border-violet-900/50 p-6 shadow-sm hover:shadow-xl hover:shadow-violet-600/10 hover:-translate-y-1 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-bold uppercase tracking-wider text-[#7C3AED] dark:text-[#A78BFA]">
                      {article.category}
                    </span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-[#1E1B4B] dark:text-white group-hover:text-[#7C3AED] dark:group-hover:text-[#A78BFA] transition-colors leading-snug">
                    {article.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                    {article.description}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-violet-100/80 dark:border-violet-900/50 flex items-center justify-between text-sm font-semibold text-[#7C3AED] dark:text-[#A78BFA]">
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4" />
                    <span>Read Guide</span>
                  </span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 11. Frequently Asked Questions */}
        <section aria-labelledby="home-faq-heading" className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <p className="text-xs font-extrabold tracking-wider uppercase text-[#7C3AED] dark:text-[#A78BFA]">
              Common Questions
            </p>
            <h2
              id="home-faq-heading"
              className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-[#1E1B4B] dark:text-white"
            >
              Frequently Asked Questions
            </h2>
          </div>
          <FaqAccordion items={HOME_FAQS} />
        </section>
      </div>
    </>
  );
}

function SectionHeader({
  id,
  eyebrow,
  title,
  subtitle,
  actionTo,
  actionLabel,
}: {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  actionTo: string;
  actionLabel: string;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
      <div>
        <p className="text-xs font-extrabold tracking-wider uppercase text-[#7C3AED] dark:text-[#A78BFA]">
          {eyebrow}
        </p>
        <h2
          id={id}
          className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#1E1B4B] dark:text-white"
        >
          {title}
        </h2>
        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 max-w-2xl">{subtitle}</p>
      </div>
      <Link
        to={actionTo}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7C3AED] dark:text-[#A78BFA] hover:underline whitespace-nowrap shrink-0"
      >
        <span>{actionLabel}</span>
        <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}
