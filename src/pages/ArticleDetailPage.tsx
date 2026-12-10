import React, { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, BookOpen, Calendar, ChevronRight, Clock, User } from 'lucide-react';
import { getArticleBySlug } from '../data/articles';
import { getToolBySlug, ToolDefinition } from '../data/tools';
import { ToolCard } from '../components/ToolCard';
import { FaqAccordion } from '../components/FaqAccordion';
import {
  FOUNDER_NAME,
  SITE_NAME,
  SITE_URL,
  SeoHead,
  buildBreadcrumbSchema,
  buildFaqSchema,
} from '../components/SeoHead';
import { NotFoundPage } from './NotFoundPage';

export function ArticleDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getArticleBySlug(slug) : undefined;

  const relatedTools = useMemo(() => {
    if (!article) return [];
    return article.relatedTools
      .map((s) => getToolBySlug(s))
      .filter((t): t is ToolDefinition => Boolean(t));
  }, [article]);

  const relatedArticles = useMemo(() => {
    if (!article) return [];
    return article.relatedArticles
      .map((s) => getArticleBySlug(s))
      .filter((a): a is NonNullable<typeof a> => Boolean(a));
  }, [article]);

  const schemas = useMemo(() => {
    if (!article) return [];
    return [
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Developer Guides', path: '/articles' },
        { name: article.title, path: `/articles/${article.slug}` },
      ]),
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: article.title,
        description: article.description,
        datePublished: article.publishedAt,
        author: {
          '@type': 'Person',
          name: FOUNDER_NAME,
        },
        publisher: {
          '@type': 'Organization',
          name: SITE_NAME,
          url: SITE_URL,
        },
        mainEntityOfPage: `${SITE_URL}/articles/${article.slug}`,
      },
      ...(article.faqs.length > 0 ? [buildFaqSchema(article.faqs)] : []),
    ];
  }, [article]);

  if (!article) {
    return <NotFoundPage />;
  }

  return (
    <>
      <SeoHead
        title={`${article.title} | RajDevBox`}
        description={article.description}
        path={`/articles/${article.slug}`}
        type="article"
        schemas={schemas}
      />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400 flex-wrap">
          <Link to="/" className="hover:text-[#7C3AED] dark:hover:text-[#A78BFA]">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to="/articles" className="hover:text-[#7C3AED] dark:hover:text-[#A78BFA]">
            Developer Guides
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#1E1B4B] dark:text-white font-semibold">{article.title}</span>
        </nav>

        {/* Article Header */}
        <header className="space-y-4">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#7C3AED] dark:text-[#A78BFA]">
            {article.category}
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#1E1B4B] dark:text-white leading-tight">
            {article.title}
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            {article.intro}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-medium text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-[#7C3AED]" />
              <span>By {FOUNDER_NAME}</span>
            </span>
            <span aria-hidden="true">&middot;</span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#06B6D4]" />
              <span>{article.publishedAt}</span>
            </span>
            <span aria-hidden="true">&middot;</span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#7C3AED]" />
              <span>{article.readTime}</span>
            </span>
          </div>
        </header>

        {/* Main Content Card */}
        <div className="rounded-[26px] bg-white dark:bg-[#171133] border border-violet-100 dark:border-violet-900/50 p-6 sm:p-10 shadow-sm space-y-9">
          {article.sections.map((section) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="text-2xl font-extrabold text-[#1E1B4B] dark:text-white leading-snug">
                {section.heading}
              </h2>
              {section.paragraphs.map((p) => (
                <p
                  key={p}
                  className="text-[15px] sm:text-base leading-relaxed text-slate-600 dark:text-slate-300"
                >
                  {p}
                </p>
              ))}

              {section.subheading && (
                <h3 className="pt-2 text-lg font-bold text-[#1E1B4B] dark:text-white">
                  {section.subheading}
                </h3>
              )}

              {section.code && (
                <div className="rounded-2xl overflow-hidden border border-violet-900/60 bg-[#100B24]">
                  {section.codeTitle && (
                    <div className="px-4 py-2.5 bg-[#171133] border-b border-violet-900/60 text-xs font-mono font-semibold text-[#A78BFA]">
                      {section.codeTitle}
                    </div>
                  )}
                  <pre className="p-4 sm:p-5 text-xs sm:text-[13px] font-mono text-cyan-100 overflow-x-auto leading-relaxed">
                    <code>{section.code}</code>
                  </pre>
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Article FAQs */}
        {article.faqs.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-2xl font-extrabold text-[#1E1B4B] dark:text-white">
              Frequently Asked Questions
            </h2>
            <FaqAccordion items={article.faqs} />
          </section>
        )}

        {/* Related Tools CTA */}
        {relatedTools.length > 0 && (
          <section className="space-y-5 pt-4">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-2xl font-extrabold text-[#1E1B4B] dark:text-white">
                Try the Related Developer Tools
              </h2>
              <Link
                to="/tools"
                className="inline-flex items-center gap-1 text-sm font-semibold text-[#7C3AED] dark:text-[#A78BFA] hover:underline"
              >
                <span>All 18 Tools</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {relatedTools.map((tool) => (
                <ToolCard key={tool.slug} tool={tool} />
              ))}
            </div>
          </section>
        )}

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <section className="space-y-5 pt-2">
            <h2 className="text-2xl font-extrabold text-[#1E1B4B] dark:text-white">
              Keep Reading
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/articles/${rel.slug}`}
                  className="group rounded-[22px] bg-white dark:bg-[#171133] border border-violet-100 dark:border-violet-900/50 p-5 shadow-sm hover:border-[#7C3AED] transition-all flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#06B6D4]">
                      {rel.category}
                    </span>
                    <h3 className="mt-2 text-base font-bold text-[#1E1B4B] dark:text-white group-hover:text-[#7C3AED] dark:group-hover:text-[#A78BFA] transition-colors">
                      {rel.title}
                    </h3>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#7C3AED] dark:text-[#A78BFA]">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{rel.readTime}</span>
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  );
}
