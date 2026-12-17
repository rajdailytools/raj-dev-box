import fs from 'node:fs';
import path from 'node:path';
import { TOOL_CATEGORIES, TOOLS } from '../src/data/tools';
import { ARTICLES } from '../src/data/articles';
import { CANONICAL_ORIGIN } from './generate-sitemap';

function assert(condition: boolean, message: string) {
  if (!condition) {
    throw new Error(`Sitemap validation failed: ${message}`);
  }
}

export function validateBuiltSitemap(rootDir = process.cwd()) {
  const sitemapPath = path.resolve(rootDir, 'dist/sitemap.xml');
  const robotsPath = path.resolve(rootDir, 'dist/robots.txt');

  assert(fs.existsSync(sitemapPath), 'dist/sitemap.xml does not exist.');
  assert(fs.existsSync(robotsPath), 'dist/robots.txt does not exist.');

  const xml = fs.readFileSync(sitemapPath, 'utf8');
  const robots = fs.readFileSync(robotsPath, 'utf8');

  // 1. Declaration and namespace
  assert(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>'), 'Missing UTF-8 XML declaration.');
  assert(
    xml.includes('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'),
    'Missing official sitemaps.org 0.9 namespace.'
  );
  assert(xml.trimEnd().endsWith('</urlset>'), 'Missing closing </urlset> tag.');

  // 2. Balanced <url> blocks and valid <loc> + <lastmod>
  const urlBlocks = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)];
  const locs = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  const lastmods = [...xml.matchAll(/<lastmod>(.*?)<\/lastmod>/g)].map((m) => m[1]);

  assert(urlBlocks.length > 0, 'Sitemap contains zero <url> entries.');
  assert(urlBlocks.length === locs.length, 'Mismatch between <url> blocks and <loc> tags.');
  assert(urlBlocks.length === lastmods.length, 'Every <url> must contain a valid <lastmod>.');

  const uniqueLocs = new Set<string>();
  for (const loc of locs) {
    assert(loc.startsWith(`${CANONICAL_ORIGIN}/`), `Non-canonical or non-HTTPS URL found: ${loc}`);
    assert(!loc.includes('www.'), `Unexpected www subdomain URL found: ${loc}`);
    assert(!loc.includes('localhost'), `Localhost URL found: ${loc}`);
    assert(!loc.includes('?'), `Query parameter URL found: ${loc}`);
    assert(!loc.endsWith('/404'), `404 URL found in sitemap: ${loc}`);
    assert(!uniqueLocs.has(loc), `Duplicate URL found in sitemap: ${loc}`);
    uniqueLocs.add(loc);
  }

  for (const lm of lastmods) {
    assert(/^\d{4}-\d{2}-\d{2}$/.test(lm), `Invalid lastmod format: ${lm}`);
    assert(!Number.isNaN(Date.parse(lm)), `Unparseable lastmod date: ${lm}`);
  }

  // 3. Verify all tools, categories, articles, and core pages are included
  const requiredPaths = [
    '/',
    '/tools',
    '/categories',
    '/articles',
    '/about',
    '/contact',
    '/privacy-policy',
    '/terms',
    '/disclaimer',
    ...TOOL_CATEGORIES.map((c) => `/category/${c.slug}`),
    ...TOOLS.map((t) => `/${t.slug}`),
    ...ARTICLES.map((a) => `/articles/${a.slug}`),
  ];

  for (const p of requiredPaths) {
    const expected = p === '/' ? `${CANONICAL_ORIGIN}/` : `${CANONICAL_ORIGIN}${p}`;
    assert(uniqueLocs.has(expected), `Missing required route in sitemap: ${expected}`);
  }

  // 4. Validate robots.txt
  assert(robots.includes('User-agent: *'), 'robots.txt missing User-agent: *');
  assert(robots.includes('Allow: /'), 'robots.txt missing Allow: /');
  assert(
    robots.includes(`Sitemap: ${CANONICAL_ORIGIN}/sitemap.xml`),
    'robots.txt missing canonical Sitemap directive.'
  );

  return {
    urlCount: locs.length,
    sitemapBytes: Buffer.byteLength(xml, 'utf8'),
    robotsBytes: Buffer.byteLength(robots, 'utf8'),
  };
}

const isDirectExecution =
  typeof process !== 'undefined' &&
  Array.isArray(process.argv) &&
  process.argv[1]?.endsWith('validate-sitemap.ts');

if (isDirectExecution) {
  const result = validateBuiltSitemap();
  console.log(
    `Validated dist/sitemap.xml (${result.urlCount} URLs, ${result.sitemapBytes} bytes) and dist/robots.txt (${result.robotsBytes} bytes)`
  );
}
