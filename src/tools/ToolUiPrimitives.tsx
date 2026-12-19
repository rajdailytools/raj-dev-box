import React, { useState } from 'react';
import { Check, Copy, Download, RotateCcw } from 'lucide-react';
import { downloadTextFile } from '../utils/devEngines';

export function CopyButton({ text, label = 'Copy', disabled = false }: { text: string; label?: string; disabled?: boolean }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      disabled={disabled || !text}
      className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCE4EF] dark:border-slate-700 bg-white dark:bg-[#1E293B] px-3 py-1.5 text-xs font-semibold text-[#172033] dark:text-slate-100 hover:border-[#06B6D4] hover:text-[#2563EB] dark:hover:text-[#22D3EE] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
    >
      {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
      {copied ? 'Copied' : label}
    </button>
  );
}

export function DownloadButton({
  text,
  filename,
  mime = 'text/plain;charset=utf-8',
  label = 'Download',
}: {
  text: string;
  filename: string;
  mime?: string;
  label?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => text && downloadTextFile(text, filename, mime)}
      disabled={!text}
      className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCE4EF] dark:border-slate-700 bg-white dark:bg-[#1E293B] px-3 py-1.5 text-xs font-semibold text-[#172033] dark:text-slate-100 hover:border-[#06B6D4] hover:text-[#2563EB] dark:hover:text-[#22D3EE] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
    >
      <Download className="w-3.5 h-3.5" />
      {label}
    </button>
  );
}

export function ResetButton({ onClick, label = 'Clear' }: { onClick: () => void; label?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCE4EF] dark:border-slate-700 bg-white dark:bg-[#1E293B] px-3 py-1.5 text-xs font-semibold text-[#64748B] dark:text-slate-300 hover:text-[#172033] dark:hover:text-white hover:border-slate-400 transition-colors"
    >
      <RotateCcw className="w-3.5 h-3.5" />
      {label}
    </button>
  );
}

export function MetricTile({ label, value, accent = false }: { label: string; value: string | number; accent?: boolean }) {
  return (
    <div className="rounded-2xl border border-[#DCE4EF] dark:border-slate-800 bg-[#F4F8FF] dark:bg-[#0B1220] px-4 py-3">
      <div className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
        {label}
      </div>
      <div
        className={`mt-0.5 text-base sm:text-lg font-bold tabular-nums ${
          accent ? 'text-[#2563EB] dark:text-[#22D3EE]' : 'text-[#172033] dark:text-white'
        }`}
      >
        {value}
      </div>
    </div>
  );
}

export const EDITOR_TEXTAREA_CLASS =
  'w-full min-h-[240px] rounded-2xl border border-[#DCE4EF] dark:border-slate-700 bg-[#F8FAFF] dark:bg-[#0B1220] p-4 font-mono text-xs sm:text-[13px] leading-relaxed text-[#172033] dark:text-slate-100 placeholder:text-[#64748B]/70 focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/50 focus:border-[#06B6D4] resize-y';

export const PRIMARY_ACTION_CLASS =
  'inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#8B5CF6] hover:from-[#1D4ED8] hover:to-[#7C3AED] px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-sm shadow-[#2563EB]/25 transition-all disabled:opacity-50';

export const SECONDARY_ACTION_CLASS =
  'inline-flex items-center justify-center gap-2 rounded-xl border border-[#DCE4EF] dark:border-slate-700 bg-white dark:bg-[#1E293B] hover:border-[#06B6D4] px-4 py-2 text-xs sm:text-sm font-semibold text-[#172033] dark:text-slate-100 transition-colors';
