import type { CountrySlug } from './countries';

export type ToolCategorySlug =
  | 'code-formatters'
  | 'code-minifiers'
  | 'code-validators'
  | 'json-tools'
  | 'html-tools'
  | 'css-tools'
  | 'javascript-tools'
  | 'encoding-decoding'
  | 'text-utilities'
  | 'developer-utilities'
  | 'data-conversion'
  | 'programming-tools';

export type ToolType =
  | 'formatter'
  | 'validator'
  | 'converter'
  | 'generator'
  | 'minifier'
  | 'tester'
  | 'encoder-decoder';

export type ToolStatus = 'published' | 'draft';

export type ToolIconName =
  | 'Braces'
  | 'CheckCircle2'
  | 'FileCode'
  | 'Paintbrush'
  | 'FileJson'
  | 'Minimize2'
  | 'Code2'
  | 'Sparkles'
  | 'Zap'
  | 'Lock'
  | 'Unlock'
  | 'Link2'
  | 'Unlink'
  | 'Fingerprint'
  | 'Regex'
  | 'Clock'
  | 'ShieldCheck'
  | 'Palette'
  | 'FileCode2'
  | 'Database'
  | 'Shrink'
  | 'Code'
  | 'KeyRound'
  | 'GitCompare'
  | 'FileSpreadsheet'
  | 'Table2'
  | 'AlignLeft'
  | 'Type'
  | 'Pilcrow';

export interface ToolCategory {
  slug: ToolCategorySlug;
  name: string;
  shortLabel: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
}

export interface ToolExample {
  title: string;
  input: string;
  output: string;
  note?: string;
}

export interface ToolFaq {
  question: string;
  answer: string;
}

export interface ToolSpecRow {
  feature: string;
  details: string;
}

export interface ToolDefinition {
  slug: string;
  name: string;
  shortTitle: string;
  category: ToolCategorySlug;
  categories: ToolCategorySlug[];
  categoryLabel: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  iconName: ToolIconName;
  languages: string[];
  toolType: ToolType;
  inputFormat: string;
  outputFormat: string;
  countries: 'all' | CountrySlug[];
  status: ToolStatus;
  dateAdded: string;
  featured?: boolean;
  popular?: boolean;
  latest?: boolean;
  keywords: string[];
  howToUse: string[];
  examples: ToolExample[];
  overviewHeading: string;
  overviewParagraphs: string[];
  specs: ToolSpecRow[];
  faqs: ToolFaq[];
  relatedTools: string[];
  /** Optional contextual tutorial link to RajDevBox.info (only populate when live URL is confirmed). */
  guideUrl?: string;
}

export const TOOL_TYPE_OPTIONS: { value: ToolType; label: string }[] = [
  { value: 'formatter', label: 'Formatters' },
  { value: 'validator', label: 'Validators' },
  { value: 'converter', label: 'Converters' },
  { value: 'generator', label: 'Generators' },
  { value: 'minifier', label: 'Minifiers' },
  { value: 'tester', label: 'Testers' },
  { value: 'encoder-decoder', label: 'Encoders / Decoders' },
];

export const PROGRAMMING_LANGUAGE_OPTIONS = [
  'JavaScript',
  'TypeScript',
  'HTML',
  'CSS',
  'JSON',
  'Python',
  'SQL',
  'XML',
  'Regular Expressions',
  'Text',
  'Other',
] as const;

export const TOOL_CATEGORIES: ToolCategory[] = [
  {
    slug: 'code-formatters',
    name: 'Code Formatters',
    shortLabel: 'FORMATTER',
    description:
      'Beautify and indent JSON, HTML, CSS, JavaScript, XML, and SQL locally with clean spacing and consistent syntax.',
    seoTitle: 'Code Formatters Online – JSON, HTML, CSS, JS, XML & SQL | RajDevBox',
    seoDescription:
      'Format and beautify JSON, HTML, CSS, JavaScript, XML, and SQL instantly in your browser with customizable indentation.',
  },
  {
    slug: 'code-minifiers',
    name: 'Code Minifiers',
    shortLabel: 'MINIFIER',
    description:
      'Compress HTML, CSS, JavaScript, and JSON payloads safely with live before-and-after byte savings.',
    seoTitle: 'Code Minifiers Online – HTML, CSS, JS & JSON Compression | RajDevBox',
    seoDescription:
      'Minify HTML, CSS, JavaScript, and JSON locally in your browser to reduce asset bundle size safely.',
  },
  {
    slug: 'code-validators',
    name: 'Code Validators',
    shortLabel: 'VALIDATOR',
    description:
      'Verify JSON, XML, JWT tokens, and regular expressions to catch syntax issues before deployment.',
    seoTitle: 'Code Validators Online – JSON, XML & Token Inspection | RajDevBox',
    seoDescription:
      'Validate structured code, inspect error positions, and debug regular expressions client-side on RajDevBox.',
  },
  {
    slug: 'json-tools',
    name: 'JSON Tools',
    shortLabel: 'JSON',
    description:
      'Format, validate, minify, and convert JSON payloads to and from CSV with zero server uploads.',
    seoTitle: 'JSON Tools Online – Format, Validate, Minify & Convert | RajDevBox',
    seoDescription:
      'Complete suite of browser-based JSON tools: formatter, validator, minifier, JSON to CSV, and CSV to JSON converters.',
  },
  {
    slug: 'html-tools',
    name: 'HTML Tools',
    shortLabel: 'HTML',
    description:
      'Beautify, compress, and escape or unescape HTML markup and entities cleanly in your browser.',
    seoTitle: 'HTML Tools Online – Formatter, Minifier & Entity Encoder | RajDevBox',
    seoDescription:
      'Format, minify, and encode or decode HTML entities with zero server uploads using RajDevBox HTML tools.',
  },
  {
    slug: 'css-tools',
    name: 'CSS Tools',
    shortLabel: 'CSS',
    description:
      'Format stylesheets, compress CSS for production, and convert HEX, RGB, and HSL colors with contrast checks.',
    seoTitle: 'CSS Tools Online – Formatter, Minifier & Color Converter | RajDevBox',
    seoDescription:
      'Beautify CSS, minify stylesheets, and convert HEX, RGB, and HSL color values with WCAG contrast ratios.',
  },
  {
    slug: 'javascript-tools',
    name: 'JavaScript Tools',
    shortLabel: 'JAVASCRIPT',
    description:
      'Prettier-powered JavaScript formatting, Terser minification, live regex testing, and JWT inspection.',
    seoTitle: 'JavaScript Tools Online – Formatter, Minifier & Regex Tester | RajDevBox',
    seoDescription:
      'Free online JavaScript utilities: Prettier formatter, Terser minifier, Regex tester, and JWT decoder.',
  },
  {
    slug: 'encoding-decoding',
    name: 'Encoding and Decoding',
    shortLabel: 'ENCODING',
    description:
      'Encode and decode UTF-8 Base64, URL strings, HTML entities, and JWT header/payload segments locally.',
    seoTitle: 'Encoding & Decoding Tools – Base64, URL, HTML & JWT | RajDevBox',
    seoDescription:
      'Convert between plain text, Base64, URL components, HTML entities, and inspect JWT tokens locally.',
  },
  {
    slug: 'text-utilities',
    name: 'Text Utilities',
    shortLabel: 'TEXT',
    description:
      'Compare text diffs line-by-line, count words/characters/bytes, convert identifier cases, and generate placeholder copy.',
    seoTitle: 'Text Utilities Online – Diff Checker, Word Counter & Case Converter | RajDevBox',
    seoDescription:
      'Essential developer text tools: line diff checker, word & character counter, camelCase/snake_case converter, and lorem ipsum generator.',
  },
  {
    slug: 'developer-utilities',
    name: 'Developer Utilities',
    shortLabel: 'UTILITY',
    description:
      'Generate cryptographically random UUID v4 IDs, convert Unix timestamps, compute SHA hashes, and pick accessible colors.',
    seoTitle: 'Developer Utilities Online – UUID, Timestamps & SHA Hashes | RajDevBox',
    seoDescription:
      'Fast browser-side developer utilities for UUID v4 generation, Unix timestamps, Web Crypto SHA hashing, and color conversion.',
  },
  {
    slug: 'data-conversion',
    name: 'Data Conversion',
    shortLabel: 'CONVERTER',
    description:
      'Convert structured data effortlessly between CSV, JSON, Unix epochs, color models, and identifier formats.',
    seoTitle: 'Data Conversion Tools Online – CSV, JSON & Formats | RajDevBox',
    seoDescription:
      'Convert CSV to JSON, JSON to CSV, Unix timestamps, and color codes safely inside your browser.',
  },
  {
    slug: 'programming-tools',
    name: 'Programming Tools',
    shortLabel: 'PROGRAMMING',
    description:
      'Cross-language engineering helpers including SQL formatter, XML beautifier, Regex tester, and diff comparison.',
    seoTitle: 'Programming Tools Online – SQL, XML, Regex & Diff Checker | RajDevBox',
    seoDescription:
      'Free cross-language programming utilities for SQL, XML, regex debugging, text diffs, and authentication tokens.',
  },
];

