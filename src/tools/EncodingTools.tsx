import React, { useMemo, useState } from 'react';
import { AlertCircle, ShieldAlert } from 'lucide-react';
import { decodeBase64Utf8, encodeBase64Utf8 } from '../utils/devEngines';
import { decodeHtmlEntities, decodeJwtToken, encodeHtmlEntities } from '../utils/extraDevEngines';
import {
  CopyButton,
  DownloadButton,
  EDITOR_TEXTAREA_CLASS,
  PRIMARY_ACTION_CLASS,
  ResetButton,
} from './ToolUiPrimitives';

export function Base64EncoderTool() {
  const [input, setInput] = useState('RajDevBox – Code Smarter. Build Faster. 🚀');
  const [urlSafe, setUrlSafe] = useState(false);

  const output = useMemo(() => {
    if (!input) return '';
    try {
      let encoded = encodeBase64Utf8(input);
      if (urlSafe) {
        encoded = encoded.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
      }
      return encoded;
    } catch {
      return '';
    }
  }, [input, urlSafe]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#64748B] dark:text-slate-300 cursor-pointer">
          <input type="checkbox" checked={urlSafe} onChange={(e) => setUrlSafe(e.target.checked)} className="accent-[#2563EB]" />
          URL-safe Base64 (RFC 4648 §5)
        </label>
        <ResetButton onClick={() => setInput('')} />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <textarea value={input} onChange={(e) => setInput(e.target.value)} placeholder="Enter UTF-8 text..." className={EDITOR_TEXTAREA_CLASS} />
        <div className="space-y-2">
          <div className="flex justify-end gap-2">
            <CopyButton text={output} />
            <DownloadButton text={output} filename="base64-encoded.txt" />
          </div>
          <textarea value={output} readOnly placeholder="Base64 output..." className={EDITOR_TEXTAREA_CLASS} spellCheck={false} />
        </div>
      </div>
    </div>
  );
}

export function Base64DecoderTool() {
  const [input, setInput] = useState('UmFqRGV2Qm94IOKAkyBDb2RlIFNtYXJ0ZXIuIEJ1aWxkIEZhc3Rlci4g8J+agA==');

  const { output, error } = useMemo(() => {
    if (!input.trim()) return { output: '', error: '' };
    try {
      return { output: decodeBase64Utf8(input), error: '' };
    } catch (err) {
      return { output: '', error: err instanceof Error ? err.message : 'Invalid Base64 input.' };
    }
  }, [input]);

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <ResetButton onClick={() => setInput('')} />
      </div>
      {error && (
        <div className="rounded-2xl border border-rose-200 dark:border-rose-900/60 bg-rose-50 dark:bg-rose-950/30 p-3 text-xs text-rose-700 dark:text-rose-300 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          {error}
        </div>
      )}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <textarea value={input} onChange={(e) => setInput(e.target.value)} placeholder="Paste Base64 or Base64URL string..." className={EDITOR_TEXTAREA_CLASS} spellCheck={false} />
        <div className="space-y-2">
          <div className="flex justify-end gap-2">
            <CopyButton text={output} />
            <DownloadButton text={output} filename="base64-decoded.txt" />
          </div>
          <textarea value={output} readOnly placeholder="Decoded UTF-8 text..." className={EDITOR_TEXTAREA_CLASS} />
        </div>
      </div>
    </div>
  );
}

