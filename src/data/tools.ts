export type ToolCategorySlug =
  | 'code-formatters'
  | 'code-validators'
  | 'code-minifiers'
  | 'encoding-decoding'
  | 'developer-utilities'
  | 'testing-tools'
  | 'color-design-utilities';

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
  categoryLabel: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  iconName:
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
    | 'Palette';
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
  relatedArticles: string[];
}

export const TOOL_CATEGORIES: ToolCategory[] = [
  {
    slug: 'code-formatters',
    name: 'Code Formatters',
    shortLabel: 'FORMATTER',
    description:
      'Beautify and indent JSON, HTML, CSS, and JavaScript locally with clean spacing and consistent syntax.',
    seoTitle: 'Code Formatters Online – JSON, HTML, CSS & JavaScript | RajDevBox',
    seoDescription:
      'Format and beautify JSON, HTML, CSS, and JavaScript code instantly in your browser with customizable indentation on RajDevBox.',
  },
  {
    slug: 'code-validators',
    name: 'Code Validators',
    shortLabel: 'VALIDATOR',
    description:
      'Verify structured data syntax and locate exact parsing error positions before deploying code.',
    seoTitle: 'Code Validators Online – JSON Syntax Checker | RajDevBox',
    seoDescription:
      'Validate JSON payloads online with real error line detection, structural inspection, and zero server uploads on RajDevBox.',
  },
  {
    slug: 'code-minifiers',
    name: 'Code Minifiers',
    shortLabel: 'MINIFIER',
    description:
      'Compress HTML, CSS, JavaScript, and multi-format assets to reduce bundle payload sizes safely.',
    seoTitle: 'Code Minifiers Online – HTML, CSS & JavaScript Compression | RajDevBox',
    seoDescription:
      'Minify HTML, CSS, JavaScript, and JSON locally in your browser with real before-and-after byte savings on RajDevBox.',
  },
  {
    slug: 'encoding-decoding',
    name: 'Encoding & Decoding',
    shortLabel: 'ENCODING',
    description:
      'Convert strings between UTF-8 text, Base64, and percent-encoded URL components reliably.',
    seoTitle: 'Encoding & Decoding Tools – Base64 & URL Utilities | RajDevBox',
    seoDescription:
      'Encode and decode Base64 and URL strings accurately with full UTF-8 support directly in your browser on RajDevBox.',
  },
  {
    slug: 'developer-utilities',
    name: 'Developer Utilities',
    shortLabel: 'UTILITY',
    description:
      'Generate cryptographically strong UUID v4 IDs, convert Unix timestamps, and compute Web Crypto SHA hashes.',
    seoTitle: 'Developer Utilities Online – UUID, Timestamps & SHA Hashes | RajDevBox',
    seoDescription:
      'Essential client-side developer utilities for UUID v4 generation, Unix timestamp conversion, and SHA-256/384/512 hashing on RajDevBox.',
  },
  {
    slug: 'testing-tools',
    name: 'Testing Tools',
    shortLabel: 'TESTING',
    description:
      'Test regular expressions live against sample inputs with inline match highlighting and capture group inspection.',
    seoTitle: 'Developer Testing Tools – Online Regex Tester | RajDevBox',
    seoDescription:
      'Test JavaScript regular expressions interactively with highlighted matches, capture group tables, and syntax error explanations.',
  },
  {
    slug: 'color-design-utilities',
    name: 'Color & Design Utilities',
    shortLabel: 'COLOR',
    description:
      'Convert seamlessly between HEX, RGB, and HSL color formats with live swatches and WCAG contrast checks.',
    seoTitle: 'Color & Design Utilities – HEX, RGB & HSL Converter | RajDevBox',
    seoDescription:
      'Convert HEX, RGB, and HSL color codes with live preview swatches, CSS variables, and contrast readability checks on RajDevBox.',
  },
];

