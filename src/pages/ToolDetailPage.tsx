import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Bookmark, ChevronRight, ShieldCheck } from 'lucide-react';
import { getCategoryBySlug, getToolBySlug, ToolDefinition } from '../data/tools';
import { getArticleBySlug } from '../data/articles';
import { ToolCard, ToolIcon } from '../components/ToolCard';
import { FaqAccordion } from '../components/FaqAccordion';
import {
  SITE_URL,
  SeoHead,
  buildBreadcrumbSchema,
  buildFaqSchema,
} from '../components/SeoHead';
import { useApp } from '../context/AppContext';
import {
  JsonFormatterTool,
  JsonValidatorTool,
  PrettierCodeFormatterTool,
} from '../tools/CodeFormattingTools';
import { MinifierTool } from '../tools/CodeMinifierTools';
import {
  Base64DecoderTool,
  Base64EncoderTool,
  UrlDecoderTool,
  UrlEncoderTool,
} from '../tools/EncodingTools';
import {
  ColorCodeConverterTool,
  HashGeneratorTool,
  RegexTesterTool,
  TimestampConverterTool,
  UuidGeneratorTool,
} from '../tools/UtilityAndTestingTools';

function renderInteractiveTool(slug: string) {
  switch (slug) {
    case 'json-formatter':
      return <JsonFormatterTool />;
    case 'json-validator':
      return <JsonValidatorTool />;
    case 'html-formatter':
      return <PrettierCodeFormatterTool mode="html" />;
    case 'css-formatter':
      return <PrettierCodeFormatterTool mode="css" />;
    case 'javascript-formatter':
      return <PrettierCodeFormatterTool mode="js" />;
    case 'code-minifier':
      return <MinifierTool />;
    case 'html-minifier':
      return <MinifierTool fixedLanguage="html" />;
    case 'css-minifier':
      return <MinifierTool fixedLanguage="css" />;
    case 'javascript-minifier':
      return <MinifierTool fixedLanguage="js" />;
    case 'base64-encoder':
      return <Base64EncoderTool />;
    case 'base64-decoder':
      return <Base64DecoderTool />;
    case 'url-encoder':
      return <UrlEncoderTool />;
    case 'url-decoder':
      return <UrlDecoderTool />;
    case 'uuid-generator':
      return <UuidGeneratorTool />;
    case 'regex-tester':
      return <RegexTesterTool />;
    case 'timestamp-converter':
      return <TimestampConverterTool />;
    case 'hash-generator':
      return <HashGeneratorTool />;
    case 'color-code-converter':
      return <ColorCodeConverterTool />;
    default:
      return null;
  }
}