export function UrlEncoderTool() {
  const [input, setInput] = useState('https://rajdevbox.online/tools?q=json formatter&country=india');
  const [mode, setMode] = useState<'component' | 'uri'>('component');

  const output = useMemo(() => {
    if (!input) return '';
    return mode === 'component' ? encodeURIComponent(input) : encodeURI(input);
  }, [input, mode]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl border border-[#DCE4EF] dark:border-slate-700 bg-white dark:bg-[#1E293B] p-1 gap-1">
          <button
            type="button"
            onClick={() => setMode('component')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${mode === 'component' ? 'bg-[#0B1220] dark:bg-[#2563EB] text-white' : 'text-[#64748B] dark:text-slate-300'}`}
          >
            Component (encodeURIComponent)
          </button>
          <button
            type="button"
            onClick={() => setMode('uri')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${mode === 'uri' ? 'bg-[#0B1220] dark:bg-[#2563EB] text-white' : 'text-[#64748B] dark:text-slate-300'}`}
          >
            Full URL (encodeURI)
          </button>
        </div>
        <ResetButton onClick={() => setInput('')} />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <textarea value={input} onChange={(e) => setInput(e.target.value)} className={EDITOR_TEXTAREA_CLASS} spellCheck={false} />
        <div className="space-y-2">
          <div className="flex justify-end gap-2">
            <CopyButton text={output} />
          </div>
          <textarea value={output} readOnly className={EDITOR_TEXTAREA_CLASS} spellCheck={false} />
        </div>
      </div>
    </div>
  );
}

export function UrlDecoderTool() {
  const [input, setInput] = useState('https%3A%2F%2Frajdevbox.online%2Ftools%3Fq%3Djson+formatter%26country%3Dindia');
  const [plusToSpace, setPlusToSpace] = useState(true);

  const { output, error } = useMemo(() => {
    if (!input) return { output: '', error: '' };
    try {
      const prepared = plusToSpace ? input.replace(/\+/g, '%20') : input;
      return { output: decodeURIComponent(prepared), error: '' };
    } catch (err) {
      return { output: '', error: err instanceof Error ? err.message : 'Malformed percent-encoded sequence.' };
    }
  }, [input, plusToSpace]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#64748B] dark:text-slate-300 cursor-pointer">
          <input type="checkbox" checked={plusToSpace} onChange={(e) => setPlusToSpace(e.target.checked)} className="accent-[#2563EB]" />
          Treat + as space (form data)
        </label>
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
          </div>
          <textarea value={output} readOnly className={EDITOR_TEXTAREA_CLASS} spellCheck={false} />
        </div>
      </div>
    </div>
  );
}

export function HtmlEntityTool() {
  const [mode, setMode] = useState<'encode' | 'decode'>('encode');
  const [encodeMode, setEncodeMode] = useState<'basic' | 'all'>('basic');
  const [input, setInput] = useState('<div class="card">5 < 10 & "RajDevBox" © 2026</div>');

  const output = useMemo(() => {
    if (!input) return '';
    return mode === 'encode' ? encodeHtmlEntities(input, encodeMode) : decodeHtmlEntities(input);
  }, [input, mode, encodeMode]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex rounded-xl border border-[#DCE4EF] dark:border-slate-700 bg-white dark:bg-[#1E293B] p-1 gap-1">
            <button
              type="button"
              onClick={() => { setMode('encode'); setInput('<div class="card">5 < 10 & "RajDevBox" © 2026</div>'); }}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${mode === 'encode' ? 'bg-[#0B1220] dark:bg-[#2563EB] text-white' : 'text-[#64748B] dark:text-slate-300'}`}
            >
              Encode
            </button>
            <button
              type="button"
              onClick={() => { setMode('decode'); setInput('&lt;div class=&quot;card&quot;&gt;5 &lt; 10 &amp; &quot;RajDevBox&quot; &copy; 2026&lt;/div&gt;'); }}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${mode === 'decode' ? 'bg-[#0B1220] dark:bg-[#2563EB] text-white' : 'text-[#64748B] dark:text-slate-300'}`}
            >
              Decode
            </button>
          </div>
          {mode === 'encode' && (
            <select
              value={encodeMode}
              onChange={(e) => setEncodeMode(e.target.value as 'basic' | 'all')}
              className="rounded-xl border border-[#DCE4EF] dark:border-slate-700 bg-white dark:bg-[#1E293B] px-3 py-1.5 text-xs font-semibold text-[#172033] dark:text-slate-100"
            >
              <option value="basic">Reserved HTML (&lt; &gt; &amp; &quot; &#39;)</option>
              <option value="all">Reserved + Non-ASCII</option>
            </select>
          )}
        </div>
        <ResetButton onClick={() => setInput('')} />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <textarea value={input} onChange={(e) => setInput(e.target.value)} className={EDITOR_TEXTAREA_CLASS} spellCheck={false} />
        <div className="space-y-2">
          <div className="flex justify-end gap-2">
            <CopyButton text={output} />
            <DownloadButton text={output} filename="html-entities.txt" />
          </div>
          <textarea value={output} readOnly className={EDITOR_TEXTAREA_CLASS} spellCheck={false} />
        </div>
      </div>
    </div>
  );
}

const SAMPLE_JWT =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c3JfMTA0MiIsIm5hbWUiOiJSYWogU2luZ2ggU2VuZ2FyIiwicm9sZSI6ImRldmVsb3BlciIsInJlZ2lvbiI6ImluZGlhIiwiaWF0IjoxNzM1Njg5NjAwLCJleHAiOjE4OTM0NTYwMDB9.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c';

export function JwtDecoderTool() {
  const [token, setToken] = useState(SAMPLE_JWT);

  const { decoded, error } = useMemo(() => {
    if (!token.trim()) return { decoded: null, error: '' };
    try {
      return { decoded: decodeJwtToken(token), error: '' };
    } catch (err) {
      return { decoded: null, error: err instanceof Error ? err.message : 'Unable to decode JWT.' };
    }
  }, [token]);

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-amber-200 dark:border-amber-900/50 bg-amber-50 dark:bg-amber-950/30 p-3.5 text-xs text-amber-800 dark:text-amber-200 flex items-start gap-2">
        <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
        <span>
          Decoded 100% locally in your browser memory—no network calls are made. Note: Decoding reads Base64URL claims only and does <strong>not</strong> verify the cryptographic signature.
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">Encoded JWT</span>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => setToken(SAMPLE_JWT)} className={PRIMARY_ACTION_CLASS}>
            Load Sample
          </button>
          <ResetButton onClick={() => setToken('')} />
        </div>
      </div>

      <textarea
        value={token}
        onChange={(e) => setToken(e.target.value)}
        placeholder="Paste JWT token (optional Bearer prefix)..."
        className="w-full min-h-[110px] rounded-2xl border border-[#DCE4EF] dark:border-slate-700 bg-[#F8FAFF] dark:bg-[#0B1220] p-4 font-mono text-xs break-all text-[#172033] dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/50"
        spellCheck={false}
      />

      {error && (
        <div className="rounded-2xl border border-rose-200 dark:border-rose-900/60 bg-rose-50 dark:bg-rose-950/30 p-3 text-xs text-rose-700 dark:text-rose-300 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          {error}
        </div>
      )}

      {decoded && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-[#DCE4EF] dark:border-slate-800 bg-[#F4F8FF] dark:bg-[#0B1220] p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB] dark:text-[#22D3EE]">Header (Algorithm & Type)</span>
              <CopyButton text={JSON.stringify(decoded.header, null, 2)} />
            </div>
            <pre className="font-mono text-xs text-[#172033] dark:text-slate-100 overflow-x-auto">
              {JSON.stringify(decoded.header, null, 2)}
            </pre>
          </div>
          <div className="rounded-2xl border border-[#DCE4EF] dark:border-slate-800 bg-[#F4F8FF] dark:bg-[#0B1220] p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#8B5CF6]">Payload (Claims)</span>
              <CopyButton text={JSON.stringify(decoded.payload, null, 2)} />
            </div>
            <pre className="font-mono text-xs text-[#172033] dark:text-slate-100 overflow-x-auto">
              {JSON.stringify(decoded.payload, null, 2)}
            </pre>
            {(decoded.issuedAt || decoded.expiresAt || decoded.notBefore) && (
              <div className="pt-3 mt-3 border-t border-[#DCE4EF] dark:border-slate-800 space-y-1 text-xs text-[#64748B] dark:text-slate-300">
                {decoded.issuedAt && <p><strong>Issued (iat):</strong> {decoded.issuedAt}</p>}
                {decoded.notBefore && <p><strong>Not Before (nbf):</strong> {decoded.notBefore}</p>}
                {decoded.expiresAt && (
                  <p>
                    <strong>Expires (exp):</strong> {decoded.expiresAt}{' '}
                    <span className={decoded.isExpired ? 'text-rose-600 dark:text-rose-400 font-semibold' : 'text-emerald-600 dark:text-emerald-400 font-semibold'}>
                      ({decoded.isExpired ? 'Expired' : 'Active'})
                    </span>
                  </p>
                )}
              </div>
            )}
          </div>
          <div className="lg:col-span-2 rounded-2xl border border-[#DCE4EF] dark:border-slate-800 bg-[#F4F8FF] dark:bg-[#0B1220] p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">Signature Segment (Unverified)</span>
              <CopyButton text={decoded.signature} />
            </div>
            <p className="font-mono text-xs break-all text-[#64748B] dark:text-slate-300">{decoded.signature}</p>
          </div>
        </div>
      )}
    </div>
  );
}
