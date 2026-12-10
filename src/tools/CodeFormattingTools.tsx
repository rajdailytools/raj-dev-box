import React, { useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Loader2,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import {
  byteLength,
  downloadTextFile,
  formatBytes,
  formatCssWithPrettier,
  formatHtmlWithPrettier,
  formatJsWithPrettier,
  sortJsonKeys,
  validateJsonWithDetails,
  JsonValidationResult,
} from '../utils/devEngines';

function useCopyState() {
  const [copied, setCopied] = useState(false);
  const copy = async (text: string) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback
    }
  };
  return { copied, copy };
}

/* ============================================================================
   1. JSON FORMATTER
   ============================================================================ */
const SAMPLE_JSON =
  '{"platform":"RajDevBox","founder":"Raj Singh Sengar","network":"RajToolBox Network","clientSide":true,"toolsCount":18,"categories":["Code Formatters","Code Validators","Code Minifiers","Encoding & Decoding"]}';

export function JsonFormatterTool() {
  const [input, setInput] = useState(SAMPLE_JSON);
  const [output, setOutput] = useState('');
  const [indent, setIndent] = useState<'2' | '4' | 'tab'>('2');
  const [sortKeys, setSortKeys] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { copied, copy } = useCopyState();

  const handleFormat = (compact = false) => {
    setError(null);
    if (!input.trim()) {
      setError('Please enter JSON data to format.');
      setOutput('');
      return;
    }
    const validation = validateJsonWithDetails(input);
    if (!validation.valid) {
      setError(
        `${validation.errorMessage}${
          validation.line ? ` (Line ${validation.line}, Column ${validation.column})` : ''
        }`
      );
      setOutput('');
      return;
    }
    const parsed = JSON.parse(input);
    const prepared = sortKeys ? sortJsonKeys(parsed) : parsed;
    if (compact) {
      setOutput(JSON.stringify(prepared));
    } else {
      const space = indent === 'tab' ? '\t' : Number(indent);
      setOutput(JSON.stringify(prepared, null, space));
    }
  };

  const handleReset = () => {
    setInput('');
    setOutput('');
    setError(null);
  };

  return (
    <div className="space-y-5">
      {/* Options Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-violet-100 dark:border-violet-900/50">
        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
            <span>Indent</span>
            <select
              value={indent}
              onChange={(e) => setIndent(e.target.value as '2' | '4' | 'tab')}
              className="px-3 py-2 rounded-xl bg-[#F5F3FF] dark:bg-[#100B24] border border-violet-200 dark:border-violet-800 text-xs font-semibold text-[#1E1B4B] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7C3AED]"
            >
              <option value="2">2 Spaces</option>
              <option value="4">4 Spaces</option>
              <option value="tab">Tab</option>
            </select>
          </label>

          <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={sortKeys}
              onChange={(e) => setSortKeys(e.target.checked)}
              className="w-4 h-4 rounded accent-[#7C3AED]"
            />
            <span>Sort Keys A–Z</span>
          </label>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setInput(SAMPLE_JSON)}
            className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#F5F3FF] dark:bg-violet-950/60 text-[#7C3AED] dark:text-[#A78BFA] hover:bg-violet-100 dark:hover:bg-violet-900/60 transition-colors"
          >
            Load Sample
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Dual Editors */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <label htmlFor="json-fmt-input">Input JSON</label>
            <span className="font-mono tabular-nums">{formatBytes(byteLength(input))}</span>
          </div>
          <textarea
            id="json-fmt-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder='{"key": "value"}'
            spellCheck={false}
            rows={13}
            className="w-full rounded-2xl bg-[#F5F3FF]/60 dark:bg-[#100B24] border border-violet-200/80 dark:border-violet-800/70 p-4 font-mono text-[13px] leading-relaxed text-[#1E1B4B] dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/40 focus:border-[#7C3AED]"
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <label htmlFor="json-fmt-output">Formatted Output</label>
            <span className="font-mono tabular-nums">
              {output ? `${output.split('\n').length} lines · ${formatBytes(byteLength(output))}` : 'Ready'}
            </span>
          </div>
          <textarea
            id="json-fmt-output"
            value={output}
            readOnly
            placeholder="Formatted JSON output will appear here..."
            spellCheck={false}
            rows={13}
            className="w-full rounded-2xl bg-[#F5F3FF]/40 dark:bg-[#0C081B] border border-violet-200/80 dark:border-violet-800/70 p-4 font-mono text-[13px] leading-relaxed text-[#1E1B4B] dark:text-cyan-100 focus:outline-none"
          />
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-3 p-4 rounded-2xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 text-sm text-red-700 dark:text-red-300"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <span className="font-mono text-xs sm:text-sm">{error}</span>
        </div>
      )}

      {/* Primary Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => handleFormat(false)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-sm font-semibold shadow-md shadow-violet-600/20 transition-colors cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>Format JSON</span>
          </button>
          <button
            type="button"
            onClick={() => handleFormat(true)}
            className="px-5 py-3 rounded-2xl bg-white dark:bg-[#1D1640] border border-violet-200 dark:border-violet-800 text-[#1E1B4B] dark:text-white hover:border-[#7C3AED] text-sm font-semibold transition-colors cursor-pointer"
          >
            Compact JSON
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            disabled={!output}
            onClick={() => copy(output)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#F5F3FF] dark:bg-violet-950/70 text-[#7C3AED] dark:text-[#A78BFA] hover:bg-violet-100 dark:hover:bg-violet-900/60 disabled:opacity-40 text-xs font-semibold transition-colors"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied' : 'Copy Output'}</span>
          </button>
          <button
            type="button"
            disabled={!output}
            onClick={() => downloadTextFile(output, 'formatted.json', 'application/json')}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#F5F3FF] dark:bg-violet-950/70 text-[#7C3AED] dark:text-[#A78BFA] hover:bg-violet-100 dark:hover:bg-violet-900/60 disabled:opacity-40 text-xs font-semibold transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Download .json</span>
          </button>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   2. JSON VALIDATOR
   ============================================================================ */
const SAMPLE_VALID_JSON = `{
  "service": "rajdevbox-api",
  "version": "2.0.0",
  "features": ["formatting", "validation", "hashing"],
  "limits": {
    "maxPayloadMB": 10,
    "clientOnly": true
  }
}`;

const SAMPLE_BROKEN_JSON = `{
  "service": "rajdevbox-api",
  "port": 3000,
  "active": true,
}`;

export function JsonValidatorTool() {
  const [input, setInput] = useState(SAMPLE_VALID_JSON);
  const [result, setResult] = useState<JsonValidationResult | null>(null);
  const { copied, copy } = useCopyState();

  const runValidation = () => {
    setResult(validateJsonWithDetails(input));
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-violet-100 dark:border-violet-900/50">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setInput(SAMPLE_VALID_JSON);
              setResult(validateJsonWithDetails(SAMPLE_VALID_JSON));
            }}
            className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#F5F3FF] dark:bg-violet-950/60 text-[#7C3AED] dark:text-[#A78BFA] hover:bg-violet-100 transition-colors"
          >
            Load Valid Sample
          </button>
          <button
            type="button"
            onClick={() => {
              setInput(SAMPLE_BROKEN_JSON);
              setResult(validateJsonWithDetails(SAMPLE_BROKEN_JSON));
            }}
            className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 hover:bg-amber-100 transition-colors"
          >
            Load Error Example
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            setInput('');
            setResult(null);
          }}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
          <label htmlFor="json-val-input">JSON Input to Validate</label>
          <span className="font-mono tabular-nums">
            {input.split('\n').length} lines &middot; {formatBytes(byteLength(input))}
          </span>
        </div>
        <textarea
          id="json-val-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Paste JSON here to validate against RFC 8259..."
          spellCheck={false}
          rows={11}
          className="w-full rounded-2xl bg-[#F5F3FF]/60 dark:bg-[#100B24] border border-violet-200/80 dark:border-violet-800/70 p-4 font-mono text-[13px] leading-relaxed text-[#1E1B4B] dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/40 focus:border-[#7C3AED]"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={runValidation}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-sm font-semibold shadow-md shadow-violet-600/20 transition-colors cursor-pointer"
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>Validate JSON</span>
        </button>

        {input && (
          <button
            type="button"
            onClick={() => copy(input)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#F5F3FF] dark:bg-violet-950/70 text-[#7C3AED] dark:text-[#A78BFA] text-xs font-semibold"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied' : 'Copy JSON'}</span>
          </button>
        )}
      </div>

      {result && (
        <div
          role="status"
          className={`rounded-2xl p-5 border ${
            result.valid
              ? 'bg-emerald-50/80 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-900/60'
              : 'bg-red-50/90 dark:bg-red-950/35 border-red-200 dark:border-red-900/60'
          }`}
        >
          {result.valid && result.stats ? (
            <div className="space-y-4">
              <div className="flex items-center gap-2.5 text-emerald-700 dark:text-emerald-300 font-bold text-base">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <span>Valid JSON (RFC 8259 Compliant)</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-1">
                {[
                  { label: 'Root Type', value: result.stats.rootType },
                  { label: 'Total Keys', value: String(result.stats.totalKeys) },
                  { label: 'Objects', value: String(result.stats.objectCount) },
                  { label: 'Arrays', value: String(result.stats.arrayCount) },
                  { label: 'Max Depth', value: String(result.stats.maxDepth) },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl bg-white/90 dark:bg-[#171133] border border-emerald-200/70 dark:border-emerald-900/50 p-3"
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {stat.label}
                    </p>
                    <p className="mt-1 text-base font-bold font-mono tabular-nums text-[#1E1B4B] dark:text-white">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-start gap-2.5 text-red-700 dark:text-red-300">
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-sm sm:text-base">Invalid JSON Syntax</p>
                  <p className="mt-1 font-mono text-xs sm:text-sm">{result.errorMessage}</p>
                  {result.line !== undefined && (
                    <p className="mt-1 text-xs font-semibold text-red-600 dark:text-red-400">
                      Detected near Line {result.line}, Column {result.column}
                    </p>
                  )}
                </div>
              </div>
              {result.snippet !== undefined && (
                <pre className="rounded-xl bg-[#100B24] text-slate-100 p-3.5 text-xs font-mono overflow-x-auto">
                  {`Line ${result.line}: ${result.snippet}\n${' '.repeat(
                    `Line ${result.line}: `.length + (result.pointerOffset ?? 0)
                  )}^`}
                </pre>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   3, 4, 5. HTML / CSS / JAVASCRIPT FORMATTERS (PRETTIER POWERED)
   ============================================================================ */
const FORMATTER_SAMPLES = {
  html: '<main class="card"><header><h1>RajDevBox</h1><nav><a href="/tools">Tools</a><a href="/articles">Guides</a></nav></header><section><p>Fast client-side developer utilities built with modern web APIs.</p></section></main>',
  css: ':root{--brand:#7c3aed;--cyan:#06b6d4}.dev-card{display:flex;flex-direction:column;gap:1rem;padding:1.5rem;border-radius:24px;background:#fff;box-shadow:0 8px 24px rgba(124,58,237,.08)}@media(max-width:640px){.dev-card{padding:1rem}}',
  js: 'export async function fetchUserProfile(userId){if(!userId){throw new Error("Missing userId")}const res=await fetch(`/api/users/${encodeURIComponent(userId)}`);if(!res.ok)return null;const data=await res.json();return{id:data.id,name:data.name??"Anonymous"}}',
} as const;

export function PrettierCodeFormatterTool({ mode }: { mode: 'html' | 'css' | 'js' }) {
  const [input, setInput] = useState<string>(FORMATTER_SAMPLES[mode]);
  const [output, setOutput] = useState('');
  const [indent, setIndent] = useState<'2' | '4' | 'tab'>('2');
  const [printWidth, setPrintWidth] = useState<number>(80);
  const [semi, setSemi] = useState(true);
  const [singleQuote, setSingleQuote] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { copied, copy } = useCopyState();

  const label = mode === 'html' ? 'HTML' : mode === 'css' ? 'CSS' : 'JavaScript';
  const ext = mode === 'html' ? 'html' : mode === 'css' ? 'css' : 'js';

  const handleFormat = async () => {
    setError(null);
    if (!input.trim()) {
      setError(`Please enter ${label} code to format.`);
      setOutput('');
      return;
    }
    setLoading(true);
    try {
      const useTabs = indent === 'tab';
      const tabWidth = indent === '4' ? 4 : 2;
      let formatted = '';
      if (mode === 'html') {
        formatted = await formatHtmlWithPrettier(input, { tabWidth, useTabs, printWidth });
      } else if (mode === 'css') {
        formatted = await formatCssWithPrettier(input, { tabWidth, useTabs });
      } else {
        formatted = await formatJsWithPrettier(input, { tabWidth, useTabs, semi, singleQuote });
      }
      setOutput(formatted);
    } catch (err) {
      setError(err instanceof Error ? err.message : `Failed to format ${label} code.`);
      setOutput('');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-violet-100 dark:border-violet-900/50">
        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
            <span>Indent</span>
            <select
              value={indent}
              onChange={(e) => setIndent(e.target.value as '2' | '4' | 'tab')}
              className="px-3 py-2 rounded-xl bg-[#F5F3FF] dark:bg-[#100B24] border border-violet-200 dark:border-violet-800 text-xs font-semibold text-[#1E1B4B] dark:text-white"
            >
              <option value="2">2 Spaces</option>
              <option value="4">4 Spaces</option>
              <option value="tab">Tab</option>
            </select>
          </label>

          {mode === 'html' && (
            <label className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
              <span>Line Width</span>
              <select
                value={printWidth}
                onChange={(e) => setPrintWidth(Number(e.target.value))}
                className="px-3 py-2 rounded-xl bg-[#F5F3FF] dark:bg-[#100B24] border border-violet-200 dark:border-violet-800 text-xs font-semibold text-[#1E1B4B] dark:text-white"
              >
                <option value={80}>80 chars</option>
                <option value={100}>100 chars</option>
                <option value={120}>120 chars</option>
              </select>
            </label>
          )}

          {mode === 'js' && (
            <>
              <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={semi}
                  onChange={(e) => setSemi(e.target.checked)}
                  className="w-4 h-4 accent-[#7C3AED]"
                />
                <span>Semicolons</span>
              </label>
              <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={singleQuote}
                  onChange={(e) => setSingleQuote(e.target.checked)}
                  className="w-4 h-4 accent-[#7C3AED]"
                />
                <span>Single Quotes</span>
              </label>
            </>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setInput(FORMATTER_SAMPLES[mode])}
            className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#F5F3FF] dark:bg-violet-950/60 text-[#7C3AED] dark:text-[#A78BFA] hover:bg-violet-100 transition-colors"
          >
            Load Sample
          </button>
          <button
            type="button"
            onClick={() => {
              setInput('');
              setOutput('');
              setError(null);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <label htmlFor={`fmt-${mode}-in`}>Input {label}</label>
            <span className="font-mono tabular-nums">{formatBytes(byteLength(input))}</span>
          </div>
          <textarea
            id={`fmt-${mode}-in`}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Paste ${label} code here...`}
            spellCheck={false}
            rows={13}
            className="w-full rounded-2xl bg-[#F5F3FF]/60 dark:bg-[#100B24] border border-violet-200/80 dark:border-violet-800/70 p-4 font-mono text-[13px] leading-relaxed text-[#1E1B4B] dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/40 focus:border-[#7C3AED]"
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <label htmlFor={`fmt-${mode}-out`}>Formatted {label}</label>
            <span className="font-mono tabular-nums">
              {output ? `${output.split('\n').length} lines · ${formatBytes(byteLength(output))}` : 'Prettier Ready'}
            </span>
          </div>
          <textarea
            id={`fmt-${mode}-out`}
            value={output}
            readOnly
            placeholder={`Formatted ${label} will appear here...`}
            spellCheck={false}
            rows={13}
            className="w-full rounded-2xl bg-[#F5F3FF]/40 dark:bg-[#0C081B] border border-violet-200/80 dark:border-violet-800/70 p-4 font-mono text-[13px] leading-relaxed text-[#1E1B4B] dark:text-cyan-100 focus:outline-none"
          />
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-3 p-4 rounded-2xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 text-sm text-red-700 dark:text-red-300"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <pre className="font-mono text-xs whitespace-pre-wrap overflow-x-auto">{error}</pre>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          disabled={loading}
          onClick={handleFormat}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#7C3AED] hover:bg-[#6D28D9] disabled:opacity-60 text-white text-sm font-semibold shadow-md shadow-violet-600/20 transition-colors cursor-pointer"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
          <span>{loading ? 'Formatting...' : `Format ${label}`}</span>
        </button>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            disabled={!output}
            onClick={() => copy(output)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#F5F3FF] dark:bg-violet-950/70 text-[#7C3AED] dark:text-[#A78BFA] disabled:opacity-40 text-xs font-semibold"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied' : 'Copy Output'}</span>
          </button>
          <button
            type="button"
            disabled={!output}
            onClick={() => downloadTextFile(output, `formatted.${ext}`)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#F5F3FF] dark:bg-violet-950/70 text-[#7C3AED] dark:text-[#A78BFA] disabled:opacity-40 text-xs font-semibold"
          >
            <Download className="w-4 h-4" />
            <span>Download .{ext}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
