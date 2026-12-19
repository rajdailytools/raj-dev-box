import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { getCategoryBySlug, getToolsByCategory, TOOL_CATEGORIES } from '../data/tools';
import { SeoHead, buildBreadcrumbSchema } from '../components/SeoHead';
import { ToolCard } from '../components/ToolCard';
import { NotFoundPage } from './NotFoundPage';

export function CategoryDetailPage() {
  const { slug = '' } = useParams();
  const category = getCategoryBySlug(slug);

  if (!category) return <NotFoundPage />;

  const tools = getToolsByCategory(category.slug);

  return (
    <>
      <SeoHead
        title={category.seoTitle}
        description={category.seoDescription}
        path={`/category/${category.slug}`}
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Categories', path: '/categories' },
            { name: category.name, path: `/category/${category.slug}` },
          ]),
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        <div className="space-y-3">
          <nav className="text-xs text-[#64748B] flex items-center gap-2" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-[#2563EB] dark:hover:text-[#22D3EE]">Home</Link>
            <span>/</span>
            <Link to="/categories" className="hover:text-[#2563EB] dark:hover:text-[#22D3EE]">Categories</Link>
            <span>/</span>
            <span className="text-[#172033] dark:text-white font-semibold">{category.name}</span>
          </nav>
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#2563EB] dark:text-[#22D3EE]">
            {category.shortLabel} · {tools.length} Tools
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1220] dark:text-white">
            {category.name}
          </h1>
          <p className="text-sm sm:text-base text-[#64748B] dark:text-slate-300 max-w-2xl">
            {category.description}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {tools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>

        <div className="pt-8 border-t border-[#DCE4EF] dark:border-slate-800 space-y-4">
          <h2 className="text-lg font-bold text-[#0B1220] dark:text-white">Other Categories</h2>
          <div className="flex flex-wrap gap-2">
            {TOOL_CATEGORIES.filter((c) => c.slug !== category.slug).map((c) => (
              <Link
                key={c.slug}
                to={`/category/${c.slug}`}
                className="rounded-xl border border-[#DCE4EF] dark:border-slate-800 bg-white dark:bg-[#111827] px-3.5 py-2 text-xs font-semibold text-[#172033] dark:text-slate-200 hover:border-[#06B6D4]"
              >
                {c.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
