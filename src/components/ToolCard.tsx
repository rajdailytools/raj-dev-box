import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  Braces,
  CheckCircle2,
  Clock,
  Code2,
  FileCode,
  FileJson,
  Fingerprint,
  Link2,
  Lock,
  Minimize2,
  Paintbrush,
  Palette,
  Regex,
  ShieldCheck,
  Sparkles,
  Unlink,
  Unlock,
  Zap,
} from 'lucide-react';
import { ToolDefinition } from '../data/tools';
import { useApp } from '../context/AppContext';

export function ToolIcon({
  name,
  className = 'w-5 h-5',
}: {
  name: ToolDefinition['iconName'];
  className?: string;
}) {
  switch (name) {
    case 'Braces':
      return <Braces className={className} />;
    case 'CheckCircle2':
      return <CheckCircle2 className={className} />;
    case 'FileCode':
      return <FileCode className={className} />;
    case 'Paintbrush':
      return <Paintbrush className={className} />;
    case 'FileJson':
      return <FileJson className={className} />;
    case 'Minimize2':
      return <Minimize2 className={className} />;
    case 'Code2':
      return <Code2 className={className} />;
    case 'Sparkles':
      return <Sparkles className={className} />;
    case 'Zap':
      return <Zap className={className} />;
    case 'Lock':
      return <Lock className={className} />;
    case 'Unlock':
      return <Unlock className={className} />;
    case 'Link2':
      return <Link2 className={className} />;
    case 'Unlink':
      return <Unlink className={className} />;
    case 'Fingerprint':
      return <Fingerprint className={className} />;
    case 'Regex':
      return <Regex className={className} />;
    case 'Clock':
      return <Clock className={className} />;
    case 'ShieldCheck':
      return <ShieldCheck className={className} />;
    case 'Palette':
      return <Palette className={className} />;
    default:
      return <Code2 className={className} />;
  }
}

interface ToolCardProps {
  tool: ToolDefinition;
}

export function ToolCard({ tool }: ToolCardProps) {
  const { isBookmarked, toggleBookmark } = useApp();
  const saved = isBookmarked(tool.slug);

  return (
    <article className="group relative flex flex-col justify-between rounded-[24px] bg-white dark:bg-[#171133] border border-violet-100 dark:border-violet-900/50 p-6 shadow-sm hover:shadow-xl hover:shadow-violet-600/10 hover:-translate-y-1 transition-all duration-200">
      <div>
        {/* Exact RajToolBox top row: tinted icon box on left, unboxed uppercase category label + bookmark button on right */}
        <div className="flex items-start justify-between gap-3">
          <Link
            to={`/${tool.slug}`}
            className="w-12 h-12 rounded-2xl bg-[#F5F3FF] dark:bg-violet-950/80 text-[#7C3AED] dark:text-[#A78BFA] flex items-center justify-center shrink-0 group-hover:bg-[#7C3AED] group-hover:text-white transition-colors duration-200"
            aria-label={`Open ${tool.name}`}
          >
            <ToolIcon name={tool.iconName} className="w-5 h-5" />
          </Link>

          <div className="flex items-center gap-2.5 pt-1">
            <span className="text-[11px] font-bold tracking-wider text-[#7C3AED] dark:text-[#A78BFA] uppercase">
              {tool.categoryLabel}
            </span>
            <button
              type="button"
              onClick={() => toggleBookmark(tool.slug)}
              aria-label={saved ? `Remove ${tool.name} from bookmarks` : `Bookmark ${tool.name}`}
              title={saved ? 'Remove bookmark' : 'Bookmark tool'}
              className={`p-1.5 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] ${
                saved
                  ? 'text-[#7C3AED] dark:text-[#A78BFA]'
                  : 'text-slate-400 hover:text-[#7C3AED] dark:text-slate-500 dark:hover:text-[#A78BFA]'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>

        {/* Title & Description */}
        <Link to={`/${tool.slug}`} className="block mt-5 focus-visible:outline-none">
          <h3 className="text-[19px] font-bold text-[#1E1B4B] dark:text-white group-hover:text-[#7C3AED] dark:group-hover:text-[#A78BFA] transition-colors leading-snug">
            {tool.name}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 line-clamp-2">
            {tool.description}
          </p>
        </Link>
      </div>

      {/* Exact RajToolBox footer divider inside card */}
      <div className="mt-6 pt-4 border-t border-violet-100/90 dark:border-violet-900/50 flex items-center justify-between gap-2">
        <Link
          to={`/${tool.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7C3AED] dark:text-[#A78BFA] group-hover:gap-2 transition-all whitespace-nowrap"
        >
          <span>Open Tool</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
        <span className="text-[11px] font-semibold tracking-wider text-slate-400 dark:text-slate-500 uppercase whitespace-nowrap">
          100% FREE
        </span>
      </div>
    </article>
  );
}
