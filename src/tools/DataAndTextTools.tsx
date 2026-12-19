import React, { useMemo, useState } from 'react';
import { AlertCircle, ArrowLeftRight, Sparkles } from 'lucide-react';
import {
  analyzeText,
  computeLineDiff,
  convertCase,
  csvToJson,
  formatSql,
  formatXml,
  generateLoremIpsum,
  jsonToCsv,
  minifyXml,
  type CaseStyle,
} from '../utils/extraDevEngines';
import {
  CopyButton,
  DownloadButton,
  EDITOR_TEXTAREA_CLASS,
  MetricTile,
  PRIMARY_ACTION_CLASS,
  ResetButton,
  SECONDARY_ACTION_CLASS,
} from './ToolUiPrimitives';

export function XmlFormatterTool() {
  const sample = '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>https://rajdevbox.online/</loc><priority>1.0</priority></url></urlset>';
  const [input, setInput] = useState(sample);
  const [output, setOutput] = useState('');
  const [indent, setIndent] = useState<'2' | '4' | 'tab'>('2');
  const [error, setError] = useState('');

  const handleFormat = () => {
    const res = formatXml(input, indent === 'tab' ? 'tab' : Number(indent));
    setOutput(res.formatted);
    setError(res.error || '');
  };

  const handleMinify = () => {
    const res = minifyXml(input);
    setOutput(res.minified);
    setError(res.error || '');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <select
          value={indent}
          onChange={(e) => setIndent(e.target.value as '2' | '4' | 'tab')}
          className="rounded-xl border border-[#DCE4EF] dark:border-slate-700 bg-white dark:bg-[#1E293B] px-3 py-1.5 text-xs font-semibold text-[#172033] dark:text-slate-100"
        >
          <option value="2">2 Spaces</option>
          <option value="4">4 Spaces</option>
          <option value="tab">Tab</option>
        </select>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={handleFormat} className={PRIMARY_ACTION_CLASS}>
            <Sparkles className="w-4 h-4" />
            Format XML
          </button>
          <button type="button" onClick={handleMinify} className={SECONDARY_ACTION_CLASS}>
            Minify XML
          </button>
          <ResetButton onClick={() => { setInput(''); setOutput(''); setError(''); }} />
        </div>
      </div>

      {error && (
        <div className="rounded-2xl border border-rose-200 dark:border-rose-900/60 bg-rose-50 dark:bg-rose-950/30 p-3 text-xs text-rose-700 dark:text-rose-300 flex items-start gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <textarea value={input} onChange={(e) => setInput(e.target.value)} className={EDITOR_TEXTAREA_CLASS} spellCheck={false} />
        <div className="space-y-2">
          <div className="flex justify-end gap-2">
            <CopyButton text={output} />
            <DownloadButton text={output} filename="formatted.xml" mime="application/xml" />
          </div>
          <textarea value={output} readOnly placeholder="Formatted XML appears here..." className={EDITOR_TEXTAREA_CLASS} spellCheck={false} />
        </div>
      </div>
    </div>
  );
}

export function SqlFormatterTool() {
  const sample = "select u.id, u.name, u.country, count(o.id) as total_orders from users u left join orders o on o.user_id = u.id where u.active = true and u.country in ('india', 'usa', 'germany') group by u.id, u.name, u.country order by total_orders desc limit 25;";
  const [input, setInput] = useState(sample);
  const [uppercase, setUppercase] = useState(true);
  const [indentSize, setIndentSize] = useState(2);

  const output = useMemo(() => formatSql(input, { uppercase, indentSize }), [input, uppercase, indentSize]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <select
            value={indentSize}
            onChange={(e) => setIndentSize(Number(e.target.value))}
            className="rounded-xl border border-[#DCE4EF] dark:border-slate-700 bg-white dark:bg-[#1E293B] px-3 py-1.5 text-xs font-semibold text-[#172033] dark:text-slate-100"
          >
            <option value={2}>2 Spaces</option>
            <option value={4}>4 Spaces</option>
          </select>
          <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#64748B] dark:text-slate-300 cursor-pointer">
            <input type="checkbox" checked={uppercase} onChange={(e) => setUppercase(e.target.checked)} className="accent-[#2563EB]" />
            Uppercase SQL keywords
          </label>
        </div>
        <ResetButton onClick={() => setInput('')} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <textarea value={input} onChange={(e) => setInput(e.target.value)} placeholder="Paste raw SQL query..." className={EDITOR_TEXTAREA_CLASS} spellCheck={false} />
        <div className="space-y-2">
          <div className="flex justify-end gap-2">
            <CopyButton text={output} />
            <DownloadButton text={output} filename="query.sql" />
          </div>
          <textarea value={output} readOnly className={EDITOR_TEXTAREA_CLASS} spellCheck={false} />
        </div>
      </div>
    </div>
  );
}

export function TextDiffCheckerTool() {
  const [original, setOriginal] = useState('{\n  "brand": "RajDevBox",\n  "mode": "development",\n  "port": 3000,\n  "tools": 18\n}');
  const [modified, setModified] = useState('{\n  "brand": "RajDevBox",\n  "mode": "production",\n  "port": 3000,\n  "tools": 29,\n  "countries": 10\n}');
  const [ignoreWhitespace, setIgnoreWhitespace] = useState(false);
  const [ignoreCase, setIgnoreCase] = useState(false);

  const lines = useMemo(
    () => computeLineDiff(original, modified, { ignoreWhitespace, ignoreCase }),
    [original, modified, ignoreWhitespace, ignoreCase]
  );

  const added = lines.filter((l) => l.type === 'add').length;
  const removed = lines.filter((l) => l.type === 'remove').length;
  const equal = lines.filter((l) => l.type === 'equal').length;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#64748B] dark:text-slate-300">
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={ignoreWhitespace} onChange={(e) => setIgnoreWhitespace(e.target.checked)} className="accent-[#2563EB]" />
            Ignore whitespace
          </label>
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={ignoreCase} onChange={(e) => setIgnoreCase(e.target.checked)} className="accent-[#2563EB]" />
            Ignore case
          </label>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => { const tmp = original; setOriginal(modified); setModified(tmp); }}
            className={SECONDARY_ACTION_CLASS}
          >
            <ArrowLeftRight className="w-3.5 h-3.5" />
            Swap
          </button>
          <ResetButton onClick={() => { setOriginal(''); setModified(''); }} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <span className="text-xs font-bold uppercase tracking-wider text-[#64748B]">Original</span>
          <textarea value={original} onChange={(e) => setOriginal(e.target.value)} className={EDITOR_TEXTAREA_CLASS} spellCheck={false} />
        </div>
        <div className="space-y-1.5">
          <span className="text-xs font-bold uppercase tracking-wider text-[#64748B]">Modified</span>
          <textarea value={modified} onChange={(e) => setModified(e.target.value)} className={EDITOR_TEXTAREA_CLASS} spellCheck={false} />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <MetricTile label="Added (+)" value={added} accent />
        <MetricTile label="Removed (−)" value={removed} />
        <MetricTile label="Unchanged" value={equal} />
      </div>

      <div className="rounded-2xl border border-[#DCE4EF] dark:border-slate-800 bg-[#0B1220] text-slate-100 overflow-x-auto">
        <div className="font-mono text-xs leading-6 py-2 min-w-[420px]">
          {lines.map((line, idx) => (
            <div
              key={idx}
              className={`flex px-3 ${
                line.type === 'add'
                  ? 'bg-emerald-500/20 text-emerald-200'
                  : line.type === 'remove'
                  ? 'bg-rose-500/20 text-rose-200'
                  : 'text-slate-300'
              }`}
            >
              <span className="w-8 shrink-0 text-slate-500 select-none text-right pr-2">{line.oldLine ?? ''}</span>
              <span className="w-8 shrink-0 text-slate-500 select-none text-right pr-2">{line.newLine ?? ''}</span>
              <span className="w-4 shrink-0 select-none font-bold">
                {line.type === 'add' ? '+' : line.type === 'remove' ? '−' : ' '}
              </span>
              <span className="whitespace-pre-wrap break-all">{line.text || ' '}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function CsvToJsonTool() {
  const sample = 'id,name,country,active,score\n1,"Aarav Sharma",India,true,98.5\n2,"Emily Carter",USA,true,94\n3,"Kenji Sato",Japan,false,89.2';
  const [input, setInput] = useState(sample);
  const [delimiter, setDelimiter] = useState(',');
  const [hasHeader, setHasHeader] = useState(true);
  const [parseTypes, setParseTypes] = useState(true);

  const { output, error } = useMemo(() => {
    if (!input.trim()) return { output: '', error: '' };
    try {
      return { output: csvToJson(input, { delimiter, hasHeader, parseTypes }), error: '' };
    } catch (err) {
      return { output: '', error: err instanceof Error ? err.message : 'Unable to parse CSV.' };
    }
  }, [input, delimiter, hasHeader, parseTypes]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <select
            value={delimiter}
            onChange={(e) => setDelimiter(e.target.value)}
            className="rounded-xl border border-[#DCE4EF] dark:border-slate-700 bg-white dark:bg-[#1E293B] px-3 py-1.5 text-xs font-semibold text-[#172033] dark:text-slate-100"
          >
            <option value=",">Comma (,)</option>
            <option value=";">Semicolon (;)</option>
            <option value="\t">Tab (\t)</option>
            <option value="|">Pipe (|)</option>
          </select>
          <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] dark:text-slate-300 cursor-pointer">
            <input type="checkbox" checked={hasHeader} onChange={(e) => setHasHeader(e.target.checked)} className="accent-[#2563EB]" />
            First row is header
          </label>
          <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] dark:text-slate-300 cursor-pointer">
            <input type="checkbox" checked={parseTypes} onChange={(e) => setParseTypes(e.target.checked)} className="accent-[#2563EB]" />
            Parse numbers/booleans
          </label>
        </div>
        <ResetButton onClick={() => setInput('')} />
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
            <DownloadButton text={output} filename="converted.json" mime="application/json" />
          </div>
          <textarea value={output} readOnly className={EDITOR_TEXTAREA_CLASS} spellCheck={false} />
        </div>
      </div>
    </div>
  );
}

export function JsonToCsvTool() {
  const sample = '[\n  { "id": 1, "tool": "JSON Formatter", "category": "JSON", "clientSide": true },\n  { "id": 2, "tool": "JWT Decoder", "category": "Security", "clientSide": true },\n  { "id": 3, "tool": "SQL Formatter", "category": "SQL", "clientSide": true }\n]';
  const [input, setInput] = useState(sample);
  const [delimiter, setDelimiter] = useState(',');
  const [includeHeader, setIncludeHeader] = useState(true);

  const { output, error } = useMemo(() => {
    if (!input.trim()) return { output: '', error: '' };
    try {
      return { output: jsonToCsv(input, { delimiter, includeHeader }), error: '' };
    } catch (err) {
      return { output: '', error: err instanceof Error ? err.message : 'Invalid JSON input.' };
    }
  }, [input, delimiter, includeHeader]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <select
            value={delimiter}
            onChange={(e) => setDelimiter(e.target.value)}
            className="rounded-xl border border-[#DCE4EF] dark:border-slate-700 bg-white dark:bg-[#1E293B] px-3 py-1.5 text-xs font-semibold text-[#172033] dark:text-slate-100"
          >
            <option value=",">Comma (,)</option>
            <option value=";">Semicolon (;)</option>
            <option value="\t">Tab (\t)</option>
            <option value="|">Pipe (|)</option>
          </select>
          <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] dark:text-slate-300 cursor-pointer">
            <input type="checkbox" checked={includeHeader} onChange={(e) => setIncludeHeader(e.target.checked)} className="accent-[#2563EB]" />
            Include header row
          </label>
        </div>
        <ResetButton onClick={() => setInput('')} />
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
            <DownloadButton text={output} filename="converted.csv" mime="text/csv;charset=utf-8" />
          </div>
          <textarea value={output} readOnly className={EDITOR_TEXTAREA_CLASS} spellCheck={false} />
        </div>
      </div>
    </div>
  );
}

export function WordCharacterCounterTool() {
  const [text, setText] = useState(
    'RajDevBox provides fast, privacy-first online developer tools that run strictly inside your browser.\n\nPaste code, docs, or international UTF-8 strings (日本語, Français, हिन्दी) to inspect live character and byte counts.'
  );
  const metrics = useMemo(() => analyzeText(text), [text]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <MetricTile label="Words" value={metrics.words} accent />
        <MetricTile label="Characters" value={metrics.characters} />
        <MetricTile label="Chars (No Spaces)" value={metrics.charactersNoSpaces} />
        <MetricTile label="UTF-8 Bytes" value={metrics.bytesUtf8} accent />
        <MetricTile label="Lines" value={metrics.lines} />
        <MetricTile label="Sentences" value={metrics.sentences} />
        <MetricTile label="Paragraphs" value={metrics.paragraphs} />
        <MetricTile label="Read Time" value={metrics.readingTimeMinutes ? `~${metrics.readingTimeMinutes} min` : '0 min'} />
      </div>
      <div className="flex justify-end gap-2">
        <CopyButton text={text} />
        <ResetButton onClick={() => setText('')} />
      </div>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type or paste text to analyze..."
        className={EDITOR_TEXTAREA_CLASS}
      />
    </div>
  );
}

export function CaseConverterTool() {
  const [input, setInput] = useState('user profile settings\napi response payload');
  const [activeCase, setActiveCase] = useState<CaseStyle>('camel');

  const cases: { id: CaseStyle; label: string }[] = [
    { id: 'upper', label: 'UPPERCASE' },
    { id: 'lower', label: 'lowercase' },
    { id: 'title', label: 'Title Case' },
    { id: 'sentence', label: 'Sentence case' },
    { id: 'camel', label: 'camelCase' },
    { id: 'pascal', label: 'PascalCase' },
    { id: 'snake', label: 'snake_case' },
    { id: 'kebab', label: 'kebab-case' },
    { id: 'constant', label: 'CONSTANT_CASE' },
  ];

  const output = useMemo(() => convertCase(input, activeCase), [input, activeCase]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {cases.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setActiveCase(c.id)}
            className={`rounded-xl px-3 py-1.5 text-xs font-semibold border transition-colors ${
              activeCase === c.id
                ? 'bg-[#0B1220] dark:bg-[#2563EB] text-white border-transparent'
                : 'bg-white dark:bg-[#1E293B] text-[#64748B] dark:text-slate-300 border-[#DCE4EF] dark:border-slate-700 hover:border-[#06B6D4]'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#64748B]">Input</span>
            <ResetButton onClick={() => setInput('')} />
          </div>
          <textarea value={input} onChange={(e) => setInput(e.target.value)} className={EDITOR_TEXTAREA_CLASS} />
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#64748B]">Converted Output</span>
            <CopyButton text={output} />
          </div>
          <textarea value={output} readOnly className={EDITOR_TEXTAREA_CLASS} />
        </div>
      </div>
    </div>
  );
}

export function LoremIpsumGeneratorTool() {
  const [unit, setUnit] = useState<'paragraphs' | 'sentences' | 'words'>('paragraphs');
  const [count, setCount] = useState(3);
  const [classic, setClassic] = useState(true);

  const output = useMemo(() => generateLoremIpsum(unit, count, classic), [unit, count, classic]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <select
            value={unit}
            onChange={(e) => setUnit(e.target.value as 'paragraphs' | 'sentences' | 'words')}
            className="rounded-xl border border-[#DCE4EF] dark:border-slate-700 bg-white dark:bg-[#1E293B] px-3 py-1.5 text-xs font-semibold text-[#172033] dark:text-slate-100"
          >
            <option value="paragraphs">Paragraphs</option>
            <option value="sentences">Sentences</option>
            <option value="words">Words</option>
          </select>
          <input
            type="number"
            min={1}
            max={50}
            value={count}
            onChange={(e) => setCount(Math.max(1, Math.min(50, Number(e.target.value) || 1)))}
            className="w-20 rounded-xl border border-[#DCE4EF] dark:border-slate-700 bg-white dark:bg-[#1E293B] px-3 py-1.5 text-xs font-semibold text-[#172033] dark:text-white"
            aria-label="Quantity"
          />
          <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#64748B] dark:text-slate-300 cursor-pointer">
            <input type="checkbox" checked={classic} onChange={(e) => setClassic(e.target.checked)} className="accent-[#2563EB]" />
            Start with "Lorem ipsum..."
          </label>
        </div>
        <div className="flex items-center gap-2">
          <CopyButton text={output} />
          <DownloadButton text={output} filename="lorem-ipsum.txt" />
        </div>
      </div>
      <textarea value={output} readOnly className={EDITOR_TEXTAREA_CLASS} />
    </div>
  );
}
