import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Search } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';

export function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Page Not Found | RajDevBox"
        description="The requested page could not be found on RajDevBox."
        path="/404"
        noindex
      />
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center space-y-6">
        <p className="font-mono text-6xl font-extrabold bg-gradient-to-r from-[#2563EB] via-[#8B5CF6] to-[#06B6D4] bg-clip-text text-transparent">
          404
        </p>
        <h1 className="text-3xl font-extrabold text-[#0B1220] dark:text-white">
          Tool or Page Not Found
        </h1>
        <p className="text-sm sm:text-base text-[#64748B] dark:text-slate-300">
          This URL does not exist on RajDevBox.online. Note that long-form guides are hosted separately on RajDevBox.info.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl bg-[#0B1220] dark:bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white"
          >
            <ArrowLeft className="w-4 h-4" />
            Back Home
          </Link>
          <Link
            to="/tools"
            className="inline-flex items-center gap-2 rounded-xl border border-[#DCE4EF] dark:border-slate-700 bg-white dark:bg-[#111827] px-5 py-2.5 text-sm font-semibold text-[#172033] dark:text-white"
          >
            <Search className="w-4 h-4 text-[#06B6D4]" />
            Browse All 29 Tools
          </Link>
        </div>
      </div>
    </>
  );
}