export const TOOLS: ToolDefinition[] = [
  // ======================== CORE 18 TOOLS ========================
  {
    slug: 'json-formatter',
    name: 'JSON Formatter',
    shortTitle: 'JSON Formatter',
    category: 'code-formatters',
    categories: ['code-formatters', 'json-tools', 'programming-tools'],
    categoryLabel: 'JSON',
    description: 'Format, indent, and pretty-print raw or minified JSON data directly in your browser with copy and download.',
    seoTitle: 'JSON Formatter Online – Pretty Print & Beautify JSON | RajDevBox',
    seoDescription: 'Format and pretty-print JSON online with 2-space, 4-space, or tab indentation and optional key sorting.',
    iconName: 'Braces',
    languages: ['JSON', 'JavaScript', 'TypeScript'],
    toolType: 'formatter',
    inputFormat: 'Raw / Minified JSON',
    outputFormat: 'Pretty JSON',
    countries: 'all',
    status: 'published',
    dateAdded: '2026-10-01',
    featured: true,
    popular: true,
    keywords: ['json', 'format', 'beautify', 'pretty print', 'indent', 'json viewer'],
    howToUse: [
      'Paste raw, API-returned, or minified JSON into the input editor.',
      'Choose indentation (2 spaces, 4 spaces, or tabs) and optional alphabetical key sorting.',
      'Click Format JSON to pretty-print immediately or Compact JSON to remove whitespace.',
      'Copy the result or download it as a .json file.',
    ],
    examples: [
      {
        title: 'API User Response',
        input: '{"id":104,"user":{"name":"Aarav","roles":["admin","editor"]},"active":true}',
        output: '{\n  "id": 104,\n  "user": {\n    "name": "Aarav",\n    "roles": [\n      "admin",\n      "editor"\n    ]\n  },\n  "active": true\n}',
      },
    ],
    overviewHeading: 'Why Format JSON Locally in Your Browser?',
    overviewParagraphs: [
      'APIs and log aggregators often emit compact single-line JSON. Formatting locally lets you inspect nested payloads without risking sensitive tokens or customer records leaving your device.',
      'RajDevBox parses and prints JSON strictly in browser memory using native ECMAScript APIs.',
    ],
    specs: [
      { feature: 'Environment', details: '100% Client-Side Browser' },
      { feature: 'Indentation', details: '2 Spaces, 4 Spaces, Tab, or Compact' },
      { feature: 'Key Sorting', details: 'Optional recursive alphabetical order' },
      { feature: 'Export', details: 'Clipboard copy & .json download' },
    ],
    faqs: [
      { question: 'Does the JSON Formatter upload my data?', answer: 'No. Parsing and formatting happen strictly in your browser.' },
      { question: 'Can it handle large nested JSON?', answer: 'Yes, native JSON.parse handles large objects and arrays instantaneously.' },
    ],
    relatedTools: ['json-validator', 'json-minifier', 'json-to-csv-converter'],
  },
  {
    slug: 'json-validator',
    name: 'JSON Validator',
    shortTitle: 'JSON Validator',
    category: 'code-validators',
    categories: ['code-validators', 'json-tools', 'programming-tools'],
    categoryLabel: 'VALIDATOR',
    description: 'Validate JSON syntax strictly with exact line and column error pinpointing plus structural statistics.',
    seoTitle: 'JSON Validator Online – Syntax Checker & Error Locator | RajDevBox',
    seoDescription: 'Validate JSON online with line/column error locations, root type, depth, and key count statistics.',
    iconName: 'CheckCircle2',
    languages: ['JSON', 'JavaScript', 'TypeScript'],
    toolType: 'validator',
    inputFormat: 'JSON',
    outputFormat: 'Validation Report',
    countries: 'all',
    status: 'published',
    dateAdded: '2026-10-01',
    featured: true,
    popular: true,
    keywords: ['json validator', 'json lint', 'check json', 'json syntax error'],
    howToUse: [
      'Paste any JSON string or config file into the editor.',
      'Click Validate JSON to inspect syntax strictly per RFC 8259.',
      'Review any line/column error highlight or view structural depth and key counts.',
    ],
    examples: [
      {
        title: 'Trailing Comma Detection',
        input: '{"name": "RajDevBox", "active": true,}',
        output: 'Invalid JSON: Unexpected token } near line 1',
      },
    ],
    overviewHeading: 'Catch Broken JSON Before Production',
    overviewParagraphs: [
      'Strict JSON forbids trailing commas, single-quoted keys, and comments. Validating payloads locally highlights exact syntax mistakes before they break API consumers or CI pipelines.',
    ],
    specs: [
      { feature: 'Standard', details: 'RFC 8259 Strict JSON' },
      { feature: 'Diagnostics', details: 'Line, column, and snippet preview' },
      { feature: 'Metrics', details: 'Keys, objects, arrays, max depth, byte size' },
    ],
    faqs: [
      { question: 'Why are trailing commas rejected?', answer: 'JSON differs from JavaScript object literals and prohibits trailing commas per RFC 8259.' },
    ],
    relatedTools: ['json-formatter', 'json-minifier', 'xml-formatter'],
  },
  {
    slug: 'html-formatter',
    name: 'HTML Formatter',
    shortTitle: 'HTML Formatter',
    category: 'code-formatters',
    categories: ['code-formatters', 'html-tools'],
    categoryLabel: 'HTML',
    description: 'Beautify messy or minified HTML documents using the real Prettier formatting engine right in your browser.',
    seoTitle: 'HTML Formatter Online – Prettier HTML Beautifier | RajDevBox',
    seoDescription: 'Format and indent HTML markup cleanly in your browser using Prettier standalone.',
    iconName: 'FileCode',
    languages: ['HTML'],
    toolType: 'formatter',
    inputFormat: 'HTML',
    outputFormat: 'Formatted HTML',
    countries: 'all',
    status: 'published',
    dateAdded: '2026-10-02',
    featured: true,
    keywords: ['html formatter', 'html beautifier', 'pretty html', 'prettier html'],
    howToUse: [
      'Paste raw or minified HTML into the editor.',
      'Select 2-space or 4-space indentation.',
      'Click Format HTML to run Prettier standalone locally.',
    ],
    examples: [
      {
        title: 'Clean Nested Elements',
        input: '<div class="card"><h2>Title</h2><p>Content</p></div>',
        output: '<div class="card">\n  <h2>Title</h2>\n  <p>Content</p>\n</div>',
      },
    ],
    overviewHeading: 'Real Prettier Engine in Your Browser',
    overviewParagraphs: [
      'Unlike naive regex indenters, RajDevBox bundles Prettier standalone to respect inline elements, script tags, attributes, and nested CSS cleanly.',
    ],
    specs: [
      { feature: 'Engine', details: 'Prettier Standalone (HTML parser)' },
      { feature: 'Indentation', details: '2 spaces or 4 spaces' },
      { feature: 'Export', details: 'Copy & .html download' },
    ],
    faqs: [
      { question: 'Does it preserve script and style blocks?', answer: 'Yes, Prettier formats embedded scripts and styles intelligently.' },
    ],
    relatedTools: ['html-minifier', 'html-entity-encoder-decoder', 'css-formatter'],
  },
  {
    slug: 'css-formatter',
    name: 'CSS Formatter',
    shortTitle: 'CSS Formatter',
    category: 'code-formatters',
    categories: ['code-formatters', 'css-tools'],
    categoryLabel: 'CSS',
    description: 'Format and indent compressed or inconsistent CSS stylesheets with Prettier PostCSS parsing.',
    seoTitle: 'CSS Formatter Online – Beautify Stylesheets | RajDevBox',
    seoDescription: 'Format and prettify CSS code locally with customizable indentation powered by Prettier.',
    iconName: 'Paintbrush',
    languages: ['CSS'],
    toolType: 'formatter',
    inputFormat: 'CSS',
    outputFormat: 'Formatted CSS',
    countries: 'all',
    status: 'published',
    dateAdded: '2026-10-02',
    keywords: ['css formatter', 'css beautifier', 'pretty css', 'indent css'],
    howToUse: ['Paste minified or messy CSS.', 'Pick 2 or 4 spaces.', 'Click Format CSS and copy or download.'],
    examples: [
      {
        title: 'Expanding Minified Rule',
        input: '.btn{color:#fff;background:#0B1220;padding:8px 16px}',
        output: '.btn {\n  color: #fff;\n  background: #0b1220;\n  padding: 8px 16px;\n}',
      },
    ],
    overviewHeading: 'Consistent Stylesheets in One Click',
    overviewParagraphs: [
      'Clean CSS improves code reviews, makes media queries readable, and helps spot duplicate declarations immediately.',
    ],
    specs: [
      { feature: 'Engine', details: 'Prettier Standalone (PostCSS parser)' },
      { feature: 'Supports', details: 'CSS variables, @media, @keyframes, Grid/Flexbox' },
    ],
    faqs: [{ question: 'Can I expand minified production CSS?', answer: 'Yes, paste single-line CSS to expand it cleanly.' }],
    relatedTools: ['css-minifier', 'color-code-converter', 'html-formatter'],
  },
  {
    slug: 'javascript-formatter',
    name: 'JavaScript Formatter',
    shortTitle: 'JS Formatter',
    category: 'code-formatters',
    categories: ['code-formatters', 'javascript-tools', 'programming-tools'],
    categoryLabel: 'JAVASCRIPT',
    description: 'Format modern ESNext JavaScript and JSX cleanly using Prettier Babel & Estree plugins in-browser.',
    seoTitle: 'JavaScript Formatter Online – Prettier JS Beautifier | RajDevBox',
    seoDescription: 'Beautify and indent JavaScript and ESNext code safely inside your browser with Prettier.',
    iconName: 'FileJson',
    languages: ['JavaScript', 'TypeScript'],
    toolType: 'formatter',
    inputFormat: 'JavaScript',
    outputFormat: 'Formatted JavaScript',
    countries: 'all',
    status: 'published',
    dateAdded: '2026-10-03',
    featured: true,
    popular: true,
    keywords: ['javascript formatter', 'js beautifier', 'prettier js', 'format js'],
    howToUse: ['Paste JavaScript or JSX source code.', 'Choose tab width (2 or 4 spaces).', 'Click Format JavaScript to output clean code.'],
    examples: [
      {
        title: 'Formatting Arrow Function',
        input: 'const greet=(n)=>{return `Hi ${n}`}',
        output: 'const greet = (n) => {\n  return `Hi ${n}`;\n};',
      },
    ],
    overviewHeading: 'Industry-Standard JS Formatting Offline',
    overviewParagraphs: ['Uses the real Prettier Babel AST parser to normalize spacing, semicolons, quotes, and block indentation securely in your browser.'],
    specs: [
      { feature: 'Engine', details: 'Prettier Standalone (Babel + Estree)' },
      { feature: 'Syntax', details: 'ES2022+, async/await, JSX' },
    ],
    faqs: [{ question: 'Is my JavaScript executed when formatted?', answer: 'No. It is parsed as syntax only and never executed.' }],
    relatedTools: ['javascript-minifier', 'regex-tester', 'jwt-decoder'],
  },
  {
    slug: 'code-minifier',
    name: 'Code Minifier',
    shortTitle: 'Code Minifier',
    category: 'code-minifiers',
    categories: ['code-minifiers', 'programming-tools', 'html-tools', 'css-tools', 'javascript-tools'],
    categoryLabel: 'MINIFIER',
    description: 'Unified multi-language minifier for HTML, CSS, JavaScript, and JSON with real byte-savings metrics.',
    seoTitle: 'Code Minifier Online – HTML, CSS, JS & JSON | RajDevBox',
    seoDescription: 'Compress HTML, CSS, JavaScript, and JSON in one tool with live byte-savings percentages.',
    iconName: 'Minimize2',
    languages: ['HTML', 'CSS', 'JavaScript', 'JSON'],
    toolType: 'minifier',
    inputFormat: 'HTML / CSS / JS / JSON',
    outputFormat: 'Minified Code',
    countries: 'all',
    status: 'published',
    dateAdded: '2026-10-03',
    popular: true,
    keywords: ['code minifier', 'minify code', 'compress html css js', 'byte savings'],
    howToUse: ['Pick HTML, CSS, JavaScript, or JSON mode.', 'Paste your source code.', 'Click Minify and check the saved byte percentage.'],
    examples: [{ title: 'CSS Compression', input: 'body {\n  color: #172033;\n}', output: 'body{color:#172033}' }],
    overviewHeading: 'All-in-One Asset Compression',
    overviewParagraphs: ['Switch seamlessly between HTML, CSS, Terser JS, and JSON compaction to inspect production savings immediately.'],
    specs: [
      { feature: 'Modes', details: 'HTML, CSS, JavaScript (Terser), JSON' },
      { feature: 'Metrics', details: 'Original bytes, minified bytes, % saved' },
    ],
    faqs: [{ question: 'Which JS engine powers minification?', answer: 'Real Terser minification runs directly inside your browser.' }],
    relatedTools: ['html-minifier', 'css-minifier', 'javascript-minifier'],
  },
  {
    slug: 'html-minifier',
    name: 'HTML Minifier',
    shortTitle: 'HTML Minifier',
    category: 'code-minifiers',
    categories: ['code-minifiers', 'html-tools'],
    categoryLabel: 'HTML',
    description: 'Remove HTML comments and redundant whitespace while safely protecting pre, textarea, script, and style tags.',
    seoTitle: 'HTML Minifier Online – Compress HTML Safely | RajDevBox',
    seoDescription: 'Minify HTML online by stripping comments and collapsing whitespace while preserving script and pre blocks.',
    iconName: 'Code2',
    languages: ['HTML'],
    toolType: 'minifier',
    inputFormat: 'HTML',
    outputFormat: 'Minified HTML',
    countries: 'all',
    status: 'published',
    dateAdded: '2026-10-04',
    keywords: ['html minifier', 'compress html', 'minify html'],
    howToUse: ['Paste HTML markup.', 'Toggle comment removal and whitespace collapsing.', 'Copy or download the compressed HTML.'],
    examples: [{ title: 'Strip Comments', input: '<!-- nav -->\n<nav>  <a>Home</a>  </nav>', output: '<nav><a>Home</a></nav>' }],
    overviewHeading: 'Smaller HTML Payloads Without Breaking Preformatted Blocks',
    overviewParagraphs: ['Protects <pre>, <textarea>, <script>, and <style> contents automatically while trimming comments and inter-tag whitespace.'],
    specs: [{ feature: 'Safe Guards', details: 'Protects pre, textarea, script, style' }, { feature: 'Options', details: 'Remove comments, collapse whitespace' }],
    faqs: [{ question: 'Will it break <pre> code blocks?', answer: 'No, preformatted blocks are temporarily tokenized and restored untouched.' }],
    relatedTools: ['html-formatter', 'html-entity-encoder-decoder', 'css-minifier'],
  },
  {
    slug: 'css-minifier',
    name: 'CSS Minifier',
    shortTitle: 'CSS Minifier',
    category: 'code-minifiers',
    categories: ['code-minifiers', 'css-tools'],
    categoryLabel: 'CSS',
    description: 'Strip comments, whitespace, and trailing semicolons from CSS stylesheets with instant compression metrics.',
    seoTitle: 'CSS Minifier Online – Compress Stylesheets | RajDevBox',
    seoDescription: 'Minify CSS stylesheets online to shrink transfer size with zero uploads.',
    iconName: 'Sparkles',
    languages: ['CSS'],
    toolType: 'minifier',
    inputFormat: 'CSS',
    outputFormat: 'Minified CSS',
    countries: 'all',
    status: 'published',
    dateAdded: '2026-10-04',
    keywords: ['css minifier', 'compress css', 'minify stylesheet'],
    howToUse: ['Paste CSS code.', 'Click Minify CSS.', 'Compare byte savings and copy output.'],
    examples: [{ title: 'Rule Compression', input: '/* base */\na { color: #06B6D4; }', output: 'a{color:#06B6D4}' }],
    overviewHeading: 'Fast CSS Optimization',
    overviewParagraphs: ['Strips block comments, redundant spaces around selectors/delimiters, and unnecessary final semicolons cleanly.'],
    specs: [{ feature: 'Removes', details: 'Comments, whitespace, final semicolons' }],
    faqs: [{ question: 'Does it preserve CSS variables?', answer: 'Yes, custom properties remain intact.' }],
    relatedTools: ['css-formatter', 'color-code-converter', 'code-minifier'],
  },
  {
    slug: 'javascript-minifier',
    name: 'JavaScript Minifier',
    shortTitle: 'JS Minifier',
    category: 'code-minifiers',
    categories: ['code-minifiers', 'javascript-tools'],
    categoryLabel: 'JAVASCRIPT',
    description: 'Compress and optionally mangle JavaScript using the real Terser compiler directly in your browser.',
    seoTitle: 'JavaScript Minifier Online – Terser JS Compressor | RajDevBox',
    seoDescription: 'Minify and mangle JavaScript locally with Terser and view exact byte savings.',
    iconName: 'Zap',
    languages: ['JavaScript'],
    toolType: 'minifier',
    inputFormat: 'JavaScript',
    outputFormat: 'Minified JavaScript',
    countries: 'all',
    status: 'published',
    dateAdded: '2026-10-04',
    keywords: ['javascript minifier', 'js minify', 'terser online', 'compress js'],
    howToUse: ['Paste JavaScript.', 'Toggle identifier mangling and comment stripping.', 'Click Minify JS and copy the output.'],
    examples: [{ title: 'Terser Minification', input: 'function add(first, second) { return first + second; }', output: 'function add(n,d){return n+d}' }],
    overviewHeading: 'Production-Grade Terser Minification',
    overviewParagraphs: ['Dead-code elimination, variable mangling, and safe compression run entirely on your device using Terser.'],
    specs: [{ feature: 'Engine', details: 'Terser (browser bundle)' }, { feature: 'Options', details: 'Mangle names, strip comments' }],
    faqs: [{ question: 'Can I turn off variable mangling?', answer: 'Yes, uncheck Mangle Names if you want readable identifiers.' }],
    relatedTools: ['javascript-formatter', 'code-minifier', 'json-minifier'],
  },
  {
    slug: 'base64-encoder',
    name: 'Base64 Encoder',
    shortTitle: 'Base64 Encoder',
    category: 'encoding-decoding',
    categories: ['encoding-decoding', 'developer-utilities'],
    categoryLabel: 'ENCODING',
    description: 'Encode plain text or full UTF-8 strings (including emoji and international scripts) into standard Base64.',
    seoTitle: 'Base64 Encoder Online – UTF-8 Safe Text to Base64 | RajDevBox',
    seoDescription: 'Encode UTF-8 text into Base64 instantly in your browser with optional URL-safe output.',
    iconName: 'Lock',
    languages: ['Text', 'JavaScript', 'Python', 'Other'],
    toolType: 'encoder-decoder',
    inputFormat: 'UTF-8 Text',
    outputFormat: 'Base64 String',
    countries: 'all',
    status: 'published',
    dateAdded: '2026-10-05',
    featured: true,
    popular: true,
    keywords: ['base64 encoder', 'text to base64', 'utf8 base64', 'url safe base64'],
    howToUse: ['Enter any UTF-8 text.', 'Choose standard or URL-safe Base64.', 'Copy the encoded string instantly.'],
    examples: [{ title: 'Simple String', input: 'RajDevBox', output: 'UmFqRGV2Qm94' }],
    overviewHeading: 'UTF-8 Accurate Base64 Encoding',
    overviewParagraphs: ['Uses TextEncoder byte conversion so international characters (Hindi, Japanese, French accents, emoji) encode cleanly without btoa InvalidCharacterError.'],
    specs: [{ feature: 'Encoding', details: 'RFC 4648 Standard & URL-safe' }, { feature: 'Unicode', details: 'Full UTF-8 multibyte support' }],
    faqs: [{ question: 'Is Base64 encryption?', answer: 'No. Base64 is reversible encoding for transport, never security or encryption.' }],
    relatedTools: ['base64-decoder', 'url-encoder', 'jwt-decoder'],
  },
  {
    slug: 'base64-decoder',
    name: 'Base64 Decoder',
    shortTitle: 'Base64 Decoder',
    category: 'encoding-decoding',
    categories: ['encoding-decoding', 'developer-utilities'],
    categoryLabel: 'ENCODING',
    description: 'Decode standard or URL-safe Base64 strings back into clean UTF-8 text with instant validation.',
    seoTitle: 'Base64 Decoder Online – Base64 to UTF-8 Text | RajDevBox',
    seoDescription: 'Decode standard and URL-safe Base64 strings back to UTF-8 text right inside your browser.',
    iconName: 'Unlock',
    languages: ['Text', 'JavaScript', 'Python', 'Other'],
    toolType: 'encoder-decoder',
    inputFormat: 'Base64 String',
    outputFormat: 'UTF-8 Text',
    countries: 'all',
    status: 'published',
    dateAdded: '2026-10-05',
    popular: true,
    keywords: ['base64 decoder', 'decode base64', 'base64 to text'],
    howToUse: ['Paste a standard or URL-safe Base64 string.', 'Decode automatically or click Decode.', 'Copy or download the decoded UTF-8 output.'],
    examples: [{ title: 'Decode Brand String', input: 'UmFqRGV2Qm94', output: 'RajDevBox' }],
    overviewHeading: 'Safe Base64 & Base64URL Decoding',
    overviewParagraphs: ['Automatically strips line breaks, normalizes URL-safe `-` and `_` characters, pads missing `=`, and decodes UTF-8 multibyte sequences accurately.'],
    specs: [{ feature: 'Variants', details: 'Standard Base64 & Base64URL' }, { feature: 'Validation', details: 'Strict character check with clear error messaging' }],
    faqs: [{ question: 'Does it decode Base64URL JWT parts?', answer: 'Yes, though our dedicated JWT Decoder shows headers, payloads, and expiry timestamps directly.' }],
    relatedTools: ['base64-encoder', 'jwt-decoder', 'url-decoder'],
  },
  {
    slug: 'url-encoder',
    name: 'URL Encoder',
    shortTitle: 'URL Encoder',
    category: 'encoding-decoding',
    categories: ['encoding-decoding', 'developer-utilities'],
    categoryLabel: 'ENCODING',
    description: 'Percent-encode query parameters (`encodeURIComponent`) or full URLs (`encodeURI`) with UTF-8 precision.',
    seoTitle: 'URL Encoder Online – Percent Encode Query Strings | RajDevBox',
    seoDescription: 'Encode URL query parameters and full URLs accurately using encodeURIComponent and encodeURI.',
    iconName: 'Link2',
    languages: ['Text', 'JavaScript', 'HTML'],
    toolType: 'encoder-decoder',
    inputFormat: 'Plain Text / URL',
    outputFormat: 'Percent-Encoded URL',
    countries: 'all',
    status: 'published',
    dateAdded: '2026-10-06',
    keywords: ['url encoder', 'urlencode', 'encodeuricomponent', 'percent encoding'],
    howToUse: ['Paste raw text or a full URL.', 'Choose Component mode (query values) or Full URL mode.', 'Copy the encoded result.'],
    examples: [{ title: 'Query Parameter', input: 'hello world & code=1', output: 'hello%20world%20%26%20code%3D1' }],
    overviewHeading: 'Component vs Full URL Encoding',
    overviewParagraphs: ['Toggle effortlessly between encodeURIComponent for query parameter values and encodeURI when preserving URL structural delimiters like :, /, ?, and &.'],
    specs: [{ feature: 'Modes', details: 'encodeURIComponent & encodeURI' }],
    faqs: [{ question: 'When should I use Component mode?', answer: 'Whenever encoding user input or values inside query parameters like `?q=...`.' }],
    relatedTools: ['url-decoder', 'html-entity-encoder-decoder', 'base64-encoder'],
  },
  {
    slug: 'url-decoder',
    name: 'URL Decoder',
    shortTitle: 'URL Decoder',
    category: 'encoding-decoding',
    categories: ['encoding-decoding', 'developer-utilities'],
    categoryLabel: 'ENCODING',
    description: 'Decode percent-encoded URLs and query strings back into readable UTF-8 text with `+` space support.',
    seoTitle: 'URL Decoder Online – Decode Percent-Encoded URLs | RajDevBox',
    seoDescription: 'Decode percent-encoded URL strings and query parameters safely in your browser.',
    iconName: 'Unlink',
    languages: ['Text', 'JavaScript', 'HTML'],
    toolType: 'encoder-decoder',
    inputFormat: 'Encoded URL',
    outputFormat: 'Readable Text / URL',
    countries: 'all',
    status: 'published',
    dateAdded: '2026-10-06',
    keywords: ['url decoder', 'urldecode', 'decodeuricomponent'],
    howToUse: ['Paste an encoded URL or query value.', 'Toggle treating `+` as space if decoding form data.', 'Copy the readable output.'],
    examples: [{ title: 'Form Value Decode', input: 'hello%20world%20%26%20code%3D1', output: 'hello world & code=1' }],
    overviewHeading: 'Readable Query Strings in Seconds',
    overviewParagraphs: ['Quickly inspect OAuth callbacks, webhook query parameters, and form-encoded payloads safely on-device.'],
    specs: [{ feature: 'Support', details: 'UTF-8 percent sequences & optional + to space' }],
    faqs: [{ question: 'Why does decoding sometimes throw a malformed URI error?', answer: 'A bare `%` not followed by two hexadecimal digits is invalid percent-encoding.' }],
    relatedTools: ['url-encoder', 'base64-decoder', 'jwt-decoder'],
  },
  {
    slug: 'uuid-generator',
    name: 'UUID Generator',
    shortTitle: 'UUID Generator',
    category: 'developer-utilities',
    categories: ['developer-utilities', 'programming-tools'],
    categoryLabel: 'UTILITY',
    description: 'Generate 1 to 100 cryptographically strong RFC 4122 UUID v4 identifiers locally using Web Crypto.',
    seoTitle: 'UUID Generator Online – Cryptographic UUID v4 | RajDevBox',
    seoDescription: 'Generate bulk RFC 4122 UUID v4 values using window.crypto.randomUUID with custom casing and formats.',
    iconName: 'Fingerprint',
    languages: ['JavaScript', 'TypeScript', 'Python', 'SQL', 'Other'],
    toolType: 'generator',
    inputFormat: 'Generator Options',
    outputFormat: 'UUID v4 List / JSON',
    countries: 'all',
    status: 'published',
    dateAdded: '2026-10-07',
    featured: true,
    popular: true,
    keywords: ['uuid generator', 'guid generator', 'uuid v4', 'random uuid'],
    howToUse: ['Select quantity (1–100).', 'Toggle uppercase, hyphens, or JSON/CSV wrapping.', 'Click Generate and copy or download.'],
    examples: [{ title: 'Standard UUID v4', input: 'Count: 1, Lowercase, Hyphens', output: 'f47ac10b-58cc-4372-a567-0e02b2c3d479' }],
    overviewHeading: 'Cryptographically Secure UUID v4 Generation',
    overviewParagraphs: ['Uses the browser CSPRNG (`crypto.randomUUID()` with `crypto.getRandomValues()` fallback) to deliver 122 bits of genuine entropy.'],
    specs: [{ feature: 'Standard', details: 'RFC 4122 / RFC 9562 v4' }, { feature: 'Entropy', details: 'CSPRNG (122 random bits)' }],
    faqs: [{ question: 'Are GUIDs the same as UUIDs?', answer: 'Yes, GUID is Microsoft’s term for the same 128-bit identifier format.' }],
    relatedTools: ['hash-generator', 'timestamp-converter', 'lorem-ipsum-generator'],
  },
  {
    slug: 'regex-tester',
    name: 'Regex Tester',
    shortTitle: 'Regex Tester',
    category: 'code-validators',
    categories: ['code-validators', 'javascript-tools', 'programming-tools', 'text-utilities'],
    categoryLabel: 'REGEX',
    description: 'Test regular expressions live with highlighted matches, capture groups, flags, and syntax error explanations.',
    seoTitle: 'Regex Tester Online – Live Regular Expression Debugger | RajDevBox',
    seoDescription: 'Test ECMAScript regular expressions with live match highlighting, capture group inspection, and flags.',
    iconName: 'Regex',
    languages: ['Regular Expressions', 'JavaScript', 'TypeScript', 'Python'],
    toolType: 'tester',
    inputFormat: 'Pattern + Test Text',
    outputFormat: 'Matches & Groups',
    countries: 'all',
    status: 'published',
    dateAdded: '2026-10-08',
    popular: true,
    keywords: ['regex tester', 'regular expression', 'regex match', 'capture groups'],
    howToUse: ['Enter a regex pattern without slashes.', 'Toggle flags (g, i, m, s, u).', 'Inspect highlighted matches and capture groups live.'],
    examples: [{ title: 'Semver Match', input: 'v(\\d+)\\.(\\d+)\\.(\\d+)', output: 'Matches v2.4.1 → Groups: 2, 4, 1' }],
    overviewHeading: 'Live Regex Debugging Without HTML Injection',
    overviewParagraphs: ['Evaluates patterns safely via React text nodes with zero-length infinite-loop guards built in.'],
    specs: [{ feature: 'Flags', details: 'g, i, m, s, u' }, { feature: 'Safety', details: 'Zero-length match loop guard' }],
    faqs: [{ question: 'Does it support named groups?', answer: 'Yes, ECMAScript named capture groups appear directly in the match table.' }],
    relatedTools: ['text-diff-checker', 'json-validator', 'javascript-formatter'],
  },
  {
    slug: 'timestamp-converter',
    name: 'Timestamp Converter',
    shortTitle: 'Timestamp Converter',
    category: 'developer-utilities',
    categories: ['developer-utilities', 'data-conversion'],
    categoryLabel: 'UTILITY',
    description: 'Convert Unix epoch timestamps (seconds/ms) to UTC and local dates, or convert any date back to epoch time.',
    seoTitle: 'Unix Timestamp Converter – Epoch to UTC & Local Date | RajDevBox',
    seoDescription: 'Convert Unix timestamps in seconds or milliseconds to UTC ISO-8601 and local dates instantaneously.',
    iconName: 'Clock',
    languages: ['JavaScript', 'Python', 'SQL', 'Other'],
    toolType: 'converter',
    inputFormat: 'Unix Epoch / Date',
    outputFormat: 'UTC / Local / Epoch',
    countries: 'all',
    status: 'published',
    dateAdded: '2026-10-09',
    keywords: ['timestamp converter', 'unix epoch', 'epoch to date', 'milliseconds to date'],
    howToUse: ['View the live epoch clock or pause it.', 'Enter a 10-digit (sec) or 13-digit (ms) timestamp.', 'Or pick a calendar date to generate Unix seconds and milliseconds.'],
    examples: [{ title: 'Seconds to UTC', input: '1735689600', output: '2025-01-01T00:00:00.000Z' }],
    overviewHeading: 'Effortless Epoch & Timezone Conversion',
    overviewParagraphs: ['Auto-detects seconds vs milliseconds and shows UTC ISO-8601, RFC 2822, local browser timezone, and relative time together.'],
    specs: [{ feature: 'Precision', details: 'Seconds & Milliseconds' }, { feature: 'Direction', details: 'Bidirectional conversion' }],
    faqs: [{ question: 'Are Unix timestamps timezone-dependent?', answer: 'No, they always measure elapsed time since 1970-01-01T00:00:00Z.' }],
    relatedTools: ['jwt-decoder', 'uuid-generator', 'hash-generator'],
  },
  {
    slug: 'hash-generator',
    name: 'Hash Generator',
    shortTitle: 'Hash Generator',
    category: 'developer-utilities',
    categories: ['developer-utilities', 'programming-tools'],
    categoryLabel: 'SECURITY',
    description: 'Compute cryptographic SHA-256, SHA-384, and SHA-512 digests locally using the native Web Crypto API.',
    seoTitle: 'SHA-256, SHA-384 & SHA-512 Hash Generator | RajDevBox',
    seoDescription: 'Generate cryptographic SHA-256, SHA-384, and SHA-512 hashes offline in your browser via Web Crypto.',
    iconName: 'ShieldCheck',
    languages: ['Text', 'JavaScript', 'Python', 'Other'],
    toolType: 'generator',
    inputFormat: 'Text String',
    outputFormat: 'Hex Digest (SHA-2)',
    countries: 'all',
    status: 'published',
    dateAdded: '2026-10-10',
    popular: true,
    keywords: ['hash generator', 'sha-256', 'sha-384', 'sha-512', 'checksum'],
    howToUse: ['Type or paste text.', 'Copy SHA-256, SHA-384, or SHA-512 digests live.', 'Switch between lowercase and uppercase hex output.'],
    examples: [{ title: 'SHA-256 Digest', input: 'RajDevBox', output: '64-character deterministic hex string' }],
    overviewHeading: 'One-Way SHA-2 Hashing via SubtleCrypto',
    overviewParagraphs: ['Uses hardware-accelerated browser Web Crypto instead of obsolete MD5 or SHA-1 algorithms. Strictly one-way and zero uploads.'],
    specs: [{ feature: 'Algorithms', details: 'SHA-256, SHA-384, SHA-512' }, { feature: 'Engine', details: 'window.crypto.subtle.digest' }],
    faqs: [{ question: 'Can a SHA-256 hash be reversed?', answer: 'No. Cryptographic hashes are strictly one-way.' }],
    relatedTools: ['base64-encoder', 'uuid-generator', 'jwt-decoder'],
  },
  {
    slug: 'color-code-converter',
    name: 'Color Code Converter',
    shortTitle: 'Color Converter',
    category: 'css-tools',
    categories: ['css-tools', 'developer-utilities', 'data-conversion'],
    categoryLabel: 'CSS',
    description: 'Convert between HEX, RGB, and HSL color models with live swatches and WCAG 2.1 contrast ratio badges.',
    seoTitle: 'Color Code Converter Online – HEX, RGB & HSL | RajDevBox',
    seoDescription: 'Convert HEX, RGB, and HSL colors instantaneously with WCAG AA/AAA contrast ratios and CSS snippets.',
    iconName: 'Palette',
    languages: ['CSS', 'HTML'],
    toolType: 'converter',
    inputFormat: 'HEX / RGB / HSL',
    outputFormat: 'Synced Color Models',
    countries: 'all',
    status: 'published',
    dateAdded: '2026-10-11',
    keywords: ['color converter', 'hex to rgb', 'rgb to hsl', 'wcag contrast'],
    howToUse: ['Pick a color or enter HEX, RGB, or HSL.', 'All other formats sync immediately.', 'Review live WCAG contrast scores on white and dark text.'],
    examples: [{ title: 'Developer Blue', input: '#2563EB', output: 'rgb(37, 99, 235) | hsl(221, 83%, 53%)' }],
    overviewHeading: 'Accessible Color Conversion for UI Engineers',
    overviewParagraphs: ['Eliminates manual rounding drift while verifying WCAG 2.1 readability ratios against light and midnight surfaces.'],
    specs: [{ feature: 'Formats', details: 'HEX, RGB, RGBA, HSL, HSLA, CSS Variables' }, { feature: 'Accessibility', details: 'WCAG 2.1 contrast ratios' }],
    faqs: [{ question: 'What is the AA contrast threshold?', answer: '4.5:1 for normal body text and 3:1 for large headings.' }],
    relatedTools: ['css-formatter', 'css-minifier', 'html-formatter'],
  },

  // ======================== 11 NEW INTERNATIONAL UPGRADE TOOLS ========================
  {
    slug: 'xml-formatter',
    name: 'XML Formatter',
    shortTitle: 'XML Formatter',
    category: 'code-formatters',
    categories: ['code-formatters', 'code-validators', 'programming-tools'],
    categoryLabel: 'XML',
    description: 'Format, indent, validate, and minify XML documents, sitemaps, SOAP envelopes, and SVG markup in-browser.',
    seoTitle: 'XML Formatter & Validator Online – Pretty Print XML | RajDevBox',
    seoDescription: 'Beautify, indent, validate, and minify XML files and sitemaps locally in your browser using DOMParser.',
    iconName: 'FileCode2',
    languages: ['XML', 'HTML'],
    toolType: 'formatter',
    inputFormat: 'Raw / Minified XML',
    outputFormat: 'Formatted / Minified XML',
    countries: 'all',
    status: 'published',
    dateAdded: '2026-12-18',
    featured: true,
    latest: true,
    keywords: ['xml formatter', 'xml beautifier', 'xml validator', 'pretty print xml', 'sitemap xml'],
    howToUse: [
      'Paste raw XML, RSS, SOAP, or sitemap markup into the input editor.',
      'Select indentation (2 spaces, 4 spaces, or tabs).',
      'Click Format XML to validate and pretty-print, or Minify XML to strip whitespace and comments.',
      'Copy the clean XML or download it as an .xml file.',
    ],
    examples: [
      {
        title: 'Sitemap URL Entry',
        input: '<urlset><url><loc>https://rajdevbox.online/</loc></url></urlset>',
        output: '<urlset>\n  <url>\n    <loc>https://rajdevbox.online/</loc>\n  </url>\n</urlset>',
      },
    ],
    overviewHeading: 'Accurate XML Parsing & Formatting via DOMParser',
    overviewParagraphs: [
      'Broken closing tags or unescaped ampersands break sitemaps, feeds, and enterprise SOAP APIs immediately. RajDevBox parses your XML with the native browser DOMParser to verify well-formedness before indenting.',
    ],
    specs: [
      { feature: 'Parser', details: 'Native Browser DOMParser (application/xml)' },
      { feature: 'Modes', details: 'Pretty Format & Compact Minify' },
      { feature: 'Export', details: 'Clipboard copy & .xml download' },
    ],
    faqs: [
      { question: 'Does it validate XML syntax automatically?', answer: 'Yes, malformed tags or unclosed elements display the exact parser error before formatting.' },
    ],
    relatedTools: ['json-formatter', 'html-formatter', 'html-entity-encoder-decoder'],
  },
  {
    slug: 'sql-formatter',
    name: 'SQL Formatter',
    shortTitle: 'SQL Formatter',
    category: 'code-formatters',
    categories: ['code-formatters', 'programming-tools'],
    categoryLabel: 'SQL',
    description: 'Beautify SQL queries with structured clause breaks, aligned SELECT columns, and optional keyword uppercasing.',
    seoTitle: 'SQL Formatter Online – Beautify & Indent SQL Queries | RajDevBox',
    seoDescription: 'Format messy SQL queries cleanly in your browser with clause indentation and keyword uppercasing.',
    iconName: 'Database',
    languages: ['SQL'],
    toolType: 'formatter',
    inputFormat: 'Raw SQL Query',
    outputFormat: 'Formatted SQL',
    countries: 'all',
    status: 'published',
    dateAdded: '2026-12-18',
    featured: true,
    latest: true,
    popular: true,
    keywords: ['sql formatter', 'sql beautifier', 'format sql', 'pretty print sql', 'postgres', 'mysql'],
    howToUse: [
      'Paste any single-line or messy SQL query.',
      'Toggle uppercase SQL keywords and choose 2 or 4 space indentation.',
      'Click Format SQL and copy or download the readable query.',
    ],
    examples: [
      {
        title: 'Readable SELECT Query',
        input: 'select id, email, created_at from users where active = true order by created_at desc limit 20;',
        output: 'SELECT\n  id,\n  email,\n  created_at\nFROM users\nWHERE active = true\nORDER BY created_at DESC\nLIMIT 20;',
      },
    ],
    overviewHeading: 'Clean SQL Formatting for Postgres, MySQL & SQLite',
    overviewParagraphs: [
      'Protects quoted string literals and comments while neatly indenting SELECT projections, JOIN clauses, WHERE predicates, GROUP BY, ORDER BY, and LIMIT blocks.',
    ],
    specs: [
      { feature: 'Dialects', details: 'ANSI SQL, PostgreSQL, MySQL, SQLite' },
      { feature: 'Safety', details: 'Preserves string literals & inline comments' },
    ],
    faqs: [
      { question: 'Does it modify string values inside quotes?', answer: 'No. Single- and double-quoted literals are tokenized and restored verbatim.' },
    ],
    relatedTools: ['json-formatter', 'csv-to-json-converter', 'text-diff-checker'],
  },
  {
    slug: 'json-minifier',
    name: 'JSON Minifier',
    shortTitle: 'JSON Minifier',
    category: 'code-minifiers',
    categories: ['code-minifiers', 'json-tools'],
    categoryLabel: 'JSON',
    description: 'Compact pretty-printed JSON into minimal single-line payloads with optional key sorting and byte-savings stats.',
    seoTitle: 'JSON Minifier Online – Compact & Compress JSON | RajDevBox',
    seoDescription: 'Minify JSON payloads to single-line output with instant byte savings and validation.',
    iconName: 'Shrink',
    languages: ['JSON', 'JavaScript'],
    toolType: 'minifier',
    inputFormat: 'Pretty / Formatted JSON',
    outputFormat: 'Compact JSON',
    countries: 'all',
    status: 'published',
    dateAdded: '2026-12-18',
    latest: true,
    keywords: ['json minifier', 'compact json', 'compress json', 'strip whitespace json'],
    howToUse: ['Paste indented JSON.', 'Optionally enable alphabetical key sorting.', 'Click Minify JSON and inspect bytes saved.'],
    examples: [{ title: 'Compact Object', input: '{\n  "id": 1,\n  "ok": true\n}', output: '{"id":1,"ok":true}' }],
    overviewHeading: 'Smaller JSON for APIs & Environment Variables',
    overviewParagraphs: ['Strips insignificant whitespace outside string values while validating syntax so compact JSON is guaranteed valid for .env values, headers, and API bodies.'],
    specs: [{ feature: 'Engine', details: 'Native JSON.parse + JSON.stringify' }, { feature: 'Metrics', details: 'Original vs minified bytes & % saved' }],
    faqs: [{ question: 'Will spaces inside string values be removed?', answer: 'No, only structural whitespace outside quoted strings is stripped.' }],
    relatedTools: ['json-formatter', 'json-validator', 'code-minifier'],
  },
  {
    slug: 'html-entity-encoder-decoder',
    name: 'HTML Entity Encoder / Decoder',
    shortTitle: 'HTML Entity Tool',
    category: 'encoding-decoding',
    categories: ['encoding-decoding', 'html-tools', 'text-utilities'],
    categoryLabel: 'HTML',
    description: 'Encode reserved HTML characters or non-ASCII symbols into entities, and decode named or numeric entities cleanly.',
    seoTitle: 'HTML Entity Encoder & Decoder Online | RajDevBox',
    seoDescription: 'Escape and unescape HTML entities (&lt;, &gt;, &amp;, numeric codes) safely inside your browser.',
    iconName: 'Code',
    languages: ['HTML', 'Text', 'JavaScript'],
    toolType: 'encoder-decoder',
    inputFormat: 'HTML / Entities',
    outputFormat: 'Escaped / Unescaped Text',
    countries: 'all',
    status: 'published',
    dateAdded: '2026-12-18',
    latest: true,
    keywords: ['html entity encoder', 'html entity decoder', 'escape html', 'unescape html'],
    howToUse: [
      'Choose Encode or Decode mode.',
      'In Encode mode, pick Basic (< > & " \') or All Non-ASCII symbols.',
      'Copy or download the escaped or decoded result.',
    ],
    examples: [{ title: 'Escape Script Tag', input: '<script>alert("hi")</script>', output: '&lt;script&gt;alert(&quot;hi&quot;)&lt;/script&gt;' }],
    overviewHeading: 'Safe HTML Escaping Without XSS Risks',
    overviewParagraphs: ['Decodes named, decimal (`&#39;`), and hexadecimal (`&#x27;`) entities using pure lookup tables—never insecure `innerHTML` parsing.'],
    specs: [{ feature: 'Modes', details: 'Basic reserved chars, all non-ASCII, full decode' }, { feature: 'Security', details: 'Zero innerHTML usage' }],
    faqs: [{ question: 'Does it support hex numeric entities like &#x20AC;?', answer: 'Yes, named, decimal, and hex entities are decoded accurately.' }],
    relatedTools: ['html-formatter', 'url-encoder', 'base64-encoder'],
  },
  {
    slug: 'jwt-decoder',
    name: 'JWT Decoder',
    shortTitle: 'JWT Decoder',
    category: 'encoding-decoding',
    categories: ['encoding-decoding', 'developer-utilities', 'javascript-tools', 'code-validators'],
    categoryLabel: 'SECURITY',
    description: 'Decode JSON Web Token headers, payloads, and expiration claims locally with zero network transmission.',
    seoTitle: 'JWT Decoder Online – Inspect Token Header & Payload Safely | RajDevBox',
    seoDescription: 'Decode JWT headers, payloads, and exp/iat/nbf timestamps 100% client-side with zero server uploads.',
    iconName: 'KeyRound',
    languages: ['JSON', 'JavaScript', 'TypeScript', 'Other'],
    toolType: 'encoder-decoder',
    inputFormat: 'JWT Token (Bearer optional)',
    outputFormat: 'Header, Payload & Claims',
    countries: 'all',
    status: 'published',
    dateAdded: '2026-12-18',
    featured: true,
    latest: true,
    popular: true,
    keywords: ['jwt decoder', 'decode jwt', 'json web token', 'jwt exp checker', 'jwt debugger'],
    howToUse: [
      'Paste a JWT token (with or without the "Bearer " prefix).',
      'Inspect formatted Header JSON, Payload JSON, and Signature segment.',
      'Check live status of `exp`, `iat`, and `nbf` timestamps in ISO UTC format.',
    ],
    examples: [
      {
        title: 'Header Inspection',
        input: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
        output: '{\n  "alg": "HS256",\n  "typ": "JWT"\n}',
        note: 'Decoding reads Base64URL claims only and does NOT cryptographically verify the signature.',
      },
    ],
    overviewHeading: 'Inspect Sensitive JWTs Without Sending Them Anywhere',
    overviewParagraphs: [
      'Never paste real session or API tokens into server-backed decoders. RajDevBox decodes Base64URL segments strictly in browser memory and clearly notes that signature verification requires your server secret or public key.',
    ],
    specs: [
      { feature: 'Privacy', details: '100% Local Memory (Zero Network Calls)' },
      { feature: 'Claims', details: 'Automatic exp, iat, nbf ISO-8601 & expiry status' },
      { feature: 'Note', details: 'Does not verify cryptographic signatures' },
    ],
    faqs: [
      { question: 'Does decoding verify that a JWT is authentic?', answer: 'No. Decoding only reads the Base64URL header and payload. Always verify signatures on your backend server.' },
    ],
    relatedTools: ['base64-decoder', 'timestamp-converter', 'json-formatter'],
  },
  {
    slug: 'text-diff-checker',
    name: 'Text Diff Checker',
    shortTitle: 'Diff Checker',
    category: 'text-utilities',
    categories: ['text-utilities', 'programming-tools'],
    categoryLabel: 'TEXT',
    description: 'Compare two snippets of text or code line-by-line with added, removed, and unchanged highlights.',
    seoTitle: 'Text Diff Checker Online – Compare Code & Text | RajDevBox',
    seoDescription: 'Compare two text or code snippets side-by-side with LCS line diff highlighting, ignore whitespace, and ignore case options.',
    iconName: 'GitCompare',
    languages: ['Text', 'JavaScript', 'TypeScript', 'JSON', 'HTML', 'CSS', 'SQL', 'XML', 'Python'],
    toolType: 'tester',
    inputFormat: 'Original + Modified Text',
    outputFormat: 'Line-by-Line Diff',
    countries: 'all',
    status: 'published',
    dateAdded: '2026-12-18',
    latest: true,
    popular: true,
    keywords: ['text diff checker', 'compare text', 'code diff', 'diff tool online'],
    howToUse: ['Paste original text on the left and modified text on the right.', 'Toggle Ignore Whitespace or Ignore Case as needed.', 'Review added (+), removed (-), and unchanged lines with counts.'],
    examples: [{ title: 'Config Diff', input: 'port=3000 vs port=8080', output: '- port=3000\n+ port=8080' }],
    overviewHeading: 'Clean LCS Line Diffing in Your Browser',
    overviewParagraphs: ['Uses a longest common subsequence (LCS) algorithm to highlight genuine insertions and deletions cleanly for JSON configs, logs, Markdown, and source code.'],
    specs: [{ feature: 'Algorithm', details: 'LCS Line Diff' }, { feature: 'Options', details: 'Ignore whitespace, ignore case, swap inputs' }],
    faqs: [{ question: 'Can I compare code files safely?', answer: 'Yes, comparisons run purely in your browser tab.' }],
    relatedTools: ['json-formatter', 'word-character-counter', 'regex-tester'],
  },
  {
    slug: 'csv-to-json-converter',
    name: 'CSV to JSON Converter',
    shortTitle: 'CSV to JSON',
    category: 'data-conversion',
    categories: ['data-conversion', 'json-tools'],
    categoryLabel: 'CONVERTER',
    description: 'Convert CSV or TSV spreadsheets into structured JSON arrays with header mapping and automatic type inference.',
    seoTitle: 'CSV to JSON Converter Online – RFC 4180 Parser | RajDevBox',
    seoDescription: 'Convert CSV/TSV files to JSON arrays locally with quoted-field handling, delimiter selection, and type parsing.',
    iconName: 'FileSpreadsheet',
    languages: ['JSON', 'Text', 'Other'],
    toolType: 'converter',
    inputFormat: 'CSV / TSV',
    outputFormat: 'JSON Array',
    countries: 'all',
    status: 'published',
    dateAdded: '2026-12-18',
    latest: true,
    keywords: ['csv to json', 'tsv to json', 'convert csv', 'csv parser'],
    howToUse: ['Paste CSV/TSV content.', 'Select delimiter (comma, semicolon, tab, pipe), header toggle, and type parsing.', 'Copy or download the resulting JSON file.'],
    examples: [{ title: 'User Rows', input: 'id,name,active\n1,Aarav,true', output: '[\n  {\n    "id": 1,\n    "name": "Aarav",\n    "active": true\n  }\n]' }],
    overviewHeading: 'RFC 4180 Aware CSV Parsing',
    overviewParagraphs: ['Handles quoted fields containing commas, escaped double quotes (`""`), and CRLF/LF line endings properly without splitting inside quotes.'],
    specs: [{ feature: 'Delimiters', details: 'Comma, Semicolon, Tab, Pipe' }, { feature: 'Inference', details: 'Optional numbers, booleans, null' }],
    faqs: [{ question: 'Does it support European semicolon CSV files?', answer: 'Yes, switch the delimiter selector to Semicolon (;).' }],
    relatedTools: ['json-to-csv-converter', 'json-formatter', 'json-validator'],
  },
  {
    slug: 'json-to-csv-converter',
    name: 'JSON to CSV Converter',
    shortTitle: 'JSON to CSV',
    category: 'data-conversion',
    categories: ['data-conversion', 'json-tools'],
    categoryLabel: 'CONVERTER',
    description: 'Convert JSON arrays of objects into spreadsheet-ready CSV or TSV with proper quoting and union headers.',
    seoTitle: 'JSON to CSV Converter Online – Export JSON to Spreadsheet | RajDevBox',
    seoDescription: 'Convert JSON arrays into properly escaped CSV or TSV files locally with header discovery.',
    iconName: 'Table2',
    languages: ['JSON', 'Text', 'Other'],
    toolType: 'converter',
    inputFormat: 'JSON Array / Object',
    outputFormat: 'CSV / TSV',
    countries: 'all',
    status: 'published',
    dateAdded: '2026-12-18',
    latest: true,
    keywords: ['json to csv', 'export json csv', 'json converter', 'json to tsv'],
    howToUse: ['Paste a JSON array of objects (or a single object).', 'Select delimiter and header row option.', 'Copy CSV output or download as .csv.'],
    examples: [{ title: 'Array to Table', input: '[{"id":1,"city":"Tokyo"},{"id":2,"city":"London"}]', output: 'id,city\n1,Tokyo\n2,London' }],
    overviewHeading: 'Handles Sparse Objects & Nested Values Cleanly',
    overviewParagraphs: ['Discovers the full union of keys across every object row, serializes nested objects safely, and escapes commas, quotes, and newlines per RFC 4180.'],
    specs: [{ feature: 'Delimiters', details: 'Comma, Semicolon, Tab, Pipe' }, { feature: 'Export', details: 'Clipboard copy & .csv download' }],
    faqs: [{ question: 'What if different objects have slightly different keys?', answer: 'Headers are built from the union of all keys across rows, leaving missing cells blank.' }],
    relatedTools: ['csv-to-json-converter', 'json-formatter', 'json-minifier'],
  },
  {
    slug: 'word-character-counter',
    name: 'Word & Character Counter',
    shortTitle: 'Word Counter',
    category: 'text-utilities',
    categories: ['text-utilities', 'developer-utilities'],
    categoryLabel: 'TEXT',
    description: 'Count words, characters (with/without spaces), lines, sentences, paragraphs, UTF-8 bytes, and reading time.',
    seoTitle: 'Word & Character Counter Online – UTF-8 Byte Counter | RajDevBox',
    seoDescription: 'Count words, characters, lines, sentences, paragraphs, and exact UTF-8 byte lengths live in your browser.',
    iconName: 'AlignLeft',
    languages: ['Text'],
    toolType: 'tester',
    inputFormat: 'Plain Text / Code',
    outputFormat: 'Live Text Metrics',
    countries: 'all',
    status: 'published',
    dateAdded: '2026-12-18',
    latest: true,
    keywords: ['word counter', 'character counter', 'byte counter', 'line counter', 'utf8 length'],
    howToUse: ['Type or paste any text, prompt, meta description, or snippet.', 'Read live counts for words, characters, UTF-8 bytes, lines, and estimated reading time.'],
    examples: [{ title: 'UTF-8 Bytes vs Chars', input: 'Hello 🌍', output: '8 UTF-16 code units, 10 UTF-8 bytes' }],
    overviewHeading: 'Accurate UTF-8 Byte Metrics for Developers',
    overviewParagraphs: ['Shows exact UTF-8 byte length alongside character counts—critical when validating database column sizes, SMS segments, meta descriptions, and API payload limits.'],
    specs: [{ feature: 'Metrics', details: 'Chars, chars (no spaces), words, lines, sentences, paragraphs, UTF-8 bytes, read time' }],
    faqs: [{ question: 'Why can UTF-8 bytes exceed character count?', answer: 'Accented letters, CJK characters, and emoji require 2–4 bytes in UTF-8.' }],
    relatedTools: ['case-converter', 'text-diff-checker', 'lorem-ipsum-generator'],
  },
  {
    slug: 'case-converter',
    name: 'Case Converter',
    shortTitle: 'Case Converter',
    category: 'text-utilities',
    categories: ['text-utilities', 'programming-tools'],
    categoryLabel: 'TEXT',
    description: 'Convert text and variable names across UPPERCASE, lowercase, Title, camelCase, PascalCase, snake_case, kebab-case, and CONSTANT_CASE.',
    seoTitle: 'Case Converter Online – camelCase, snake_case, kebab-case | RajDevBox',
    seoDescription: 'Convert strings and code identifiers between camelCase, PascalCase, snake_case, kebab-case, CONSTANT_CASE, and Title Case.',
    iconName: 'Type',
    languages: ['Text', 'JavaScript', 'TypeScript', 'Python', 'CSS'],
    toolType: 'converter',
    inputFormat: 'Text / Identifiers',
    outputFormat: 'Converted Case',
    countries: 'all',
    status: 'published',
    dateAdded: '2026-12-18',
    latest: true,
    keywords: ['case converter', 'camelcase', 'snake_case', 'kebab-case', 'pascalcase', 'uppercase'],
    howToUse: ['Enter words, headings, or multiline variable names.', 'Click any case style button to convert instantly.', 'Copy the transformed text with one click.'],
    examples: [{ title: 'Identifier Conversion', input: 'user profile settings', output: 'camelCase: userProfileSettings | snake_case: user_profile_settings' }],
    overviewHeading: 'Built for Code Identifiers & Copywriting',
    overviewParagraphs: ['Handles existing camelCase, PascalCase, underscores, hyphens, and spaces cleanly line-by-line so refactoring API fields and CSS classes takes seconds.'],
    specs: [{ feature: 'Styles', details: 'UPPER, lower, Title, Sentence, camel, Pascal, snake, kebab, CONSTANT' }],
    faqs: [{ question: 'Does it preserve multiline lists of variable names?', answer: 'Yes, each line is converted independently.' }],
    relatedTools: ['word-character-counter', 'text-diff-checker', 'regex-tester'],
  },
  {
    slug: 'lorem-ipsum-generator',
    name: 'Lorem Ipsum Generator',
    shortTitle: 'Lorem Ipsum',
    category: 'text-utilities',
    categories: ['text-utilities', 'developer-utilities', 'html-tools'],
    categoryLabel: 'GENERATOR',
    description: 'Generate clean placeholder paragraphs, sentences, or words instantly for UI mockups, wireframes, and layout tests.',
    seoTitle: 'Lorem Ipsum Generator Online – Placeholder Text | RajDevBox',
    seoDescription: 'Generate custom counts of Lorem Ipsum paragraphs, sentences, or words for frontend layouts and prototypes.',
    iconName: 'Pilcrow',
    languages: ['Text', 'HTML', 'CSS'],
    toolType: 'generator',
    inputFormat: 'Unit & Count',
    outputFormat: 'Placeholder Copy',
    countries: 'all',
    status: 'published',
    dateAdded: '2026-12-18',
    latest: true,
    keywords: ['lorem ipsum', 'placeholder text', 'dummy text generator', 'mockup copy'],
    howToUse: ['Select Paragraphs, Sentences, or Words.', 'Choose quantity (1–50).', 'Toggle classic "Lorem ipsum..." opening and copy or download.'],
    examples: [{ title: 'Single Sentence', input: '1 sentence, classic start', output: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.' }],
    overviewHeading: 'Clean Placeholder Copy Without Distraction',
    overviewParagraphs: ['Deterministic, fast, and lightweight placeholder text tailored for responsive grid testing, typography checks, and CMS prototyping.'],
    specs: [{ feature: 'Units', details: 'Paragraphs, Sentences, Words (1–50)' }, { feature: 'Export', details: 'Copy & .txt download' }],
    faqs: [{ question: 'Can I disable starting with "Lorem ipsum"?', answer: 'Yes, toggle off the classic opening checkbox anytime.' }],
    relatedTools: ['word-character-counter', 'case-converter', 'uuid-generator'],
  },
];

export const PUBLISHED_TOOLS: ToolDefinition[] = TOOLS.filter((t) => t.status === 'published');

export function getPublishedTools(): ToolDefinition[] {
  return PUBLISHED_TOOLS;
}

export function getToolBySlug(slug: string): ToolDefinition | undefined {
  return PUBLISHED_TOOLS.find((t) => t.slug === slug);
}

export function getCategoryBySlug(slug: string): ToolCategory | undefined {
  return TOOL_CATEGORIES.find((c) => c.slug === slug);
}

export function getToolsByCategory(slug: ToolCategorySlug): ToolDefinition[] {
  return PUBLISHED_TOOLS.filter((t) => t.category === slug || t.categories.includes(slug));
}

export function getToolsByCountry(countrySlug: CountrySlug | 'all' | null): ToolDefinition[] {
  if (!countrySlug || countrySlug === 'all') return PUBLISHED_TOOLS;
  return PUBLISHED_TOOLS.filter((t) => t.countries === 'all' || t.countries.includes(countrySlug));
}

export type ToolSortOption = 'relevant' | 'recent' | 'alpha';

export interface ToolFilterParams {
  query?: string;
  country?: CountrySlug | 'all';
  category?: ToolCategorySlug | 'all';
  language?: string | 'all';
  toolType?: ToolType | 'all';
  sort?: ToolSortOption;
}

export function filterTools(params: ToolFilterParams): ToolDefinition[] {
  const {
    query = '',
    country = 'all',
    category = 'all',
    language = 'all',
    toolType = 'all',
    sort = 'relevant',
  } = params;

  const q = query.trim().toLowerCase();

  let list = PUBLISHED_TOOLS.filter((tool) => {
    if (country !== 'all' && tool.countries !== 'all' && !tool.countries.includes(country)) {
      return false;
    }
    if (category !== 'all' && tool.category !== category && !tool.categories.includes(category)) {
      return false;
    }
    if (
      language !== 'all' &&
      !tool.languages.some((l) => l.toLowerCase() === language.toLowerCase())
    ) {
      return false;
    }
    if (toolType !== 'all' && tool.toolType !== toolType) {
      return false;
    }
    if (!q) return true;

    const haystack = [
      tool.name,
      tool.shortTitle,
      tool.description,
      tool.categoryLabel,
      tool.category,
      ...tool.categories,
      ...tool.languages,
      tool.toolType,
      tool.inputFormat,
      tool.outputFormat,
      ...tool.keywords,
      tool.countries === 'all' ? 'all countries india usa uk canada australia germany france uae singapore japan' : tool.countries.join(' '),
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(q);
  });

  if (sort === 'alpha') {
    list = [...list].sort((a, b) => a.name.localeCompare(b.name));
  } else if (sort === 'recent') {
    list = [...list].sort((a, b) => b.dateAdded.localeCompare(a.dateAdded) || a.name.localeCompare(b.name));
  } else if (q) {
    list = [...list].sort((a, b) => {
      const aName = a.name.toLowerCase().includes(q) ? 1 : 0;
      const bName = b.name.toLowerCase().includes(q) ? 1 : 0;
      if (aName !== bName) return bName - aName;
      const aStart = a.name.toLowerCase().startsWith(q) ? 1 : 0;
      const bStart = b.name.toLowerCase().startsWith(q) ? 1 : 0;
      if (aStart !== bStart) return bStart - aStart;
      return (b.popular ? 1 : 0) - (a.popular ? 1 : 0);
    });
  } else {
    list = [...list].sort((a, b) => {
      const scoreA = (a.featured ? 2 : 0) + (a.popular ? 1 : 0);
      const scoreB = (b.featured ? 2 : 0) + (b.popular ? 1 : 0);
      if (scoreA !== scoreB) return scoreB - scoreA;
      return a.name.localeCompare(b.name);
    });
  }

  return list;
}
