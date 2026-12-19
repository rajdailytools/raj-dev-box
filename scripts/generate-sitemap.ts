import fs from 'node:fs';
import path from 'node:path';
import { COUNTRIES } from '../src/data/countries.ts';
import { PUBLISHED_TOOLS, TOOL_CATEGORIES, getToolsByCategory, getToolsByCountry } from '../src/data/tools.ts';

const SITE_URL = 'https://rajdevbox.online';
const TODAY = new Date().toISOString().slice(0, 10);

interface SitemapEntry {
  loc: string;
  lastmod: string;
  changefreq: 'daily' | 'weekly' | 'monthly';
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

export function buildSitemapEntries(): SitemapEntry[] {
  const entries: SitemapEntry[] = [];
  const seen = new Set<string>();

  const add = (routePath: string, changefreq: SitemapEntry['changefreq'], priority: string, lastmod = TODAY) => {
    const clean = routePath === '/' ? '/' : routePath.startsWith('/') ? routePath.replace(/\/+$/, '') : `/${routePath.replace(/\/+$/, '')}`;
    const loc = `${SITE_URL}${clean}`;
    if (seen.has(loc)) return;
    seen.add(loc);
    entries.push({ loc, lastmod, changefreq, priority });
  };

  // Core pages
  add('/', 'daily', '1.0');
  add('/tools', 'weekly', '0.9');
  add('/categories', 'weekly', '0.8');

  // Trust & legal pages
  add('/about', 'monthly', '0.5');
  add('/contact', 'monthly', '0.5');
  add('/privacy-policy', 'monthly', '0.4');
  add('/terms', 'monthly', '0.4');
  add('/disclaimer', 'monthly', '0.4');

  // Non-empty country pages
  for (const country of COUNTRIES) {
    if (getToolsByCountry(country.slug).length > 0) {
      add(`/country/${country.slug}`, 'weekly', '0.8');
    }
  }

  // Non-empty category pages
  for (const category of TOOL_CATEGORIES) {
    if (getToolsByCategory(category.slug).length > 0) {
      add(`/category/${category.slug}`, 'weekly', '0.8');
    }
  }

  // Published tools only
  for (const tool of PUBLISHED_TOOLS) {
    add(`/${tool.slug}`, 'weekly', tool.featured ? '0.9' : '0.8', tool.dateAdded || TODAY);
  }

  return entries;
}

export function generateSitemapXml(): string {
  const entries = buildSitemapEntries();
  const body = entries
    .map(
      (entry) => `  <url>
    <loc>${escapeXml(entry.loc)}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`;
}

const xml = generateSitemapXml();
const publicDir = path.resolve(process.cwd(), 'public');
fs.mkdirSync(publicDir, { recursive: true });
const target = path.join(publicDir, 'sitemap.xml');
fs.writeFileSync(target, xml, 'utf-8');
console.log(`Generated ${target} with ${buildSitemapEntries().length} URLs.`);