export const TOOLS: ToolDefinition[] = [
  {
    slug: 'json-formatter',
    name: 'JSON Formatter',
    shortTitle: 'JSON Formatter',
    category: 'code-formatters',
    categoryLabel: 'FORMATTER',
    description:
      'Format, indent, and pretty-print raw or minified JSON data directly in your browser with copy and download.',
    seoTitle: 'JSON Formatter Online – Pretty Print & Beautify JSON | RajDevBox',
    seoDescription:
      'Format and pretty-print JSON online with customizable 2-space, 4-space, or tab indentation. Fast, free, 100% browser-based JSON formatter.',
    iconName: 'Braces',
    featured: true,
    popular: true,
    keywords: ['json', 'format', 'beautify', 'pretty print', 'indent', 'json viewer'],
    howToUse: [
      'Paste raw, API-returned, or minified JSON into the input editor.',
      'Choose your indentation style (2 spaces, 4 spaces, or tabs) and optional alphabetical key sorting.',
      'Click Format JSON to pretty-print immediately or Compact JSON to strip extra whitespace.',
      'Copy the formatted JSON to your clipboard or download it as a .json file.',
    ],
    examples: [
      {
        title: 'API User Response',
        input: '{"id":104,"user":{"name":"Aarav","roles":["admin","editor"]},"active":true}',
        output: `{\n  "id": 104,\n  "user": {\n    "name": "Aarav",\n    "roles": [\n      "admin",\n      "editor"\n    ]\n  },\n  "active": true\n}`,
        note: 'Formatted with 2-space indentation for readable code reviews and debugging.',
      },
    ],
    overviewHeading: 'Why Format JSON Locally in Your Browser?',
    overviewParagraphs: [
      'APIs, log aggregators, and build pipelines frequently emit compact single-line JSON to conserve network bandwidth. While compact JSON is efficient on the wire, inspecting nested arrays, configuration flags, or webhook payloads without indentation slows down debugging.',
      'RajDevBox parses and formats your JSON using native ECMAScript JSON parsing right inside your browser tab. Sensitive tokens, staging configs, or customer schemas never leave your device, making it safe for everyday engineering work.',
    ],
    specs: [
      { feature: 'Execution Environment', details: '100% Client-Side Browser (Zero Uploads)' },
      { feature: 'Indentation Modes', details: '2 Spaces, 4 Spaces, Tab, or Compact (0 Spaces)' },
      { feature: 'Key Ordering', details: 'Optional recursive alphabetical key sorting' },
      { feature: 'Export Format', details: 'Clipboard Copy & Download (.json)' },
    ],
    faqs: [
      {
        question: 'Does the JSON Formatter upload my JSON to a server?',
        answer:
          'No. All JSON parsing and formatting happens strictly inside your browser memory using JavaScript. No network request is made with your code.',
      },
      {
        question: 'What happens if my JSON has a syntax error?',
        answer:
          'The formatter detects invalid JSON syntax and displays the exact parser error message along with line and column hints so you can correct it quickly.',
      },
      {
        question: 'Can I sort JSON object keys alphabetically?',
        answer:
          'Yes. Enable the Sort Keys toggle to recursively alphabetize object properties, which is especially useful when comparing two configuration files.',
      },
    ],
    relatedTools: ['json-validator', 'code-minifier', 'javascript-formatter'],
    relatedArticles: [
      'what-is-json-and-how-to-format-json',
      'json-formatter-vs-json-validator',
      'common-json-errors-and-how-to-fix-them',
    ],
  },
  {
    slug: 'json-validator',
    name: 'JSON Validator',
    shortTitle: 'JSON Validator',
    category: 'code-validators',
    categoryLabel: 'VALIDATOR',
    description:
      'Validate JSON syntax against RFC 8259, pinpoint exact parsing errors, and inspect data structure metrics.',
    seoTitle: 'JSON Validator Online – Check & Fix JSON Syntax Errors | RajDevBox',
    seoDescription:
      'Validate JSON syntax online with exact error line and column detection, snippet pointers, and structure summaries. 100% private client-side validator.',
    iconName: 'CheckCircle2',
    featured: true,
    popular: true,
    keywords: ['json validator', 'lint json', 'validate json', 'json error checker', 'rfc 8259'],
    howToUse: [
      'Paste or type your JSON payload into the validation editor.',
      'Click Validate JSON to run strict RFC 8259 syntax checks.',
      'Review the pass/fail banner, exact error line and column indicator, and highlighted code context if an error exists.',
      'For valid JSON, review root type, total keys, array counts, and maximum nesting depth.',
    ],
    examples: [
      {
        title: 'Catching a Trailing Comma Error',
        input: '{\n  "service": "billing",\n  "port": 8080,\n}',
        output: 'Invalid JSON: Trailing comma before closing brace on Line 4, Column 1.',
        note: 'Standard JSON (RFC 8259) forbids trailing commas and single-quoted strings.',
      },
    ],
    overviewHeading: 'Accurate JSON Syntax Verification & Structure Inspection',
    overviewParagraphs: [
      'A single trailing comma, unescaped newline inside a string, or single quote can break a deployment manifest or API integration. Unlike JavaScript object literals, JSON follows strict grammar rules defined by RFC 8259.',
      'The RajDevBox JSON Validator runs strict parsing locally, computes line and column coordinates when the browser engine reports a byte offset or token error, and renders a pinpoint preview line so you immediately see which character broke parsing.',
    ],
    specs: [
      { feature: 'Specification', details: 'Strict RFC 8259 JSON Grammar' },
      { feature: 'Diagnostics', details: 'Exact error message, line/column position, and offending line pointer' },
      { feature: 'Structure Telemetry', details: 'Root type, total keys, nesting depth, and byte size' },
      { feature: 'Privacy Guarantee', details: 'Runs entirely offline in browser memory' },
    ],
    faqs: [
      {
        question: 'Why are comments and trailing commas rejected by the JSON Validator?',
        answer:
          'Standard JSON defined by RFC 8259 does not permit // or /* */ comments, single quotes, or trailing commas. Removing them guarantees compatibility across all parsers and languages.',
      },
      {
        question: 'How is the error line and column calculated?',
        answer:
          'When JSON.parse throws a SyntaxError, RajDevBox extracts the character offset or line/column reported by your browser JS engine and maps it back to the exact line in your input.',
      },
    ],
    relatedTools: ['json-formatter', 'javascript-formatter', 'base64-decoder'],
    relatedArticles: [
      'how-to-validate-json-online',
      'json-formatter-vs-json-validator',
      'common-json-errors-and-how-to-fix-them',
    ],
  },
  {
    slug: 'html-formatter',
    name: 'HTML Formatter',
    shortTitle: 'HTML Formatter',
    category: 'code-formatters',
    categoryLabel: 'FORMATTER',
    description:
      'Format messy or minified HTML markup using Prettier with clean tag nesting, attributes, and indentation.',
    seoTitle: 'HTML Formatter Online – Beautify & Indent HTML Code | RajDevBox',
    seoDescription:
      'Beautify and format HTML markup online using Prettier directly in your browser. Choose indentation width, copy output, or download clean HTML.',
    iconName: 'FileCode',
    featured: true,
    popular: false,
    keywords: ['html formatter', 'beautify html', 'pretty html', 'indent html', 'prettier html'],
    howToUse: [
      'Paste raw or minified HTML markup into the input editor.',
      'Select your preferred indentation (2 spaces, 4 spaces, or tabs) and print line width.',
      'Click Format HTML to reformat tags, attributes, and inline scripts/styles via Prettier.',
      'Copy the formatted output or download it as an .html file.',
    ],
    examples: [
      {
        title: 'Cleaning Minified Page Markup',
        input: '<section class="hero"><h1>RajDevBox</h1><p>Fast browser utilities.</p></section>',
        output: `<section class="hero">\n  <h1>RajDevBox</h1>\n  <p>Fast browser utilities.</p>\n</section>`,
      },
    ],
    overviewHeading: 'Consistent HTML Markup Powered by Prettier',
    overviewParagraphs: [
      'When inspecting email templates, CMS exports, or production page source, HTML is often collapsed onto a single unreadable line or mixed with inconsistent tabs and spaces.',
      'RajDevBox bundles Prettier’s standalone HTML parser directly in the browser, ensuring predictable whitespace sensitivity around inline elements, clean attribute wrapping, and properly indented nested DOM trees.',
    ],
    specs: [
      { feature: 'Formatting Engine', details: 'Prettier Standalone + HTML Parser Plugin' },
      { feature: 'Indentation Options', details: '2 Spaces, 4 Spaces, or Tab' },
      { feature: 'Line Wrapping', details: 'Configurable print width (80, 100, or 120 chars)' },
      { feature: 'Export Format', details: 'One-click Copy & Download (.html)' },
    ],
    faqs: [
      {
        question: 'Does the HTML Formatter modify my tag structure?',
        answer:
          'Prettier preserves your semantic HTML elements and content while normalizing indentation, attribute quoting, and line breaks cleanly.',
      },
      {
        question: 'What if my HTML contains unclosed tags?',
        answer:
          'If HTML contains broken syntax that Prettier cannot parse cleanly, the tool displays the exact parser error with line location so you can fix the markup.',
      },
    ],
    relatedTools: ['html-minifier', 'css-formatter', 'javascript-formatter'],
    relatedArticles: [
      'html-formatting-best-practices',
      'how-to-minify-html',
      'frontend-development-utilities',
    ],
  },
  {
    slug: 'css-formatter',
    name: 'CSS Formatter',
    shortTitle: 'CSS Formatter',
    category: 'code-formatters',
    categoryLabel: 'FORMATTER',
    description:
      'Beautify and organize compressed CSS stylesheets with clean selectors, properties, and indentation control.',
    seoTitle: 'CSS Formatter Online – Beautify & Format CSS Stylesheets | RajDevBox',
    seoDescription:
      'Format and beautify minified or messy CSS code online using Prettier in your browser. Customize indentation and copy clean stylesheets.',
    iconName: 'Paintbrush',
    featured: false,
    popular: false,
    keywords: ['css formatter', 'css beautifier', 'format css', 'unminify css', 'postcss'],
    howToUse: [
      'Paste compressed or unformatted CSS rules into the input panel.',
      'Select your indentation width (2 spaces, 4 spaces, or tabs).',
      'Click Format CSS to parse and beautify selectors, media queries, and declarations.',
      'Copy the formatted stylesheet or download it as a .css file.',
    ],
    examples: [
      {
        title: 'Expanding Minified CSS Rules',
        input: '.btn{display:inline-flex;padding:.75rem 1.5rem;background:#7c3aed;color:#fff;border-radius:12px}',
        output: `.btn {\n  display: inline-flex;\n  padding: 0.75rem 1.5rem;\n  background: #7c3aed;\n  color: #fff;\n  border-radius: 12px;\n}`,
      },
    ],
    overviewHeading: 'Readable Stylesheets Without Manual Spacing',
    overviewParagraphs: [
      'Debugging production CSS bundles or legacy theme files is tedious when every rule sits on one line. Using Prettier’s PostCSS parser in the browser, the RajDevBox CSS Formatter expands minified rules, aligns nested @media and @supports blocks, and standardizes property spacing.',
      'Because formatting executes locally, proprietary design tokens and internal application stylesheets remain completely private.',
    ],
    specs: [
      { feature: 'Formatting Engine', details: 'Prettier Standalone + PostCSS Parser Plugin' },
      { feature: 'Supports Modern CSS', details: 'Grid, Flexbox, CSS Variables, @media, @layer, nesting' },
      { feature: 'Indentation Control', details: '2 Spaces, 4 Spaces, or Tab' },
      { feature: 'Export Format', details: 'Clipboard Copy & Download (.css)' },
    ],
    faqs: [
      {
        question: 'Can the CSS Formatter unminify production .min.css files?',
        answer:
          'Yes. Paste any minified CSS bundle and Prettier expands every rule, selector, and media query into neatly indented lines.',
      },
      {
        question: 'Does it support CSS custom properties and @media queries?',
        answer:
          'Yes. Modern CSS syntax including --custom-properties, calc(), clamp(), @layer, and responsive @media blocks are fully supported.',
      },
    ],
    relatedTools: ['css-minifier', 'html-formatter', 'color-code-converter'],
    relatedArticles: [
      'how-to-format-css',
      'how-to-minify-css',
      'how-to-reduce-css-and-javascript-file-size',
    ],
  },
  {
    slug: 'javascript-formatter',
    name: 'JavaScript Formatter',
    shortTitle: 'JavaScript Formatter',
    category: 'code-formatters',
    categoryLabel: 'FORMATTER',
    description:
      'Format modern ES2022+ JavaScript code using Prettier with semicolon, quote, and indentation controls.',
    seoTitle: 'JavaScript Formatter Online – Prettier JS Code Beautifier | RajDevBox',
    seoDescription:
      'Beautify and format JavaScript code online with Prettier. Configure spaces, tabs, quotes, and semicolons directly in your browser.',
    iconName: 'FileJson',
    featured: true,
    popular: true,
    keywords: ['javascript formatter', 'js beautifier', 'prettier js', 'format javascript', 'unminify js'],
    howToUse: [
      'Paste JavaScript or ES module code into the editor.',
      'Configure indentation (2 spaces, 4 spaces, tab), semicolons, and single vs. double quotes.',
      'Click Format JavaScript to format with Prettier’s Babel AST parser.',
      'Copy the clean JavaScript output or download it as a .js file.',
    ],
    examples: [
      {
        title: 'Beautifying Compact Arrow Functions',
        input: 'const sum=(arr)=>arr.reduce((a,b)=>a+b,0);export default sum;',
        output: `const sum = (arr) => arr.reduce((a, b) => a + b, 0);\nexport default sum;`,
      },
    ],
    overviewHeading: 'AST-Powered JavaScript Formatting with Prettier',
    overviewParagraphs: [
      'Consistent JavaScript formatting eliminates style friction during code reviews and makes minified scripts readable again. Unlike regex-based formatters that break template literals or regex tokens, RajDevBox uses Prettier’s real Babel + ESTree parser in your browser.',
      'It cleanly formats async/await functions, destructuring, optional chaining, ES modules, and JSX snippets while reporting genuine syntax errors with line numbers when code is malformed.',
    ],
    specs: [
      { feature: 'Formatting Engine', details: 'Prettier Standalone + Babel & ESTree Plugins' },
      { feature: 'Style Controls', details: 'Indent width, Semicolons toggle, Single quotes toggle' },
      { feature: 'Syntax Coverage', details: 'ES6–ES2024, async/await, ESM imports, JSX' },
      { feature: 'Export Format', details: 'Clipboard Copy & Download (.js)' },
    ],
    faqs: [
      {
        question: 'Does this tool execute my JavaScript code?',
        answer:
          'No. Prettier strictly parses your source code into an Abstract Syntax Tree (AST) and prints formatted text without ever running or evaluating the script.',
      },
      {
        question: 'Can it format JSX or modern ES module syntax?',
        answer:
          'Yes. Because it uses Prettier’s Babel parser, modern JavaScript features including import/export, optional chaining, nullish coalescing, and JSX are supported.',
      },
    ],
    relatedTools: ['javascript-minifier', 'json-formatter', 'code-minifier'],
    relatedArticles: [
      'javascript-formatting-guide',
      'javascript-minification-explained',
      'developer-productivity-tips-and-tools',
    ],
  },
  {
    slug: 'code-minifier',
    name: 'Code Minifier',
    shortTitle: 'Code Minifier',
    category: 'code-minifiers',
    categoryLabel: 'MINIFIER',
    description:
      'Minify JavaScript, CSS, HTML, or JSON in one workspace with exact before/after byte size and savings.',
    seoTitle: 'Code Minifier Online – Minify JS, CSS, HTML & JSON | RajDevBox',
    seoDescription:
      'Minify JavaScript, CSS, HTML, and JSON online in one fast tool. View real original bytes, minified bytes, and exact size reduction percentage.',
    iconName: 'Minimize2',
    featured: true,
    popular: true,
    keywords: ['code minifier', 'minify code', 'compress js css html', 'size reduction'],
    howToUse: [
      'Choose your source language: JavaScript, CSS, HTML, or JSON.',
      'Paste your unminified source code into the editor.',
      'Click Minify Code to compress using Terser (JS), safe tokenizers (HTML/CSS), or compact JSON serialization.',
      'Inspect original bytes, minified bytes, and percentage saved, then copy or download the output.',
    ],
    examples: [
      {
        title: 'Multi-Format Byte Compression',
        input: 'function greet(name) {\n  const message = "Hello, " + name;\n  return message;\n}',
        output: 'function greet(n){return"Hello, "+n}',
        note: 'Terser removes whitespace, folds local variables, and shrinks payload size.',
      },
    ],
    overviewHeading: 'All-in-One Client-Side Code Minification',
    overviewParagraphs: [
      'Smaller text payloads transfer faster over mobile networks and parse quicker in browsers, directly improving Core Web Vitals such as First Contentful Paint (FCP) and Largest Contentful Paint (LCP).',
      'The RajDevBox Code Minifier unifies JavaScript (powered by Terser), CSS, HTML, and JSON minification into one streamlined interface and computes exact UTF-8 byte counts before and after compression.',
    ],
    specs: [
      { feature: 'Supported Languages', details: 'JavaScript (Terser), CSS, HTML, JSON' },
      { feature: 'Size Metrics', details: 'Exact UTF-8 original bytes, minified bytes, bytes saved, % reduction' },
      { feature: 'Safety', details: 'Preserves valid syntax, string literals, and <pre>/<code> blocks' },
      { feature: 'Export Format', details: 'Clipboard Copy & language-matched file download' },
    ],
    faqs: [
      {
        question: 'How is the size reduction percentage calculated?',
        answer:
          'RajDevBox measures exact UTF-8 byte lengths using TextEncoder on both the input and minified output, then calculates ((original - minified) / original) × 100.',
      },
      {
        question: 'Should I keep my unminified source files?',
        answer:
          'Always keep your readable source code in version control and only serve minified bundles in production builds.',
      },
    ],
    relatedTools: ['javascript-minifier', 'css-minifier', 'html-minifier'],
    relatedArticles: [
      'what-is-code-minification',
      'how-to-optimize-website-code',
      'how-to-reduce-css-and-javascript-file-size',
    ],
  },
  {
    slug: 'html-minifier',
    name: 'HTML Minifier',
    shortTitle: 'HTML Minifier',
    category: 'code-minifiers',
    categoryLabel: 'MINIFIER',
    description:
      'Compress HTML markup by collapsing safe whitespace and comments while preserving valid DOM structure.',
    seoTitle: 'HTML Minifier Online – Compress HTML Safely | RajDevBox',
    seoDescription:
      'Minify HTML online while preserving <pre>, <code>, <textarea>, and inline scripts. View exact before-and-after byte savings instantly.',
    iconName: 'Code2',
    featured: false,
    popular: false,
    keywords: ['html minifier', 'compress html', 'minify html online', 'reduce html size'],
    howToUse: [
      'Paste your HTML document or template snippet into the input editor.',
      'Toggle options for stripping HTML comments and collapsing inter-tag whitespace.',
      'Click Minify HTML to generate valid compressed markup.',
      'Review original vs. minified byte counts, then copy or download your .min.html file.',
    ],
    examples: [
      {
        title: 'Stripping Comments & Redundant Whitespace',
        input: '<!-- Hero Card -->\n<div class="card">\n  <h2>Title</h2>\n  <p>Clean   text</p>\n</div>',
        output: '<div class="card"><h2>Title</h2><p>Clean text</p></div>',
      },
    ],
    overviewHeading: 'Safe HTML Compression Without Breaking Preformatted Blocks',
    overviewParagraphs: [
      'Naive regex replacements can corrupt HTML by collapsing whitespace inside <pre>, <code>, <textarea>, <script>, or <style> tags. The RajDevBox HTML Minifier isolates protected blocks before compressing surrounding markup.',
      'It removes unnecessary HTML comments, trims redundant indentation between tags, and reports exact UTF-8 byte reductions right in your browser.',
    ],
    specs: [
      { feature: 'Protected Tags', details: 'Preserves <pre>, <code>, <textarea>, <script>, <style>' },
      { feature: 'Configurable Options', details: 'Remove HTML comments, collapse inter-tag whitespace' },
      { feature: 'Byte Telemetry', details: 'Original bytes, minified bytes, savings percentage' },
      { feature: 'Privacy', details: '100% browser-local execution' },
    ],
    faqs: [
      {
        question: 'Will HTML minification break my <pre> or <code> snippets?',
        answer:
          'No. The minifier extracts <pre>, <code>, <textarea>, <script>, and <style> blocks prior to whitespace compression and restores them verbatim.',
      },
      {
        question: 'Does minifying HTML still matter if my server uses Gzip or Brotli?',
        answer:
          'Yes. Minification and HTTP compression work together—removing comments and redundant spacing reduces both compressed transfer size and HTML parser work.',
      },
    ],
    relatedTools: ['html-formatter', 'css-minifier', 'code-minifier'],
    relatedArticles: [
      'how-to-minify-html',
      'html-formatting-best-practices',
      'how-to-optimize-website-code',
    ],
  },
  {
    slug: 'css-minifier',
    name: 'CSS Minifier',
    shortTitle: 'CSS Minifier',
    category: 'code-minifiers',
    categoryLabel: 'MINIFIER',
    description:
      'Minify CSS stylesheets by safely removing comments, redundant spaces, and trailing semicolons.',
    seoTitle: 'CSS Minifier Online – Compress CSS Files Fast | RajDevBox',
    seoDescription:
      'Minify CSS online safely in your browser. Strip comments and redundant whitespace while preserving strings, calc() spaces, and media queries.',
    iconName: 'Sparkles',
    featured: false,
    popular: false,
    keywords: ['css minifier', 'compress css', 'minify stylesheet', 'css optimizer'],
    howToUse: [
      'Paste your CSS stylesheet into the input editor.',
      'Click Minify CSS to remove /* comments */, newlines, and unnecessary delimiters safely.',
      'Check the byte savings bar showing original size, minified size, and reduction percentage.',
      'Copy the minified CSS or download it as a .min.css file.',
    ],
    examples: [
      {
        title: 'Compressing Stylesheet Rules',
        input: '/* Primary button */\n.btn-primary {\n  background-color: #7c3aed;\n  padding: 12px 24px;\n  width: calc(100% - 2rem);\n}',
        output: '.btn-primary{background-color:#7c3aed;padding:12px 24px;width:calc(100% - 2rem)}',
        note: 'Notice that required spaces inside calc(100% - 2rem) are preserved safely.',
      },
    ],
    overviewHeading: 'Why Safe CSS Tokenization Matters',
    overviewParagraphs: [
      'CSS is render-blocking: browsers pause painting until linked stylesheets are fetched and parsed. Trimming comments, line breaks, and redundant trailing semicolons reduces transfer size and speeds up first render.',
      'RajDevBox uses a string-aware CSS minifier that protects quoted strings, url(...) paths, and operators inside calc() expressions so valid styles never break after compression.',
    ],
    specs: [
      { feature: 'Comment Stripping', details: 'Removes /* ... */ comments safely outside strings' },
      { feature: 'Syntax Protection', details: 'Preserves quoted strings, data URIs, media queries, and calc() spacing' },
      { feature: 'Optimization', details: 'Trims redundant whitespace and trailing block semicolons' },
      { feature: 'Export Format', details: 'Clipboard Copy & Download (.min.css)' },
    ],
    faqs: [
      {
        question: 'Does the CSS Minifier break calc() expressions?',
        answer:
          'No. The minifier preserves spaces around + and - operators inside calc() expressions, which CSS requires to parse arithmetic properly.',
      },
      {
        question: 'Are quoted strings like content: "  " preserved?',
        answer:
          'Yes. Single- and double-quoted strings are tokenized and kept untouched during minification.',
      },
    ],
    relatedTools: ['css-formatter', 'code-minifier', 'html-minifier'],
    relatedArticles: [
      'how-to-minify-css',
      'how-to-format-css',
      'how-to-reduce-css-and-javascript-file-size',
    ],
  },
  {
    slug: 'javascript-minifier',
    name: 'JavaScript Minifier',
    shortTitle: 'JavaScript Minifier',
    category: 'code-minifiers',
    categoryLabel: 'MINIFIER',
    description:
      'Minify ES6+ JavaScript using Terser with dead-code compression, variable mangling, and clear error reporting.',
    seoTitle: 'JavaScript Minifier Online – Terser JS Compressor | RajDevBox',
    seoDescription:
      'Minify modern JavaScript code online using Terser directly in your browser. Reduce bundle size with variable mangling, compression, and syntax error alerts.',
    iconName: 'Zap',
    featured: true,
    popular: true,
    keywords: ['javascript minifier', 'terser online', 'minify js', 'compress javascript', 'uglify js'],
    howToUse: [
      'Paste modern JavaScript (ES6–ES2024) code into the input editor.',
      'Toggle Terser options: Enable Variable Mangling and Dead-Code Compression.',
      'Click Minify JavaScript to run Terser locally in your browser.',
      'Review byte savings or syntax error line details, then copy or download .min.js.',
    ],
    examples: [
      {
        title: 'Compressing a Utility Function with Terser',
        input: 'export function calculateDiscount(price, percent) {\n  if (price <= 0) return 0;\n  const savings = (price * percent) / 100;\n  return Number((price - savings).toFixed(2));\n}',
        output: 'export function calculateDiscount(e,r){if(e<=0)return 0;const t=e*r/100;return Number((e-t).toFixed(2))}',
      },
    ],
    overviewHeading: 'Production-Grade JavaScript Minification Powered by Terser',
    overviewParagraphs: [
      'Modern web applications ship substantial JavaScript bundles. Removing whitespace alone barely scratches the surface—real minification requires AST analysis to shorten local identifiers, fold constant expressions, and eliminate unreachable branches safely.',
      'RajDevBox runs the genuine Terser minifier right inside your browser. If your code contains a syntax error, Terser reports the exact line and column so you can resolve it immediately.',
    ],
    specs: [
      { feature: 'Minification Engine', details: 'Genuine Terser v5 ES6+ Parser & Compressor' },
      { feature: 'Configurable Passes', details: 'Variable Mangling & AST Compression toggles' },
      { feature: 'Error Reporting', details: 'Exact syntax error message, line, and column' },
      { feature: 'Export Format', details: 'Clipboard Copy & Download (.min.js)' },
    ],
    faqs: [
      {
        question: 'Does Terser support modern JavaScript like async/await and optional chaining?',
        answer:
          'Yes. Terser natively parses and minifies ES6+ features including arrow functions, classes, ES modules, async/await, and optional chaining.',
      },
      {
        question: 'What does Mangle Variable Names do?',
        answer:
          'Mangling renames local function parameters and internal variables to short 1–2 letter identifiers while preserving exported names and global references.',
      },
    ],
    relatedTools: ['javascript-formatter', 'code-minifier', 'json-formatter'],
    relatedArticles: [
      'javascript-minification-explained',
      'what-is-code-minification',
      'how-to-reduce-css-and-javascript-file-size',
    ],
  },
  {
    slug: 'base64-encoder',
    name: 'Base64 Encoder',
    shortTitle: 'Base64 Encoder',
    category: 'encoding-decoding',
    categoryLabel: 'ENCODING',
    description:
      'Encode plain text, JSON, or international UTF-8 characters into standard or URL-safe Base64 strings.',
    seoTitle: 'Base64 Encoder Online – UTF-8 Safe Text to Base64 | RajDevBox',
    seoDescription:
      'Encode text to Base64 online with proper UTF-8 multibyte support and optional URL-safe output. Fast, accurate, 100% client-side Base64 encoder.',
    iconName: 'Lock',
    featured: false,
    popular: true,
    keywords: ['base64 encoder', 'text to base64', 'utf-8 base64', 'url safe base64'],
    howToUse: [
      'Enter or paste any plain text, JSON snippet, or Unicode string into the input box.',
      'Optionally toggle URL-Safe Base64 (replaces + with - and / with _ and strips = padding).',
      'View the UTF-8 safe Base64 output instantaneously or click Encode Base64.',
      'Copy the encoded string or download it as a .txt file.',
    ],
    examples: [
      {
        title: 'Encoding UTF-8 Text',
        input: 'RajDevBox — Code Smarter!',
        output: 'UmFqRGV2Qm94IOKAlCBDb2RlIFNtYXJ0ZXIh',
        note: 'Handles em-dashes, accents, and emoji accurately via UTF-8 byte encoding.',
      },
    ],
    overviewHeading: 'Why UTF-8 Safe Base64 Encoding Matters',
    overviewParagraphs: [
      'JavaScript’s built-in window.btoa() function throws an InvalidCharacterError whenever a string contains characters outside the Latin-1 range—such as curly quotes, Devanagari script, accented characters, or emojis.',
      'RajDevBox encodes input strings into UTF-8 bytes via TextEncoder before converting to Base64, guaranteeing standards-compliant RFC 4648 output for every Unicode character.',
    ],
    specs: [
      { feature: 'Character Encoding', details: 'Full UTF-8 via native TextEncoder API' },
      { feature: 'Modes', details: 'Standard Base64 (RFC 4648) & URL-Safe Base64 (RFC 4648 §5)' },
      { feature: 'Size Telemetry', details: 'Input byte length vs. encoded character length' },
      { feature: 'Important Note', details: 'Base64 is encoding, not encryption—do not rely on it for secrecy' },
    ],
    faqs: [
      {
        question: 'Is Base64 encoding a form of encryption?',
        answer:
          'No. Base64 is a reversible text encoding scheme designed for transporting binary or special data safely across text protocols. Anyone can decode a Base64 string without a key.',
      },
      {
        question: 'When should I use URL-Safe Base64?',
        answer:
          'Use URL-Safe Base64 for JWT segments, query parameters, and filenames where + , / , and = characters would otherwise require URL percent-encoding.',
      },
    ],
    relatedTools: ['base64-decoder', 'url-encoder', 'hash-generator'],
    relatedArticles: [
      'base64-encoding-explained',
      'base64-encoding-vs-encryption',
      'how-url-encoding-works',
    ],
  },
  {
    slug: 'base64-decoder',
    name: 'Base64 Decoder',
    shortTitle: 'Base64 Decoder',
    category: 'encoding-decoding',
    categoryLabel: 'ENCODING',
    description:
      'Validate and decode standard or URL-safe Base64 strings back into crisp UTF-8 text locally.',
    seoTitle: 'Base64 Decoder Online – Decode Base64 to UTF-8 Text | RajDevBox',
    seoDescription:
      'Decode standard and URL-safe Base64 strings to UTF-8 text online with strict validation and clear error messages. Runs locally in your browser.',
    iconName: 'Unlock',
    featured: false,
    popular: false,
    keywords: ['base64 decoder', 'decode base64', 'base64 to text', 'utf-8 decoder'],
    howToUse: [
      'Paste a standard or URL-safe Base64 string into the input box.',
      'Click Decode Base64 to validate characters, normalize padding, and decode UTF-8 bytes.',
      'If the input contains invalid Base64 characters or corrupt length, inspect the clear error alert.',
      'Copy the decoded plain text or download it as a .txt file.',
    ],
    examples: [
      {
        title: 'Decoding a Base64 Payload',
        input: 'eyJyb2xlIjoiZGV2ZWxvcGVyIiwiYWN0aXZlIjp0cnVlfQ==',
        output: '{"role":"developer","active":true}',
      },
    ],
    overviewHeading: 'Strict Validation & Clean UTF-8 Decoding',
    overviewParagraphs: [
      'Developers frequently decode JWT payloads, Basic Auth headers, webhook tokens, and email MIME chunks while troubleshooting APIs. Using a server-based decoder risks exposing tokens in remote access logs.',
      'The RajDevBox Base64 Decoder validates input formatting locally, automatically supports URL-safe Base64 (- and _), and decodes raw bytes through TextDecoder with proper UTF-8 fidelity.',
    ],
    specs: [
      { feature: 'Accepted Formats', details: 'Standard Base64 & URL-Safe Base64 (auto-normalized)' },
      { feature: 'Validation', details: 'Strict alphabet & length checks before decoding' },
      { feature: 'Unicode Fidelity', details: 'Native TextDecoder("utf-8") multibyte reconstruction' },
      { feature: 'Privacy', details: 'Zero server transmission; safe for local token inspection' },
    ],
    faqs: [
      {
        question: 'Can this decoder handle JWT payload segments without = padding?',
        answer:
          'Yes. RajDevBox automatically normalizes URL-safe characters (- and _) and restores missing trailing = padding before decoding.',
      },
      {
        question: 'Why does my Base64 string show an invalid format error?',
        answer:
          'Valid Base64 only allows A–Z, a–z, 0–9, +, / (or - and _ in URL-safe mode) and = padding. Extra prefix text like "data:text/plain;base64," should be removed first.',
      },
    ],
    relatedTools: ['base64-encoder', 'json-formatter', 'url-decoder'],
    relatedArticles: [
      'base64-encoding-explained',
      'base64-encoding-vs-encryption',
      'what-is-json-and-how-to-format-json',
    ],
  },
  {
    slug: 'url-encoder',
    name: 'URL Encoder',
    shortTitle: 'URL Encoder',
    category: 'encoding-decoding',
    categoryLabel: 'ENCODING',
    description:
      'Percent-encode URL query parameters or full URIs accurately with encodeURIComponent and encodeURI modes.',
    seoTitle: 'URL Encoder Online – Percent-Encode Query Strings | RajDevBox',
    seoDescription:
      'Encode URL components and query parameters online with encodeURIComponent and encodeURI modes. Fast, free, browser-based URL encoder.',
    iconName: 'Link2',
    featured: false,
    popular: false,
    keywords: ['url encoder', 'percent encode', 'encodeuricomponent', 'query string encoder'],
    howToUse: [
      'Paste a raw query value, redirect link, or full URL into the input field.',
      'Choose Component Mode (encodeURIComponent — best for query parameter values) or Full URI Mode (encodeURI — keeps ://, /, ?, & intact).',
      'View or click Encode URL to produce the RFC 3986 percent-encoded string.',
      'Copy the encoded output with one click.',
    ],
    examples: [
      {
        title: 'Encoding a Query Parameter Value',
        input: 'https://rajdevbox.online/search?q=json & css',
        output: 'https%3A%2F%2Frajdevbox.online%2Fsearch%3Fq%3Djson%20%26%20css',
        note: 'Using Component Mode safely encodes ?, &, =, and spaces inside a redirect_uri parameter.',
      },
    ],
    overviewHeading: 'Understanding encodeURIComponent vs. encodeURI',
    overviewParagraphs: [
      'URLs only permit a safe subset of ASCII characters. Spaces, non-ASCII Unicode letters, and reserved delimiters like &, =, #, and ? can corrupt query strings if inserted raw into a link or API endpoint.',
      'RajDevBox lets you switch explicitly between encodeURIComponent (ideal for individual query values) and encodeURI (ideal for encoding spaces and Unicode inside an entire URL while leaving structural punctuation intact).',
    ],
    specs: [
      { feature: 'Component Mode', details: 'encodeURIComponent — encodes reserved URL delimiters' },
      { feature: 'Full URI Mode', details: 'encodeURI — preserves protocol, slashes, and query markers' },
      { feature: 'Space Option', details: 'Standard %20 or Form-Encoded + option' },
      { feature: 'Execution', details: 'Instant client-side JavaScript encoding' },
    ],
    faqs: [
      {
        question: 'When should I use encodeURIComponent instead of encodeURI?',
        answer:
          'Use encodeURIComponent whenever you are placing a dynamic value inside a query parameter (such as ?redirect=...). Use encodeURI only when encoding a complete URL whose structure you want to keep.',
      },
      {
        question: 'Why are spaces encoded as %20 instead of +?',
        answer:
          'RFC 3986 specifies %20 for spaces in URLs, whereas + is specifically used in application/x-www-form-urlencoded form bodies. RajDevBox supports both.',
      },
    ],
    relatedTools: ['url-decoder', 'base64-encoder', 'regex-tester'],
    relatedArticles: [
      'how-url-encoding-works',
      'base64-encoding-explained',
      'essential-tools-for-web-developers',
    ],
  },
  {
    slug: 'url-decoder',
    name: 'URL Decoder',
    shortTitle: 'URL Decoder',
    category: 'encoding-decoding',
    categoryLabel: 'ENCODING',
    description:
      'Decode percent-encoded URLs and query strings back into readable text with graceful error handling.',
    seoTitle: 'URL Decoder Online – Decode Percent-Encoded URLs | RajDevBox',
    seoDescription:
      'Decode URL-encoded strings and query parameters online cleanly. Handles + spaces and malformed percent sequences gracefully in your browser.',
    iconName: 'Unlink',
    featured: false,
    popular: false,
    keywords: ['url decoder', 'decodeuricomponent', 'unescape url', 'query string decoder'],
    howToUse: [
      'Paste a percent-encoded URL or query parameter string into the input box.',
      'Select Component Mode or Full URI Mode, and choose whether + symbols should convert to spaces.',
      'Click Decode URL to view the clean human-readable string.',
      'Copy the decoded result or inspect malformed % sequence errors if the input is truncated.',
    ],
    examples: [
      {
        title: 'Decoding an Analytics Query String',
        input: 'name%3DRaj%20Singh%26topic%3DDeveloper%20Tools%20%26%20APIs',
        output: 'name=Raj Singh&topic=Developer Tools & APIs',
      },
    ],
    overviewHeading: 'Graceful Decoding for Real-World Query Strings',
    overviewParagraphs: [
      'Server logs, OAuth callbacks, and marketing tracking links often contain deeply nested percent-encoded strings such as %3A%2F%2F or %2520. Decoding them accurately helps you inspect redirect destinations and diagnose double-encoding bugs.',
      'If an input contains an incomplete hex sequence like %2 or invalid UTF-8 byte sequence, RajDevBox catches the URIError cleanly and explains why decoding failed.',
    ],
    specs: [
      { feature: 'Modes', details: 'decodeURIComponent & decodeURI' },
      { feature: 'Form Space Support', details: 'Optional toggle to convert + to space' },
      { feature: 'Error Handling', details: 'Graceful URIError diagnostics for malformed % sequences' },
      { feature: 'Privacy', details: 'Runs locally in your browser without logging URLs' },
    ],
    faqs: [
      {
        question: 'Why did I receive a Malformed URI Sequence error?',
        answer:
          'A % character must be followed by two valid hexadecimal digits (0–9, A–F) representing valid UTF-8 bytes. A stray % sign like "100%" without encoding as %25 triggers a URIError.',
      },
      {
        question: 'Can I decode double-encoded URLs?',
        answer:
          'Yes. If a URL was encoded twice (e.g., %2520), click Decode URL once to get %20, then copy the output back into input to decode the second layer.',
      },
    ],
    relatedTools: ['url-encoder', 'base64-decoder', 'regex-tester'],
    relatedArticles: [
      'how-url-encoding-works',
      'best-free-online-developer-tools',
      'essential-tools-for-web-developers',
    ],
  },
  {
    slug: 'uuid-generator',
    name: 'UUID Generator',
    shortTitle: 'UUID Generator',
    category: 'developer-utilities',
    categoryLabel: 'UTILITY',
    description:
      'Generate cryptographically secure RFC 4122 Version 4 UUIDs individually or in batches with copy and download.',
    seoTitle: 'UUID Generator Online – Cryptographic UUID v4 Bulk Generator | RajDevBox',
    seoDescription:
      'Generate valid RFC 4122 UUID v4 identifiers instantly using Web Crypto. Create up to 100 UUIDs at once with uppercase, hyphen, and download options.',
    iconName: 'Fingerprint',
    featured: true,
    popular: true,
    latest: true,
    keywords: ['uuid generator', 'uuid v4', 'guid generator', 'bulk uuid', 'random uuid'],
    howToUse: [
      'Choose how many UUID v4 values you need (1 to 100).',
      'Customize formatting options: uppercase/lowercase, include or strip hyphens, or wrap in quotes/braces.',
      'Click Generate UUIDs to create cryptographically random identifiers via Web Crypto.',
      'Copy individual UUIDs, copy the entire list, or download as a .txt file.',
    ],
    examples: [
      {
        title: 'Standard RFC 4122 UUID v4',
        input: 'Count: 1, Lowercase, With Hyphens',
        output: 'f47ac10b-58cc-4372-a567-0e02b2c3d479',
        note: 'The 13th hex digit is always "4" (version 4) and the 17th hex digit is 8, 9, a, or b (RFC 4122 variant).',
      },
    ],
    overviewHeading: 'Cryptographically Strong UUID v4 Generation',
    overviewParagraphs: [
      'Universally Unique Identifiers (UUIDs) let distributed services, databases, and client apps create globally unique primary keys without coordinating through a central counter.',
      'RajDevBox generates UUID v4 values using the browser’s native crypto.randomUUID() API (with a crypto.getRandomValues() RFC 4122 fallback), providing 122 bits of cryptographically secure entropy—never weak Math.random() guesses.',
    ],
    specs: [
      { feature: 'Standard', details: 'RFC 4122 / RFC 9562 Version 4 (Random)' },
      { feature: 'Randomness Source', details: 'CSPRNG via window.crypto.randomUUID / getRandomValues' },
      { feature: 'Batch Size', details: '1 to 100 UUIDs per generation' },
      { feature: 'Formatting', details: 'Lowercase, Uppercase, No-Hyphens, Quoted CSV, JSON Array' },
    ],
    faqs: [
      {
        question: 'What is the chance of generating two identical UUID v4 values?',
        answer:
          'With 122 random bits (5.3 × 10^36 possible values), the probability of a collision in practical engineering systems is astronomically close to zero.',
      },
      {
        question: 'Is a GUID the same as a UUID?',
        answer:
          'Yes. GUID (Globally Unique Identifier) is Microsoft’s term for the same 128-bit identifier format standardized as UUID in RFC 4122.',
      },
    ],
    relatedTools: ['hash-generator', 'timestamp-converter', 'json-formatter'],
    relatedArticles: [
      'uuid-explained-types-and-uses',
      'how-to-generate-uuid-values',
      'best-free-online-developer-tools',
    ],
  },
  {
    slug: 'regex-tester',
    name: 'Regex Tester',
    shortTitle: 'Regex Tester',
    category: 'testing-tools',
    categoryLabel: 'TESTING',
    description:
      'Test regular expressions live with inline highlighted matches, capture groups, flags, and syntax error explanations.',
    seoTitle: 'Regex Tester Online – Live Regular Expression Debugger | RajDevBox',
    seoDescription:
      'Test JavaScript regular expressions online with live match highlighting, capture group inspection, flag toggles, and syntax error explanations.',
    iconName: 'Regex',
    featured: false,
    popular: true,
    latest: true,
    keywords: ['regex tester', 'regular expression', 'regex debugger', 'regex match', 'js regex'],
    howToUse: [
      'Type your regular expression pattern without surrounding slashes in the Pattern input.',
      'Toggle regex flags such as g (global), i (case-insensitive), m (multiline), s (dotAll), or u (Unicode).',
      'Enter or paste sample text in the Test String editor to see matches highlighted live.',
      'Inspect the Matches Table for exact match index, matched text, and numbered/named capture groups.',
    ],
    examples: [
      {
        title: 'Extracting Semantic Versions',
        input: 'Pattern: v(\\d+)\\.(\\d+)\\.(\\d+) | Flags: g | Text: Released v2.4.1 and patched v2.4.2',
        output: '2 matches: "v2.4.1" (Groups: 2, 4, 1) and "v2.4.2" (Groups: 2, 4, 2)',
      },
    ],
    overviewHeading: 'Interactive Regular Expression Debugging in Real Time',
    overviewParagraphs: [
      'Regular expressions are indispensable for form validation, log parsing, and text refactoring—but a misplaced quantifier or unescaped parenthesis can cause silent mismatches or runtime SyntaxErrors.',
      'The RajDevBox Regex Tester evaluates your pattern directly against the browser’s ECMAScript RegExp engine, highlights every matched substring safely without HTML injection, prevents zero-length infinite loops, and explains syntax errors clearly.',
    ],
    specs: [
      { feature: 'Engine', details: 'Native ECMAScript RegExp Engine' },
      { feature: 'Supported Flags', details: 'g (Global), i (Ignore Case), m (Multiline), s (DotAll), u (Unicode)' },
      { feature: 'Inspection', details: 'Inline highlights, match count, character index, and capture groups' },
      { feature: 'Safety Guard', details: 'Zero-length match loop protection built-in' },
    ],
    faqs: [
      {
        question: 'Why does my regex only highlight the first match?',
        answer:
          'Enable the "g" (global) flag toggle to find every occurrence across the test string instead of stopping after the first match.',
      },
      {
        question: 'Does this tester support named capture groups?',
        answer:
          'Yes. ECMAScript named capture groups like (?<year>\\d{4}) are displayed directly in the match details table.',
      },
    ],
    relatedTools: ['json-validator', 'url-decoder', 'javascript-formatter'],
    relatedArticles: [
      'regular-expressions-explained',
      'regex-testing-guide-for-beginners',
      'developer-productivity-tips-and-tools',
    ],
  },
  {
    slug: 'timestamp-converter',
    name: 'Timestamp Converter',
    shortTitle: 'Timestamp Converter',
    category: 'developer-utilities',
    categoryLabel: 'UTILITY',
    description:
      'Convert Unix timestamps (seconds or milliseconds) to UTC and local dates, or convert any date back to epoch time.',
    seoTitle: 'Unix Timestamp Converter Online – Epoch to UTC & Local Date | RajDevBox',
    seoDescription:
      'Convert Unix epoch timestamps in seconds or milliseconds to human-readable UTC and local dates, or convert dates to Unix timestamps instantly.',
    iconName: 'Clock',
    featured: false,
    popular: false,
    latest: true,
    keywords: ['timestamp converter', 'unix timestamp', 'epoch converter', 'milliseconds to date', 'utc'],
    howToUse: [
      'View the live ticking current Unix epoch clock at the top or click Pause / Use Current Time.',
      'Enter a Unix timestamp in seconds (10 digits) or milliseconds (13 digits) to see UTC ISO-8601, local time, and relative time.',
      'Use the Date to Timestamp converter to pick any calendar date and time and get both seconds and milliseconds.',
      'Copy any converted timestamp or ISO string with one click.',
    ],
    examples: [
      {
        title: 'Epoch Seconds to UTC ISO-8601',
        input: '1735689600 (seconds)',
        output: 'UTC: 2025-01-01T00:00:00.000Z',
      },
    ],
    overviewHeading: 'Unix Epoch Time in Seconds vs. Milliseconds',
    overviewParagraphs: [
      'Unix timestamps measure the number of seconds (or milliseconds in JavaScript/Java) elapsed since the Unix Epoch: January 1, 1970 at 00:00:00 UTC. Storing epoch integers avoids timezone ambiguity in databases, JWT exp claims, and distributed logs.',
      'RajDevBox automatically detects whether a numeric timestamp is in seconds or milliseconds (with manual override), displays UTC alongside your browser’s local timezone, and supports bidirectional date-to-epoch conversion.',
    ],
    specs: [
      { feature: 'Units Supported', details: 'Seconds (10-digit), Milliseconds (13-digit), Auto-detect' },
      { feature: 'Outputs', details: 'UTC ISO-8601, RFC 2822, Local Timezone String, Relative Time' },
      { feature: 'Bidirectional', details: 'Unix → Date and Date/Time → Unix Seconds & Milliseconds' },
      { feature: 'Live Clock', details: 'Real-time epoch counter with Pause/Resume control' },
    ],
    faqs: [
      {
        question: 'How do I tell if a timestamp is in seconds or milliseconds?',
        answer:
          'Modern Unix timestamps in seconds are 10 digits long (e.g., 1735689600), whereas JavaScript timestamps in milliseconds are 13 digits long (e.g., 1735689600000).',
      },
      {
        question: 'Are Unix timestamps affected by timezones?',
        answer:
          'No. A Unix timestamp always represents a single universal instant relative to UTC. Timezone offsets only change how that instant is formatted for human reading.',
      },
    ],
    relatedTools: ['uuid-generator', 'json-formatter', 'hash-generator'],
    relatedArticles: [
      'unix-timestamp-explained',
      'how-to-convert-unix-timestamps',
      'essential-tools-for-web-developers',
    ],
  },
  {
    slug: 'hash-generator',
    name: 'Hash Generator',
    shortTitle: 'Hash Generator',
    category: 'developer-utilities',
    categoryLabel: 'UTILITY',
    description:
      'Generate cryptographic SHA-256, SHA-384, and SHA-512 hashes locally using the native Web Crypto API.',
    seoTitle: 'SHA-256, SHA-384 & SHA-512 Hash Generator Online | RajDevBox',
    seoDescription:
      'Compute cryptographic SHA-256, SHA-384, and SHA-512 message digests locally in your browser using the native Web Crypto API. Fast and 100% private.',
    iconName: 'ShieldCheck',
    featured: false,
    popular: true,
    latest: true,
    keywords: ['hash generator', 'sha-256', 'sha-384', 'sha-512', 'web crypto', 'checksum'],
    howToUse: [
      'Type or paste any text string into the input box.',
      'Select an algorithm focus or view SHA-256, SHA-384, and SHA-512 digests generated simultaneously via Web Crypto.',
      'Toggle lowercase or uppercase hexadecimal output format as needed.',
      'Copy any digest with one click or download all generated hashes as a summary text file.',
    ],
    examples: [
      {
        title: 'SHA-256 Digest of Plain Text',
        input: 'RajDevBox',
        output: 'Computed deterministically into a 64-character (256-bit) hexadecimal string.',
        note: 'Changing even a single letter completely alters the resulting hash (avalanche effect).',
      },
    ],
    overviewHeading: 'Cryptographic Hashing Is Strictly One-Way',
    overviewParagraphs: [
      'Cryptographic hash functions such as SHA-256, SHA-384, and SHA-512 transform an input of arbitrary length into a fixed-size hexadecimal fingerprint. Unlike Base64 encoding or AES encryption, cryptographic hashing is a strictly one-way mathematical operation: you cannot reverse or "decrypt" a SHA digest back into its original text.',
      'RajDevBox uses the browser’s hardware-accelerated Web Crypto API (crypto.subtle.digest) to compute authentic digests without sending your input across the internet.',
    ],
    specs: [
      { feature: 'Algorithms', details: 'SHA-256 (64 hex chars), SHA-384 (96 hex chars), SHA-512 (128 hex chars)' },
      { feature: 'Engine', details: 'Native Browser Web Crypto API (SubtleCrypto)' },
      { feature: 'Directionality', details: 'Strictly One-Way (Cannot be decrypted or reversed)' },
      { feature: 'Use Cases', details: 'Integrity checksums, content addressing, deduplication, API signatures' },
    ],
    faqs: [
      {
        question: 'Can a SHA-256 or SHA-512 hash be reversed back to the original text?',
        answer:
          'No. Cryptographic hash functions are designed to be one-way (pre-image resistant). You can verify an input by hashing it again and comparing digests, but you cannot decrypt a hash.',
      },
      {
        question: 'Why does RajDevBox use SHA-256, SHA-384, and SHA-512 instead of MD5?',
        answer:
          'MD5 and SHA-1 are cryptographically broken with known collision attacks. The Web Crypto API standardizes on the modern SHA-2 family (SHA-256, SHA-384, SHA-512).',
      },
    ],
    relatedTools: ['base64-encoder', 'uuid-generator', 'timestamp-converter'],
    relatedArticles: [
      'sha-256-hashing-explained',
      'sha-256-vs-sha-512',
      'base64-encoding-vs-encryption',
    ],
  },
  {
    slug: 'color-code-converter',
    name: 'Color Code Converter',
    shortTitle: 'Color Code Converter',
    category: 'color-design-utilities',
    categoryLabel: 'COLOR',
    description:
      'Convert between HEX, RGB, and HSL color codes with live preview swatches, WCAG contrast ratios, and copy buttons.',
    seoTitle: 'Color Code Converter Online – HEX, RGB & HSL | RajDevBox',
    seoDescription:
      'Convert HEX to RGB, RGB to HEX, and HEX to HSL instantly with live preview swatches, WCAG contrast ratios, and one-click CSS copy.',
    iconName: 'Palette',
    featured: false,
    popular: false,
    latest: true,
    keywords: ['color converter', 'hex to rgb', 'rgb to hex', 'hex to hsl', 'css color tool'],
    howToUse: [
      'Pick a color with the interactive swatch picker or enter a value in the HEX, RGB, or HSL input fields.',
      'All other color models update live in sync—including RGBA, HSLA, and CSS custom property snippets.',
      'Check the live WCAG contrast ratio badges against white and dark text for accessible UI design.',
      'Click Copy beside any color format to paste directly into your CSS or Tailwind config.',
    ],
    examples: [
      {
        title: 'RajDevBox Primary Purple',
        input: '#7C3AED',
        output: 'RGB: rgb(124, 58, 237) | HSL: hsl(262, 83%, 58%)',
      },
    ],
    overviewHeading: 'Seamless HEX, RGB, and HSL Conversion for Frontend Engineers',
    overviewParagraphs: [
      'Design systems often store brand tokens in HEX, manipulate dynamic transparency with RGBA, and generate hover/active shades intuitively using HSL lightness channels. Converting values accurately by hand wastes time and introduces rounding drift.',
      'The RajDevBox Color Code Converter synchronizes HEX (3-digit and 6-digit), RGB (0–255 channels), and HSL (Hue 0–360°, Saturation 0–100%, Lightness 0–100%) in real time while calculating WCAG 2.1 luminance contrast ratios against light and dark text.',
    ],
    specs: [
      { feature: 'Supported Formats', details: 'HEX (#RRGGBB / #RGB), RGB, RGBA, HSL, HSLA, CSS Variables' },
      { feature: 'Accessibility Check', details: 'Live WCAG 2.1 AA / AAA contrast ratios on light & dark text' },
      { feature: 'Color Picker', details: 'Native visual color wheel + curated developer presets' },
      { feature: 'Copy Output', details: 'One-click copy per format' },
    ],
    faqs: [
      {
        question: 'What is the difference between HEX, RGB, and HSL?',
        answer:
          'HEX and RGB both represent red, green, and blue intensity (HEX uses base-16; RGB uses 0–255 decimals). HSL represents Hue, Saturation, and Lightness, making it much easier to tweak brightness for hover states.',
      },
      {
        question: 'How is WCAG contrast ratio calculated?',
        answer:
          'WCAG 2.1 computes relative luminance from linearized sRGB channels and compares (L1 + 0.05) / (L2 + 0.05). A ratio of 4.5:1 or higher meets AA contrast for normal body text.',
      },
    ],
    relatedTools: ['css-formatter', 'css-minifier', 'html-formatter'],
    relatedArticles: [
      'hex-rgb-and-hsl-explained',
      'how-to-convert-hex-to-rgb',
      'frontend-development-utilities',
    ],
  },
];

export function getToolBySlug(slug: string): ToolDefinition | undefined {
  return TOOLS.find((t) => t.slug === slug);
}

export function getCategoryBySlug(slug: string): ToolCategory | undefined {
  return TOOL_CATEGORIES.find((c) => c.slug === slug);
}

export function getToolsByCategory(slug: ToolCategorySlug): ToolDefinition[] {
  return TOOLS.filter((t) => t.category === slug);
}
