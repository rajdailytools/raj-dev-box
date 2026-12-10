import * as prettier from 'prettier/standalone';
import * as prettierPluginHtml from 'prettier/plugins/html';
import * as prettierPluginPostcss from 'prettier/plugins/postcss';
import * as prettierPluginBabel from 'prettier/plugins/babel';
import * as prettierPluginEstree from 'prettier/plugins/estree';
import { minify as terserMinify } from 'terser';

export function byteLength(str: string): number {
  return new TextEncoder().encode(str).length;
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function downloadTextFile(content: string, filename: string, mime = 'text/plain;charset=utf-8') {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function sortJsonKeys(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map(sortJsonKeys);
  }
  if (value !== null && typeof value === 'object') {
    const record = value as Record<string, unknown>;
    const sorted: Record<string, unknown> = {};
    for (const key of Object.keys(record).sort((a, b) => a.localeCompare(b))) {
      sorted[key] = sortJsonKeys(record[key]);
    }
    return sorted;
  }
  return value;
}

export interface JsonValidationResult {
  valid: boolean;
  errorMessage?: string;
  line?: number;
  column?: number;
  snippet?: string;
  pointerOffset?: number;
  stats?: {
    rootType: string;
    totalKeys: number;
    arrayCount: number;
    objectCount: number;
    maxDepth: number;
    bytes: number;
  };
}

function inspectJsonStructure(value: unknown, depth = 1) {
  let totalKeys = 0;
  let arrayCount = 0;
  let objectCount = 0;
  let maxDepth = depth;

  if (Array.isArray(value)) {
    arrayCount += 1;
    for (const item of value) {
      const child = inspectJsonStructure(item, depth + 1);
      totalKeys += child.totalKeys;
      arrayCount += child.arrayCount;
      objectCount += child.objectCount;
      if (child.maxDepth > maxDepth) maxDepth = child.maxDepth;
    }
  } else if (value !== null && typeof value === 'object') {
    objectCount += 1;
    const keys = Object.keys(value as Record<string, unknown>);
    totalKeys += keys.length;
    for (const key of keys) {
      const child = inspectJsonStructure((value as Record<string, unknown>)[key], depth + 1);
      totalKeys += child.totalKeys;
      arrayCount += child.arrayCount;
      objectCount += child.objectCount;
      if (child.maxDepth > maxDepth) maxDepth = child.maxDepth;
    }
  }

  return { totalKeys, arrayCount, objectCount, maxDepth };
}

export function validateJsonWithDetails(input: string): JsonValidationResult {
  const trimmed = input.trim();
  if (!trimmed) {
    return { valid: false, errorMessage: 'Please enter JSON content to validate.' };
  }
  try {
    const parsed = JSON.parse(input);
    const rootType =
      parsed === null ? 'null' : Array.isArray(parsed) ? 'Array' : typeof parsed === 'object' ? 'Object' : typeof parsed;
    const structure = inspectJsonStructure(parsed, 1);
    return {
      valid: true,
      stats: {
        rootType,
        ...structure,
        bytes: byteLength(input),
      },
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Invalid JSON syntax';
    let line: number | undefined;
    let column: number | undefined;

    // Match "line X column Y" (Firefox / modern V8)
    const lineColMatch = message.match(/line\s+(\d+)\s+column\s+(\d+)/i);
    if (lineColMatch) {
      line = Number(lineColMatch[1]);
      column = Number(lineColMatch[2]);
    } else {
      // Match "position N" (V8 / Chrome)
      const posMatch = message.match(/position\s+(\d+)/i);
      if (posMatch) {
        const pos = Number(posMatch[1]);
        const upToPos = input.slice(0, pos);
        const lines = upToPos.split('\n');
        line = lines.length;
        column = lines[lines.length - 1].length + 1;
      }
    }

    let snippet: string | undefined;
    let pointerOffset: number | undefined;
    if (line !== undefined) {
      const allLines = input.split('\n');
      const idx = Math.min(Math.max(line - 1, 0), allLines.length - 1);
      snippet = allLines[idx];
      pointerOffset = Math.max((column ?? 1) - 1, 0);
    }

    return {
      valid: false,
      errorMessage: message,
      line,
      column,
      snippet,
      pointerOffset,
    };
  }
}

export async function formatHtmlWithPrettier(
  code: string,
  opts: { tabWidth: number; useTabs: boolean; printWidth: number }
): Promise<string> {
  return prettier.format(code, {
    parser: 'html',
    plugins: [prettierPluginHtml],
    tabWidth: opts.tabWidth,
    useTabs: opts.useTabs,
    printWidth: opts.printWidth,
  });
}

export async function formatCssWithPrettier(
  code: string,
  opts: { tabWidth: number; useTabs: boolean }
): Promise<string> {
  return prettier.format(code, {
    parser: 'css',
    plugins: [prettierPluginPostcss],
    tabWidth: opts.tabWidth,
    useTabs: opts.useTabs,
  });
}

export async function formatJsWithPrettier(
  code: string,
  opts: { tabWidth: number; useTabs: boolean; semi: boolean; singleQuote: boolean }
): Promise<string> {
  return prettier.format(code, {
    parser: 'babel',
    plugins: [prettierPluginBabel, prettierPluginEstree],
    tabWidth: opts.tabWidth,
    useTabs: opts.useTabs,
    semi: opts.semi,
    singleQuote: opts.singleQuote,
  });
}

export function minifyHtmlSafe(
  html: string,
  opts: { removeComments: boolean; collapseWhitespace: boolean } = {
    removeComments: true,
    collapseWhitespace: true,
  }
): string {
  const placeholders: string[] = [];
  // Protect <pre>, <code>, <textarea>, <script>, <style> blocks
  let result = html.replace(
    /<(pre|code|textarea|script|style)\b[^>]*>[\s\S]*?<\/\1>/gi,
    (match) => {
      const idx = placeholders.push(match) - 1;
      return `___RAJDEVBOX_KEEP_${idx}___`;
    }
  );

  if (opts.removeComments) {
    // Strip standard HTML comments while keeping IE conditional comments intact
    result = result.replace(/<!--(?!\[if)[\s\S]*?-->/g, '');
  }

  if (opts.collapseWhitespace) {
    result = result
      .replace(/\s+/g, ' ')
      .replace(/>\s+</g, '><')
      .replace(/\s+>/g, '>')
      .replace(/<\s+/g, '<')
      .trim();
  } else {
    result = result.trim();
  }

  result = result.replace(/___RAJDEVBOX_KEEP_(\d+)___/g, (_, idxStr) => {
    return placeholders[Number(idxStr)] ?? '';
  });

  return result;
}

export function minifyCssSafe(css: string): string {
  const strings: string[] = [];
  // Preserve quoted strings and url(...) safely
  let output = css.replace(/(["'])(?:\\.|(?!\1)[^\\\r\n])*\1/g, (m) => {
    const idx = strings.push(m) - 1;
    return `___CSS_STR_${idx}___`;
  });

  // Remove /* ... */ block comments
  output = output.replace(/\/\*[\s\S]*?\*\//g, '');

  // Preserve calc(...) expressions so arithmetic + and - spaces are never stripped
  const calcs: string[] = [];
  output = output.replace(/calc\(([^()]+|\([^()]*\))*\)/gi, (m) => {
    const normalized = m.replace(/\s+/g, ' ').replace(/\(\s+/g, '(').replace(/\s+\)/g, ')');
    const idx = calcs.push(normalized) - 1;
    return `___CSS_CALC_${idx}___`;
  });

  // Collapse whitespace and trim delimiters safely
  output = output
    .replace(/\s+/g, ' ')
    .replace(/\s*([{}:;,>~])\s*/g, '$1')
    .replace(/;}/g, '}')
    .replace(/\s*!\s*important/gi, '!important')
    .trim();

  output = output.replace(/___CSS_CALC_(\d+)___/g, (_, i) => calcs[Number(i)] ?? '');
  output = output.replace(/___CSS_STR_(\d+)___/g, (_, i) => strings[Number(i)] ?? '');
  return output;
}

export async function minifyJsWithTerser(
  code: string,
  opts: { compress: boolean; mangle: boolean } = { compress: true, mangle: true }
): Promise<string> {
  const result = await terserMinify(code, {
    compress: opts.compress,
    mangle: opts.mangle,
    ecma: 2020,
    module: false,
  });
  return result.code ?? '';
}

export function encodeBase64Utf8(text: string, urlSafe = false): string {
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const chunk = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...chunk);
  }
  let encoded = btoa(binary);
  if (urlSafe) {
    encoded = encoded.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
  }
  return encoded;
}

export function decodeBase64Utf8(input: string): string {
  const cleaned = input.replace(/\s+/g, '');
  if (!cleaned) return '';

  // Convert URL-safe characters back to standard Base64
  let normalized = cleaned.replace(/-/g, '+').replace(/_/g, '/');

  if (!/^[A-Za-z0-9+/]*={0,2}$/.test(normalized)) {
    throw new Error(
      'Input contains invalid Base64 characters. Allowed characters are A–Z, a–z, 0–9, +, /, -, _, and = padding.'
    );
  }

  const remainder = normalized.length % 4;
  if (remainder === 1) {
    throw new Error('Invalid Base64 string length. A valid Base64 string cannot have length ≡ 1 (mod 4).');
  }
  if (remainder === 2) normalized += '==';
  if (remainder === 3) normalized += '=';

  const binary = atob(normalized);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }

  const decoder = new TextDecoder('utf-8', { fatal: true });
  return decoder.decode(bytes);
}

export function generateUuidV4(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

export async function computeShaDigest(
  algorithm: 'SHA-256' | 'SHA-384' | 'SHA-512',
  text: string
): Promise<string> {
  if (typeof crypto === 'undefined' || !crypto.subtle) {
    throw new Error('Web Crypto API (crypto.subtle) requires a secure HTTPS or localhost context.');
  }
  const data = new TextEncoder().encode(text);
  const hashBuffer = await crypto.subtle.digest(algorithm, data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

// Color math utilities
export interface RgbColor {
  r: number;
  g: number;
  b: number;
}

export interface HslColor {
  h: number;
  s: number;
  l: number;
}

export function parseHex(hexInput: string): RgbColor | null {
  const clean = hexInput.trim().replace(/^#/, '');
  if (/^[0-9a-fA-F]{3}$/.test(clean)) {
    return {
      r: parseInt(clean[0] + clean[0], 16),
      g: parseInt(clean[1] + clean[1], 16),
      b: parseInt(clean[2] + clean[2], 16),
    };
  }
  if (/^[0-9a-fA-F]{6}$/.test(clean)) {
    return {
      r: parseInt(clean.slice(0, 2), 16),
      g: parseInt(clean.slice(2, 4), 16),
      b: parseInt(clean.slice(4, 6), 16),
    };
  }
  return null;
}

export function rgbToHex({ r, g, b }: RgbColor): string {
  const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
  return (
    '#' +
    [clamp(r), clamp(g), clamp(b)]
      .map((v) => v.toString(16).padStart(2, '0'))
      .join('')
      .toUpperCase()
  );
}

export function rgbToHsl({ r, g, b }: RgbColor): HslColor {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const d = max - min;
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (d !== 0) {
    s = d / (1 - Math.abs(2 * l - 1));
    switch (max) {
      case rn:
        h = ((gn - bn) / d) % 6;
        break;
      case gn:
        h = (bn - rn) / d + 2;
        break;
      case bn:
        h = (rn - gn) / d + 4;
        break;
    }
    h = Math.round(h * 60);
    if (h < 0) h += 360;
  }

  return {
    h: Math.round(h),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
}

export function hslToRgb({ h, s, l }: HslColor): RgbColor {
  const hn = ((h % 360) + 360) % 360;
  const sn = Math.max(0, Math.min(100, s)) / 100;
  const ln = Math.max(0, Math.min(100, l)) / 100;

  const c = (1 - Math.abs(2 * ln - 1)) * sn;
  const x = c * (1 - Math.abs(((hn / 60) % 2) - 1));
  const m = ln - c / 2;

  let r1 = 0;
  let g1 = 0;
  let b1 = 0;
  if (hn < 60) [r1, g1, b1] = [c, x, 0];
  else if (hn < 120) [r1, g1, b1] = [x, c, 0];
  else if (hn < 180) [r1, g1, b1] = [0, c, x];
  else if (hn < 240) [r1, g1, b1] = [0, x, c];
  else if (hn < 300) [r1, g1, b1] = [x, 0, c];
  else [r1, g1, b1] = [c, 0, x];

  return {
    r: Math.round((r1 + m) * 255),
    g: Math.round((g1 + m) * 255),
    b: Math.round((b1 + m) * 255),
  };
}

function relativeLuminance({ r, g, b }: RgbColor): number {
  const channel = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

export function contrastRatio(c1: RgbColor, c2: RgbColor): number {
  const l1 = relativeLuminance(c1);
  const l2 = relativeLuminance(c2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return Number(((lighter + 0.05) / (darker + 0.05)).toFixed(2));
}
