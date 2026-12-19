import React, { useEffect, useMemo, useState } from 'react';
import { RefreshCw, Pause, Play } from 'lucide-react';
import {
  computeShaHash,
  contrastRatio,
  generateUuidV4,
  hexToRgb,
  hslToRgb,
  rgbToHex,
  rgbToHsl,
} from '../utils/devEngines';
import {
  CopyButton,
  DownloadButton,
  EDITOR_TEXTAREA_CLASS,
  PRIMARY_ACTION_CLASS,
  ResetButton,
} from './ToolUiPrimitives';

export function UuidGeneratorTool() {
  const [count, setCount] = useState(5);
  const [uppercase, setUppercase] = useState(false);
  const [hyphens, setHyphens] = useState(true);
  const [format, setFormat] = useState<'plain' | 'json' | 'csv'>('plain');
  const [uuids, setUuids] = useState<string[]>(() => Array.from({ length: 5 }, () => generateUuidV4()));

  const regenerate = (nextCount = count) => {
    const safe = Math.max(1, Math.min(100, nextCount));
    setUuids(Array.from({ length: safe }, () => generateUuidV4()));
  };

  const formattedOutput = useMemo(() => {
    const transformed = uuids.map((id) => {
      let s = hyphens ? id : id.replace(/-/g, '');
      return uppercase ? s.toUpperCase() : s.toLowerCase();
    });
    if (format === 'json') return JSON.stringify(transformed, null, 2);
    if (format === 'csv') return transformed.map((id) => `"${id}"`).join(', ');
    return transformed.join('\n');
  }, [uuids, uppercase, hyphens, format]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#64748B] dark:text-slate-300">
            Count
            <input
              type="number"
              min={1}
              max={100}
              value={count}
              onChange={(e) => setCount(Math.max(1, Math.min(100, Number(e.target.value) || 1)))}
              className="w-16 rounded-xl border border-[#DCE4EF] dark:border-slate-700 bg-white dark:bg-[#1E293B] px-2.5 py-1.5 text-xs text-[#172033] dark:text-white"
            />
          </label>
          <select
            value={format}
            onChange={(e) => setFormat(e.target.value as 'plain' | 'json' | 'csv')}
            className="rounded-xl border border-[#DCE4EF] dark:border-slate-700 bg-white dark:bg-[#1E293B] px-3 py-1.5 text-xs font-semibold text-[#172033] dark:text-white"
          >
            <option value="plain">Plain List</option>
            <option value="json">JSON Array</option>
            <option value="csv">Quoted CSV</option>
          </select>
          <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] dark:text-slate-300 cursor-pointer">
            <input type="checkbox" checked={uppercase} onChange={(e) => setUppercase(e.target.checked)} className="accent-[#2563EB]" />
            Uppercase
          </label>
          <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] dark:text-slate-300 cursor-pointer">
            <input type="checkbox" checked={hyphens} onChange={(e) => setHyphens(e.target.checked)} className="accent-[#2563EB]" />
            Hyphens
          </label>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => regenerate()} className={PRIMARY_ACTION_CLASS}>
            <RefreshCw className="w-4 h-4" />
            Generate UUIDs
          </button>
          <CopyButton text={formattedOutput} />
          <DownloadButton text={formattedOutput} filename="uuids.txt" />
        </div>
      </div>
      <textarea value={formattedOutput} readOnly className={EDITOR_TEXTAREA_CLASS} spellCheck={false} />
    </div>
  );
}

