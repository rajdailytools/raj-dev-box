import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, Sparkles } from 'lucide-react';
import {
  formatCssCode,
  formatHtmlCode,
  formatJavaScriptCode,
  sortJsonKeys,
  validateJsonWithDetails,
  type JsonValidationResult,
} from '../utils/devEngines';
import {
  CopyButton,
  DownloadButton,
  EDITOR_TEXTAREA_CLASS,
  MetricTile,
  PRIMARY_ACTION_CLASS,
  ResetButton,
  SECONDARY_ACTION_CLASS,
} from './ToolUiPrimitives';

const SAMPLE_JSON = `{"platform":"RajDevBox","network":"RajToolBox Network","toolsCount":29,"countries":["india","usa","uk","germany","japan"],"features":{"clientSide":true,"privacyFirst":true,"uploads":0}}`;

export function JsonFormatterTool() {
  const [input, setInput] = useState(SAMPLE_JSON);
  const [output, setOutput] = useState('');
  const [indent, setIndent] = useState<'2' | '4' | 'tab'>('2');
  const [sortKeys, setSortKeys] = useState(false);
  const [error, setError] = useState('');

  const handleFormat = (compact = false) => {
    setError('');
    try {
      const parsed = JSON.parse(input);
      const data = sortKeys ? sortJsonKeys(parsed) : parsed;
      const space = compact ? 0 : indent === 'tab' ? '\t' : Number(indent);
      setOutput(JSON.stringify(data, null, space));
    } catch (err) {
      setOutput('');
      setError(err instanceof Error ? err.message : 'Invalid JSON syntax.');
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <select
            value={indent}
            onChange={(e) => setIndent(e.target.value as '2' | '4' | 'tab')}
            className="rounded-xl border border-[#DCE4EF] dark:border-slate-700 bg-white dark:bg-[#1E293B] px-3 py-1.5 text-xs font-semibold text-[#172033] dark:text-slate-100"
            aria-label="Indentation style"
          >
            <option value="2">2 Spaces</option>
            <option value="4">4 Spaces</option>
            <option value="tab">Tab</option>
          </select>
          <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#64748B] dark:text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={sortKeys}
              onChange={(e) => setSortKeys(e.target.checked)}
              className="rounded accent-[#2563EB]"
            />
            Sort keys A–Z
          </label>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={() => handleFormat(false)} className={PRIMARY_ACTION_CLASS}>
            <Sparkles className="w-4 h-4" />
            Format JSON
          </button>
          <button type="button" onClick={() => handleFormat(true)} className={SECONDARY_ACTION_CLASS}>
            Compact
          </button>
          <ResetButton onClick={() => { setInput(''); setOutput(''); setError(''); }} />
        </div>
      </div>

      {error && (
        <div className="rounded-2xl border border-rose-200 dark:border-rose-900/60 bg-rose-50 dark:bg-rose-950/30 p-3.5 text-xs sm:text-sm text-rose-700 dark:text-rose-300 flex items-start gap-2">
          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">Input JSON</span>
            <button type="button" onClick={() => setInput(SAMPLE_JSON)} className="text-xs font-semibold text-[#2563EB] dark:text-[#22D3EE] hover:underline">
              Load sample
            </button>
          </div>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Paste raw or minified JSON here..."
            className={EDITOR_TEXTAREA_CLASS}
            spellCheck={false}
          />
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">Formatted Output</span>
            <div className="flex items-center gap-2">
              <CopyButton text={output} />
              <DownloadButton text={output} filename="formatted.json" mime="application/json" />
            </div>
          </div>
          <textarea
            value={output}
            readOnly
            placeholder="Formatted JSON appears here..."
            className={EDITOR_TEXTAREA_CLASS}
            spellCheck={false}
          />
        </div>
      </div>
    </div>
  );
}

export function JsonValidatorTool() {
  const [input, setInput] = useState(SAMPLE_JSON);
  const [result, setResult] = useState<JsonValidationResult | null>(() => validateJsonWithDetails(SAMPLE_JSON));

  const runValidate = () => setResult(validateJsonWithDetails(input));

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs font-semibold text-[#64748B] dark:text-slate-400">
          Validates strictly against RFC 8259 JSON specification
        </span>
        <div className="flex items-center gap-2">
          <button type="button" onClick={runValidate} className={PRIMARY_ACTION_CLASS}>
            <CheckCircle2 className="w-4 h-4" />
            Validate JSON
          </button>
          <ResetButton onClick={() => { setInput(''); setResult(null); }} />
        </div>
      </div>

      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Paste JSON payload to validate..."
        className={EDITOR_TEXTAREA_CLASS}
        spellCheck={false}
      />

      {result && result.valid && result.stats && (
        <div className="space-y-3">
          <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50 dark:bg-emerald-950/30 p-4 text-sm font-semibold text-emerald-700 dark:text-emerald-300 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            Valid JSON payload detected.
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            <MetricTile label="Root Type" value={result.stats.rootType} accent />
            <MetricTile label="Keys" value={result.stats.totalKeys} />
            <MetricTile label="Objects" value={result.stats.objectCount} />
            <MetricTile label="Arrays" value={result.stats.arrayCount} />
            <MetricTile label="Max Depth" value={result.stats.maxDepth} />
            <MetricTile label="Bytes" value={result.stats.bytes} />
          </div>
        </div>
      )}

      {result && !result.valid && (
        <div className="rounded-2xl border border-rose-200 dark:border-rose-900/60 bg-rose-50 dark:bg-rose-950/30 p-4 space-y-2">
          <div className="flex items-start gap-2 text-sm font-semibold text-rose-700 dark:text-rose-300">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <div>
              <p>Invalid JSON Syntax</p>
              <p className="mt-1 font-mono text-xs font-normal">{result.errorMessage}</p>
              {result.line !== undefined && (
                <p className="mt-1 text-xs">
                  Line {result.line}{result.column !== undefined ? `, Column ${result.column}` : ''}
                </p>
              )}
            </div>
          </div>
          {result.snippet && (
            <pre className="rounded-xl bg-[#0B1220] text-rose-200 p-3 text-xs font-mono overflow-x-auto">
              {result.snippet}
            </pre>
          )}
        </div>
      )}
    </div>
  );
}

function PrettierFormatterBase({
  label,
  sample,
  filename,
  mime,
  formatter,
}: {
  label: string;
  sample: string;
  filename: string;
  mime: string;
  formatter: (code: string, tabWidth: number) => Promise<string>;
}) {
  const [input, setInput] = useState(sample);
  const [output, setOutput] = useState('');
  const [tabWidth, setTabWidth] = useState<number>(2);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const handleFormat = async () => {
    setError('');
    setBusy(true);
    try {
      const formatted = await formatter(input, tabWidth);
      setOutput(formatted);
    } catch (err) {
      setOutput('');
      setError(err instanceof Error ? err.message : `Unable to format ${label}.`);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <select
          value={tabWidth}
          onChange={(e) => setTabWidth(Number(e.target.value))}
          className="rounded-xl border border-[#DCE4EF] dark:border-slate-700 bg-white dark:bg-[#1E293B] px-3 py-1.5 text-xs font-semibold text-[#172033] dark:text-slate-100"
          aria-label="Indentation width"
        >
          <option value={2}>2 Spaces</option>
          <option value={4}>4 Spaces</option>
        </select>
        <div className="flex items-center gap-2">
          <button type="button" onClick={handleFormat} disabled={busy} className={PRIMARY_ACTION_CLASS}>
            <Sparkles className="w-4 h-4" />
            {busy ? 'Formatting...' : `Format ${label}`}
          </button>
          <ResetButton onClick={() => { setInput(''); setOutput(''); setError(''); }} />
        </div>
      </div>

      {error && (
        <div className="rounded-2xl border border-rose-200 dark:border-rose-900/60 bg-rose-50 dark:bg-rose-950/30 p-3.5 text-xs font-mono text-rose-700 dark:text-rose-300 overflow-x-auto">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">Input {label}</span>
            <button type="button" onClick={() => setInput(sample)} className="text-xs font-semibold text-[#2563EB] dark:text-[#22D3EE] hover:underline">
              Load sample
            </button>
          </div>
          <textarea value={input} onChange={(e) => setInput(e.target.value)} className={EDITOR_TEXTAREA_CLASS} spellCheck={false} />
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">Formatted {label}</span>
            <div className="flex items-center gap-2">
              <CopyButton text={output} />
              <DownloadButton text={output} filename={filename} mime={mime} />
            </div>
          </div>
          <textarea value={output} readOnly className={EDITOR_TEXTAREA_CLASS} spellCheck={false} />
        </div>
      </div>
    </div>
  );
}

export function HtmlFormatterTool() {
  return (
    <PrettierFormatterBase
      label="HTML"
      sample='<section class="hero"><div class="inner"><h1>RajDevBox</h1><p>Free browser-side developer tools.</p><a href="/tools">Explore Tools</a></div></section>'
      filename="formatted.html"
      mime="text/html;charset=utf-8"
      formatter={formatHtmlCode}
    />
  );
}

export function CssFormatterTool() {
  return (
    <PrettierFormatterBase
      label="CSS"
      sample='.card{background:#FFFFFF;border:1px solid #DCE4EF;border-radius:16px;padding:24px;transition:transform .2s ease}.card:hover{border-color:#06B6D4;transform:translateY(-2px)}'
      filename="formatted.css"
      mime="text/css;charset=utf-8"
      formatter={formatCssCode}
    />
  );
}

export function JavaScriptFormatterTool() {
  return (
    <PrettierFormatterBase
      label="JavaScript"
      sample='export const calculateSavings=(before,after)=>{if(!before)return 0;const saved=Math.max(0,before-after);return Number(((saved/before)*100).toFixed(1));};'
      filename="formatted.js"
      mime="application/javascript;charset=utf-8"
      formatter={formatJavaScriptCode}
    />
  );
}
