import React from 'react';
import { Link } from 'react-router-dom';
import {
  AlignLeft,
  ArrowRight,
  Bookmark,
  Braces,
  CheckCircle2,
  Clock,
  Code,
  Code2,
  Database,
  FileCode,
  FileCode2,
  FileJson,
  FileSpreadsheet,
  Fingerprint,
  GitCompare,
  KeyRound,
  Link2,
  Lock,
  Minimize2,
  Paintbrush,
  Palette,
  Pilcrow,
  Regex,
  ShieldCheck,
  Shrink,
  Sparkles,
  Table2,
  Type,
  Unlink,
  Unlock,
  Zap,
} from 'lucide-react';
import type { ToolDefinition, ToolIconName } from '../data/tools';
import { useApp } from '../context/AppContext';

export function ToolIcon({ name, className = 'w-5 h-5' }: { name: ToolIconName; className?: string }) {
  switch (name) {
    case 'Braces': return <Braces className={className} />;
    case 'CheckCircle2': return <CheckCircle2 className={className} />;
    case 'FileCode': return <FileCode className={className} />;
    case 'Paintbrush': return <Paintbrush className={className} />;
    case 'FileJson': return <FileJson className={className} />;
    case 'Minimize2': return <Minimize2 className={className} />;
    case 'Code2': return <Code2 className={className} />;
    case 'Sparkles': return <Sparkles className={className} />;
    case 'Zap': return <Zap className={className} />;
    case 'Lock': return <Lock className={className} />;
    case 'Unlock': return <Unlock className={className} />;
    case 'Link2': return <Link2 className={className} />;
    case 'Unlink': return <Unlink className={className} />;
    case 'Fingerprint': return <Fingerprint className={className} />;
    case 'Regex': return <Regex className={className} />;
    case 'Clock': return <Clock className={className} />;
    case 'ShieldCheck': return <ShieldCheck className={className} />;
    case 'Palette': return <Palette className={className} />;
    case 'FileCode2': return <FileCode2 className={className} />;
    case 'Database': return <Database className={className} />;
    case 'Shrink': return <Shrink className={className} />;
    case 'Code': return <Code className={className} />;
    case 'KeyRound': return <KeyRound className={className} />;
    case 'GitCompare': return <GitCompare className={className} />;
    case 'FileSpreadsheet': return <FileSpreadsheet className={className} />;
    case 'Table2': return <Table2 className={className} />;
    case 'AlignLeft': return <AlignLeft className={className} />;
    case 'Type': return <Type className={className} />;
    case 'Pilcrow': return <Pilcrow className={className} />;
    default: return <Code2 className={className} />;
  }
}

export function ToolCard({ tool }: { tool: ToolDefinition }) {
  const { isBookmarked, toggleBookmark } = useApp();
  const saved = isBookmarked(tool.slug);

  return (
    <article className="group relative flex flex-col justify-between rounded-[20px] border border-[#DCE4EF] dark:border-slate-800 bg-white dark:bg-[#111827] p-5 shadow-sm hover:shadow-lg hover:shadow-[#2563EB]/10 hover:border-[#06B6D4] dark:hover:border-[#06B6D4]/70 hover:-translate-y-0.5 transition-all duration-200">
      <div>
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#0B1220] via-[#1E293B] to-[#2563EB] dark:from-[#1E293B] dark:to-[#2563EB] flex items-center justify-center text-[#67E8F9] shadow-sm shrink-0">
            <ToolIcon name={tool.iconName} className="w-5 h-5" />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold tracking-wider uppercase text-[#2563EB] dark:text-[#22D3EE]">
              {tool.categoryLabel}
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                toggleBookmark(tool.slug);
              }}
              aria-label={saved ? `Remove ${tool.name} from bookmarks` : `Bookmark ${tool.name}`}
              className={`p-1.5 rounded-lg transition-colors ${
                saved
                  ? 'text-[#8B5CF6] bg-[#8B5CF6]/10'
                  : 'text-[#64748B] hover:text-[#2563EB] dark:hover:text-[#22D3EE] hover:bg-[#F4F8FF] dark:hover:bg-[#1E293B]'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>

        <h3 className="text-[16px] font-bold text-[#172033] dark:text-white leading-snug group-hover:text-[#2563EB] dark:group-hover:text-[#22D3EE] transition-colors">
          <Link to={`/${tool.slug}`} className="focus:outline-none">
            <span className="absolute inset-0 rounded-[20px]" aria-hidden="true" />
            {tool.name}
          </Link>
        </h3>

        <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#64748B] dark:text-slate-300 line-clamp-2">
          {tool.description}
        </p>
      </div>

      <div className="mt-5 pt-3 border-t border-[#DCE4EF]/70 dark:border-slate-800 flex items-center justify-between gap-2 text-xs">
        <span className="font-mono text-[11px] text-[#64748B] dark:text-slate-400 truncate">
          {tool.languages.slice(0, 2).join(' · ')}
        </span>
        <span className="inline-flex items-center gap-1 font-semibold text-[#2563EB] dark:text-[#22D3EE] shrink-0">
          Open Tool
          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </article>
  );
}
