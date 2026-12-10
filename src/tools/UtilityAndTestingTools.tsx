import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Check,
  Clock,
  Copy,
  Download,
  Fingerprint,
  Info,
  Pause,
  Play,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import {
  computeShaDigest,
  contrastRatio,
  downloadTextFile,
  generateUuidV4,
  hslToRgb,
  parseHex,
  rgbToHex,
  rgbToHsl,
  RgbColor,
} from '../utils/devEngines';

/* ============================================================================
   14. UUID GENERATOR
   ============================================================================ */
export function UuidGeneratorTool() {
  const [count, setCount] = useState(5);
  const [uppercase, setUppercase] = useState(false);
  const [hyphens, setHyphens] = useState(true);
  const [formatStyle, setFormatStyle] = useState<'plain' | 'quotes' | 'json'>('plain');
  const [rawUuids, setRawUuids] = useState<string[]>(() =>
    Array.from({ length: 5 }, () => generateUuidV4())
  );
  const [copiedIndex, setCopiedIndex] = useState<number | 'all' | null>(null);

  const regenerate = (n = count) => {
    const safeN = Math.max(1, Math.min(100, n));
    setRawUuids(Array.from({ length: safeN }, () => generateUuidV4()));
  };

  const formattedList = useMemo(() => {
    return rawUuids.map((u) => {
      let val = hyphens ? u : u.replace(/-/g, '');
      if (uppercase) val = val.toUpperCase();
      return val;
    });
  }, [rawUuids, uppercase, hyphens]);

  const exportText = useMemo(() => {
    if (formatStyle === 'json') return JSON.stringify(formattedList, null, 2);
    if (formatStyle === 'quotes') return formattedList.map((u) => `"${u}"`).join(',\n');
    return formattedList.join('\n');
  }, [formattedList, formatStyle]);

  const copyValue = async (text: string, key: number | 'all') => {
    await navigator.clipboard.writeText(text);
    setCopiedIndex(key);
    setTimeout(() => setCopiedIndex(null), 1600);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-violet-100 dark:border-violet-900/50">
        <div className="flex flex-wrap items-center gap-4">
          <label className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
            <span>Count (1–100)</span>
            <input
              type="number"
              min={1}
              max={100}
              value={count}
              onChange={(e) => {
                const v = Math.max(1, Math.min(100, Number(e.target.value) || 1));
                setCount(v);
              }}
              className="w-20 px-3 py-2 rounded-xl bg-[#F5F3FF] dark:bg-[#100B24] border border-violet-200 dark:border-violet-800 text-xs font-mono font-bold text-[#1E1B4B] dark:text-white"
            />
          </label>

          <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={uppercase}
              onChange={(e) => setUppercase(e.target.checked)}
              className="w-4 h-4 accent-[#7C3AED]"
            />
            <span>Uppercase</span>
          </label>

          <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={hyphens}
              onChange={(e) => setHyphens(e.target.checked)}
              className="w-4 h-4 accent-[#7C3AED]"
            />
            <span>Hyphens</span>
          </label>

          <select
            value={formatStyle}
            onChange={(e) => setFormatStyle(e.target.value as 'plain' | 'quotes' | 'json')}
            aria-label="Bulk output format"
            className="px-3 py-2 rounded-xl bg-[#F5F3FF] dark:bg-[#100B24] border border-violet-200 dark:border-violet-800 text-xs font-semibold text-[#1E1B4B] dark:text-white"
          >
            <option value="plain">Plain Lines</option>
            <option value="quotes">Quoted CSV</option>
            <option value="json">JSON Array</option>
          </select>
        </div>

        <button
          type="button"
          onClick={() => regenerate(count)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-semibold shadow-md shadow-violet-600/20 cursor-pointer"
        >
          <Fingerprint className="w-4 h-4" />
          <span>Generate {count} UUID{count > 1 ? 's' : ''}</span>
        </button>
      </div>

      {/* Individual List for <= 20 items, or clean bulk view */}
      {formattedList.length <= 15 && formatStyle === 'plain' ? (
        <div className="space-y-2">
          {formattedList.map((uuid, idx) => (
            <div
              key={`${uuid}-${idx}`}
              className="flex items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-[#F5F3FF]/70 dark:bg-[#100B24] border border-violet-100 dark:border-violet-900/60"
            >
              <code className="text-xs sm:text-sm font-mono font-medium text-[#1E1B4B] dark:text-cyan-100 break-all">
                {uuid}
              </code>
              <button
                type="button"
                onClick={() => copyValue(uuid, idx)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white dark:bg-[#171133] border border-violet-200 dark:border-violet-800 text-xs font-semibold text-[#7C3AED] dark:text-[#A78BFA] shrink-0"
              >
                {copiedIndex === idx ? (
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                <span>{copiedIndex === idx ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          ))}
        </div>
      ) : (
        <textarea
          value={exportText}
          readOnly
          rows={11}
          aria-label="Generated UUID batch output"
          className="w-full rounded-2xl bg-[#F5F3FF]/50 dark:bg-[#100B24] border border-violet-200/80 dark:border-violet-800/70 p-4 font-mono text-[13px] text-[#1E1B4B] dark:text-cyan-100"
        />
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <button
          type="button"
          onClick={() => {
            setCount(5);
            setUppercase(false);
            setHyphens(true);
            setFormatStyle('plain');
            regenerate(5);
          }}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => copyValue(exportText, 'all')}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#F5F3FF] dark:bg-violet-950/70 text-[#7C3AED] dark:text-[#A78BFA] text-xs font-semibold"
          >
            {copiedIndex === 'all' ? (
              <Check className="w-4 h-4 text-emerald-500" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
            <span>{copiedIndex === 'all' ? 'Copied All' : 'Copy All'}</span>
          </button>
          <button
            type="button"
            onClick={() =>
              downloadTextFile(
                exportText,
                formatStyle === 'json' ? 'uuids.json' : 'uuids.txt'
              )
            }
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#F5F3FF] dark:bg-violet-950/70 text-[#7C3AED] dark:text-[#A78BFA] text-xs font-semibold"
          >
            <Download className="w-4 h-4" />
            <span>Download</span>
          </button>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   15. REGEX TESTER
   ============================================================================ */
interface RegexMatchItem {
  index: number;
  length: number;
  match: string;
  groups: string[];
  namedGroups?: Record<string, string>;
}

const REGEX_PRESETS = [
  {
    name: 'Semantic Versions',
    pattern: 'v(\\d+)\\.(\\d+)\\.(\\d+)',
    flags: 'g',
    text: 'Deployed RajDevBox v1.2.0, patched v1.2.1, and scheduled v2.0.0 release.',
  },
  {
    name: 'Email Addresses',
    pattern: '([a-zA-Z0-9._%+-]+)@([a-zA-Z0-9.-]+\\.[a-zA-Z]{2,})',
    flags: 'g',
    text: 'Contact contact@rajdevbox.online or support@rajtoolbox.com for inquiries.',
  },
  {
    name: 'HEX Color Codes',
    pattern: '#(?:[0-9a-fA-F]{6}|[0-9a-fA-F]{3})\\b',
    flags: 'gi',
    text: 'Brand palette uses #7C3AED purple, #06B6D4 cyan, #A78BFA lavender, and #fff.',
  },
];

export function RegexTesterTool() {
  const [pattern, setPattern] = useState(REGEX_PRESETS[0].pattern);
  const [flags, setFlags] = useState<string[]>(['g']);
  const [testText, setTestText] = useState(REGEX_PRESETS[0].text);
  const [copied, setCopied] = useState(false);

  const toggleFlag = (f: string) => {
    setFlags((prev) => (prev.includes(f) ? prev.filter((item) => item !== f) : [...prev, f]));
  };

  const flagStr = flags.join('');

  const { matches, error } = useMemo(() => {
    if (!pattern) return { matches: [] as RegexMatchItem[], error: null as string | null };
    try {
      const regex = new RegExp(pattern, flagStr);
      const found: RegexMatchItem[] = [];

      if (flagStr.includes('g')) {
        let m: RegExpExecArray | null;
        let safety = 0;
        while ((m = regex.exec(testText)) !== null && safety < 500) {
          safety += 1;
          found.push({
            index: m.index,
            length: m[0].length,
            match: m[0],
            groups: m.slice(1).map((g) => (g === undefined ? '' : g)),
            namedGroups: m.groups,
          });
          if (m[0].length === 0) {
            regex.lastIndex += 1;
          }
        }
      } else {
        const m = regex.exec(testText);
        if (m) {
          found.push({
            index: m.index,
            length: m[0].length,
            match: m[0],
            groups: m.slice(1).map((g) => (g === undefined ? '' : g)),
            namedGroups: m.groups,
          });
        }
      }
      return { matches: found, error: null as string | null };
    } catch (err) {
      return {
        matches: [] as RegexMatchItem[],
        error: err instanceof Error ? err.message : 'Invalid regular expression syntax.',
      };
    }
  }, [pattern, flagStr, testText]);

  // Safe React segment rendering (no dangerouslySetInnerHTML)
  const highlightedSegments = useMemo(() => {
    if (error || matches.length === 0) {
      return [{ text: testText, isMatch: false, idx: 0 }];
    }
    const segments: { text: string; isMatch: boolean; idx: number }[] = [];
    let cursor = 0;
    matches.forEach((m, idx) => {
      if (m.index > cursor) {
        segments.push({ text: testText.slice(cursor, m.index), isMatch: false, idx: idx * 2 });
      }
      if (m.length > 0) {
        segments.push({
          text: testText.slice(m.index, m.index + m.length),
          isMatch: true,
          idx: idx * 2 + 1,
        });
      }
      cursor = Math.max(cursor, m.index + m.length);
    });
    if (cursor < testText.length) {
      segments.push({ text: testText.slice(cursor), isMatch: false, idx: 99999 });
    }
    return segments;
  }, [testText, matches, error]);

  return (
    <div className="space-y-5">
      {/* Presets */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-violet-100 dark:border-violet-900/50">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Presets:</span>
          {REGEX_PRESETS.map((preset) => (
            <button
              key={preset.name}
              type="button"
              onClick={() => {
                setPattern(preset.pattern);
                setFlags(preset.flags.split(''));
                setTestText(preset.text);
              }}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#F5F3FF] dark:bg-violet-950/60 text-[#7C3AED] dark:text-[#A78BFA] hover:bg-violet-100"
            >
              {preset.name}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            setPattern('');
            setTestText('');
          }}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>

      {/* Pattern + Flags Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
        <div className="lg:col-span-8 space-y-1.5">
          <label htmlFor="regex-pattern" className="block text-xs font-semibold text-slate-500 dark:text-slate-400">
            Regular Expression Pattern
          </label>
          <div className="flex items-center rounded-2xl bg-[#F5F3FF]/70 dark:bg-[#100B24] border border-violet-200 dark:border-violet-800 px-4 py-2.5 focus-within:ring-2 focus-within:ring-[#7C3AED]/40">
            <span className="font-mono text-base text-[#7C3AED] font-bold select-none">/</span>
            <input
              id="regex-pattern"
              type="text"
              value={pattern}
              onChange={(e) => setPattern(e.target.value)}
              placeholder="Enter regex pattern..."
              spellCheck={false}
              className="w-full bg-transparent px-2 font-mono text-sm text-[#1E1B4B] dark:text-white focus:outline-none"
            />
            <span className="font-mono text-base text-[#7C3AED] font-bold select-none">
              /{flagStr}
            </span>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-1.5">
          <span className="block text-xs font-semibold text-slate-500 dark:text-slate-400">
            Flags
          </span>
          <div className="flex items-center gap-1.5">
            {[
              { f: 'g', title: 'Global match' },
              { f: 'i', title: 'Case-insensitive' },
              { f: 'm', title: 'Multiline (^ and $ match line breaks)' },
              { f: 's', title: 'DotAll (. matches newlines)' },
              { f: 'u', title: 'Unicode mode' },
            ].map((item) => (
              <button
                key={item.f}
                type="button"
                title={item.title}
                onClick={() => toggleFlag(item.f)}
                className={`w-10 h-10 rounded-xl font-mono text-sm font-bold transition-colors ${
                  flags.includes(item.f)
                    ? 'bg-[#7C3AED] text-white shadow-sm'
                    : 'bg-[#F5F3FF] dark:bg-[#100B24] text-slate-500 dark:text-slate-400 border border-violet-200 dark:border-violet-800'
                }`}
              >
                {item.f}
              </button>
            ))}
          </div>
        </div>
      </div>

      {error && (
        <div role="alert" className="flex items-start gap-2.5 p-4 rounded-2xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 text-sm text-red-700 dark:text-red-300">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold">Regular Expression Syntax Error</p>
            <p className="mt-0.5 font-mono text-xs">{error}</p>
          </div>
        </div>
      )}

      {/* Test String + Highlighted Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="space-y-2">
          <label htmlFor="regex-text" className="block text-xs font-semibold text-slate-500 dark:text-slate-400">
            Test String
          </label>
          <textarea
            id="regex-text"
            value={testText}
            onChange={(e) => setTestText(e.target.value)}
            rows={8}
            spellCheck={false}
            placeholder="Paste sample text to match against..."
            className="w-full rounded-2xl bg-[#F5F3FF]/60 dark:bg-[#100B24] border border-violet-200/80 dark:border-violet-800/70 p-4 font-mono text-[13px] leading-relaxed text-[#1E1B4B] dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/40"
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>Highlighted Matches</span>
            <span className="font-mono tabular-nums text-[#7C3AED] dark:text-[#A78BFA]">
              {matches.length} {matches.length === 1 ? 'match' : 'matches'}
            </span>
          </div>
          <div className="min-h-[208px] max-h-[260px] overflow-y-auto rounded-2xl bg-[#F5F3FF]/40 dark:bg-[#0C081B] border border-violet-200/80 dark:border-violet-800/70 p-4 font-mono text-[13px] leading-relaxed whitespace-pre-wrap break-words text-[#1E1B4B] dark:text-slate-200">
            {highlightedSegments.map((seg) =>
              seg.isMatch ? (
                <mark
                  key={seg.idx}
                  className="bg-[#7C3AED]/25 dark:bg-[#7C3AED]/50 text-[#1E1B4B] dark:text-white rounded px-0.5 border-b-2 border-[#06B6D4]"
                >
                  {seg.text}
                </mark>
              ) : (
                <React.Fragment key={seg.idx}>{seg.text}</React.Fragment>
              )
            )}
          </div>
        </div>
      </div>

      {/* Matches Detail Table */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-[#1E1B4B] dark:text-white">
            Match Details ({matches.length})
          </h3>
          {matches.length > 0 && (
            <button
              type="button"
              onClick={async () => {
                await navigator.clipboard.writeText(matches.map((m) => m.match).join('\n'));
                setCopied(true);
                setTimeout(() => setCopied(false), 1600);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#F5F3FF] dark:bg-violet-950/70 text-[#7C3AED] dark:text-[#A78BFA] text-xs font-semibold"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied Matches' : 'Copy Matches'}</span>
            </button>
          )}
        </div>

        {matches.length === 0 ? (
          <p className="text-xs text-slate-500 dark:text-slate-400 py-3">
            No matches found for the current pattern and test string.
          </p>
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-violet-100 dark:border-violet-900/50">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F5F3FF] dark:bg-[#100B24] text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                <tr>
                  <th className="px-4 py-3 font-bold">#</th>
                  <th className="px-4 py-3 font-bold">Match</th>
                  <th className="px-4 py-3 font-bold">Index</th>
                  <th className="px-4 py-3 font-bold">Capture Groups</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-violet-100/80 dark:divide-violet-900/50 font-mono">
                {matches.map((m, i) => (
                  <tr key={`${m.index}-${i}`} className="bg-white dark:bg-[#171133]">
                    <td className="px-4 py-2.5 tabular-nums text-slate-400">{i + 1}</td>
                    <td className="px-4 py-2.5 font-semibold text-[#7C3AED] dark:text-[#A78BFA]">
                      {m.match || '(empty)'}
                    </td>
                    <td className="px-4 py-2.5 tabular-nums text-slate-600 dark:text-slate-300">
                      {m.index}..{m.index + m.length}
                    </td>
                    <td className="px-4 py-2.5 text-slate-600 dark:text-slate-300">
                      {m.groups.length > 0
                        ? m.groups.map((g, gi) => `$${gi + 1}: "${g}"`).join(', ')
                        : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================================
   16. TIMESTAMP CONVERTER
   ============================================================================ */
export function TimestampConverterTool() {
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [running, setRunning] = useState(true);
  const [epochInput, setEpochInput] = useState(() => String(Math.floor(Date.now() / 1000)));
  const [unit, setUnit] = useState<'auto' | 'seconds' | 'milliseconds'>('auto');
  const [dateInput, setDateInput] = useState(() => {
    const d = new Date();
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(
      d.getHours()
    )}:${pad(d.getMinutes())}`;
  });
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setNowMs(Date.now()), 1000);
    return () => clearInterval(id);
  }, [running]);

  const copyText = async (val: string, key: string) => {
    await navigator.clipboard.writeText(val);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1500);
  };

  const epochParsed = useMemo(() => {
    const cleaned = epochInput.trim();
    if (!cleaned || !/^-?\d+$/.test(cleaned)) {
      return { valid: false as const, error: 'Enter a valid integer Unix timestamp (seconds or milliseconds).' };
    }
    const num = Number(cleaned);
    const detectedUnit =
      unit === 'auto' ? (Math.abs(num) >= 1e11 ? 'milliseconds' : 'seconds') : unit;
    const ms = detectedUnit === 'seconds' ? num * 1000 : num;
    const date = new Date(ms);
    if (Number.isNaN(date.getTime())) {
      return { valid: false as const, error: 'Timestamp is out of valid JavaScript Date range.' };
    }
    const diffSec = Math.round((ms - nowMs) / 1000);
    const absSec = Math.abs(diffSec);
    let relative = 'Just now';
    if (absSec >= 86400) {
      const days = Math.round(absSec / 86400);
      relative = diffSec >= 0 ? `In ${days} day(s)` : `${days} day(s) ago`;
    } else if (absSec >= 3600) {
      const hrs = Math.round(absSec / 3600);
      relative = diffSec >= 0 ? `In ${hrs} hour(s)` : `${hrs} hour(s) ago`;
    } else if (absSec >= 60) {
      const mins = Math.round(absSec / 60);
      relative = diffSec >= 0 ? `In ${mins} minute(s)` : `${mins} minute(s) ago`;
    }
    return {
      valid: true as const,
      detectedUnit,
      utcIso: date.toISOString(),
      utcString: date.toUTCString(),
      localString: date.toLocaleString(undefined, {
        dateStyle: 'full',
        timeStyle: 'long',
      }),
      seconds: Math.floor(ms / 1000),
      milliseconds: ms,
      relative,
    };
  }, [epochInput, unit, nowMs]);

  const dateToEpoch = useMemo(() => {
    if (!dateInput) return null;
    const d = new Date(dateInput);
    if (Number.isNaN(d.getTime())) return null;
    return {
      seconds: Math.floor(d.getTime() / 1000),
      milliseconds: d.getTime(),
      iso: d.toISOString(),
    };
  }, [dateInput]);

  return (
    <div className="space-y-6">
      {/* Live Current Unix Epoch Strip */}
      <div className="rounded-2xl bg-[#F5F3FF] dark:bg-[#100B24] border border-violet-200/80 dark:border-violet-800/70 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#7C3AED] dark:text-[#A78BFA] flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" />
            <span>Current Unix Epoch (Seconds)</span>
          </p>
          <p className="mt-1 text-2xl sm:text-3xl font-extrabold font-mono tabular-nums text-[#1E1B4B] dark:text-white">
            {Math.floor(nowMs / 1000)}
          </p>
          <p className="mt-0.5 text-xs font-mono text-slate-500 dark:text-slate-400">
            Milliseconds: {nowMs}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white dark:bg-[#171133] border border-violet-200 dark:border-violet-800 text-xs font-semibold text-[#1E1B4B] dark:text-white"
          >
            {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{running ? 'Pause' : 'Resume'}</span>
          </button>
          <button
            type="button"
            onClick={() => setEpochInput(String(Math.floor(Date.now() / 1000)))}
            className="px-3.5 py-2 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-semibold"
          >
            Use Current Time
          </button>
        </div>
      </div>

      {/* Bidirectional Converters */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Unix -> Human Date */}
        <div className="space-y-4 rounded-2xl border border-violet-100 dark:border-violet-900/60 p-5 bg-[#F5F3FF]/30 dark:bg-[#100B24]/50">
          <h3 className="text-base font-bold text-[#1E1B4B] dark:text-white">
            1. Unix Timestamp to Date
          </h3>

          <div className="flex flex-wrap gap-2">
            <input
              type="text"
              value={epochInput}
              onChange={(e) => setEpochInput(e.target.value)}
              placeholder="e.g., 1735689600"
              aria-label="Unix timestamp input"
              className="flex-1 min-w-[160px] px-4 py-2.5 rounded-xl bg-white dark:bg-[#171133] border border-violet-200 dark:border-violet-800 font-mono text-sm text-[#1E1B4B] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/40"
            />
            <select
              value={unit}
              onChange={(e) => setUnit(e.target.value as 'auto' | 'seconds' | 'milliseconds')}
              aria-label="Timestamp unit"
              className="px-3 py-2.5 rounded-xl bg-white dark:bg-[#171133] border border-violet-200 dark:border-violet-800 text-xs font-semibold text-[#1E1B4B] dark:text-white"
            >
              <option value="auto">Auto-detect</option>
              <option value="seconds">Seconds (s)</option>
              <option value="milliseconds">Milliseconds (ms)</option>
            </select>
          </div>

          {!epochParsed.valid ? (
            <p className="text-xs text-red-600 dark:text-red-400 font-medium">{epochParsed.error}</p>
          ) : (
            <div className="space-y-2.5 text-xs">
              {[
                { label: 'Detected Unit', value: epochParsed.detectedUnit, key: 'unit' },
                { label: 'UTC (ISO 8601)', value: epochParsed.utcIso, key: 'iso' },
                { label: 'UTC (RFC 2822)', value: epochParsed.utcString, key: 'rfc' },
                { label: 'Your Local Time', value: epochParsed.localString, key: 'local' },
                { label: 'Relative', value: epochParsed.relative, key: 'rel' },
              ].map((row) => (
                <div
                  key={row.key}
                  className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-white dark:bg-[#171133] border border-violet-100 dark:border-violet-900/50"
                >
                  <div className="min-w-0">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      {row.label}
                    </span>
                    <span className="font-mono text-xs text-[#1E1B4B] dark:text-slate-100 break-all">
                      {row.value}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText(row.value, row.key)}
                    className="p-1.5 rounded-lg text-[#7C3AED] dark:text-[#A78BFA] hover:bg-[#F5F3FF] dark:hover:bg-violet-950 shrink-0"
                    aria-label={`Copy ${row.label}`}
                  >
                    {copiedKey === row.key ? (
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Human Date -> Unix */}
        <div className="space-y-4 rounded-2xl border border-violet-100 dark:border-violet-900/60 p-5 bg-[#F5F3FF]/30 dark:bg-[#100B24]/50">
          <h3 className="text-base font-bold text-[#1E1B4B] dark:text-white">
            2. Date &amp; Time to Unix Timestamp
          </h3>

          <input
            type="datetime-local"
            value={dateInput}
            onChange={(e) => setDateInput(e.target.value)}
            aria-label="Pick local date and time"
            className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-[#171133] border border-violet-200 dark:border-violet-800 font-mono text-sm text-[#1E1B4B] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/40"
          />

          {dateToEpoch && (
            <div className="space-y-2.5 text-xs">
              {[
                { label: 'Unix Seconds', value: String(dateToEpoch.seconds), key: 'd-sec' },
                { label: 'Unix Milliseconds', value: String(dateToEpoch.milliseconds), key: 'd-ms' },
                { label: 'UTC ISO-8601', value: dateToEpoch.iso, key: 'd-iso' },
              ].map((row) => (
                <div
                  key={row.key}
                  className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-white dark:bg-[#171133] border border-violet-100 dark:border-violet-900/50"
                >
                  <div className="min-w-0">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      {row.label}
                    </span>
                    <span className="font-mono text-sm font-bold tabular-nums text-[#7C3AED] dark:text-[#A78BFA] break-all">
                      {row.value}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText(row.value, row.key)}
                    className="p-1.5 rounded-lg text-[#7C3AED] dark:text-[#A78BFA] hover:bg-[#F5F3FF] dark:hover:bg-violet-950 shrink-0"
                    aria-label={`Copy ${row.label}`}
                  >
                    {copiedKey === row.key ? (
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   17. HASH GENERATOR (WEB CRYPTO API: SHA-256, SHA-384, SHA-512)
   ============================================================================ */
export function HashGeneratorTool() {
  const [input, setInput] = useState('RajDevBox — Client-Side Web Crypto Hashing');
  const [uppercase, setUppercase] = useState(false);
  const [hashes, setHashes] = useState<{
    'SHA-256': string;
    'SHA-384': string;
    'SHA-512': string;
  }>({ 'SHA-256': '', 'SHA-384': '', 'SHA-512': '' });
  const [error, setError] = useState<string | null>(null);
  const [copiedAlg, setCopiedAlg] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        setError(null);
        const [h256, h384, h512] = await Promise.all([
          computeShaDigest('SHA-256', input),
          computeShaDigest('SHA-384', input),
          computeShaDigest('SHA-512', input),
        ]);
        if (active) {
          setHashes({ 'SHA-256': h256, 'SHA-384': h384, 'SHA-512': h512 });
        }
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : 'Unable to compute hashes.');
        }
      }
    })();
    return () => {
      active = false;
    };
  }, [input]);

  const formatHash = (h: string) => (uppercase ? h.toUpperCase() : h);

  const copyHash = async (alg: string, val: string) => {
    await navigator.clipboard.writeText(val);
    setCopiedAlg(alg);
    setTimeout(() => setCopiedAlg(null), 1600);
  };

  return (
    <div className="space-y-5">
      {/* Mandatory one-way cryptographic notice */}
      <div className="flex items-start gap-3 p-4 rounded-2xl bg-[#F5F3FF] dark:bg-violet-950/50 border border-violet-200/80 dark:border-violet-800/70 text-xs sm:text-sm text-[#1E1B4B] dark:text-slate-200">
        <Info className="w-5 h-5 text-[#7C3AED] dark:text-[#A78BFA] shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong>One-Way Cryptographic Operation:</strong> SHA-256, SHA-384, and SHA-512 are
          irreversible cryptographic hash functions computed locally via the browser Web Crypto API.
          Hashes cannot be decrypted or converted back into the original input text.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300 cursor-pointer">
          <input
            type="checkbox"
            checked={uppercase}
            onChange={(e) => setUppercase(e.target.checked)}
            className="w-4 h-4 accent-[#7C3AED]"
          />
          <span>Uppercase Hexadecimal Output</span>
        </label>

        <button
          type="button"
          onClick={() => setInput('')}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>

      <div className="space-y-2">
        <label htmlFor="hash-input" className="block text-xs font-semibold text-slate-500 dark:text-slate-400">
          Input Text to Hash
        </label>
        <textarea
          id="hash-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={5}
          placeholder="Type or paste any text to compute SHA-256, SHA-384, and SHA-512 digests..."
          className="w-full rounded-2xl bg-[#F5F3FF]/60 dark:bg-[#100B24] border border-violet-200/80 dark:border-violet-800/70 p-4 font-mono text-[13px] text-[#1E1B4B] dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/40"
        />
      </div>

      {error && (
        <div role="alert" className="p-4 rounded-2xl bg-red-50 dark:bg-red-950/40 border border-red-200 text-sm text-red-700 dark:text-red-300">
          {error}
        </div>
      )}

      <div className="space-y-3">
        {(['SHA-256', 'SHA-384', 'SHA-512'] as const).map((alg) => {
          const val = formatHash(hashes[alg]);
          const bits = alg === 'SHA-256' ? 256 : alg === 'SHA-384' ? 384 : 512;
          return (
            <div
              key={alg}
              className="rounded-2xl bg-[#F5F3FF]/50 dark:bg-[#100B24] border border-violet-200/80 dark:border-violet-900/60 p-4 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#7C3AED] dark:text-[#A78BFA]" />
                  <span className="text-xs font-extrabold tracking-wider uppercase text-[#1E1B4B] dark:text-white">
                    {alg}
                  </span>
                  <span className="text-xs text-slate-400 font-mono tabular-nums">
                    ({bits}-bit &middot; {val.length} hex chars)
                  </span>
                </div>
                <button
                  type="button"
                  disabled={!val}
                  onClick={() => copyHash(alg, val)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-[#171133] border border-violet-200 dark:border-violet-800 text-xs font-semibold text-[#7C3AED] dark:text-[#A78BFA]"
                >
                  {copiedAlg === alg ? (
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>{copiedAlg === alg ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <code className="block font-mono text-xs sm:text-[13px] break-all text-[#1E1B4B] dark:text-cyan-100 leading-relaxed">
                {val}
              </code>
            </div>
          );
        })}
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => {
            const report = `SHA-256: ${formatHash(hashes['SHA-256'])}\nSHA-384: ${formatHash(
              hashes['SHA-384']
            )}\nSHA-512: ${formatHash(hashes['SHA-512'])}\n`;
            downloadTextFile(report, 'sha-hashes.txt');
          }}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#F5F3FF] dark:bg-violet-950/70 text-[#7C3AED] dark:text-[#A78BFA] text-xs font-semibold"
        >
          <Download className="w-4 h-4" />
          <span>Download All Hashes (.txt)</span>
        </button>
      </div>
    </div>
  );
}

/* ============================================================================
   18. COLOR CODE CONVERTER (HEX <-> RGB <-> HSL + WCAG CONTRAST)
   ============================================================================ */
const COLOR_PRESETS = [
  { name: 'Primary Purple', hex: '#7C3AED' },
  { name: 'Secondary Cyan', hex: '#06B6D4' },
  { name: 'Accent Lavender', hex: '#A78BFA' },
  { name: 'Deep Indigo', hex: '#1E1B4B' },
  { name: 'Emerald', hex: '#10B981' },
  { name: 'Amber', hex: '#F59E0B' },
];

export function ColorCodeConverterTool() {
  const [rgb, setRgb] = useState<RgbColor>({ r: 124, g: 58, b: 237 });
  const [hexInput, setHexInput] = useState('#7C3AED');
  const [hexError, setHexError] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const hex = rgbToHex(rgb);
  const hsl = rgbToHsl(rgb);

  const contrastWhite = contrastRatio(rgb, { r: 255, g: 255, b: 255 });
  const contrastDark = contrastRatio(rgb, { r: 30, g: 27, b: 75 });

  const updateFromRgb = (next: RgbColor) => {
    const clamped = {
      r: Math.max(0, Math.min(255, Math.round(next.r) || 0)),
      g: Math.max(0, Math.min(255, Math.round(next.g) || 0)),
      b: Math.max(0, Math.min(255, Math.round(next.b) || 0)),
    };
    setRgb(clamped);
    setHexInput(rgbToHex(clamped));
    setHexError(false);
  };

  const handleHexChange = (val: string) => {
    setHexInput(val);
    const parsed = parseHex(val);
    if (parsed) {
      setRgb(parsed);
      setHexError(false);
    } else {
      setHexError(true);
    }
  };

  const updateFromHsl = (nextH: number, nextS: number, nextL: number) => {
    const converted = hslToRgb({ h: nextH, s: nextS, l: nextL });
    updateFromRgb(converted);
  };

  const copyVal = async (val: string, key: string) => {
    await navigator.clipboard.writeText(val);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1500);
  };

  const cssFormats = [
    { key: 'hex', label: 'HEX', value: hex },
    { key: 'rgb', label: 'RGB', value: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})` },
    { key: 'rgba', label: 'RGBA', value: `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 1)` },
    { key: 'hsl', label: 'HSL', value: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)` },
    { key: 'cssvar', label: 'CSS Variable', value: `--color-accent: ${hex};` },
  ];

  return (
    <div className="space-y-6">
      {/* Presets & Reset */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-violet-100 dark:border-violet-900/50">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Presets:</span>
          {COLOR_PRESETS.map((p) => (
            <button
              key={p.hex}
              type="button"
              onClick={() => handleHexChange(p.hex)}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#F5F3FF] dark:bg-[#100B24] border border-violet-100 dark:border-violet-900/60 text-xs font-semibold text-[#1E1B4B] dark:text-slate-200 hover:border-[#7C3AED]"
            >
              <span
                className="w-3.5 h-3.5 rounded-full border border-black/10"
                style={{ backgroundColor: p.hex }}
                aria-hidden="true"
              />
              <span>{p.name}</span>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => handleHexChange('#7C3AED')}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>

      {/* Swatch + Interactive Inputs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Live Swatch & WCAG Contrast */}
        <div className="lg:col-span-5 space-y-4">
          <div
            className="h-44 rounded-[22px] border border-black/10 shadow-inner flex flex-col items-center justify-center p-6 transition-colors"
            style={{ backgroundColor: hex }}
          >
            <p
              className="text-xl font-extrabold font-mono tracking-tight"
              style={{ color: contrastWhite >= contrastDark ? '#FFFFFF' : '#1E1B4B' }}
            >
              {hex}
            </p>
            <p
              className="mt-1 text-xs font-semibold"
              style={{ color: contrastWhite >= contrastDark ? '#F5F3FF' : '#1E1B4B' }}
            >
              rgb({rgb.r}, {rgb.g}, {rgb.b}) &middot; hsl({hsl.h}, {hsl.s}%, {hsl.l}%)
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="p-3.5 rounded-2xl bg-[#F5F3FF] dark:bg-[#100B24] border border-violet-100 dark:border-violet-900/60">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                On White Text
              </p>
              <p className="mt-1 text-base font-extrabold font-mono tabular-nums text-[#1E1B4B] dark:text-white">
                {contrastWhite}:1
              </p>
              <p className="text-[11px] font-semibold text-slate-500">
                {contrastWhite >= 7 ? 'WCAG AAA Pass' : contrastWhite >= 4.5 ? 'WCAG AA Pass' : 'Large Text Only'}
              </p>
            </div>
            <div className="p-3.5 rounded-2xl bg-[#F5F3FF] dark:bg-[#100B24] border border-violet-100 dark:border-violet-900/60">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                On Dark Text
              </p>
              <p className="mt-1 text-base font-extrabold font-mono tabular-nums text-[#1E1B4B] dark:text-white">
                {contrastDark}:1
              </p>
              <p className="text-[11px] font-semibold text-slate-500">
                {contrastDark >= 7 ? 'WCAG AAA Pass' : contrastDark >= 4.5 ? 'WCAG AA Pass' : 'Low Contrast'}
              </p>
            </div>
          </div>
        </div>

        {/* HEX, RGB, HSL Editors */}
        <div className="lg:col-span-7 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="color-hex-in" className="block text-xs font-semibold text-slate-500 dark:text-slate-400">
                HEX Color Code
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={hex}
                  onChange={(e) => handleHexChange(e.target.value)}
                  aria-label="Color wheel picker"
                  className="w-11 h-11 rounded-xl border border-violet-200 dark:border-violet-800 cursor-pointer bg-transparent"
                />
                <input
                  id="color-hex-in"
                  type="text"
                  value={hexInput}
                  onChange={(e) => handleHexChange(e.target.value)}
                  placeholder="#7C3AED"
                  className={`w-full px-3.5 py-2.5 rounded-xl bg-[#F5F3FF]/60 dark:bg-[#100B24] border font-mono text-sm text-[#1E1B4B] dark:text-white focus:outline-none ${
                    hexError ? 'border-red-400' : 'border-violet-200 dark:border-violet-800'
                  }`}
                />
              </div>
              {hexError && (
                <p className="text-[11px] text-red-500">Enter a 3- or 6-digit HEX code (e.g. #7C3AED).</p>
              )}
            </div>

            <div className="space-y-1.5">
              <span className="block text-xs font-semibold text-slate-500 dark:text-slate-400">
                RGB Channels (0–255)
              </span>
              <div className="grid grid-cols-3 gap-2">
                {(['r', 'g', 'b'] as const).map((ch) => (
                  <input
                    key={ch}
                    type="number"
                    min={0}
                    max={255}
                    aria-label={`RGB ${ch.toUpperCase()}`}
                    value={rgb[ch]}
                    onChange={(e) => updateFromRgb({ ...rgb, [ch]: Number(e.target.value) })}
                    className="w-full px-2.5 py-2.5 rounded-xl bg-[#F5F3FF]/60 dark:bg-[#100B24] border border-violet-200 dark:border-violet-800 font-mono text-sm text-center text-[#1E1B4B] dark:text-white"
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <span className="block text-xs font-semibold text-slate-500 dark:text-slate-400">
              HSL Controls (Hue 0–360°, Saturation %, Lightness %)
            </span>
            <div className="grid grid-cols-3 gap-2">
              <input
                type="number"
                min={0}
                max={360}
                aria-label="HSL Hue"
                value={hsl.h}
                onChange={(e) => updateFromHsl(Number(e.target.value), hsl.s, hsl.l)}
                className="w-full px-3 py-2.5 rounded-xl bg-[#F5F3FF]/60 dark:bg-[#100B24] border border-violet-200 dark:border-violet-800 font-mono text-sm text-center text-[#1E1B4B] dark:text-white"
              />
              <input
                type="number"
                min={0}
                max={100}
                aria-label="HSL Saturation"
                value={hsl.s}
                onChange={(e) => updateFromHsl(hsl.h, Number(e.target.value), hsl.l)}
                className="w-full px-3 py-2.5 rounded-xl bg-[#F5F3FF]/60 dark:bg-[#100B24] border border-violet-200 dark:border-violet-800 font-mono text-sm text-center text-[#1E1B4B] dark:text-white"
              />
              <input
                type="number"
                min={0}
                max={100}
                aria-label="HSL Lightness"
                value={hsl.l}
                onChange={(e) => updateFromHsl(hsl.h, hsl.s, Number(e.target.value))}
                className="w-full px-3 py-2.5 rounded-xl bg-[#F5F3FF]/60 dark:bg-[#100B24] border border-violet-200 dark:border-violet-800 font-mono text-sm text-center text-[#1E1B4B] dark:text-white"
              />
            </div>
          </div>

          {/* Copyable Values List */}
          <div className="space-y-2 pt-1">
            {cssFormats.map((item) => (
              <div
                key={item.key}
                className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-[#F5F3FF]/70 dark:bg-[#100B24] border border-violet-100 dark:border-violet-900/50"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 w-20 shrink-0">
                    {item.label}
                  </span>
                  <code className="text-xs sm:text-sm font-mono font-semibold text-[#1E1B4B] dark:text-cyan-100 truncate">
                    {item.value}
                  </code>
                </div>
                <button
                  type="button"
                  onClick={() => copyVal(item.value, item.key)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white dark:bg-[#171133] border border-violet-200 dark:border-violet-800 text-xs font-semibold text-[#7C3AED] dark:text-[#A78BFA] shrink-0"
                >
                  {copiedKey === item.key ? (
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>{copiedKey === item.key ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
