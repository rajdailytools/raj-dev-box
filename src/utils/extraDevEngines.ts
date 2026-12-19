// Pure client-side engines for XML, SQL, HTML entities, JWT, Text Diff, CSV/JSON, Text stats, Case conversion, and Lorem Ipsum

export function formatXml(input: string, indentSize: number | 'tab' = 2): { formatted: string; error?: string } {
  const trimmed = input.trim();
  if (!trimmed) {
    return { formatted: '', error: 'Please paste XML content to format.' };
  }
  const parser = new DOMParser();
  const doc = parser.parseFromString(trimmed, 'application/xml');
  const parseError = doc.querySelector('parsererror');
  if (parseError) {
    return {
      formatted: '',
      error: parseError.textContent?.trim() || 'Invalid XML syntax detected.',
    };
  }

  const indentUnit = indentSize === 'tab' ? '\t' : ' '.repeat(indentSize);
  const prologMatch = trimmed.match(/^(<\?xml[^>]*\?>)/i);
  const serializer = new XMLSerializer();
  const rawXml = serializer.serializeToString(doc);

  const tokens = rawXml
    .replace(/>\s*</g, '><')
    .replace(/(>)(<)(\/*)/g, '$1\n$2$3')
    .split('\n');

  let level = 0;
  const lines: string[] = [];

  for (const token of tokens) {
    const part = token.trim();
    if (!part) continue;

    if (part.match(/^<\//)) {
      level = Math.max(0, level - 1);
      lines.push(`${indentUnit.repeat(level)}${part}`);
    } else if (part.match(/^<\?/) || part.match(/^<!/)) {
      lines.push(`${indentUnit.repeat(level)}${part}`);
    } else if (part.match(/\/>$/) || part.match(/^<[^/!][^>]*>.*<\/[^>]+>$/)) {
      lines.push(`${indentUnit.repeat(level)}${part}`);
    } else if (part.match(/^<[^/!][^>]*>$/)) {
      lines.push(`${indentUnit.repeat(level)}${part}`);
      level += 1;
    } else {
      lines.push(`${indentUnit.repeat(level)}${part}`);
    }
  }

  let output = lines.join('\n');
  if (prologMatch && !output.startsWith('<?xml')) {
    output = `${prologMatch[1]}\n${output}`;
  }
  return { formatted: output };
}

export function minifyXml(input: string): { minified: string; error?: string } {
  const trimmed = input.trim();
  if (!trimmed) {
    return { minified: '', error: 'Please paste XML content to minify.' };
  }
  const parser = new DOMParser();
  const doc = parser.parseFromString(trimmed, 'application/xml');
  const parseError = doc.querySelector('parsererror');
  if (parseError) {
    return { minified: '', error: parseError.textContent?.trim() || 'Invalid XML syntax.' };
  }
  const minified = trimmed
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/>\s+</g, '><')
    .replace(/\s{2,}/g, ' ')
    .trim();
  return { minified };
}

const SQL_CLAUSE_KEYWORDS = [
  'SELECT',
  'FROM',
  'WHERE',
  'GROUP BY',
  'ORDER BY',
  'HAVING',
  'LIMIT',
  'OFFSET',
  'INNER JOIN',
  'LEFT OUTER JOIN',
  'RIGHT OUTER JOIN',
  'FULL OUTER JOIN',
  'LEFT JOIN',
  'RIGHT JOIN',
  'CROSS JOIN',
  'JOIN',
  'ON',
  'UNION ALL',
  'UNION',
  'INSERT INTO',
  'VALUES',
  'UPDATE',
  'SET',
  'DELETE FROM',
  'CREATE TABLE',
  'ALTER TABLE',
  'DROP TABLE',
  'WITH',
  'RETURNING',
];

const SQL_SUB_KEYWORDS = ['AND', 'OR', 'CASE', 'WHEN', 'THEN', 'ELSE', 'END'];

const SQL_UPPER_WORDS = new Set([
  'SELECT', 'DISTINCT', 'AS', 'FROM', 'WHERE', 'AND', 'OR', 'NOT', 'IN', 'IS', 'NULL', 'TRUE', 'FALSE',
  'LIKE', 'ILIKE', 'BETWEEN', 'EXISTS', 'CASE', 'WHEN', 'THEN', 'ELSE', 'END', 'JOIN', 'INNER',
  'LEFT', 'RIGHT', 'FULL', 'OUTER', 'CROSS', 'ON', 'GROUP', 'BY', 'ORDER', 'ASC', 'DESC', 'HAVING',
  'LIMIT', 'OFFSET', 'UNION', 'ALL', 'INSERT', 'INTO', 'VALUES', 'UPDATE', 'SET', 'DELETE', 'CREATE',
  'ALTER', 'DROP', 'TABLE', 'INDEX', 'VIEW', 'PRIMARY', 'KEY', 'FOREIGN', 'REFERENCES', 'DEFAULT',
  'CONSTRAINT', 'UNIQUE', 'CHECK', 'WITH', 'COUNT', 'SUM', 'AVG', 'MIN', 'MAX', 'COALESCE', 'CAST',
  'RETURNING', 'BEGIN', 'COMMIT', 'ROLLBACK',
]);

export function formatSql(
  input: string,
  options: { uppercase?: boolean; indentSize?: number } = {}
): string {
  const { uppercase = true, indentSize = 2 } = options;
  const trimmed = input.trim();
  if (!trimmed) return '';

  // Protect strings and comments
  const tokens: string[] = [];
  let work = trimmed.replace(/'(?:''|[^'])*'|"(?:""|[^"])*"|--[^\n]*|\/\*[\s\S]*?\*\//g, (match) => {
    const idx = tokens.length;
    tokens.push(match);
    return `__SQL_TOK_${idx}__`;
  });

  work = work.replace(/\s+/g, ' ').trim();

  // Case keywords
  work = work.replace(/\b([a-zA-Z_][a-zA-Z0-9_]*)\b/g, (word) => {
    const upper = word.toUpperCase();
    if (SQL_UPPER_WORDS.has(upper)) {
      return uppercase ? upper : word.toLowerCase();
    }
    return word;
  });

  // Insert newlines before main clauses (longest first)
  const indent = ' '.repeat(indentSize);
  for (const kw of SQL_CLAUSE_KEYWORDS) {
    const pattern = new RegExp(`\\s+(${kw.replace(/ /g, '\\s+')})\\b`, 'gi');
    work = work.replace(pattern, '\n$1');
  }

  for (const kw of SQL_SUB_KEYWORDS) {
    const pattern = new RegExp(`\\s+(${kw})\\b`, 'gi');
    work = work.replace(pattern, `\n${indent}$1`);
  }

  // Put commas in SELECT list on new indented lines
  const lines = work.split('\n').flatMap((line) => {
    const cleaned = line.trim();
    if (/^select\b/i.test(cleaned)) {
      const rest = cleaned.replace(/^select(\s+distinct)?\s+/i, '');
      const prefix = cleaned.slice(0, cleaned.length - rest.length).trim();
      const parts = splitTopLevelComma(rest);
      if (parts.length > 1) {
        return [prefix, ...parts.map((p, i) => `${indent}${p.trim()}${i < parts.length - 1 ? ',' : ''}`)];
      }
    }
    return [cleaned];
  });

  let formatted = lines.join('\n').replace(/;\s*/g, ';\n\n').trim();
  formatted = formatted.replace(/__SQL_TOK_(\d+)__/g, (_, i) => tokens[Number(i)] || '');
  return formatted;
}

function splitTopLevelComma(str: string): string[] {
  const result: string[] = [];
  let depth = 0;
  let current = '';
  for (const ch of str) {
    if (ch === '(') depth += 1;
    else if (ch === ')') depth = Math.max(0, depth - 1);
    if (ch === ',' && depth === 0) {
      result.push(current);
      current = '';
    } else {
      current += ch;
    }
  }
  if (current) result.push(current);
  return result;
}

export function encodeHtmlEntities(input: string, mode: 'basic' | 'all' = 'basic'): string {
  const map: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  };
  if (mode === 'basic') {
    return input.replace(/[&<>"']/g, (ch) => map[ch] || ch);
  }
  return Array.from(input)
    .map((ch) => {
      if (map[ch]) return map[ch];
      const code = ch.codePointAt(0);
      if (code !== undefined && (code < 32 || code > 126)) {
        return `&#${code};`;
      }
      return ch;
    })
    .join('');
}

export function decodeHtmlEntities(input: string): string {
  const named: Record<string, string> = {
    amp: '&',
    lt: '<',
    gt: '>',
    quot: '"',
    apos: "'",
    nbsp: '\u00A0',
    copy: '\u00A9',
    reg: '\u00AE',
    trade: '\u2122',
    euro: '\u20AC',
    pound: '\u00A3',
    yen: '\u00A5',
    mdash: '\u2014',
    ndash: '\u2013',
    hellip: '\u2026',
  };
  return input.replace(/&(#x[0-9a-fA-F]+|#[0-9]+|[a-zA-Z]+);/g, (match, entity: string) => {
    if (entity.startsWith('#x') || entity.startsWith('#X')) {
      const code = parseInt(entity.slice(2), 16);
      return Number.isFinite(code) ? String.fromCodePoint(code) : match;
    }
    if (entity.startsWith('#')) {
      const code = parseInt(entity.slice(1), 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : match;
    }
    return named[entity] ?? match;
  });
}

export interface DecodedJwt {
  header: Record<string, unknown>;
  payload: Record<string, unknown>;
  signature: string;
  isExpired?: boolean;
  expiresAt?: string;
  issuedAt?: string;
  notBefore?: string;
}

function decodeBase64UrlJson(segment: string): Record<string, unknown> {
  const normalized = segment.replace(/-/g, '+').replace(/_/g, '/');
  const padded = normalized + '='.repeat((4 - (normalized.length % 4)) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  const text = new TextDecoder('utf-8').decode(bytes);
  const parsed = JSON.parse(text);
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new Error('JWT segment does not decode to a JSON object.');
  }
  return parsed as Record<string, unknown>;
}

export function decodeJwtToken(token: string): DecodedJwt {
  const cleaned = token.trim().replace(/^Bearer\s+/i, '');
  const parts = cleaned.split('.');
  if (parts.length !== 3) {
    throw new Error(`Invalid JWT format: expected 3 dot-separated parts, received ${parts.length}.`);
  }
  const header = decodeBase64UrlJson(parts[0]);
  const payload = decodeBase64UrlJson(parts[1]);
  const nowSec = Math.floor(Date.now() / 1000);

  const exp = typeof payload.exp === 'number' ? payload.exp : undefined;
  const iat = typeof payload.iat === 'number' ? payload.iat : undefined;
  const nbf = typeof payload.nbf === 'number' ? payload.nbf : undefined;

  return {
    header,
    payload,
    signature: parts[2],
    isExpired: exp !== undefined ? exp < nowSec : undefined,
    expiresAt: exp !== undefined ? new Date(exp * 1000).toISOString() : undefined,
    issuedAt: iat !== undefined ? new Date(iat * 1000).toISOString() : undefined,
    notBefore: nbf !== undefined ? new Date(nbf * 1000).toISOString() : undefined,
  };
}

export interface DiffLine {
  type: 'equal' | 'add' | 'remove';
  text: string;
  oldLine?: number;
  newLine?: number;
}

export function computeLineDiff(
  original: string,
  modified: string,
  options: { ignoreWhitespace?: boolean; ignoreCase?: boolean } = {}
): DiffLine[] {
  const { ignoreWhitespace = false, ignoreCase = false } = options;
  const normalize = (line: string) => {
    let s = ignoreWhitespace ? line.trim().replace(/\s+/g, ' ') : line;
    if (ignoreCase) s = s.toLowerCase();
    return s;
  };

  const a = original.split(/\r?\n/);
  const b = modified.split(/\r?\n/);
  const m = a.length;
  const n = b.length;

  // LCS matrix with cap for very large inputs
  if (m * n > 250000) {
    const fallback: DiffLine[] = [];
    const maxLen = Math.max(m, n);
    for (let i = 0; i < maxLen; i += 1) {
      if (i < m && i < n && normalize(a[i]) === normalize(b[i])) {
        fallback.push({ type: 'equal', text: b[i], oldLine: i + 1, newLine: i + 1 });
      } else {
        if (i < m) fallback.push({ type: 'remove', text: a[i], oldLine: i + 1 });
        if (i < n) fallback.push({ type: 'add', text: b[i], newLine: i + 1 });
      }
    }
    return fallback;
  }

  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = m - 1; i >= 0; i -= 1) {
    for (let j = n - 1; j >= 0; j -= 1) {
      if (normalize(a[i]) === normalize(b[j])) {
        dp[i][j] = dp[i + 1][j + 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
  }

  const result: DiffLine[] = [];
  let i = 0;
  let j = 0;
  while (i < m && j < n) {
    if (normalize(a[i]) === normalize(b[j])) {
      result.push({ type: 'equal', text: b[j], oldLine: i + 1, newLine: j + 1 });
      i += 1;
      j += 1;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      result.push({ type: 'remove', text: a[i], oldLine: i + 1 });
      i += 1;
    } else {
      result.push({ type: 'add', text: b[j], newLine: j + 1 });
      j += 1;
    }
  }
  while (i < m) {
    result.push({ type: 'remove', text: a[i], oldLine: i + 1 });
    i += 1;
  }
  while (j < n) {
    result.push({ type: 'add', text: b[j], newLine: j + 1 });
    j += 1;
  }
  return result;
}

export function parseCsvRows(input: string, delimiter = ','): string[][] {
  const rows: string[][] = [];
  let currentRow: string[] = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < input.length; i += 1) {
    const ch = input[i];
    const next = input[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i += 1;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === delimiter) {
        currentRow.push(field);
        field = '';
      } else if (ch === '\r' && next === '\n') {
        currentRow.push(field);
        rows.push(currentRow);
        currentRow = [];
        field = '';
        i += 1;
      } else if (ch === '\n' || ch === '\r') {
        currentRow.push(field);
        rows.push(currentRow);
        currentRow = [];
        field = '';
      } else {
        field += ch;
      }
    }
  }

  if (field.length > 0 || currentRow.length > 0) {
    currentRow.push(field);
    rows.push(currentRow);
  }

  return rows.filter((row) => row.some((cell) => cell.trim() !== ''));
}

export function csvToJson(
  input: string,
  options: { delimiter?: string; hasHeader?: boolean; parseTypes?: boolean } = {}
): string {
  const { delimiter = ',', hasHeader = true, parseTypes = true } = options;
  const rows = parseCsvRows(input.trim(), delimiter);
  if (rows.length === 0) return '[]';

  const coerce = (val: string): unknown => {
    if (!parseTypes) return val;
    const t = val.trim();
    if (t === '') return '';
    if (t.toLowerCase() === 'true') return true;
    if (t.toLowerCase() === 'false') return false;
    if (t.toLowerCase() === 'null') return null;
    if (/^-?\d+(\.\d+)?$/.test(t)) {
      const n = Number(t);
      if (Number.isFinite(n)) return n;
    }
    return val;
  };

  if (!hasHeader) {
    return JSON.stringify(rows.map((r) => r.map(coerce)), null, 2);
  }

  const headers = rows[0].map((h, idx) => h.trim() || `column_${idx + 1}`);
  const data = rows.slice(1).map((row) => {
    const obj: Record<string, unknown> = {};
    headers.forEach((header, idx) => {
      obj[header] = coerce(row[idx] ?? '');
    });
    return obj;
  });

  return JSON.stringify(data, null, 2);
}

function escapeCsvCell(value: unknown, delimiter: string): string {
  if (value === null || value === undefined) return '';
  const str = typeof value === 'object' ? JSON.stringify(value) : String(value);
  if (str.includes(delimiter) || str.includes('"') || str.includes('\n') || str.includes('\r')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function jsonToCsv(input: string, options: { delimiter?: string; includeHeader?: boolean } = {}): string {
  const { delimiter = ',', includeHeader = true } = options;
  const parsed = JSON.parse(input);
  const items = Array.isArray(parsed) ? parsed : [parsed];
  if (items.length === 0) return '';

  if (items.every((item) => item === null || typeof item !== 'object' || Array.isArray(item))) {
    return items
      .map((item) =>
        Array.isArray(item)
          ? item.map((c) => escapeCsvCell(c, delimiter)).join(delimiter)
          : escapeCsvCell(item, delimiter)
      )
      .join('\n');
  }

  const keySet = new Set<string>();
  for (const item of items) {
    if (item && typeof item === 'object' && !Array.isArray(item)) {
      Object.keys(item as Record<string, unknown>).forEach((k) => keySet.add(k));
    }
  }
  const headers = Array.from(keySet);
  const lines: string[] = [];
  if (includeHeader) {
    lines.push(headers.map((h) => escapeCsvCell(h, delimiter)).join(delimiter));
  }
  for (const item of items) {
    const rec = (item && typeof item === 'object' && !Array.isArray(item)
      ? item
      : {}) as Record<string, unknown>;
    lines.push(headers.map((h) => escapeCsvCell(rec[h], delimiter)).join(delimiter));
  }
  return lines.join('\n');
}

export interface TextMetrics {
  characters: number;
  charactersNoSpaces: number;
  words: number;
  lines: number;
  sentences: number;
  paragraphs: number;
  bytesUtf8: number;
  readingTimeMinutes: number;
}

export function analyzeText(text: string): TextMetrics {
  const characters = text.length;
  const charactersNoSpaces = text.replace(/\s+/g, '').length;
  const trimmed = text.trim();
  const words = trimmed ? trimmed.split(/\s+/).length : 0;
  const lines = text ? text.split(/\r?\n/).length : 0;
  const sentences = trimmed ? trimmed.split(/[.!?]+(?:\s|$)/).filter((s) => s.trim().length > 0).length : 0;
  const paragraphs = trimmed ? trimmed.split(/\r?\n\s*\r?\n/).filter((p) => p.trim().length > 0).length : 0;
  const bytesUtf8 = new TextEncoder().encode(text).length;
  const readingTimeMinutes = words ? Math.max(1, Math.ceil(words / 200)) : 0;
  return { characters, charactersNoSpaces, words, lines, sentences, paragraphs, bytesUtf8, readingTimeMinutes };
}

function splitWords(input: string): string[] {
  return input
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
    .replace(/[_\-./\\]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}

export type CaseStyle =
  | 'upper'
  | 'lower'
  | 'title'
  | 'sentence'
  | 'camel'
  | 'pascal'
  | 'snake'
  | 'kebab'
  | 'constant';

export function convertCase(input: string, style: CaseStyle): string {
  if (!input) return '';
  switch (style) {
    case 'upper':
      return input.toUpperCase();
    case 'lower':
      return input.toLowerCase();
    case 'title':
      return input
        .toLowerCase()
        .replace(/\b\w/g, (c) => c.toUpperCase());
    case 'sentence':
      return input
        .toLowerCase()
        .replace(/(^\s*\w|[.!?]\s+\w)/g, (c) => c.toUpperCase());
    case 'camel':
      return input
        .split('\n')
        .map((line) => {
          const words = splitWords(line).map((w) => w.toLowerCase());
          return words
            .map((w, i) => (i === 0 ? w : w.charAt(0).toUpperCase() + w.slice(1)))
            .join('');
        })
        .join('\n');
    case 'pascal':
      return input
        .split('\n')
        .map((line) =>
          splitWords(line)
            .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
            .join('')
        )
        .join('\n');
    case 'snake':
      return input
        .split('\n')
        .map((line) => splitWords(line).map((w) => w.toLowerCase()).join('_'))
        .join('\n');
    case 'kebab':
      return input
        .split('\n')
        .map((line) => splitWords(line).map((w) => w.toLowerCase()).join('-'))
        .join('\n');
    case 'constant':
      return input
        .split('\n')
        .map((line) => splitWords(line).map((w) => w.toUpperCase()).join('_'))
        .join('\n');
  }
}

const LOREM_WORDS = [
  'lorem', 'ipsum', 'dolor', 'sit', 'amet', 'consectetur', 'adipiscing', 'elit', 'sed', 'do',
  'eiusmod', 'tempor', 'incididunt', 'ut', 'labore', 'et', 'dolore', 'magna', 'aliqua', 'enim',
  'ad', 'minim', 'veniam', 'quis', 'nostrud', 'exercitation', 'ullamco', 'laboris', 'nisi', 'aliquip',
  'ex', 'ea', 'commodo', 'consequat', 'duis', 'aute', 'irure', 'in', 'reprehenderit', 'voluptate',
  'velit', 'esse', 'cillum', 'fugiat', 'nulla', 'pariatur', 'excepteur', 'sint', 'occaecat',
  'cupidatat', 'non', 'proident', 'sunt', 'culpa', 'qui', 'officia', 'deserunt', 'mollit', 'anim',
  'id', 'est', 'laborum', 'vitae', 'dicta', 'elementum', 'pulvinar', 'sapien', 'habitant', 'morbi',
  'tristique', 'senectus', 'netus', 'malesuada', 'fames', 'turpis', 'egestas', 'integer', 'feugiat',
  'scelerisque', 'varius', 'placerat', 'ornare', 'suspendisse', 'potenti', 'nullam', 'ac', 'tortor',
  'posuere', 'urna', 'nec', 'tincidunt', 'praesent', 'semper', 'nibh', 'mauris', 'cursus', 'mattis',
];

function makeSentence(wordCount: number, startOffset: number): string {
  const words: string[] = [];
  for (let i = 0; i < wordCount; i += 1) {
    words.push(LOREM_WORDS[(startOffset + i * 7) % LOREM_WORDS.length]);
  }
  const first = words[0].charAt(0).toUpperCase() + words[0].slice(1);
  words[0] = first;
  return `${words.join(' ')}.`;
}

export function generateLoremIpsum(
  unit: 'paragraphs' | 'sentences' | 'words',
  count: number,
  startWithClassic = true
): string {
  const safeCount = Math.max(1, Math.min(50, Math.floor(count)));
  if (unit === 'words') {
    const out: string[] = [];
    for (let i = 0; i < safeCount; i += 1) {
      out.push(LOREM_WORDS[i % LOREM_WORDS.length]);
    }
    if (startWithClassic && out.length >= 2) {
      out[0] = 'Lorem';
      out[1] = 'ipsum';
    }
    return out.join(' ');
  }

  if (unit === 'sentences') {
    const sentences: string[] = [];
    for (let i = 0; i < safeCount; i += 1) {
      if (i === 0 && startWithClassic) {
        sentences.push('Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.');
      } else {
        sentences.push(makeSentence(10 + (i % 5), i * 13));
      }
    }
    return sentences.join(' ');
  }

  const paragraphs: string[] = [];
  for (let p = 0; p < safeCount; p += 1) {
    const sents: string[] = [];
    const numSents = 4 + (p % 2);
    for (let s = 0; s < numSents; s += 1) {
      if (p === 0 && s === 0 && startWithClassic) {
        sents.push('Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.');
      } else {
        sents.push(makeSentence(9 + ((p + s) % 6), p * 23 + s * 11));
      }
    }
    paragraphs.push(sents.join(' '));
  }
  return paragraphs.join('\n\n');
}
