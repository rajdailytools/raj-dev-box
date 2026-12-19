import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { filterTools } from '../data/tools';
import { ToolIcon } from './ToolCard';

export function SearchModal() {
  const { searchOpen, setSearchOpen } = useApp();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => inputRef.current?.focus(), 20);
    } else {
      setQuery('');
    }
  }, [searchOpen]);

  const results = useMemo(() => {
    return filterTools({ query, sort: 'relevant' }).slice(0, 12);
  }, [query]);

  if (!searchOpen) return null;

  const openTool = (slug: string) => {
    setSearchOpen(false);
    navigate(`/${slug}`);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#0B1220]/70 backdrop-blur-sm p-4 pt-16 sm:pt-24"
      onClick={() => setSearchOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Search developer tools"
    >
      <div
        className="w-full max-w-2xl rounded-[24px] border border-[#DCE4EF] dark:border-slate-700 bg-white dark:bg-[#111827] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#DCE4EF] dark:border-slate-800 px-5 py-4">
          <Search className="w-5 h-5 text-[#06B6D4] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search developer tools, code formatters, validators and converters..."
            className="flex-1 bg-transparent text-sm sm:text-base text-[#172033] dark:text-white placeholder:text-[#64748B] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="p-1 text-[#64748B] hover:text-[#172033] dark:hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            className="rounded-lg border border-[#DCE4EF] dark:border-slate-700 px-2 py-1 text-[11px] font-semibold text-[#64748B]"
          >
            ESC
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-3">
          {results.length === 0 ? (
            <div className="py-10 text-center space-y-2">
              <p className="text-sm font-semibold text-[#172033] dark:text-white">No matching developer tools found</p>
              <p className="text-xs text-[#64748B]">Try searching for JSON, XML, SQL, JWT, CSV, Base64, Regex, or Diff.</p>
            </div>
          ) : (
            <ul className="divide-y divide-[#DCE4EF]/60 dark:divide-slate-800/60">
              {results.map((tool) => (
                <li key={tool.slug}>
                  <button
                    type="button"
                    onClick={() => openTool(tool.slug)}
                    className="w-full flex items-center gap-3.5 rounded-xl p-3 text-left hover:bg-[#F4F8FF] dark:hover:bg-[#1E293B] transition-colors"
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#0B1220] dark:bg-[#1E293B] text-[#22D3EE] flex items-center justify-center shrink-0">
                      <ToolIcon name={tool.iconName} className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-[#172033] dark:text-white truncate">{tool.name}</span>
                        <span className="text-[10px] font-bold uppercase text-[#2563EB] dark:text-[#22D3EE] shrink-0">
                          {tool.categoryLabel}
                        </span>
                      </div>
                      <p className="text-xs text-[#64748B] dark:text-slate-400 truncate">
                        {tool.inputFormat} → {tool.outputFormat} · {tool.countries === 'all' ? 'All Countries' : tool.countries.join(', ')}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#64748B] shrink-0" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-[#DCE4EF] dark:border-slate-800 bg-[#F4F8FF] dark:bg-[#0B1220] px-5 py-2.5 flex items-center justify-between text-[11px] text-[#64748B]">
          <span>Showing {results.length} published developer tools</span>
          <button
            type="button"
            onClick={() => {
              setSearchOpen(false);
              navigate(query ? `/tools?q=${encodeURIComponent(query)}` : '/tools');
            }}
            className="font-semibold text-[#2563EB] dark:text-[#22D3EE] hover:underline"
          >
            Open Full Filter Directory →
          </button>
        </div>
      </div>
    </div>
  );
}
