import fs from 'node:fs';
import path from 'node:path';
import { TOOL_CATEGORIES, TOOLS } from '../src/data/tools';
import { ARTICLES } from '../src/data/articles';

export const CANONICAL_ORIGIN = 'https://rajdevbox.online';

interface SitemapEntry {
  path: string;
  lastmod: string;
  changefreq: 'daily' | 'weekly' | 'monthly' | 'yearly';
  priority: string;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function formatIsoDate(dateInput?: string): string {
  if (dateInput && /^\d{4}-\d{2}-\d{2}$/.test(dateInput)) {
    return dateInput;
  }
  return new Date().toISOString().slice(0, 10);
}

function normalizeCanonicalPath(routePath: string): string {
  if (routePath === '/' || routePath === '') return '/';
  const cleaned = routePath.startsWith('/') ? routePath : `/${routePath}`;
  return cleaned.replace(/\/+$/, '');
}

export function buildSitemapEntries(): SitemapEntry[] {
  const today = new Date().toISOString().slice(0, 10);
  const latestArticleDate = ARTICLES.reduce(
    (latest, art) => (art.publishedAt > latest ? art.publishedAt : latest),
    '2026-04-10'
  );
  const siteLastMod = latestArticleDate > today ? latestArticleDate : today;

  const rawEntries: SitemapEntry[] = [
    // Homepage & primary directories
    { path: '/', lastmod: siteLastMod, changefreq: 'weekly', priority: '1.0' },
    { path: '/tools', lastmod: siteLastMod, changefreq: 'weekly', priority: '0.9' },
    { path: '/categories', lastmod: siteLastMod, changefreq: 'weekly', priority: '0.8' },
    { path: '/articles', lastmod: latestArticleDate, changefreq: 'weekly', priority: '0.8' },

    // Category pages (from src/data/tools.ts)
    ...TOOL_CATEGORIES.map((category) => ({
      path: `/category/${category.slug}`,
      lastmod: siteLastMod,
      changefreq: 'weekly' as const,
      priority: '0.8',
    })),

    // Developer tool pages (from src/data/tools.ts)
    ...TOOLS.map((tool) => ({
      path: `/${tool.slug}`,
      lastmod: siteLastMod,
      changefreq: 'monthly' as const,
      priority: '0.9',
    })),

    // Developer guide articles (from src/data/articles.ts)
    ...ARTICLES.map((article) => ({
      path: `/articles/${article.slug}`,
      lastmod: formatIsoDate(article.publishedAt),
      changefreq: 'monthly' as const,
      priority: '0.7',
    })),

    // Public trust & informational pages
    { path: '/about', lastmod: '2026-01-01', changefreq: 'yearly', priority: '0.5' },
    { path: '/contact', lastmod: '2026-01-01', changefreq: 'yearly', priority: '0.5' },
    { path: '/privacy-policy', lastmod: '2026-01-01', changefreq: 'yearly', priority: '0.4' },
    { path: '/terms', lastmod: '2026-01-01', changefreq: 'yearly', priority: '0.4' },
    { path: '/disclaimer', lastmod: '2026-01-01', changefreq: 'yearly', priority: '0.4' },
  ];

  // Deduplicate and enforce strict canonical path rules
  const seen = new Set<string>();
  const uniqueEntries: SitemapEntry[] = [];

  for (const entry of rawEntries) {
    const normalizedPath = normalizeCanonicalPath(entry.path);
    if (normalizedPath === '/404' || normalizedPath.includes('?')) {
      continue;
    }
    if (!seen.has(normalizedPath)) {
      seen.add(normalizedPath);
      uniqueEntries.push({
        ...entry,
        path: normalizedPath,
      });
    }
  }

  return uniqueEntries;
}

export function generateSitemapXml(): { xml: string; count: number } {
  const entries = buildSitemapEntries();

  const urlNodes = entries
    .map((entry) => {
      const loc = entry.path === '/' ? `${CANONICAL_ORIGIN}/` : `${CANONICAL_ORIGIN}${entry.path}`;
      return [
        '  <url>',
        `    <loc>${escapeXml(loc)}</loc>`,
        `    <lastmod>${escapeXml(entry.lastmod)}</lastmod>`,
        `    <changefreq>${entry.changefreq}</changefreq>`,
        `    <priority>${entry.priority}</priority>`,
        '  </url>',
      ].join('\n');
    })
    .join('\n');

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urlNodes,
    '</urlset>',
    '',
  ].join('\n');

  return { xml, count: entries.length };
}

export function generateRobotsTxt(): string {
  return [
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${CANONICAL_ORIGIN}/sitemap.xml`,
    '',
  ].join('\n');
}

export function writeSitemapAndRobots(rootDir = process.cwd()): { count: number } {
  const publicDir = path.resolve(rootDir, 'public');
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  const { xml, count } = generateSitemapXml();
  const robots = generateRobotsTxt();

  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), xml, 'utf8');
  fs.writeFileSync(path.join(publicDir, 'robots.txt'), robots, 'utf8');

  return { count };
}

// Execute when run directly via tsx
const isDirectExecution =
  typeof process !== 'undefined' &&
  Array.isArray(process.argv) &&
  process.argv[1]?.endsWith('generate-sitemap.ts');

if (isDirectExecution) {
  const { count } = writeSitemapAndRobots();
  console.log(`Generated public/sitemap.xml (${count} canonical URLs) and public/robots.txt`);
}
