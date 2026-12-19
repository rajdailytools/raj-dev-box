import React, { useState } from 'react';
import { Minimize2, AlertCircle } from 'lucide-react';
import {
  byteLength,
  formatBytes,
  minifyCssCode,
  minifyHtmlCode,
  minifyJavaScriptCode,
  sortJsonKeys,
} from '../utils/devEngines';
import {
  CopyButton,
  DownloadButton,
  EDITOR_TEXTAREA_CLASS,
  MetricTile,
  PRIMARY_ACTION_CLASS,
  ResetButton,
} from './ToolUiPrimitives';

function SavingsBar({ input, output }: { input: string; output: string }) {
  if (!output) return null;
  const orig = byteLength(input);
  const next = byteLength(output);
  const saved = Math.max(0, orig - next);
  const pct = orig > 0 ? ((saved / orig) * 100).toFixed(1) : '0.0';
  return (
    <div className="grid grid-cols-3 gap-3">
      <MetricTile label="Original" value={formatBytes(orig)} />
      <MetricTile label="Minified" value={formatBytes(next)} accent />
      <MetricTile label="Saved" value={`${pct}%`} />
    </div>
  );
}

export function CodeMinifierTool() {
  const samples = {
    html: '<!-- Header comment -->\n<div class="box">\n  <h1>  RajDevBox  </h1>\n  <p> Fast developer tools </p>\n</div>',
    css: '/* Theme tokens */\n.panel {\n  background: #0B1220;\n  color: #F4F8FF;\n  padding: 20px;\n}',
    javascript: '// Compute total\nexport function sumItems(items) {\n  return items.reduce((acc, value) => acc + value, 0);\n}',
    json: '{\n  "name": "RajDevBox",\n  "tools": 29,\n  "clientSide": true\n}',
  };

  const [mode, setMode] = useState<'html' | 'css' | 'javascript' | 'json'>('javascript');
  const [input, setInput] = useState(samples.javascript);
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const runMinify = async () => {
    setError('');
    setBusy(true);
    try {
      if (mode === 'html') setOutput(minifyHtmlCode(input));
      else if (mode === 'css') setOutput(minifyCssCode(input));
      else if (mode === 'javascript') setOutput(await minifyJavaScriptCode(input));
      else setOutput(JSON.stringify(JSON.parse(input)));
    } catch (err) {
      setOutput('');
      setError(err instanceof Error ? err.message : 'Minification failed.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl border border-[#DCE4EF] dark:border-slate-700 bg-white dark:bg-[#1E293B] p-1 gap-1">
          {(['html', 'css', 'javascript', 'json'] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => { setMode(m); setInput(samples[m]); setOutput(''); setError(''); }}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold uppercase transition-colors ${
                mode === m
                  ? 'bg-[#0B1220] dark:bg-[#2563EB] text-white'
                  : 'text-[#64748B] dark:text-slate-300 hover:text-[#172033] dark:hover:text-white'
              }`}
            >
              {m === 'javascript' ? 'JS' : m}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={runMinify} disabled={busy} className={PRIMARY_ACTION_CLASS}>
            <Minimize2 className="w-4 h-4" />
            {busy ? 'Minifying...' : 'Minify Code'}
          </button>
          <ResetButton onClick={() => { setInput(''); setOutput(''); setError(''); }} />
        </div>
      </div>

      {error && (
        <div className="rounded-2xl border border-rose-200 dark:border-rose-900/60 bg-rose-50 dark:bg-rose-950/30 p-3 text-xs text-rose-700 dark:text-rose-300 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <textarea value={input} onChange={(e) => setInput(e.target.value)} className={EDITOR_TEXTAREA_CLASS} spellCheck={false} />
        <div className="space-y-2">
          <div className="flex justify-end gap-2">
            <CopyButton text={output} />
            <DownloadButton text={output} filename={`minified.${mode === 'javascript' ? 'js' : mode}`} />
          </div>
          <textarea value={output} readOnly className={EDITOR_TEXTAREA_CLASS} placeholder="Minified output appears here..." spellCheck={false} />
        </div>
      </div>
      <SavingsBar input={input} output={output} />
    </div>
  );
}

export function HtmlMinifierTool() {
  const sample = '<!-- Main Hero -->\n<section class="hero">\n  <h1>  RajDevBox Developer Tools  </h1>\n  <pre>  keep   spacing  </pre>\n</section>';
  const [input, setInput] = useState(sample);
  const [output, setOutput] = useState('');
  const [removeComments, setRemoveComments] = useState(true);
  const [collapseWhitespace, setCollapseWhitespace] = useState(true);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#64748B] dark:text-slate-300">
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={removeComments} onChange={(e) => setRemoveComments(e.target.checked)} className="accent-[#2563EB]" />
            Remove comments
          </label>
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={collapseWhitespace} onChange={(e) => setCollapseWhitespace(e.target.checked)} className="accent-[#2563EB]" />
            Collapse whitespace
          </label>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => setOutput(minifyHtmlCode(input, { removeComments, collapseWhitespace }))} className={PRIMARY_ACTION_CLASS}>
            <Minimize2 className="w-4 h-4" />
            Minify HTML
          </button>
          <ResetButton onClick={() => { setInput(''); setOutput(''); }} />
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <textarea value={input} onChange={(e) => setInput(e.target.value)} className={EDITOR_TEXTAREA_CLASS} spellCheck={false} />
        <div className="space-y-2">
          <div className="flex justify-end gap-2">
            <CopyButton text={output} />
            <DownloadButton text={output} filename="minified.html" mime="text/html;charset=utf-8" />
          </div>
          <textarea value={output} readOnly className={EDITOR_TEXTAREA_CLASS} spellCheck={false} />
        </div>
      </div>
      <SavingsBar input={input} output={output} />
    </div>
  );
}

export function CssMinifierTool() {
  const sample = '/* Button style */\n.btn {\n  background: #2563EB;\n  color: #FFFFFF;\n  padding: 12px 20px;\n  border-radius: 10px;\n}';
  const [input, setInput] = useState(sample);
  const [output, setOutput] = useState('');

  return (
    <div className="space-y-4">
      <div className="flex justify-end gap-2">
        <button type="button" onClick={() => setOutput(minifyCssCode(input))} className={PRIMARY_ACTION_CLASS}>
          <Minimize2 className="w-4 h-4" />
          Minify CSS
        </button>
        <ResetButton onClick={() => { setInput(''); setOutput(''); }} />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <textarea value={input} onChange={(e) => setInput(e.target.value)} className={EDITOR_TEXTAREA_CLASS} spellCheck={false} />
        <div className="space-y-2">
          <div className="flex justify-end gap-2">
            <CopyButton text={output} />
            <DownloadButton text={output} filename="minified.css" mime="text/css;charset=utf-8" />
          </div>
          <textarea value={output} readOnly className={EDITOR_TEXTAREA_CLASS} spellCheck={false} />
        </div>
      </div>
      <SavingsBar input={input} output={output} />
    </div>
  );
}

export function JavaScriptMinifierTool() {
  const sample = '/**\n * Greet a developer\n */\nexport function greetDeveloper(developerName, regionCode) {\n  const message = `Welcome ${developerName} (${regionCode})`;\n  return message;\n}';
  const [input, setInput] = useState(sample);
  const [output, setOutput] = useState('');
  const [mangle, setMangle] = useState(true);
  const [dropComments, setDropComments] = useState(true);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const run = async () => {
    setError('');
    setBusy(true);
    try {
      setOutput(await minifyJavaScriptCode(input, { mangle, dropComments }));
    } catch (err) {
      setOutput('');
      setError(err instanceof Error ? err.message : 'Unable to minify JavaScript.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-4 text-xs font-semibold text-[#64748B] dark:text-slate-300">
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={mangle} onChange={(e) => setMangle(e.target.checked)} className="accent-[#2563EB]" />
            Mangle identifiers
          </label>
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={dropComments} onChange={(e) => setDropComments(e.target.checked)} className="accent-[#2563EB]" />
            Strip comments
          </label>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={run} disabled={busy} className={PRIMARY_ACTION_CLASS}>
            <Minimize2 className="w-4 h-4" />
            {busy ? 'Minifying...' : 'Minify JS'}
          </button>
          <ResetButton onClick={() => { setInput(''); setOutput(''); setError(''); }} />
        </div>
      </div>
      {error && (
        <div className="rounded-2xl border border-rose-200 dark:border-rose-900/60 bg-rose-50 dark:bg-rose-950/30 p-3 text-xs text-rose-700 dark:text-rose-300">
          {error}
        </div>
      )}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <textarea value={input} onChange={(e) => setInput(e.target.value)} className={EDITOR_TEXTAREA_CLASS} spellCheck={false} />
        <div className="space-y-2">
          <div className="flex justify-end gap-2">
            <CopyButton text={output} />
            <DownloadButton text={output} filename="minified.js" mime="application/javascript;charset=utf-8" />
          </div>
          <textarea value={output} readOnly className={EDITOR_TEXTAREA_CLASS} spellCheck={false} />
        </div>
      </div>
      <SavingsBar input={input} output={output} />
    </div>
  );
}

export function JsonMinifierTool() {
  const sample = `{\n  "platform": "RajDevBox",\n  "domain": "rajdevbox.online",\n  "toolsOnly": true,\n  "countries": [\n    "india",\n    "usa",\n    "uk",\n    "germany",\n    "japan"\n  ]\n}`;
  const [input, setInput] = useState(sample);
  const [output, setOutput] = useState('');
  const [sortKeys, setSortKeys] = useState(false);
  const [error, setError] = useState('');

  const run = () => {
    setError('');
    try {
      const parsed = JSON.parse(input);
      const data = sortKeys ? sortJsonKeys(parsed) : parsed;
      setOutput(JSON.stringify(data));
    } catch (err) {
      setOutput('');
      setError(err instanceof Error ? err.message : 'Invalid JSON.');
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#64748B] dark:text-slate-300 cursor-pointer">
          <input type="checkbox" checked={sortKeys} onChange={(e) => setSortKeys(e.target.checked)} className="accent-[#2563EB]" />
          Sort object keys A–Z
        </label>
        <div className="flex items-center gap-2">
          <button type="button" onClick={run} className={PRIMARY_ACTION_CLASS}>
            <Minimize2 className="w-4 h-4" />
            Minify JSON
          </button>
          <ResetButton onClick={() => { setInput(''); setOutput(''); setError(''); }} />
        </div>
      </div>
      {error && (
        <div className="rounded-2xl border border-rose-200 dark:border-rose-900/60 bg-rose-50 dark:bg-rose-950/30 p-3 text-xs text-rose-700 dark:text-rose-300">
          {error}
        </div>
      )}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <textarea value={input} onChange={(e) => setInput(e.target.value)} className={EDITOR_TEXTAREA_CLASS} spellCheck={false} />
        <div className="space-y-2">
          <div className="flex justify-end gap-2">
            <CopyButton text={output} />
            <DownloadButton text={output} filename="minified.json" mime="application/json" />
          </div>
          <textarea value={output} readOnly className={EDITOR_TEXTAREA_CLASS} spellCheck={false} />
        </div>
      </div>
      <SavingsBar input={input} output={output} />
    </div>
  );
}
