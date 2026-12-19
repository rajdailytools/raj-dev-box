import React from 'react';
import { Link } from 'react-router-dom';
import { Check, Globe2 } from 'lucide-react';
import { COUNTRIES, COUNTRY_FLAG_EMOJI, type CountrySlug } from '../data/countries';
import { useApp } from '../context/AppContext';

interface CountryGridProps {
  compact?: boolean;
  onSelectCountry?: (slug: CountrySlug | null) => void;
  showRememberToggle?: boolean;
}

export function CountryGrid({
  compact = false,
  onSelectCountry,
  showRememberToggle = true,
}: CountryGridProps) {
  const { preferredCountry, rememberCountry, setCountryPreference, setRememberCountry, clearCountryPreference } = useApp();

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4">
        {COUNTRIES.map((country) => {
          const active = preferredCountry === country.slug;
          return (
            <Link
              key={country.slug}
              to={`/country/${country.slug}`}
              onClick={() => {
                setCountryPreference(country.slug);
                onSelectCountry?.(country.slug);
              }}
              className={`group relative flex items-center gap-3 rounded-2xl border p-3.5 sm:p-4 transition-all duration-200 ${
                active
                  ? 'border-[#06B6D4] bg-[#0B1220] text-white shadow-md shadow-[#06B6D4]/15'
                  : 'border-[#DCE4EF] dark:border-slate-800 bg-white dark:bg-[#111827] text-[#172033] dark:text-slate-100 hover:border-[#06B6D4] hover:-translate-y-0.5 hover:shadow-md'
              }`}
            >
              <span className="text-2xl leading-none shrink-0" aria-hidden="true">
                {COUNTRY_FLAG_EMOJI[country.slug]}
              </span>
              <div className="min-w-0 flex-1">
                <div className={`text-sm font-bold truncate ${active ? 'text-white' : 'group-hover:text-[#2563EB] dark:group-hover:text-[#22D3EE]'}`}>
                  {country.shortName}
                </div>
                {!compact && (
                  <div className={`text-[11px] truncate ${active ? 'text-[#67E8F9]' : 'text-[#64748B] dark:text-slate-400'}`}>
                    {country.code} · {country.currency}
                  </div>
                )}
              </div>
              {active && (
                <Check className="w-4 h-4 text-[#22D3EE] shrink-0" aria-label="Selected country" />
              )}
            </Link>
          );
        })}
      </div>

      {showRememberToggle && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#DCE4EF] dark:border-slate-800 bg-white/80 dark:bg-[#111827]/80 px-4 py-3 text-xs">
          <div className="flex flex-wrap items-center gap-3 text-[#64748B] dark:text-slate-300">
            <Globe2 className="w-4 h-4 text-[#06B6D4] shrink-0" />
            <label className="inline-flex items-center gap-2 font-semibold cursor-pointer">
              <input
                type="checkbox"
                checked={rememberCountry}
                onChange={(e) => setRememberCountry(e.target.checked)}
                className="rounded accent-[#2563EB]"
              />
              Remember My Country
            </label>
            {preferredCountry && (
              <span className="text-[#172033] dark:text-white font-semibold">
                Selected: {COUNTRY_FLAG_EMOJI[preferredCountry]}{' '}
                {COUNTRIES.find((c) => c.slug === preferredCountry)?.name}
              </span>
            )}
          </div>
          <div className="flex items-center gap-3">
            {preferredCountry && (
              <button
                type="button"
                onClick={() => {
                  clearCountryPreference();
                  onSelectCountry?.(null);
                }}
                className="font-semibold text-[#2563EB] dark:text-[#22D3EE] hover:underline"
              >
                All Countries
              </button>
            )}
            <Link to="/tools" className="font-semibold text-[#64748B] dark:text-slate-400 hover:text-[#172033] dark:hover:text-white">
              Browse Global Directory →
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
