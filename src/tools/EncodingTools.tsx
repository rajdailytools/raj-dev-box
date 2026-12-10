import React, { useState } from 'react';
import { AlertCircle, Check, Copy, Download, Link2, Lock, RotateCcw, Unlink, Unlock } from 'lucide-react';
import {
  byteLength,
  decodeBase64Utf8,
  downloadTextFile,
  encodeBase64Utf8,
  formatBytes,
} from '../utils/devEngines';

function useCopy() {
  const [copied, setCopied] = useState(false);
  const copy = async (text: string) => {
    if (!text) return;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  return { copied, copy };
}

/* ============================================================================
   10. BASE64 ENCODER
   ============================================================================ */
export function Base64EncoderTool() {
  const [input, setInput] = useState('RajDevBox — Code Smarter. Build Faster. 🚀');
  const [urlSafe, setUrlSafe] = useState(false);
  const [output, setOutput] = useState(() =>
    encodeBase64Utf8('RajDevBox — Code Smarter. Build Faster. 🚀', false)
  );
  const [error, setError] = useState<string | null>(null);
  const { copied, copy } = useCopy();

  const runEncode = (nextInput = input, nextUrlSafe = urlSafe) => {
    setError(null);
    if (!nextInput) {
      setOutput('');
      return;
    }
    try {
      setOutput(encodeBase64Utf8(nextInput, nextUrlSafe));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to encode input.');
      setOutput('');
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-violet-100 dark:border-violet-900/50">
        <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300 cursor-pointer">
          <input
            type="checkbox"
            checked={urlSafe}
            onChange={(e) => {
              const checked = e.target.checked;
              setUrlSafe(checked);
              runEncode(input, checked);
            }}
            className="w-4 h-4 accent-[#7C3AED]"
          />
          <span>URL-Safe Base64 (RFC 4648 §5 — uses - and _ without = padding)</span>
        </label>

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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <label htmlFor="b64-enc-in">Plain Text (UTF-8 Supported)</label>
            <span className="font-mono tabular-nums">{formatBytes(byteLength(input))}</span>
          </div>
          <textarea
            id="b64-enc-in"
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              runEncode(e.target.value, urlSafe);
            }}
            rows={10}
            placeholder="Enter plain text, JSON, or Unicode characters..."
            className="w-full rounded-2xl bg-[#F5F3FF]/60 dark:bg-[#100B24] border border-violet-200/80 dark:border-violet-800/70 p-4 font-mono text-[13px] text-[#1E1B4B] dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/40"
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <label htmlFor="b64-enc-out">Base64 Output</label>
            <span className="font-mono tabular-nums">{output.length} chars</span>
          </div>
          <textarea
            id="b64-enc-out"
            value={output}
            readOnly
            rows={10}
            placeholder="Encoded Base64 string..."
            className="w-full rounded-2xl bg-[#F5F3FF]/40 dark:bg-[#0C081B] border border-violet-200/80 dark:border-violet-800/70 p-4 font-mono text-[13px] break-all text-[#1E1B4B] dark:text-cyan-100 focus:outline-none"
          />
        </div>
      </div>

      {error && (
        <div role="alert" className="flex items-start gap-2.5 p-4 rounded-2xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 text-sm text-red-700 dark:text-red-300">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => runEncode(input, urlSafe)}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-sm font-semibold shadow-md shadow-violet-600/20"
        >
          <Lock className="w-4 h-4" />
          <span>Encode to Base64</span>
        </button>

        <div className="flex items-center gap-2.5">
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
            onClick={() => downloadTextFile(output, 'encoded-base64.txt')}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#F5F3FF] dark:bg-violet-950/70 text-[#7C3AED] dark:text-[#A78BFA] disabled:opacity-40 text-xs font-semibold"
          >
            <Download className="w-4 h-4" />
            <span>Download .txt</span>
          </button>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   11. BASE64 DECODER
   ============================================================================ */
const SAMPLE_B64 = 'eyJwbGF0Zm9ybSI6IlJhakRldkJveCIsInV0ZjgiOiJDb2RlIFNtYXJ0ZXIg4oCUIEJ1aWxkIEZhc3RlciJ9';

export function Base64DecoderTool() {
  const [input, setInput] = useState(SAMPLE_B64);
  const [output, setOutput] = useState(() => decodeBase64Utf8(SAMPLE_B64));
  const [error, setError] = useState<string | null>(null);
  const { copied, copy } = useCopy();

  const runDecode = (value = input) => {
    setError(null);
    if (!value.trim()) {
      setOutput('');
      return;
    }
    try {
      setOutput(decodeBase64Utf8(value));
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Invalid Base64 or malformed UTF-8 byte sequence.'
      );
      setOutput('');
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-violet-100 dark:border-violet-900/50">
        <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
          Supports both standard Base64 and URL-safe Base64 (including unpadded JWT segments).
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setInput(SAMPLE_B64);
              runDecode(SAMPLE_B64);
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <label htmlFor="b64-dec-in">Base64 Input</label>
            <span className="font-mono tabular-nums">{input.trim().length} chars</span>
          </div>
          <textarea
            id="b64-dec-in"
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              runDecode(e.target.value);
            }}
            rows={10}
            spellCheck={false}
            placeholder="Paste standard or URL-safe Base64 string..."
            className="w-full rounded-2xl bg-[#F5F3FF]/60 dark:bg-[#100B24] border border-violet-200/80 dark:border-violet-800/70 p-4 font-mono text-[13px] break-all text-[#1E1B4B] dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/40"
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <label htmlFor="b64-dec-out">Decoded UTF-8 Text</label>
            <span className="font-mono tabular-nums">{formatBytes(byteLength(output))}</span>
          </div>
          <textarea
            id="b64-dec-out"
            value={output}
            readOnly
            rows={10}
            placeholder="Decoded UTF-8 text will appear here..."
            className="w-full rounded-2xl bg-[#F5F3FF]/40 dark:bg-[#0C081B] border border-violet-200/80 dark:border-violet-800/70 p-4 font-mono text-[13px] text-[#1E1B4B] dark:text-cyan-100 focus:outline-none"
          />
        </div>
      </div>

      {error && (
        <div role="alert" className="flex items-start gap-2.5 p-4 rounded-2xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 text-sm text-red-700 dark:text-red-300">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => runDecode(input)}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-sm font-semibold shadow-md shadow-violet-600/20"
        >
          <Unlock className="w-4 h-4" />
          <span>Decode Base64</span>
        </button>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            disabled={!output}
            onClick={() => copy(output)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#F5F3FF] dark:bg-violet-950/70 text-[#7C3AED] dark:text-[#A78BFA] disabled:opacity-40 text-xs font-semibold"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied' : 'Copy Decoded'}</span>
          </button>
          <button
            type="button"
            disabled={!output}
            onClick={() => downloadTextFile(output, 'decoded-text.txt')}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#F5F3FF] dark:bg-violet-950/70 text-[#7C3AED] dark:text-[#A78BFA] disabled:opacity-40 text-xs font-semibold"
          >
            <Download className="w-4 h-4" />
            <span>Download .txt</span>
          </button>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   12. URL ENCODER
   ============================================================================ */
export function UrlEncoderTool() {
  const [input, setInput] = useState('https://rajdevbox.online/tools?query=json & regex&lang=en-US');
  const [mode, setMode] = useState<'component' | 'uri'>('component');
  const [spaceAsPlus, setSpaceAsPlus] = useState(false);
  const { copied, copy } = useCopy();

  const computeEncoded = (val: string, m: 'component' | 'uri', plus: boolean) => {
    if (!val) return '';
    try {
      let encoded = m === 'component' ? encodeURIComponent(val) : encodeURI(val);
      if (plus) encoded = encoded.replace(/%20/g, '+');
      return encoded;
    } catch {
      return '';
    }
  };

  const output = computeEncoded(input, mode, spaceAsPlus);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-violet-100 dark:border-violet-900/50">
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex p-1 rounded-xl bg-[#F5F3FF] dark:bg-[#100B24] border border-violet-100 dark:border-violet-900/60">
            <button
              type="button"
              onClick={() => setMode('component')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                mode === 'component'
                  ? 'bg-[#7C3AED] text-white'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              encodeURIComponent
            </button>
            <button
              type="button"
              onClick={() => setMode('uri')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                mode === 'uri' ? 'bg-[#7C3AED] text-white' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              encodeURI (Full URL)
            </button>
          </div>

          <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={spaceAsPlus}
              onChange={(e) => setSpaceAsPlus(e.target.checked)}
              className="w-4 h-4 accent-[#7C3AED]"
            />
            <span>Encode spaces as +</span>
          </label>
        </div>

        <button
          type="button"
          onClick={() => setInput('')}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="space-y-2">
          <label htmlFor="url-enc-in" className="block text-xs font-semibold text-slate-500 dark:text-slate-400">
            Raw Text or URL
          </label>
          <textarea
            id="url-enc-in"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={9}
            placeholder="Paste URL or query parameter value..."
            className="w-full rounded-2xl bg-[#F5F3FF]/60 dark:bg-[#100B24] border border-violet-200/80 dark:border-violet-800/70 p-4 font-mono text-[13px] text-[#1E1B4B] dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/40"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="url-enc-out" className="block text-xs font-semibold text-slate-500 dark:text-slate-400">
            Percent-Encoded Result
          </label>
          <textarea
            id="url-enc-out"
            value={output}
            readOnly
            rows={9}
            placeholder="Encoded URL output..."
            className="w-full rounded-2xl bg-[#F5F3FF]/40 dark:bg-[#0C081B] border border-violet-200/80 dark:border-violet-800/70 p-4 font-mono text-[13px] break-all text-[#1E1B4B] dark:text-cyan-100 focus:outline-none"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
          <Link2 className="w-4 h-4 text-[#7C3AED]" />
          <span>Live RFC 3986 encoding active</span>
        </span>
        <button
          type="button"
          disabled={!output}
          onClick={() => copy(output)}
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-2xl bg-[#7C3AED] hover:bg-[#6D28D9] disabled:opacity-40 text-white text-xs font-semibold shadow-sm"
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          <span>{copied ? 'Copied' : 'Copy Encoded URL'}</span>
        </button>
      </div>
    </div>
  );
}

/* ============================================================================
   13. URL DECODER
   ============================================================================ */
export function UrlDecoderTool() {
  const [input, setInput] = useState(
    'https%3A%2F%2Frajdevbox.online%2Ftools%3Fquery%3Djson%20%26%20regex%26founder%3DRaj+Singh+Sengar'
  );
  const [mode, setMode] = useState<'component' | 'uri'>('component');
  const [plusAsSpace, setPlusAsSpace] = useState(true);
  const [output, setOutput] = useState('');
  const [error, setError] = useState<string | null>(null);
  const { copied, copy } = useCopy();

  const runDecode = (val = input, m = mode, plus = plusAsSpace) => {
    setError(null);
    if (!val) {
      setOutput('');
      return;
    }
    try {
      const prepared = plus ? val.replace(/\+/g, '%20') : val;
      const decoded = m === 'component' ? decodeURIComponent(prepared) : decodeURI(prepared);
      setOutput(decoded);
    } catch {
      setError(
        'Malformed URI sequence detected. Check for incomplete percent encodings (such as a stray "%" not followed by two hexadecimal digits like %25).'
      );
      setOutput('');
    }
  };

  React.useEffect(() => {
    runDecode(input, mode, plusAsSpace);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-violet-100 dark:border-violet-900/50">
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex p-1 rounded-xl bg-[#F5F3FF] dark:bg-[#100B24] border border-violet-100 dark:border-violet-900/60">
            <button
              type="button"
              onClick={() => {
                setMode('component');
                runDecode(input, 'component', plusAsSpace);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                mode === 'component'
                  ? 'bg-[#7C3AED] text-white'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              decodeURIComponent
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('uri');
                runDecode(input, 'uri', plusAsSpace);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                mode === 'uri' ? 'bg-[#7C3AED] text-white' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              decodeURI
            </button>
          </div>

          <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={plusAsSpace}
              onChange={(e) => {
                setPlusAsSpace(e.target.checked);
                runDecode(input, mode, e.target.checked);
              }}
              className="w-4 h-4 accent-[#7C3AED]"
            />
            <span>Treat + as space</span>
          </label>
        </div>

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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="space-y-2">
          <label htmlFor="url-dec-in" className="block text-xs font-semibold text-slate-500 dark:text-slate-400">
            Encoded URL Input
          </label>
          <textarea
            id="url-dec-in"
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              runDecode(e.target.value, mode, plusAsSpace);
            }}
            rows={9}
            spellCheck={false}
            placeholder="Paste URL-encoded string..."
            className="w-full rounded-2xl bg-[#F5F3FF]/60 dark:bg-[#100B24] border border-violet-200/80 dark:border-violet-800/70 p-4 font-mono text-[13px] break-all text-[#1E1B4B] dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/40"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="url-dec-out" className="block text-xs font-semibold text-slate-500 dark:text-slate-400">
            Decoded Readable Output
          </label>
          <textarea
            id="url-dec-out"
            value={output}
            readOnly
            rows={9}
            placeholder="Decoded string will appear here..."
            className="w-full rounded-2xl bg-[#F5F3FF]/40 dark:bg-[#0C081B] border border-violet-200/80 dark:border-violet-800/70 p-4 font-mono text-[13px] text-[#1E1B4B] dark:text-cyan-100 focus:outline-none"
          />
        </div>
      </div>

      {error && (
        <div role="alert" className="flex items-start gap-2.5 p-4 rounded-2xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 text-sm text-red-700 dark:text-red-300">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => runDecode(input, mode, plusAsSpace)}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-sm font-semibold shadow-md shadow-violet-600/20"
        >
          <Unlink className="w-4 h-4" />
          <span>Decode URL</span>
        </button>
        <button
          type="button"
          disabled={!output}
          onClick={() => copy(output)}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#F5F3FF] dark:bg-violet-950/70 text-[#7C3AED] dark:text-[#A78BFA] disabled:opacity-40 text-xs font-semibold"
        >
          {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
          <span>{copied ? 'Copied' : 'Copy Decoded'}</span>
        </button>
      </div>
    </div>
  );
}
