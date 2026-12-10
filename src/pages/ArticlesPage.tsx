import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, ChevronRight, Search } from 'lucide-react';
import { ARTICLE_CATEGORIES, ARTICLES } from '../data/articles';
import { SeoHead, buildBreadcrumbSchema } from '../components/SeoHead';

export function ArticlesPage() {
  const [query, setQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState<string>('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ARTICLES.filter((art) => {
      if (selectedCat !== 'All' && art.category !== selectedCat) return false;
      if (!q) return true;
      return (
        art.title.toLowerCase().includes(q) ||
        art.description.toLowerCase().includes(q) ||
        art.category.toLowerCase().includes(q)
      );
    });
  }, [query, selectedCat]);

  const schemas = useMemo(
    () => [
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Developer Guides', path: '/articles' },
      ]),
    ],
    []
  );

  return (
    <>
      <SeoHead
        title="30 Developer Guides & Programming Tutorials | RajDevBox"
        description="Read 30 practical guides on JSON formatting, code minification, Base64, URL encoding, UUIDs, regex testing, Unix timestamps, SHA-256 hashing, and CSS colors."
        path="/articles"
        schemas={schemas}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400 mb-6">
          <Link to="/" className="hover:text-[#7C3AED] dark:hover:text-[#A78BFA]">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#1E1B4B] dark:text-white font-semibold">Developer Guides</span>
        </nav>

        <div className="max-w-3xl">
          <p className="text-xs font-extrabold tracking-wider uppercase text-[#7C3AED] dark:text-[#A78BFA]">
            Knowledge Base &middot; {ARTICLES.length} Articles
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#1E1B4B] dark:text-white">
            Developer Guides &amp; Technical Articles
          </h1>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Clear, example-driven guides to JSON, HTML/CSS/JS formatting, Terser minification,
            cryptographic hashing, regular expressions, and frontend optimization.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="mt-8 space-y-4">
          <div className="relative max-w-xl">
            <Search className="w-5 h-5 text-[#7C3AED] dark:text-[#A78BFA] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search 30 developer articles..."
              aria-label="Search developer articles"
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white dark:bg-[#171133] border border-violet-200 dark:border-violet-800/70 text-sm text-[#1E1B4B] dark:text-white placeholder:text-slate-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/40"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {['All', ...ARTICLE_CATEGORIES].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCat(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
                  selectedCat === cat
                    ? 'bg-[#7C3AED] text-white shadow-sm'
                    : 'bg-white dark:bg-[#171133] border border-violet-100 dark:border-violet-900/60 text-slate-600 dark:text-slate-300 hover:border-[#7C3AED]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Articles Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((article) => (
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
                <h2 className="mt-3 text-lg font-bold text-[#1E1B4B] dark:text-white group-hover:text-[#7C3AED] dark:group-hover:text-[#A78BFA] transition-colors leading-snug">
                  {article.title}
                </h2>
                <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                  {article.description}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-violet-100/80 dark:border-violet-900/50 flex items-center justify-between text-sm font-semibold text-[#7C3AED] dark:text-[#A78BFA]">
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4" />
                  <span>Read Article</span>
                </span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
