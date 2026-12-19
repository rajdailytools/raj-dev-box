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
      parsed === null
        ? 'null'
        : Array.isArray(parsed)
        ? 'Array'
        : typeof parsed === 'object'
        ? 'Object'
        : typeof parsed;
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

    const lineColMatch = message.match(/line\s+(\d+)\s+column\s+(\d+)/i);
    if (lineColMatch) {
      line = Number(lineColMatch[1]);
      column = Number(lineColMatch[2]);
    } else {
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
    if (line !== undefined) {
      const allLines = input.split('\n');
      const idx = Math.max(0, Math.min(allLines.length - 1, line - 1));
      snippet = allLines[idx];
    }

    return {
      valid: false,
      errorMessage: message,
      line,
      column,
      snippet,
    };
  }
}

export async function formatHtmlCode(code: string, tabWidth = 2): Promise<string> {
  return prettier.format(code, {
    parser: 'html',
    plugins: [prettierPluginHtml, prettierPluginPostcss, prettierPluginBabel, prettierPluginEstree],
    tabWidth,
    useTabs: false,
    htmlWhitespaceSensitivity: 'css',
  });
}

export async function formatCssCode(code: string, tabWidth = 2): Promise<string> {
  return prettier.format(code, {
    parser: 'css',
    plugins: [prettierPluginPostcss],
    tabWidth,
    useTabs: false,
  });
}

export async function formatJavaScriptCode(code: string, tabWidth = 2): Promise<string> {
  return prettier.format(code, {
    parser: 'babel',
    plugins: [prettierPluginBabel, prettierPluginEstree],
    tabWidth,
    useTabs: false,
    semi: true,
    singleQuote: true,
  });
}

export function minifyHtmlCode(
  html: string,
  options: { removeComments?: boolean; collapseWhitespace?: boolean } = {}
): string {
  const { removeComments = true, collapseWhitespace = true } = options;
  const protectedBlocks: string[] = [];

  let result = html.replace(/<(pre|textarea|script|style)(\b[^>]*)?>[\s\S]*?<\/\1>/gi, (match) => {
    const token = `__RAJDEVBOX_KEEP_${protectedBlocks.length}__`;
    protectedBlocks.push(match);
    return token;
  });

  if (removeComments) {
    result = result.replace(/<!--(?!\[if)[\s\S]*?-->/g, '');
  }

  if (collapseWhitespace) {
    result = result
      .replace(/>\s+</g, '><')
      .replace(/\s{2,}/g, ' ')
      .trim();
  }

  result = result.replace(/__RAJDEVBOX_KEEP_(\d+)__/g, (_, i) => protectedBlocks[Number(i)] || '');
  return result.trim();
}

export function minifyCssCode(css: string): string {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([{}:;,>+~])\s*/g, '$1')
    .replace(/;}/g, '}')
    .trim();
}

export async function minifyJavaScriptCode(
  code: string,
  options: { mangle?: boolean; dropComments?: boolean } = {}
): Promise<string> {
  const { mangle = true, dropComments = true } = options;
  const result = await terserMinify(code, {
    compress: {
      dead_code: true,
      drop_debugger: true,
      unused: true,
    },
    mangle,
    format: {
      comments: dropComments ? false : 'some',
    },
  });
  return result.code ?? '';
}

export function encodeBase64Utf8(input: string): string {
  const bytes = new TextEncoder().encode(input);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

export function decodeBase64Utf8(input: string): string {
  const cleaned = input.trim().replace(/\s+/g, '');
  if (!cleaned) return '';
  if (!/^[A-Za-z0-9+/_-]*={0,2}$/.test(cleaned)) {
    throw new Error('Input contains invalid Base64 characters.');
  }
  const normalized = cleaned.replace(/-/g, '+').replace(/_/g, '/');
  const padded = normalized + '='.repeat((4 - (normalized.length % 4)) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder('utf-8', { fatal: false }).decode(bytes);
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

export async function computeShaHash(
  input: string,
  algorithm: 'SHA-256' | 'SHA-384' | 'SHA-512'
): Promise<string> {
  const data = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest(algorithm, data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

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

export function hexToRgb(hex: string): RgbColor | null {
  const cleaned = hex.trim().replace(/^#/, '');
  if (/^[0-9a-fA-F]{3}$/.test(cleaned)) {
    return {
      r: parseInt(cleaned[0] + cleaned[0], 16),
      g: parseInt(cleaned[1] + cleaned[1], 16),
      b: parseInt(cleaned[2] + cleaned[2], 16),
    };
  }
  if (/^[0-9a-fA-F]{6}$/.test(cleaned)) {
    return {
      r: parseInt(cleaned.slice(0, 2), 16),
      g: parseInt(cleaned.slice(2, 4), 16),
      b: parseInt(cleaned.slice(4, 6), 16),
    };
  }
  return null;
}

export function rgbToHex({ r, g, b }: RgbColor): string {
  const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
  return `#${clamp(r).toString(16).padStart(2, '0')}${clamp(g).toString(16).padStart(2, '0')}${clamp(b).toString(16).padStart(2, '0')}`.toUpperCase();
}

export function rgbToHsl({ r, g, b }: RgbColor): HslColor {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const delta = max - min;
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;
  if (delta !== 0) {
    s = l > 0.5 ? delta / (2 - max - min) : delta / (max + min);
    switch (max) {
      case rn:
        h = (gn - bn) / delta + (gn < bn ? 6 : 0);
        break;
      case gn:
        h = (bn - rn) / delta + 2;
        break;
      default:
        h = (rn - gn) / delta + 4;
    }
    h /= 6;
  }
  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
}

export function hslToRgb({ h, s, l }: HslColor): RgbColor {
  const hn = (((h % 360) + 360) % 360) / 360;
  const sn = Math.max(0, Math.min(100, s)) / 100;
  const ln = Math.max(0, Math.min(100, l)) / 100;

  if (sn === 0) {
    const val = Math.round(ln * 255);
    return { r: val, g: val, b: val };
  }

  const q = ln < 0.5 ? ln * (1 + sn) : ln + sn - ln * sn;
  const p = 2 * ln - q;
  const hue2rgb = (t: number) => {
    let tn = t;
    if (tn < 0) tn += 1;
    if (tn > 1) tn -= 1;
    if (tn < 1 / 6) return p + (q - p) * 6 * tn;
    if (tn < 1 / 2) return q;
    if (tn < 2 / 3) return p + (q - p) * (2 / 3 - tn) * 6;
    return p;
  };

  return {
    r: Math.round(hue2rgb(hn + 1 / 3) * 255),
    g: Math.round(hue2rgb(hn) * 255),
    b: Math.round(hue2rgb(hn - 1 / 3) * 255),
  };
}

function relativeLuminance({ r, g, b }: RgbColor): number {
  const channel = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

export function contrastRatio(c1: RgbColor, c2: RgbColor): number {
  const l1 = relativeLuminance(c1);
  const l2 = relativeLuminance(c2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}
