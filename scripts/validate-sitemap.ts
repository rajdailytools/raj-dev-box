import fs from 'node:fs';
import path from 'node:path';
import { COUNTRIES } from '../src/data/countries.ts';
import { PUBLISHED_TOOLS, TOOL_CATEGORIES } from '../src/data/tools.ts';

const SITE_URL = 'https://rajdevbox.online';
const distSitemap = path.resolve(process.cwd(), 'dist', 'sitemap.xml');
const publicSitemap = path.resolve(process.cwd(), 'public', 'sitemap.xml');
const targetPath = fs.existsSync(distSitemap) ? distSitemap : publicSitemap;

if (!fs.existsSync(targetPath)) {
  throw new Error(`Sitemap not found at ${targetPath}`);
}

const xml = fs.readFileSync(targetPath, 'utf-8');
const errors: string[] = [];

if (!xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>')) {
  errors.push('Missing XML declaration.');
}
if (!xml.includes('xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"')) {
  errors.push('Missing official sitemaps.org namespace.');
}

const locs: string[] = Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g)).map((m) => m[1]);
if (locs.length === 0) errors.push('No <loc> entries found.');

const seen = new Set<string>();
for (const loc of locs) {
  if (!loc.startsWith(`${SITE_URL}/`)) {
    errors.push(`Invalid origin URL: ${loc}`);
  }
  if (loc.includes('www.')) errors.push(`Unexpected www URL: ${loc}`);
  if (loc.includes('localhost')) errors.push(`Localhost URL leaked: ${loc}`);
  if (loc.includes('?')) errors.push(`Query string URL found: ${loc}`);
  if (loc.includes('/articles')) errors.push(`Forbidden /articles URL found (tools-only rule): ${loc}`);
  if (seen.has(loc)) errors.push(`Duplicate URL found: ${loc}`);
  seen.add(loc);
}

const expectedPaths = [
  '/',
  '/tools',
  '/categories',
  '/about',
  '/contact',
  '/privacy-policy',
  '/terms',
  '/disclaimer',
  ...COUNTRIES.map((c) => `/country/${c.slug}`),
  ...TOOL_CATEGORIES.map((c) => `/category/${c.slug}`),
  ...PUBLISHED_TOOLS.map((t) => `/${t.slug}`),
];

for (const p of expectedPaths) {
  const full = `${SITE_URL}${p}`;
  if (!seen.has(full)) errors.push(`Missing expected URL: ${full}`);
}

if (errors.length > 0) {
  console.error('Sitemap validation failed:\n' + errors.map((e) => `- ${e}`).join('\n'));
  process.exit(1);
}

console.log(`Sitemap validated successfully (${locs.length} unique URLs, 0 errors) at ${targetPath}`);
