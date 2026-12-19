import React from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, ExternalLink, Lock } from 'lucide-react';
import { getCategoryBySlug, getToolBySlug, PUBLISHED_TOOLS } from '../data/tools';
import { useApp } from '../context/AppContext';
import { SeoHead, buildBreadcrumbSchema, buildFaqSchema } from '../components/SeoHead';
import { ToolCard, ToolIcon } from '../components/ToolCard';
import { FaqAccordion } from '../components/FaqAccordion';
import { NotFoundPage } from './NotFoundPage';
import {
  CssFormatterTool,
  HtmlFormatterTool,
  JavaScriptFormatterTool,
  JsonFormatterTool,
  JsonValidatorTool,
} from '../tools/CodeFormattingTools';
import {
  CodeMinifierTool,
  CssMinifierTool,
  HtmlMinifierTool,
  JavaScriptMinifierTool,
  JsonMinifierTool,
} from '../tools/CodeMinifierTools';
import {
  Base64DecoderTool,
  Base64EncoderTool,
  HtmlEntityTool,
  JwtDecoderTool,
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
import {
  CaseConverterTool,
  CsvToJsonTool,
  JsonToCsvTool,
  LoremIpsumGeneratorTool,
  SqlFormatterTool,
  TextDiffCheckerTool,
  WordCharacterCounterTool,
  XmlFormatterTool,
} from '../tools/DataAndTextTools';

function renderInteractiveTool(slug: string) {
  switch (slug) {
    case 'json-formatter': return <JsonFormatterTool />;
    case 'json-validator': return <JsonValidatorTool />;
    case 'html-formatter': return <HtmlFormatterTool />;
    case 'css-formatter': return <CssFormatterTool />;
    case 'javascript-formatter': return <JavaScriptFormatterTool />;
    case 'code-minifier': return <CodeMinifierTool />;
    case 'html-minifier': return <HtmlMinifierTool />;
    case 'css-minifier': return <CssMinifierTool />;
    case 'javascript-minifier': return <JavaScriptMinifierTool />;
    case 'json-minifier': return <JsonMinifierTool />;
    case 'base64-encoder': return <Base64EncoderTool />;
    case 'base64-decoder': return <Base64DecoderTool />;
    case 'url-encoder': return <UrlEncoderTool />;
    case 'url-decoder': return <UrlDecoderTool />;
    case 'html-entity-encoder-decoder': return <HtmlEntityTool />;
    case 'jwt-decoder': return <JwtDecoderTool />;
    case 'uuid-generator': return <UuidGeneratorTool />;
    case 'regex-tester': return <RegexTesterTool />;
    case 'timestamp-converter': return <TimestampConverterTool />;
    case 'hash-generator': return <HashGeneratorTool />;
    case 'color-code-converter': return <ColorCodeConverterTool />;
    case 'xml-formatter': return <XmlFormatterTool />;
    case 'sql-formatter': return <SqlFormatterTool />;
    case 'text-diff-checker': return <TextDiffCheckerTool />;
    case 'csv-to-json-converter': return <CsvToJsonTool />;
    case 'json-to-csv-converter': return <JsonToCsvTool />;
    case 'word-character-counter': return <WordCharacterCounterTool />;
    case 'case-converter': return <CaseConverterTool />;
    case 'lorem-ipsum-generator': return <LoremIpsumGeneratorTool />;
    default: return null;
  }
}

export function ToolDetailPage({ slug }: { slug: string }) {
  const tool = getToolBySlug(slug);
  const { isBookmarked, toggleBookmark } = useApp();

  if (!tool) return <NotFoundPage />;

  const category = getCategoryBySlug(tool.category);
  const saved = isBookmarked(tool.slug);
  const related = tool.relatedTools
    .map((s) => PUBLISHED_TOOLS.find((t) => t.slug === s))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  return (
    <>
      <SeoHead
        title={tool.seoTitle}
        description={tool.seoDescription}
        path={`/${tool.slug}`}
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            ...(category ? [{ name: category.name, path: `/category/${category.slug}` }] : []),
            { name: tool.name, path: `/${tool.slug}` },
          ]),
          ...(tool.faqs.length > 0 ? [buildFaqSchema(tool.faqs)] : []),
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        {/* Header & Breadcrumb */}
        <div className="space-y-4">
          <nav className="text-xs text-[#64748B] flex flex-wrap items-center gap-2" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-[#2563EB] dark:hover:text-[#22D3EE]">Home</Link>
            <span>/</span>
            {category && (
              <>
                <Link to={`/category/${category.slug}`} className="hover:text-[#2563EB] dark:hover:text-[#22D3EE]">
                  {category.name}
                </Link>
                <span>/</span>
              </>
            )}
            <span className="text-[#172033] dark:text-white font-semibold">{tool.name}</span>
          </nav>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-[#0B1220] via-[#1E293B] to-[#2563EB] text-[#67E8F9] flex items-center justify-center shadow-md shrink-0">
                <ToolIcon name={tool.iconName} className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <p className="text-[11px] font-bold uppercase tracking-widest text-[#2563EB] dark:text-[#22D3EE]">
                  {tool.categoryLabel} · {tool.inputFormat} → {tool.outputFormat}
                </p>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#0B1220] dark:text-white">
                  {tool.name}
                </h1>
                <p className="text-sm sm:text-base text-[#64748B] dark:text-slate-300 max-w-3xl">
                  {tool.description}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => toggleBookmark(tool.slug)}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-colors ${
                  saved
                    ? 'border-[#8B5CF6] bg-[#8B5CF6]/10 text-[#8B5CF6]'
                    : 'border-[#DCE4EF] dark:border-slate-700 bg-white dark:bg-[#111827] text-[#172033] dark:text-slate-200 hover:border-[#06B6D4]'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
                {saved ? 'Bookmarked' : 'Bookmark'}
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#64748B] dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-[#06B6D4]" /> 100% Client-Side Processing
            </span>
            <span>Languages: {tool.languages.join(', ')}</span>
            <span>Availability: {tool.countries === 'all' ? 'All Countries' : tool.countries.join(', ')}</span>
          </div>
        </div>

        {/* Interactive Tool Workspace */}
        <section className="rounded-[24px] border border-[#DCE4EF] dark:border-slate-800 bg-white dark:bg-[#111827] p-5 sm:p-7 shadow-sm">
          {renderInteractiveTool(tool.slug)}
        </section>

        {/* Optional contextual RajDevBox.info guide link (only rendered when a live URL exists) */}
        {tool.guideUrl && (
          <div className="rounded-2xl border border-[#DCE4EF] dark:border-slate-800 bg-white dark:bg-[#111827] p-4 flex items-center justify-between gap-4">
            <span className="text-sm font-semibold text-[#172033] dark:text-white">
              Learn how to use this developer tool
            </span>
            <a
              href={tool.guideUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] dark:text-[#22D3EE] hover:underline"
            >
              Read Guide on RajDevBox.info
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        )}

        {/* How To Use + Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-6">
            <section className="rounded-[24px] border border-[#DCE4EF] dark:border-slate-800 bg-white dark:bg-[#111827] p-6 space-y-4">
              <h2 className="text-xl font-bold text-[#0B1220] dark:text-white">How to Use {tool.name}</h2>
              <ol className="space-y-2.5 text-sm text-[#64748B] dark:text-slate-300 list-decimal pl-5 leading-relaxed">
                {tool.howToUse.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </section>

            <section className="rounded-[24px] border border-[#DCE4EF] dark:border-slate-800 bg-white dark:bg-[#111827] p-6 space-y-3">
              <h2 className="text-xl font-bold text-[#0B1220] dark:text-white">{tool.overviewHeading}</h2>
              {tool.overviewParagraphs.map((para) => (
                <p key={para} className="text-sm text-[#64748B] dark:text-slate-300 leading-relaxed">
                  {para}
                </p>
              ))}
            </section>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <section className="rounded-[24px] border border-[#DCE4EF] dark:border-slate-800 bg-white dark:bg-[#111827] overflow-hidden">
              <div className="px-6 py-4 border-b border-[#DCE4EF] dark:border-slate-800">
                <h2 className="text-base font-bold text-[#0B1220] dark:text-white">Technical Specifications</h2>
              </div>
              <table className="w-full text-left text-xs sm:text-sm">
                <tbody className="divide-y divide-[#DCE4EF]/70 dark:divide-slate-800">
                  {tool.specs.map((row) => (
                    <tr key={row.feature}>
                      <th className="py-3 px-6 font-semibold text-[#172033] dark:text-slate-200 align-top w-2/5">
                        {row.feature}
                      </th>
                      <td className="py-3 px-6 text-[#64748B] dark:text-slate-300">{row.details}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>

            {tool.examples.length > 0 && (
              <section className="rounded-[24px] border border-[#DCE4EF] dark:border-slate-800 bg-white dark:bg-[#111827] p-6 space-y-4">
                <h2 className="text-base font-bold text-[#0B1220] dark:text-white">Example Usage</h2>
                {tool.examples.map((ex) => (
                  <div key={ex.title} className="space-y-2 text-xs">
                    <p className="font-bold text-[#172033] dark:text-slate-100">{ex.title}</p>
                    <pre className="rounded-xl bg-[#F4F8FF] dark:bg-[#0B1220] border border-[#DCE4EF] dark:border-slate-800 p-3 font-mono overflow-x-auto text-[#172033] dark:text-slate-200">
                      {ex.input}
                    </pre>
                    <pre className="rounded-xl bg-[#0B1220] text-[#67E8F9] p-3 font-mono overflow-x-auto">
                      {ex.output}
                    </pre>
                    {ex.note && <p className="text-[#64748B]">{ex.note}</p>}
                  </div>
                ))}
              </section>
            )}
          </div>
        </div>

        {/* FAQs */}
        {tool.faqs.length > 0 && (
          <section className="max-w-4xl space-y-5">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#0B1220] dark:text-white">
              Frequently Asked Questions
            </h2>
            <FaqAccordion items={tool.faqs} />
          </section>
        )}

        {/* Related Tools (Tools-Only — No Articles) */}
        {related.length > 0 && (
          <section className="space-y-5 pt-4 border-t border-[#DCE4EF] dark:border-slate-800">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#0B1220] dark:text-white">
              Related Developer Tools
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {related.map((t) => (
                <ToolCard key={t.slug} tool={t} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
