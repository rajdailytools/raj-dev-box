import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { TOOL_CATEGORIES, getToolsByCategory } from '../data/tools';
import { SeoHead, buildBreadcrumbSchema } from '../components/SeoHead';

export function CategoriesPage() {
  return (
    <>
      <SeoHead
        title="Developer Tool Categories | RajDevBox"
        description="Browse all 12 developer tool categories on RajDevBox: formatters, minifiers, validators, JSON, HTML, CSS, JavaScript, encoding, text, data conversion, and more."
        path="/categories"
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Categories', path: '/categories' },
          ]),
        ]}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="space-y-2">
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#2563EB] dark:text-[#22D3EE]">
            Browse by Discipline
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1220] dark:text-white">
            Developer Tool Categories
          </h1>
          <p className="text-sm sm:text-base text-[#64748B] dark:text-slate-300 max-w-2xl">
            Explore {TOOL_CATEGORIES.length} organized categories containing our 29 free, browser-based developer utilities.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {TOOL_CATEGORIES.map((cat) => {
            const count = getToolsByCategory(cat.slug).length;
            return (
              <Link
                key={cat.slug}
                to={`/category/${cat.slug}`}
                className="group rounded-[22px] border border-[#DCE4EF] dark:border-slate-800 bg-white dark:bg-[#111827] p-6 hover:border-[#06B6D4] hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#2563EB]/10 transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold uppercase tracking-wider text-[#2563EB] dark:text-[#22D3EE]">
                      {cat.shortLabel}
                    </span>
                    <span className="font-mono text-[#64748B]">{count} tools</span>
                  </div>
                  <h2 className="text-xl font-bold text-[#0B1220] dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-[#22D3EE] transition-colors">
                    {cat.name}
                  </h2>
                  <p className="text-sm text-[#64748B] dark:text-slate-300 leading-relaxed">
                    {cat.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] dark:text-[#22D3EE]">
                  Explore Category
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}
