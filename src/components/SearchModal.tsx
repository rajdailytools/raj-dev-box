import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, Search, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { TOOLS } from '../data/tools';
import { ARTICLES } from '../data/articles';
import { ToolIcon } from './ToolCard';

export function SearchModal() {
  const { searchOpen, setSearchOpen } = useApp();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (searchOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [searchOpen]);

  const { matchedTools, matchedArticles } = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        matchedTools: TOOLS.slice(0, 6),
        matchedArticles: ARTICLES.slice(0, 4),
      };
    }

    const matchedTools = TOOLS.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.categoryLabel.toLowerCase().includes(q) ||
        t.keywords.some((k) => k.toLowerCase().includes(q))
    );

    const matchedArticles = ARTICLES.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.description.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q)
    ).slice(0, 6);

    return { matchedTools, matchedArticles };
  }, [query]);

  if (!searchOpen) return null;

  const go = (path: string) => {
    setSearchOpen(false);
    navigate(path);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-[#100B24]/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Search RajDevBox"
      onClick={() => setSearchOpen(false)}
    >
      <div
        className="w-full max-w-2xl rounded-[24px] bg-white dark:bg-[#171133] border border-violet-200 dark:border-violet-800/70 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-5 py-4 border-b border-violet-100 dark:border-violet-900/60">
          <Search className="w-5 h-5 text-[#7C3AED] dark:text-[#A78BFA] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search 18 developer tools or 30 guides..."
            className="w-full bg-transparent text-base text-[#1E1B4B] dark:text-white placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            aria-label="Close search"
            className="p-1.5 rounded-xl text-slate-400 hover:text-[#1E1B4B] dark:hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-4 space-y-5">
          {matchedTools.length === 0 && matchedArticles.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
              No tools or articles matched &ldquo;{query}&rdquo;. Try searching JSON, Base64, Regex,
              UUID, or CSS.
            </div>
          ) : (
            <>
              {matchedTools.length > 0 && (
                <div>
                  <p className="px-3 mb-2 text-xs font-bold tracking-wider uppercase text-[#7C3AED] dark:text-[#A78BFA]">
                    {query ? `Matching Tools (${matchedTools.length})` : 'Popular Developer Tools'}
                  </p>
                  <div className="space-y-1">
                    {matchedTools.map((tool) => (
                      <button
                        key={tool.slug}
                        type="button"
                        onClick={() => go(`/${tool.slug}`)}
                        className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-2xl text-left hover:bg-[#F5F3FF] dark:hover:bg-violet-950/60 transition-colors group"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="w-9 h-9 rounded-xl bg-[#F5F3FF] dark:bg-violet-950/80 text-[#7C3AED] dark:text-[#A78BFA] flex items-center justify-center shrink-0">
                            <ToolIcon name={tool.iconName} className="w-4 h-4" />
                          </span>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-[#1E1B4B] dark:text-white truncate">
                              {tool.name}
                            </p>
                            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                              {tool.description}
                            </p>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#7C3AED] opacity-0 group-hover:opacity-100 shrink-0 transition-opacity" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {matchedArticles.length > 0 && (
                <div>
                  <p className="px-3 mb-2 text-xs font-bold tracking-wider uppercase text-[#06B6D4]">
                    {query ? `Matching Articles (${matchedArticles.length})` : 'Developer Guides'}
                  </p>
                  <div className="space-y-1">
                    {matchedArticles.map((article) => (
                      <button
                        key={article.slug}
                        type="button"
                        onClick={() => go(`/articles/${article.slug}`)}
                        className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-2xl text-left hover:bg-[#F5F3FF] dark:hover:bg-violet-950/60 transition-colors group"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="w-9 h-9 rounded-xl bg-cyan-50 dark:bg-cyan-950/50 text-[#06B6D4] flex items-center justify-center shrink-0">
                            <BookOpen className="w-4 h-4" />
                          </span>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-[#1E1B4B] dark:text-white truncate">
                              {article.title}
                            </p>
                            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                              {article.category} &middot; {article.readTime}
                            </p>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#06B6D4] opacity-0 group-hover:opacity-100 shrink-0 transition-opacity" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
