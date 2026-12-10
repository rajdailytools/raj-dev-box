import React, { useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  Download,
  Loader2,
  Minimize2,
  RotateCcw,
} from 'lucide-react';
import {
  byteLength,
  downloadTextFile,
  formatBytes,
  minifyCssSafe,
  minifyHtmlSafe,
  minifyJsWithTerser,
} from '../utils/devEngines';

type MinifyLanguage = 'js' | 'css' | 'html' | 'json';

const MINIFY_SAMPLES: Record<MinifyLanguage, string> = {
  js: `// Calculate total cart price with optional discount
export function calculateCartTotal(items, discountRate = 0) {
  if (!Array.isArray(items) || items.length === 0) {
    return 0;
  }

  const subtotal = items.reduce((accumulator, item) => {
    return accumulator + item.price * item.quantity;
  }, 0);

  const discountAmount = subtotal * Math.min(Math.max(discountRate, 0), 1);
  return Number((subtotal - discountAmount).toFixed(2));
}`,
  css: `/* RajDevBox Card Component Styles */
.dev-tool-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background-color: #ffffff;
  border: 1px solid #ede9fe;
  border-radius: 24px;
  padding: 24px;
  width: calc(100% - 2rem);
}

.dev-tool-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 25px -5px rgba(124, 58, 237, 0.12);
}`,
  html: `<!-- Hero Section Markup -->
<section class="hero-wrapper">
  <div class="container">
    <h1>Free Online Developer Tools</h1>
    <p>Format, validate, minify, and encode directly in your browser.</p>
    <pre><code>const status = "preserved whitespace";</code></pre>
  </div>
</section>`,
  json: `{
  "name": "RajDevBox",
  "domain": "https://rajdevbox.online",
  "founder": "Raj Singh Sengar",
  "tools": [
    "JSON Formatter",
    "Code Minifier",
    "Hash Generator"
  ]
}`,
};

