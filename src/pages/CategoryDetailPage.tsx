import React, { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { getCategoryBySlug, getToolsByCategory, TOOL_CATEGORIES } from '../data/tools';
import { ToolCard } from '../components/ToolCard';
import { SeoHead, buildBreadcrumbSchema } from '../components/SeoHead';
import { NotFoundPage } from './NotFoundPage';

export function CategoryDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const category = slug ? getCategoryBySlug(slug) : undefined;

  const schemas = useMemo(() => {
    if (!category) return [];
    return [
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Categories', path: '/categories' },
        { name: category.name, path: `/category/${category.slug}` },
      ]),
    ];
  }, [category]);

  if (!category) {
    return <NotFoundPage />;
  }

  const tools = getToolsByCategory(category.slug);

  return (
    <>
      <SeoHead
        title={category.seoTitle}
        description={category.seoDescription}
        path={`/category/${category.slug}`}
        schemas={schemas}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400 mb-6 flex-wrap">
          <Link to="/" className="hover:text-[#7C3AED] dark:hover:text-[#A78BFA]">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to="/categories" className="hover:text-[#7C3AED] dark:hover:text-[#A78BFA]">
            Categories
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#1E1B4B] dark:text-white font-semibold">{category.name}</span>
        </nav>

        <div className="max-w-3xl">
          <p className="text-xs font-extrabold tracking-wider uppercase text-[#7C3AED] dark:text-[#A78BFA]">
            {category.shortLabel} &middot; {tools.length} {tools.length === 1 ? 'Utility' : 'Utilities'}
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#1E1B4B] dark:text-white">
            {category.name}
          </h1>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {category.description}
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>

        {/* Other Categories Cross-Linking */}
        <section className="mt-16 pt-10 border-t border-violet-200/70 dark:border-violet-900/50">
          <h2 className="text-xl font-extrabold text-[#1E1B4B] dark:text-white mb-5">
            Explore Other Categories
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {TOOL_CATEGORIES.filter((c) => c.slug !== category.slug).map((other) => (
              <Link
                key={other.slug}
                to={`/category/${other.slug}`}
                className="px-4 py-2.5 rounded-2xl bg-white dark:bg-[#171133] border border-violet-100 dark:border-violet-900/60 text-sm font-semibold text-[#1E1B4B] dark:text-slate-200 hover:border-[#7C3AED] hover:text-[#7C3AED] dark:hover:text-[#A78BFA] transition-colors"
              >
                {other.name}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