export function ToolDetailPage({ tool }: { tool: ToolDefinition }) {
  const { isBookmarked, toggleBookmark } = useApp();
  const saved = isBookmarked(tool.slug);
  const category = getCategoryBySlug(tool.category);

  const relatedTools = useMemo(
    () =>
      tool.relatedTools
        .map((s) => getToolBySlug(s))
        .filter((t): t is ToolDefinition => Boolean(t)),
    [tool.relatedTools]
  );

  const relatedArticles = useMemo(
    () =>
      tool.relatedArticles
        .map((s) => getArticleBySlug(s))
        .filter((a): a is NonNullable<typeof a> => Boolean(a)),
    [tool.relatedArticles]
  );

  const schemas = useMemo(() => {
    const crumbs = [
      { name: 'Home', path: '/' },
      ...(category ? [{ name: category.name, path: `/category/${category.slug}` }] : []),
      { name: tool.name, path: `/${tool.slug}` },
    ];
    return [
      buildBreadcrumbSchema(crumbs),
      {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: `${tool.name} – RajDevBox`,
        url: `${SITE_URL}/${tool.slug}`,
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'All',
        description: tool.seoDescription,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      },
      buildFaqSchema(tool.faqs),
    ];
  }, [tool, category]);

  return (
    <>
      <SeoHead
        title={tool.seoTitle}
        description={tool.seoDescription}
        path={`/${tool.slug}`}
        schemas={schemas}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
        {/* 1. Breadcrumb Navigation (Exact RajToolBox placement) */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400 flex-wrap"
        >
          <Link to="/" className="hover:text-[#7C3AED] dark:hover:text-[#A78BFA]">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          {category && (
            <>
              <Link
                to={`/category/${category.slug}`}
                className="hover:text-[#7C3AED] dark:hover:text-[#A78BFA]"
              >
                {category.name}
              </Link>
              <ChevronRight className="w-3.5 h-3.5" />
            </>
          )}
          <span className="text-[#1E1B4B] dark:text-white font-semibold">{tool.name}</span>
        </nav>

        {/* 2. Tool Title & Description Header */}
        <header className="flex flex-col sm:flex-row sm:items-start justify-between gap-5">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white dark:bg-[#171133] border border-violet-200/80 dark:border-violet-800/70 text-[#7C3AED] dark:text-[#A78BFA] flex items-center justify-center shadow-sm shrink-0">
              <ToolIcon name={tool.iconName} className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-[#7C3AED] dark:text-[#A78BFA]">
                <span>{tool.categoryLabel}</span>
                <span aria-hidden="true">&middot;</span>
                <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>100% Client-Side</span>
                </span>
              </div>
              <h1 className="mt-1.5 text-3xl sm:text-4xl font-extrabold text-[#1E1B4B] dark:text-white leading-tight">
                {tool.name}
              </h1>
              <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
                {tool.description}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => toggleBookmark(tool.slug)}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 self-start ${
              saved
                ? 'bg-[#7C3AED] border-[#7C3AED] text-white shadow-sm'
                : 'bg-white dark:bg-[#171133] border-violet-200 dark:border-violet-800 text-[#1E1B4B] dark:text-slate-200 hover:border-[#7C3AED]'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
            <span>{saved ? 'Bookmarked' : 'Bookmark Tool'}</span>
          </button>
        </header>

        {/* 3. Main Interactive Tool Container */}
        <section
          aria-label={`${tool.name} Interactive Workspace`}
          className="rounded-[26px] bg-white dark:bg-[#171133] border border-violet-100 dark:border-violet-900/50 p-5 sm:p-8 shadow-md shadow-violet-600/5"
        >
          {renderInteractiveTool(tool.slug)}
        </section>

        {/* 4. How to Use + Practical Examples */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <section className="lg:col-span-5 rounded-[24px] bg-white dark:bg-[#171133] border border-violet-100 dark:border-violet-900/50 p-6 sm:p-7 shadow-sm">
            <h2 className="text-xl font-extrabold text-[#1E1B4B] dark:text-white">
              How to Use {tool.shortTitle}
            </h2>
            <ol className="mt-4 space-y-3.5">
              {tool.howToUse.map((step, i) => (
                <li key={step} className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  <span className="w-6 h-6 rounded-lg bg-[#F5F3FF] dark:bg-violet-950 text-[#7C3AED] dark:text-[#A78BFA] font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </section>

          <section className="lg:col-span-7 rounded-[24px] bg-white dark:bg-[#171133] border border-violet-100 dark:border-violet-900/50 p-6 sm:p-7 shadow-sm">
            <h2 className="text-xl font-extrabold text-[#1E1B4B] dark:text-white">
              Practical Example
            </h2>
            <div className="mt-4 space-y-4">
              {tool.examples.map((ex) => (
                <div key={ex.title} className="space-y-3">
                  <h3 className="text-sm font-bold text-[#7C3AED] dark:text-[#A78BFA]">
                    {ex.title}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                        Input
                      </p>
                      <pre className="rounded-xl bg-[#F5F3FF] dark:bg-[#100B24] border border-violet-100 dark:border-violet-900/50 p-3.5 text-xs font-mono text-[#1E1B4B] dark:text-slate-200 overflow-x-auto whitespace-pre-wrap">
                        {ex.input}
                      </pre>
                    </div>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                        Output
                      </p>
                      <pre className="rounded-xl bg-[#100B24] border border-violet-900/60 p-3.5 text-xs font-mono text-cyan-200 overflow-x-auto whitespace-pre-wrap">
                        {ex.output}
                      </pre>
                    </div>
                  </div>
                  {ex.note && (
                    <p className="text-xs text-slate-500 dark:text-slate-400">{ex.note}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* 5. Detailed SEO Information & Technical Specs Table */}
        <section className="rounded-[24px] bg-white dark:bg-[#171133] border border-violet-100 dark:border-violet-900/50 p-6 sm:p-8 shadow-sm space-y-6">
          <div>
            <h2 className="text-2xl font-extrabold text-[#1E1B4B] dark:text-white">
              {tool.overviewHeading}
            </h2>
            <div className="mt-4 space-y-3.5 text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
              {tool.overviewParagraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-violet-100 dark:border-violet-900/50">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#F5F3FF] dark:bg-[#100B24] text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <tr>
                  <th className="px-5 py-3.5 font-bold">Specification</th>
                  <th className="px-5 py-3.5 font-bold">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-violet-100/80 dark:divide-violet-900/50">
                {tool.specs.map((row) => (
                  <tr key={row.feature} className="bg-white dark:bg-[#171133]">
                    <td className="px-5 py-3.5 font-semibold text-[#1E1B4B] dark:text-white whitespace-nowrap">
                      {row.feature}
                    </td>
                    <td className="px-5 py-3.5 text-slate-600 dark:text-slate-300">{row.details}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 6. FAQ Accordion */}
        <section aria-labelledby="tool-faq-heading" className="space-y-5">
          <h2
            id="tool-faq-heading"
            className="text-2xl font-extrabold text-[#1E1B4B] dark:text-white"
          >
            {tool.shortTitle} FAQs
          </h2>
          <FaqAccordion items={tool.faqs} />
        </section>

        {/* 7. Related Developer Tools */}
        {relatedTools.length > 0 && (
          <section aria-labelledby="related-tools-heading" className="space-y-5">
            <div className="flex items-center justify-between gap-4">
              <h2
                id="related-tools-heading"
                className="text-2xl font-extrabold text-[#1E1B4B] dark:text-white"
              >
                Related Developer Tools
              </h2>
              <Link
                to="/tools"
                className="inline-flex items-center gap-1 text-sm font-semibold text-[#7C3AED] dark:text-[#A78BFA] hover:underline"
              >
                <span>All Tools</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedTools.map((rel) => (
                <ToolCard key={rel.slug} tool={rel} />
              ))}
            </div>
          </section>
        )}

        {/* 8. Related Articles */}
        {relatedArticles.length > 0 && (
          <section aria-labelledby="related-articles-heading" className="space-y-5">
            <div className="flex items-center justify-between gap-4">
              <h2
                id="related-articles-heading"
                className="text-2xl font-extrabold text-[#1E1B4B] dark:text-white"
              >
                Related Developer Guides
              </h2>
              <Link
                to="/articles"
                className="inline-flex items-center gap-1 text-sm font-semibold text-[#7C3AED] dark:text-[#A78BFA] hover:underline"
              >
                <span>All 30 Articles</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {relatedArticles.map((art) => (
                <Link
                  key={art.slug}
                  to={`/articles/${art.slug}`}
                  className="group rounded-[22px] bg-white dark:bg-[#171133] border border-violet-100 dark:border-violet-900/50 p-5 shadow-sm hover:shadow-lg hover:border-[#7C3AED]/60 transition-all flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#06B6D4]">
                      {art.category} &middot; {art.readTime}
                    </span>
                    <h3 className="mt-2 text-base font-bold text-[#1E1B4B] dark:text-white group-hover:text-[#7C3AED] dark:group-hover:text-[#A78BFA] transition-colors">
                      {art.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                      {art.description}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#7C3AED] dark:text-[#A78BFA]">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Read Guide</span>
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