export function MinifierTool({
  fixedLanguage,
}: {
  fixedLanguage?: MinifyLanguage;
}) {
  const [lang, setLang] = useState<MinifyLanguage>(fixedLanguage ?? 'js');
  const [input, setInput] = useState<string>(MINIFY_SAMPLES[fixedLanguage ?? 'js']);
  const [output, setOutput] = useState('');
  const [removeHtmlComments, setRemoveHtmlComments] = useState(true);
  const [collapseHtmlWhitespace, setCollapseHtmlWhitespace] = useState(true);
  const [jsCompress, setJsCompress] = useState(true);
  const [jsMangle, setJsMangle] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const activeLang = fixedLanguage ?? lang;

  const originalBytes = byteLength(input);
  const minifiedBytes = output ? byteLength(output) : 0;
  const savedBytes = output ? Math.max(0, originalBytes - minifiedBytes) : 0;
  const savedPct =
    output && originalBytes > 0
      ? (((originalBytes - minifiedBytes) / originalBytes) * 100).toFixed(1)
      : '0.0';

  const handleLanguageSwitch = (next: MinifyLanguage) => {
    setLang(next);
    setInput(MINIFY_SAMPLES[next]);
    setOutput('');
    setError(null);
  };

  const handleMinify = async () => {
    setError(null);
    if (!input.trim()) {
      setError('Please enter source code to minify.');
      setOutput('');
      return;
    }

    setLoading(true);
    try {
      let result = '';
      if (activeLang === 'js') {
        result = await minifyJsWithTerser(input, {
          compress: jsCompress,
          mangle: jsMangle,
        });
      } else if (activeLang === 'css') {
        result = minifyCssSafe(input);
      } else if (activeLang === 'html') {
        result = minifyHtmlSafe(input, {
          removeComments: removeHtmlComments,
          collapseWhitespace: collapseHtmlWhitespace,
        });
      } else {
        result = JSON.stringify(JSON.parse(input));
      }
      setOutput(result);
    } catch (err) {
      const e = err as Error & { line?: number; col?: number };
      const loc = e.line !== undefined ? ` (Line ${e.line}, Column ${e.col ?? 0})` : '';
      setError(`${e.message || 'Syntax error during minification.'}${loc}`);
      setOutput('');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!output) return;
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const langLabel =
    activeLang === 'js'
      ? 'JavaScript'
      : activeLang === 'css'
      ? 'CSS'
      : activeLang === 'html'
      ? 'HTML'
      : 'JSON';

  const ext = activeLang === 'js' ? 'min.js' : activeLang === 'css' ? 'min.css' : activeLang === 'html' ? 'min.html' : 'min.json';

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-violet-100 dark:border-violet-900/50">
        <div className="flex flex-wrap items-center gap-3">
          {!fixedLanguage && (
            <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#F5F3FF] dark:bg-[#100B24] border border-violet-100 dark:border-violet-900/60">
              {(['js', 'css', 'html', 'json'] as MinifyLanguage[]).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => handleLanguageSwitch(item)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase transition-colors ${
                    activeLang === item
                      ? 'bg-[#7C3AED] text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-[#7C3AED]'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          )}

          {activeLang === 'js' && (
            <div className="flex flex-wrap items-center gap-4">
              <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={jsCompress}
                  onChange={(e) => setJsCompress(e.target.checked)}
                  className="w-4 h-4 accent-[#7C3AED]"
                />
                <span>AST Compress</span>
              </label>
              <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={jsMangle}
                  onChange={(e) => setJsMangle(e.target.checked)}
                  className="w-4 h-4 accent-[#7C3AED]"
                />
                <span>Mangle Local Variables</span>
              </label>
            </div>
          )}

          {activeLang === 'html' && (
            <div className="flex flex-wrap items-center gap-4">
              <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={removeHtmlComments}
                  onChange={(e) => setRemoveHtmlComments(e.target.checked)}
                  className="w-4 h-4 accent-[#7C3AED]"
                />
                <span>Remove Comments</span>
              </label>
              <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={collapseHtmlWhitespace}
                  onChange={(e) => setCollapseHtmlWhitespace(e.target.checked)}
                  className="w-4 h-4 accent-[#7C3AED]"
                />
                <span>Collapse Whitespace</span>
              </label>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setInput(MINIFY_SAMPLES[activeLang]);
              setOutput('');
              setError(null);
            }}
            className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#F5F3FF] dark:bg-violet-950/60 text-[#7C3AED] dark:text-[#A78BFA]"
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

      {/* Size Savings Telemetry Bar */}
      {output && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="rounded-2xl bg-[#F5F3FF] dark:bg-[#100B24] border border-violet-100 dark:border-violet-900/50 p-3.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Original Size
            </p>
            <p className="mt-1 text-base font-bold font-mono tabular-nums text-[#1E1B4B] dark:text-white">
              {formatBytes(originalBytes)}
            </p>
          </div>
          <div className="rounded-2xl bg-[#F5F3FF] dark:bg-[#100B24] border border-violet-100 dark:border-violet-900/50 p-3.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Minified Size
            </p>
            <p className="mt-1 text-base font-bold font-mono tabular-nums text-[#7C3AED] dark:text-[#A78BFA]">
              {formatBytes(minifiedBytes)}
            </p>
          </div>
          <div className="rounded-2xl bg-[#F5F3FF] dark:bg-[#100B24] border border-violet-100 dark:border-violet-900/50 p-3.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Bytes Saved
            </p>
            <p className="mt-1 text-base font-bold font-mono tabular-nums text-emerald-600 dark:text-emerald-400">
              {formatBytes(savedBytes)}
            </p>
          </div>
          <div className="rounded-2xl bg-[#F5F3FF] dark:bg-[#100B24] border border-violet-100 dark:border-violet-900/50 p-3.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Reduction
            </p>
            <p className="mt-1 text-base font-bold font-mono tabular-nums text-[#06B6D4]">
              {savedPct}%
            </p>
          </div>
        </div>
      )}

      {/* Dual Editors */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <label htmlFor="min-input">Source {langLabel}</label>
            <span className="font-mono tabular-nums">{formatBytes(originalBytes)}</span>
          </div>
          <textarea
            id="min-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Paste ${langLabel} code here...`}
            spellCheck={false}
            rows={12}
            className="w-full rounded-2xl bg-[#F5F3FF]/60 dark:bg-[#100B24] border border-violet-200/80 dark:border-violet-800/70 p-4 font-mono text-[13px] leading-relaxed text-[#1E1B4B] dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/40 focus:border-[#7C3AED]"
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <label htmlFor="min-output">Minified {langLabel}</label>
            <span className="font-mono tabular-nums">
              {output ? formatBytes(minifiedBytes) : 'Waiting for input'}
            </span>
          </div>
          <textarea
            id="min-output"
            value={output}
            readOnly
            placeholder={`Minified ${langLabel} will appear here...`}
            spellCheck={false}
            rows={12}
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

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          disabled={loading}
          onClick={handleMinify}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#7C3AED] hover:bg-[#6D28D9] disabled:opacity-60 text-white text-sm font-semibold shadow-md shadow-violet-600/20 transition-colors cursor-pointer"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Minimize2 className="w-4 h-4" />}
          <span>{loading ? 'Minifying...' : `Minify ${langLabel}`}</span>
        </button>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            disabled={!output}
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#F5F3FF] dark:bg-violet-950/70 text-[#7C3AED] dark:text-[#A78BFA] disabled:opacity-40 text-xs font-semibold"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied' : 'Copy Minified'}</span>
          </button>
          <button
            type="button"
            disabled={!output}
            onClick={() => downloadTextFile(output, `output.${ext}`)}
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
