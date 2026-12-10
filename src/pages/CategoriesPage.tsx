import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { TOOL_CATEGORIES, getToolsByCategory } from '../data/tools';
import { SeoHead, buildBreadcrumbSchema } from '../components/SeoHead';

export function CategoriesPage() {
  const schemas = useMemo(
    () => [
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Categories', path: '/categories' },
      ]),
    ],
    []
  );

  return (
    <>
      <SeoHead
        title="Developer Tool Categories – Browse All 7 Suites | RajDevBox"
        description="Explore all 7 developer tool categories on RajDevBox: Code Formatters, Code Validators, Code Minifiers, Encoding & Decoding, Developer Utilities, Testing Tools, and Color & Design Utilities."
        path="/categories"
        schemas={schemas}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400 mb-6">
          <Link to="/" className="hover:text-[#7C3AED] dark:hover:text-[#A78BFA]">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#1E1B4B] dark:text-white font-semibold">Categories</span>
        </nav>

        <div className="max-w-3xl">
          <p className="text-xs font-extrabold tracking-wider uppercase text-[#7C3AED] dark:text-[#A78BFA]">
            Organized Toolkit
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#1E1B4B] dark:text-white">
            All Developer Tool Categories
          </h1>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Jump directly into formatting, syntax validation, bundle minification, encoding,
            cryptographic utilities, regex testing, or CSS color conversion.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TOOL_CATEGORIES.map((cat) => {
            const catTools = getToolsByCategory(cat.slug);
            return (
              <div
                key={cat.slug}
                className="rounded-[24px] bg-white dark:bg-[#171133] border border-violet-100 dark:border-violet-900/50 p-6 shadow-sm hover:shadow-xl hover:shadow-violet-600/10 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#7C3AED] dark:text-[#A78BFA]">
                      {cat.shortLabel}
                    </span>
                    <span className="text-xs font-semibold text-slate-400 tabular-nums">
                      {catTools.length} {catTools.length === 1 ? 'Tool' : 'Tools'}
                    </span>
                  </div>
                  <h2 className="mt-3 text-xl font-bold text-[#1E1B4B] dark:text-white">
                    {cat.name}
                  </h2>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {cat.description}
                  </p>
                  <ul className="mt-4 space-y-1.5 border-t border-violet-100/80 dark:border-violet-900/50 pt-4">
                    {catTools.map((tool) => (
                      <li key={tool.slug}>
                        <Link
                          to={`/${tool.slug}`}
                          className="text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-[#7C3AED] dark:hover:text-[#A78BFA] transition-colors"
                        >
                          {tool.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-violet-100/80 dark:border-violet-900/50">
                  <Link
                    to={`/category/${cat.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7C3AED] dark:text-[#A78BFA] hover:underline"
                  >
                    <span>Explore {cat.name}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
