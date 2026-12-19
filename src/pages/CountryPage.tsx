import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Check, Clock, Globe2, MapPin } from 'lucide-react';
import { COUNTRIES, COUNTRY_FLAG_EMOJI, getCountryBySlug } from '../data/countries';
import { getToolsByCountry, PUBLISHED_TOOLS } from '../data/tools';
import { useApp } from '../context/AppContext';
import { SeoHead, buildBreadcrumbSchema } from '../components/SeoHead';
import { ToolCard } from '../components/ToolCard';
import { NotFoundPage } from './NotFoundPage';

export function CountryPage() {
  const { slug = '' } = useParams();
  const country = getCountryBySlug(slug);
  const { preferredCountry, rememberCountry, setCountryPreference, clearCountryPreference } = useApp();
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const regionalTime = useMemo(() => {
    if (!country) return '';
    try {
      return new Intl.DateTimeFormat(country.locale, {
        timeZone: country.primaryTimezone,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        weekday: 'short',
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }).format(now);
    } catch {
      return now.toUTCString();
    }
  }, [country, now]);

  const formattedNumber = useMemo(() => {
    if (!country) return '';
    try {
      return new Intl.NumberFormat(country.locale, {
        style: 'currency',
        currency: country.currency,
      }).format(country.numberFormatExample);
    } catch {
      return String(country.numberFormatExample);
    }
  }, [country]);

  if (!country) {
    return <NotFoundPage />;
  }

  const countryTools = getToolsByCountry(country.slug);
  const highlightedTools = country.popularToolSlugs
    .map((s) => PUBLISHED_TOOLS.find((t) => t.slug === s))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  const isPreferred = preferredCountry === country.slug;

  return (
    <>
      <SeoHead
        title={country.seoTitle}
        description={country.seoDescription}
        path={`/country/${country.slug}`}
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Countries', path: '/#countries' },
            { name: country.name, path: `/country/${country.slug}` },
          ]),
        ]}
      />

      {/* Country Hero Banner */}
      <section className="border-b border-[#DCE4EF] dark:border-slate-800 bg-white dark:bg-[#0B1220]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
          <nav className="text-xs text-[#64748B] flex items-center gap-2" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-[#2563EB] dark:hover:text-[#22D3EE]">Home</Link>
            <span>/</span>
            <Link to="/#countries" className="hover:text-[#2563EB] dark:hover:text-[#22D3EE]">Countries</Link>
            <span>/</span>
            <span className="text-[#172033] dark:text-white font-semibold">{country.name}</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="flex items-center gap-3">
                <span className="text-4xl sm:text-5xl leading-none" aria-hidden="true">
                  {COUNTRY_FLAG_EMOJI[country.slug]}
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-[#2563EB] dark:text-[#22D3EE]">
                    {country.region} · {country.code}
                  </p>
                  <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1220] dark:text-white">
                    Developer Tools for {country.name}
                  </h1>
                </div>
              </div>
              <p className="text-sm sm:text-base text-[#64748B] dark:text-slate-300 leading-relaxed">
                {country.ecosystemSummary}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {isPreferred ? (
                <button
                  type="button"
                  onClick={clearCountryPreference}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#06B6D4] bg-[#06B6D4]/10 px-4 py-2.5 text-xs font-bold text-[#0B1220] dark:text-[#67E8F9]"
                >
                  <Check className="w-4 h-4" />
                  Preferred Country (Clear)
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setCountryPreference(country.slug, true)}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#8B5CF6] hover:from-[#1D4ED8] hover:to-[#7C3AED] px-4 py-2.5 text-xs font-bold text-white shadow-sm"
                >
                  <Globe2 className="w-4 h-4" />
                  Remember {country.shortName}
                </button>
              )}
              <Link
                to={`/tools?country=${country.slug}`}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCE4EF] dark:border-slate-700 bg-[#F4F8FF] dark:bg-[#1E293B] px-4 py-2.5 text-xs font-semibold text-[#172033] dark:text-white hover:border-[#06B6D4]"
              >
                Open Filter View
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Regional Developer Locale Reference */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
            <div className="rounded-2xl border border-[#DCE4EF] dark:border-slate-800 bg-[#F4F8FF] dark:bg-[#111827] p-4">
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                <Clock className="w-3.5 h-3.5 text-[#06B6D4]" /> Live Local Time
              </div>
              <p className="mt-1.5 font-mono text-sm font-bold text-[#0B1220] dark:text-white tabular-nums">{regionalTime}</p>
              <p className="mt-0.5 text-[11px] text-[#64748B]">{country.timezoneLabel}</p>
            </div>
            <div className="rounded-2xl border border-[#DCE4EF] dark:border-slate-800 bg-[#F4F8FF] dark:bg-[#111827] p-4">
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                <MapPin className="w-3.5 h-3.5 text-[#8B5CF6]" /> Locale & Date Format
              </div>
              <p className="mt-1.5 font-mono text-sm font-bold text-[#0B1220] dark:text-white">{country.locale}</p>
              <p className="mt-0.5 text-[11px] text-[#64748B]">Date convention: {country.dateFormatExample}</p>
            </div>
            <div className="rounded-2xl border border-[#DCE4EF] dark:border-slate-800 bg-[#F4F8FF] dark:bg-[#111827] p-4">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                Currency / Number Sample
              </div>
              <p className="mt-1.5 font-mono text-sm font-bold text-[#0B1220] dark:text-white tabular-nums">{formattedNumber}</p>
              <p className="mt-0.5 text-[11px] text-[#64748B]">ISO Currency: {country.currency}</p>
            </div>
            <div className="rounded-2xl border border-[#DCE4EF] dark:border-slate-800 bg-[#F4F8FF] dark:bg-[#111827] p-4">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                Available Tools
              </div>
              <p className="mt-1.5 font-mono text-sm font-bold text-[#2563EB] dark:text-[#22D3EE] tabular-nums">
                {countryTools.length} Published Utilities
              </p>
              <p className="mt-0.5 text-[11px] text-[#64748B]">
                Remember mode: {rememberCountry ? 'On (localStorage)' : 'Off'}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        {/* Regional Developer Notes */}
        <section className="rounded-[24px] border border-[#DCE4EF] dark:border-slate-800 bg-white dark:bg-[#111827] p-6 sm:p-8 space-y-4">
          <h2 className="text-xl font-bold text-[#0B1220] dark:text-white">
            Regional Engineering Notes for {country.name}
          </h2>
          <ul className="space-y-2.5 text-sm text-[#64748B] dark:text-slate-300 list-disc pl-5">
            {country.developerNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </section>

        {/* Highlighted Regional Tools */}
        {highlightedTools.length > 0 && (
          <section className="space-y-5">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#0B1220] dark:text-white">
              Recommended Tools for {country.name} Developers
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {highlightedTools.map((tool) => (
                <ToolCard key={tool.slug} tool={tool} />
              ))}
            </div>
          </section>
        )}

        {/* All Tools Available in Country */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#0B1220] dark:text-white">
              All Published Tools Available in {country.name} ({countryTools.length})
            </h2>
            <Link to="/tools" className="text-sm font-semibold text-[#2563EB] dark:text-[#22D3EE] hover:underline">
              Compare with filters →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {countryTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </section>

        {/* Other Countries */}
        <section className="space-y-4 pt-4 border-t border-[#DCE4EF] dark:border-slate-800">
          <h2 className="text-lg font-bold text-[#0B1220] dark:text-white">Switch Developer Region</h2>
          <div className="flex flex-wrap gap-2">
            {COUNTRIES.filter((c) => c.slug !== country.slug).map((c) => (
              <Link
                key={c.slug}
                to={`/country/${c.slug}`}
                className="inline-flex items-center gap-2 rounded-xl border border-[#DCE4EF] dark:border-slate-800 bg-white dark:bg-[#111827] px-3.5 py-2 text-xs font-semibold text-[#172033] dark:text-slate-200 hover:border-[#06B6D4] transition-colors"
              >
                <span>{COUNTRY_FLAG_EMOJI[c.slug]}</span>
                {c.name}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