export function RegexTesterTool() {
  const [pattern, setPattern] = useState('v(?<major>\\d+)\\.(?<minor>\\d+)\\.(?<patch>\\d+)');
  const [flags, setFlags] = useState<string[]>(['g', 'i']);
  const [text, setText] = useState('Released v2.4.1 on Monday, patched v2.4.2 and tested V3.0.0-beta.');

  const toggleFlag = (flag: string) => {
    setFlags((prev) => (prev.includes(flag) ? prev.filter((f) => f !== flag) : [...prev, flag]));
  };

  const result = useMemo(() => {
    if (!pattern) return { error: '', matches: [] as { match: string; index: number; groups: string[] }[], parts: [{ text, highlight: false }] };
    try {
      const flagStr = flags.join('');
      const rx = new RegExp(pattern, flagStr);
      const matches: { match: string; index: number; groups: string[] }[] = [];
      const parts: { text: string; highlight: boolean }[] = [];

      if (flags.includes('g')) {
        let lastIndex = 0;
        let m: RegExpExecArray | null;
        let guard = 0;
        while ((m = rx.exec(text)) !== null && guard < 1000) {
          guard += 1;
          if (m.index > lastIndex) {
            parts.push({ text: text.slice(lastIndex, m.index), highlight: false });
          }
          parts.push({ text: m[0], highlight: true });
          matches.push({ match: m[0], index: m.index, groups: m.slice(1).map((g) => g ?? '') });
          lastIndex = m.index + m[0].length;
          if (m[0].length === 0) rx.lastIndex += 1;
        }
        if (lastIndex < text.length) parts.push({ text: text.slice(lastIndex), highlight: false });
      } else {
        const m = rx.exec(text);
        if (m) {
          if (m.index > 0) parts.push({ text: text.slice(0, m.index), highlight: false });
          parts.push({ text: m[0], highlight: true });
          if (m.index + m[0].length < text.length) parts.push({ text: text.slice(m.index + m[0].length), highlight: false });
          matches.push({ match: m[0], index: m.index, groups: m.slice(1).map((g) => g ?? '') });
        } else {
          parts.push({ text, highlight: false });
        }
      }
      return { error: '', matches, parts };
    } catch (err) {
      return { error: err instanceof Error ? err.message : 'Invalid regular expression', matches: [], parts: [{ text, highlight: false }] };
    }
  }, [pattern, flags, text]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex-1 min-w-[220px] flex items-center rounded-2xl border border-[#DCE4EF] dark:border-slate-700 bg-[#F8FAFF] dark:bg-[#0B1220] px-3">
          <span className="font-mono text-sm text-[#64748B]">/</span>
          <input
            type="text"
            value={pattern}
            onChange={(e) => setPattern(e.target.value)}
            placeholder="Pattern..."
            className="flex-1 bg-transparent py-2.5 px-1 font-mono text-sm text-[#172033] dark:text-white focus:outline-none"
          />
          <span className="font-mono text-sm text-[#64748B]">/{flags.join('')}</span>
        </div>
        <div className="flex items-center gap-1">
          {['g', 'i', 'm', 's', 'u'].map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => toggleFlag(f)}
              className={`w-9 h-9 rounded-xl font-mono text-xs font-bold border transition-colors ${
                flags.includes(f)
                  ? 'bg-[#2563EB] text-white border-[#2563EB]'
                  : 'bg-white dark:bg-[#1E293B] text-[#64748B] border-[#DCE4EF] dark:border-slate-700'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {result.error && (
        <div className="rounded-2xl border border-rose-200 dark:border-rose-900/60 bg-rose-50 dark:bg-rose-950/30 p-3 text-xs font-mono text-rose-700 dark:text-rose-300">
          {result.error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <textarea value={text} onChange={(e) => setText(e.target.value)} className={EDITOR_TEXTAREA_CLASS} spellCheck={false} />
        <div className="rounded-2xl border border-[#DCE4EF] dark:border-slate-700 bg-[#F8FAFF] dark:bg-[#0B1220] p-4 min-h-[240px] font-mono text-xs sm:text-[13px] whitespace-pre-wrap break-words text-[#172033] dark:text-slate-100">
          {result.parts.map((part, i) =>
            part.highlight ? (
              <mark key={i} className="rounded bg-[#06B6D4]/25 dark:bg-[#06B6D4]/35 text-[#0B1220] dark:text-white px-0.5">
                {part.text}
              </mark>
            ) : (
              <React.Fragment key={i}>{part.text}</React.Fragment>
            )
          )}
        </div>
      </div>

      <div className="rounded-2xl border border-[#DCE4EF] dark:border-slate-800 bg-[#F4F8FF] dark:bg-[#0B1220] p-4">
        <p className="text-xs font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400 mb-3">
          Matches ({result.matches.length})
        </p>
        {result.matches.length === 0 ? (
          <p className="text-xs text-[#64748B]">No matches found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#DCE4EF] dark:border-slate-800 text-[#64748B]">
                  <th className="py-2 pr-4">#</th>
                  <th className="py-2 pr-4">Match</th>
                  <th className="py-2 pr-4">Index</th>
                  <th className="py-2">Capture Groups</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCE4EF]/60 dark:divide-slate-800/60 font-mono">
                {result.matches.map((m, i) => (
                  <tr key={`${m.index}-${i}`}>
                    <td className="py-2 pr-4 text-[#64748B]">{i + 1}</td>
                    <td className="py-2 pr-4 text-[#2563EB] dark:text-[#22D3EE]">{m.match}</td>
                    <td className="py-2 pr-4">{m.index}</td>
                    <td className="py-2">{m.groups.length ? m.groups.join(', ') : '—'}</td>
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

export function TimestampConverterTool() {
  const [nowSec, setNowSec] = useState(() => Math.floor(Date.now() / 1000));
  const [paused, setPaused] = useState(false);
  const [epochInput, setEpochInput] = useState(() => String(Math.floor(Date.now() / 1000)));
  const [dateInput, setDateInput] = useState(() => new Date().toISOString().slice(0, 16));

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => setNowSec(Math.floor(Date.now() / 1000)), 1000);
    return () => window.clearInterval(id);
  }, [paused]);

  const parsedEpoch = useMemo(() => {
    const raw = epochInput.trim();
    if (!raw || !/^-?\d+$/.test(raw)) return null;
    const num = Number(raw);
    const ms = Math.abs(num) >= 1e12 ? num : num * 1000;
    const date = new Date(ms);
    if (Number.isNaN(date.getTime())) return null;
    return {
      isMs: Math.abs(num) >= 1e12,
      iso: date.toISOString(),
      utc: date.toUTCString(),
      local: date.toString(),
    };
  }, [epochInput]);

  const parsedDate = useMemo(() => {
    if (!dateInput) return null;
    const d = new Date(dateInput);
    if (Number.isNaN(d.getTime())) return null;
    return { seconds: Math.floor(d.getTime() / 1000), ms: d.getTime(), iso: d.toISOString() };
  }, [dateInput]);

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-[#DCE4EF] dark:border-slate-800 bg-[#0B1220] text-white p-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">Current Unix Epoch (Seconds)</p>
          <p className="font-mono text-2xl font-bold text-[#22D3EE] tabular-nums">{nowSec}</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 hover:bg-white/20 px-3 py-1.5 text-xs font-semibold"
          >
            {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            {paused ? 'Resume' : 'Pause'}
          </button>
          <button
            type="button"
            onClick={() => setEpochInput(String(nowSec))}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] px-3 py-1.5 text-xs font-semibold"
          >
            Use Current
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="rounded-2xl border border-[#DCE4EF] dark:border-slate-800 bg-[#F4F8FF] dark:bg-[#0B1220] p-4 space-y-3">
          <label className="block text-xs font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
            Unix Timestamp → Human Date
          </label>
          <input
            type="text"
            value={epochInput}
            onChange={(e) => setEpochInput(e.target.value)}
            placeholder="e.g. 1735689600"
            className="w-full rounded-xl border border-[#DCE4EF] dark:border-slate-700 bg-white dark:bg-[#1E293B] px-3 py-2 font-mono text-sm text-[#172033] dark:text-white"
          />
          {parsedEpoch ? (
            <div className="space-y-2 text-xs font-mono text-[#172033] dark:text-slate-200">
              <p><span className="text-[#64748B]">Detected:</span> {parsedEpoch.isMs ? 'Milliseconds' : 'Seconds'}</p>
              <div className="flex items-center justify-between gap-2"><span className="truncate">{parsedEpoch.iso}</span><CopyButton text={parsedEpoch.iso} /></div>
              <p className="text-[#64748B] break-words">{parsedEpoch.local}</p>
            </div>
          ) : (
            <p className="text-xs text-rose-500">Enter a valid integer timestamp.</p>
          )}
        </div>

        <div className="rounded-2xl border border-[#DCE4EF] dark:border-slate-800 bg-[#F4F8FF] dark:bg-[#0B1220] p-4 space-y-3">
          <label className="block text-xs font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
            Date / Time → Unix Timestamp
          </label>
          <input
            type="datetime-local"
            value={dateInput}
            onChange={(e) => setDateInput(e.target.value)}
            className="w-full rounded-xl border border-[#DCE4EF] dark:border-slate-700 bg-white dark:bg-[#1E293B] px-3 py-2 font-mono text-sm text-[#172033] dark:text-white"
          />
          {parsedDate && (
            <div className="space-y-2 text-xs font-mono text-[#172033] dark:text-slate-200">
              <div className="flex items-center justify-between gap-2"><span>Seconds: {parsedDate.seconds}</span><CopyButton text={String(parsedDate.seconds)} /></div>
              <div className="flex items-center justify-between gap-2"><span>Millis: {parsedDate.ms}</span><CopyButton text={String(parsedDate.ms)} /></div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function HashGeneratorTool() {
  const [input, setInput] = useState('RajDevBox');
  const [uppercase, setUppercase] = useState(false);
  const [hashes, setHashes] = useState<{ sha256: string; sha384: string; sha512: string }>({
    sha256: '',
    sha384: '',
    sha512: '',
  });

  useEffect(() => {
    let active = true;
    const run = async () => {
      if (!input) {
        if (active) setHashes({ sha256: '', sha384: '', sha512: '' });
        return;
      }
      const [sha256, sha384, sha512] = await Promise.all([
        computeShaHash(input, 'SHA-256'),
        computeShaHash(input, 'SHA-384'),
        computeShaHash(input, 'SHA-512'),
      ]);
      if (active) setHashes({ sha256, sha384, sha512 });
    };
    run();
    return () => { active = false; };
  }, [input]);

  const fmt = (h: string) => (uppercase ? h.toUpperCase() : h);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#64748B] dark:text-slate-300 cursor-pointer">
          <input type="checkbox" checked={uppercase} onChange={(e) => setUppercase(e.target.checked)} className="accent-[#2563EB]" />
          Uppercase Hexadecimal
        </label>
        <ResetButton onClick={() => setInput('')} />
      </div>
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type text to compute SHA-2 digests via Web Crypto..."
        className="w-full min-h-[120px] rounded-2xl border border-[#DCE4EF] dark:border-slate-700 bg-[#F8FAFF] dark:bg-[#0B1220] p-4 font-mono text-sm text-[#172033] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/50"
      />
      <div className="space-y-3">
        {[
          { label: 'SHA-256', value: fmt(hashes.sha256) },
          { label: 'SHA-384', value: fmt(hashes.sha384) },
          { label: 'SHA-512', value: fmt(hashes.sha512) },
        ].map((row) => (
          <div key={row.label} className="rounded-2xl border border-[#DCE4EF] dark:border-slate-800 bg-[#F4F8FF] dark:bg-[#0B1220] p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB] dark:text-[#22D3EE]">{row.label}</span>
              <CopyButton text={row.value} />
            </div>
            <p className="font-mono text-xs break-all text-[#172033] dark:text-slate-100">{row.value || '—'}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ColorCodeConverterTool() {
  const [hex, setHex] = useState('#2563EB');

  const rgb = hexToRgb(hex) ?? { r: 37, g: 99, b: 235 };
  const hsl = rgbToHsl(rgb);
  const safeHex = rgbToHex(rgb);
  const onWhite = contrastRatio(rgb, { r: 255, g: 255, b: 255 });
  const onNavy = contrastRatio(rgb, { r: 11, g: 18, b: 32 });

  const rgbString = `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
  const hslString = `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;
  const cssVar = `--color-accent: ${safeHex};`;

  const updateRgb = (channel: 'r' | 'g' | 'b', val: number) => {
    const next = { ...rgb, [channel]: Math.max(0, Math.min(255, val || 0)) };
    setHex(rgbToHex(next));
  };

  const updateHsl = (channel: 'h' | 's' | 'l', val: number) => {
    const next = { ...hsl, [channel]: val || 0 };
    setHex(rgbToHex(hslToRgb(next)));
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
        <div
          className="h-28 rounded-2xl border border-[#DCE4EF] dark:border-slate-700 shadow-inner flex items-end p-3"
          style={{ backgroundColor: safeHex }}
        >
          <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-[#0B1220]/70 text-white backdrop-blur">
            {safeHex}
          </span>
        </div>
        <div className="space-y-2 md:col-span-2">
          <div className="flex items-center gap-3">
            <input
              type="color"
              value={safeHex}
              onChange={(e) => setHex(e.target.value.toUpperCase())}
              className="w-12 h-10 rounded-xl border border-[#DCE4EF] dark:border-slate-700 cursor-pointer bg-transparent"
              aria-label="Pick color"
            />
            <input
              type="text"
              value={hex}
              onChange={(e) => setHex(e.target.value)}
              className="flex-1 rounded-xl border border-[#DCE4EF] dark:border-slate-700 bg-white dark:bg-[#1E293B] px-3 py-2 font-mono text-sm text-[#172033] dark:text-white"
              aria-label="HEX color code"
            />
            <CopyButton text={safeHex} label="Copy HEX" />
          </div>
          <div className="flex flex-wrap gap-2">
            {['#0B1220', '#2563EB', '#06B6D4', '#8B5CF6', '#10B981', '#F59E0B'].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setHex(preset)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE4EF] dark:border-slate-700 bg-white dark:bg-[#1E293B] px-2 py-1 text-[11px] font-mono text-[#172033] dark:text-slate-200"
              >
                <span className="w-3 h-3 rounded-sm" style={{ backgroundColor: preset }} />
                {preset}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-[#DCE4EF] dark:border-slate-800 bg-[#F4F8FF] dark:bg-[#0B1220] p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#64748B]">RGB</span>
            <CopyButton text={rgbString} />
          </div>
          <div className="grid grid-cols-3 gap-2">
            {(['r', 'g', 'b'] as const).map((c) => (
              <label key={c} className="text-xs font-mono text-[#64748B]">
                {c.toUpperCase()}
                <input
                  type="number"
                  min={0}
                  max={255}
                  value={rgb[c]}
                  onChange={(e) => updateRgb(c, Number(e.target.value))}
                  className="mt-1 w-full rounded-xl border border-[#DCE4EF] dark:border-slate-700 bg-white dark:bg-[#1E293B] px-2.5 py-1.5 text-[#172033] dark:text-white"
                />
              </label>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-[#DCE4EF] dark:border-slate-800 bg-[#F4F8FF] dark:bg-[#0B1220] p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#64748B]">HSL</span>
            <CopyButton text={hslString} />
          </div>
          <div className="grid grid-cols-3 gap-2">
            <label className="text-xs font-mono text-[#64748B]">
              H
              <input type="number" min={0} max={360} value={hsl.h} onChange={(e) => updateHsl('h', Number(e.target.value))} className="mt-1 w-full rounded-xl border border-[#DCE4EF] dark:border-slate-700 bg-white dark:bg-[#1E293B] px-2.5 py-1.5 text-[#172033] dark:text-white" />
            </label>
            <label className="text-xs font-mono text-[#64748B]">
              S%
              <input type="number" min={0} max={100} value={hsl.s} onChange={(e) => updateHsl('s', Number(e.target.value))} className="mt-1 w-full rounded-xl border border-[#DCE4EF] dark:border-slate-700 bg-white dark:bg-[#1E293B] px-2.5 py-1.5 text-[#172033] dark:text-white" />
            </label>
            <label className="text-xs font-mono text-[#64748B]">
              L%
              <input type="number" min={0} max={100} value={hsl.l} onChange={(e) => updateHsl('l', Number(e.target.value))} className="mt-1 w-full rounded-xl border border-[#DCE4EF] dark:border-slate-700 bg-white dark:bg-[#1E293B] px-2.5 py-1.5 text-[#172033] dark:text-white" />
            </label>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-[#DCE4EF] bg-white p-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-[#64748B]">Contrast on White (#FFFFFF)</p>
            <p className="text-lg font-bold tabular-nums text-[#172033]">{onWhite.toFixed(2)}:1</p>
          </div>
          <span className="text-xs font-bold" style={{ color: onWhite >= 4.5 ? '#059669' : '#D97706' }}>
            {onWhite >= 7 ? 'WCAG AAA' : onWhite >= 4.5 ? 'WCAG AA' : onWhite >= 3 ? 'AA Large' : 'Low'}
          </span>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-[#0B1220] p-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-400">Contrast on Midnight Navy (#0B1220)</p>
            <p className="text-lg font-bold tabular-nums text-white">{onNavy.toFixed(2)}:1</p>
          </div>
          <span className="text-xs font-bold" style={{ color: onNavy >= 4.5 ? '#34D399' : '#FBBF24' }}>
            {onNavy >= 7 ? 'WCAG AAA' : onNavy >= 4.5 ? 'WCAG AA' : onNavy >= 3 ? 'AA Large' : 'Low'}
          </span>
        </div>
      </div>

      <div className="rounded-2xl border border-[#DCE4EF] dark:border-slate-800 bg-[#F4F8FF] dark:bg-[#0B1220] p-4 flex items-center justify-between gap-2">
        <code className="font-mono text-xs text-[#172033] dark:text-slate-200">{cssVar}</code>
        <CopyButton text={cssVar} />
      </div>
    </div>
  );
}
