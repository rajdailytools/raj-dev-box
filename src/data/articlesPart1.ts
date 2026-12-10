import { ArticleDefinition } from './articles';

export const ARTICLES_PART_1: ArticleDefinition[] = [
  {
    slug: 'what-is-json-and-how-to-format-json',
    title: 'What Is JSON and How to Format JSON?',
    description:
      'Learn how JSON (JavaScript Object Notation) structures data for APIs and configs, plus best practices for formatting and pretty-printing JSON cleanly.',
    category: 'JSON & Data',
    readTime: '5 min read',
    publishedAt: '2026-01-12',
    intro:
      'JavaScript Object Notation (JSON) is the universal lightweight text format for REST APIs, configuration manifests, and NoSQL storage. Although machines parse compact single-line JSON effortlessly, engineers rely on clean indentation to inspect nested keys and debug payloads rapidly.',
    sections: [
      {
        heading: 'Core Building Blocks of JSON',
        paragraphs: [
          'Defined by RFC 8259, JSON supports six fundamental data types: objects wrapped in curly braces {}, ordered arrays wrapped in brackets [], double-quoted strings, finite numbers, booleans (true/false), and null.',
          'Unlike JavaScript object literals, JSON forbids trailing commas, single-quoted strings, undefined values, and inline comments. Keeping your payloads strictly RFC-compliant ensures seamless decoding across Python, Go, Rust, Java, and browser clients.',
        ],
        subheading: 'Compact vs. Pretty-Printed JSON',
        codeTitle: 'Before & After 2-Space Formatting',
        code: `// Compact JSON (API wire format)\n{"id":42,"service":"auth","scopes":["read","write"],"active":true}\n\n// Formatted JSON (human readable)\n{\n  "id": 42,\n  "service": "auth",\n  "scopes": [\n    "read",\n    "write"\n  ],\n  "active": true\n}`,
      },
      {
        heading: 'How to Format JSON Safely Without Leaking Secrets',
        paragraphs: [
          'When debugging production webhooks or staging configuration files, avoid pasting credentials into remote server-side formatters that may retain request logs. Browser-based tools execute JSON.parse() and JSON.stringify(obj, null, 2) strictly in local memory.',
          'Choosing consistent 2-space indentation and optional alphabetical key sorting also creates cleaner Git diffs when two JSON configuration files are compared side by side.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Should I use 2 spaces or 4 spaces when formatting JSON?',
        answer:
          '2-space indentation is the modern standard across npm package.json, VS Code, and REST API documentation because deeply nested payloads stay compact horizontally.',
      },
      {
        question: 'Does formatting change the actual data inside a JSON file?',
        answer:
          'No. Whitespace outside string literals is completely insignificant to JSON parsers, so formatting only improves human readability.',
      },
    ],
    relatedTools: ['json-formatter', 'json-validator', 'code-minifier'],
    relatedArticles: [
      'json-formatter-vs-json-validator',
      'common-json-errors-and-how-to-fix-them',
      'how-to-validate-json-online',
    ],
  },
  {
    slug: 'json-formatter-vs-json-validator',
    title: 'JSON Formatter vs JSON Validator',
    description:
      'Understand the practical difference between formatting JSON for readability and validating JSON syntax against RFC 8259 before production deployment.',
    category: 'JSON & Data',
    readTime: '4 min read',
    publishedAt: '2026-01-15',
    intro:
      'Developers frequently use JSON formatters and JSON validators interchangeably, yet each utility solves a distinct stage in your debugging workflow. Knowing when to format and when to validate saves time during incident triage.',
    sections: [
      {
        heading: 'What a JSON Formatter Focuses On',
        paragraphs: [
          'A JSON formatter takes valid raw or minified JSON and reorganizes whitespace, line breaks, and indentation so nested objects and arrays become immediately scannable. Formatters also offer key sorting and one-click compacting.',
          'While formatters fail when given broken input, their primary goal is visual clarity and export readiness rather than structural diagnostics.',
        ],
      },
      {
        heading: 'What a JSON Validator Focuses On',
        paragraphs: [
          'A JSON validator verifies strict RFC 8259 grammar compliance and focuses on pinpointing why a payload failed to parse. It surfaces exact line and column positions, highlights the offending character, and summarizes root type, key count, and nesting depth.',
        ],
        subheading: 'Quick Workflow Recommendation',
        codeTitle: 'Typical Debugging Sequence',
        code: `// Step 1: Run JSON Validator to catch line/column errors\n// Example bug: single quotes or trailing comma\n{ "env": "prod", "debug": false, }\n\n// Step 2: Fix comma -> Format with 2 spaces -> Export clean JSON\n{\n  "env": "prod",\n  "debug": false\n}`,
      },
    ],
    faqs: [
      {
        question: 'Can a JSON formatter also detect syntax errors?',
        answer:
          'Yes, because formatting requires parsing the JSON first. However, a dedicated JSON validator provides richer structural metrics and exact line-pointer diagnostics.',
      },
      {
        question: 'Does a JSON validator check JSON Schema rules?',
        answer:
          'Syntax validators verify RFC 8259 grammar compliance. Business-level field constraints (such as required keys or regex patterns) are checked separately with JSON Schema.',
      },
    ],
    relatedTools: ['json-validator', 'json-formatter', 'javascript-formatter'],
    relatedArticles: [
      'what-is-json-and-how-to-format-json',
      'how-to-validate-json-online',
      'common-json-errors-and-how-to-fix-them',
    ],
  },
  {
    slug: 'how-to-validate-json-online',
    title: 'How to Validate JSON Online',
    description:
      'Step-by-step guide to validating API payloads and config files online with pinpoint line/column error tracking and local browser privacy.',
    category: 'JSON & Data',
    readTime: '4 min read',
    publishedAt: '2026-01-18',
    intro:
      'A single missing quote inside a webhook response or CI/CD manifest can trigger cryptic runtime crashes. Validating JSON locally in your browser takes seconds and confirms your data conforms strictly to RFC 8259.',
    sections: [
      {
        heading: 'Step-by-Step Online JSON Validation',
        paragraphs: [
          'Open the RajDevBox JSON Validator, paste your payload directly into the editor, and click Validate JSON. Because parsing executes inside your browser tab, zero data leaves your computer.',
          'When validation passes, review the structure telemetry panel—confirming root type (Object vs. Array), key count, and maximum nesting depth helps catch unexpected payload shapes quickly.',
        ],
        subheading: 'Interpreting Parser Line & Column Errors',
        codeTitle: 'Diagnosing an Unquoted Property Name',
        code: `// Broken input (Line 2 lacks quotes around "retries")\n{\n  retries: 3\n}\n\n// Fixed RFC 8259 JSON\n{\n  "retries": 3\n}`,
      },
      {
        heading: 'Checklist Before Committing JSON Files',
        paragraphs: [
          'Verify all property keys and strings use double quotes, confirm no trailing commas sit before closing braces or brackets, check that special characters like backslashes and newlines inside strings are properly escaped, and confirm numbers do not have leading zeros.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is it safe to validate staging API responses online?',
        answer:
          'It is safe when using a 100% client-side validator like RajDevBox that processes everything in browser RAM without network requests.',
      },
    ],
    relatedTools: ['json-validator', 'json-formatter', 'regex-tester'],
    relatedArticles: [
      'common-json-errors-and-how-to-fix-them',
      'json-formatter-vs-json-validator',
      'what-is-json-and-how-to-format-json',
    ],
  },
  {
    slug: 'html-formatting-best-practices',
    title: 'HTML Formatting Best Practices',
    description:
      'Adopt clean semantic HTML formatting standards, predictable indentation, attribute ordering, and Prettier automation for maintainable markup.',
    category: 'HTML & CSS',
    readTime: '5 min read',
    publishedAt: '2026-01-21',
    intro:
      'Well-formatted HTML is the foundation of accessible, maintainable web interfaces. Clean indentation exposes unclosed tags immediately and makes DOM structure effortless for teams to scan.',
    sections: [
      {
        heading: 'Consistent Indentation and Semantic Landmarks',
        paragraphs: [
          'Use 2 spaces per nesting level and prefer semantic landmarks (<header>, <nav>, <main>, <article>, <section>, <footer>) over nested generic <div> wrappers. Screen readers and search engines rely directly on semantic hierarchy.',
          'Always declare lowercase tag names and double-quoted attribute values so markup behaves uniformly across HTML5 parsers and template engines.',
        ],
        subheading: 'Clean Multi-Attribute Wrapping',
        codeTitle: 'Readable Semantic HTML Example',
        code: `<article class="tool-card">\n  <header>\n    <h2>JSON Formatter</h2>\n  </header>\n  <p>Pretty-print and validate JSON locally in your browser.</p>\n  <a href="/json-formatter" rel="noopener">Open Tool</a>\n</article>`,
      },
      {
        heading: 'Preserving Sensitive Whitespace',
        paragraphs: [
          'Inline elements like <span>, <a>, and <strong> treat adjacent line breaks as a single space in HTML rendering. AST-aware formatters like Prettier respect CSS display sensitivity so beautifying markup never introduces accidental trailing spaces inside underlined links.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Should void tags like <img> and <input> have self-closing slashes in HTML5?',
        answer:
          'HTML5 permits both <input type="text"> and <input type="text" />, though Prettier preserves consistent style across your files automatically.',
      },
    ],
    relatedTools: ['html-formatter', 'html-minifier', 'css-formatter'],
    relatedArticles: [
      'how-to-minify-html',
      'how-to-format-css',
      'frontend-development-utilities',
    ],
  },
  {
    slug: 'how-to-minify-html',
    title: 'How to Minify HTML',
    description:
      'Learn how HTML minification reduces document payload weight safely without corrupting <pre>, <code>, or inline script blocks.',
    category: 'Performance & Minification',
    readTime: '4 min read',
    publishedAt: '2026-01-24',
    intro:
      'Every extra kilobyte of comments and indentation in an HTML document delays initial download and DOM parsing—especially on high-latency mobile connections. Safe HTML minification removes redundant bytes while preserving rendering fidelity.',
    sections: [
      {
        heading: 'What Gets Stripped During HTML Minification',
        paragraphs: [
          'HTML minifiers remove developer comments (<!-- ... -->), collapse consecutive line breaks and indentation between block tags, and trim extra whitespace inside tag delimiters.',
          'Crucially, a safe minifier protects whitespace-sensitive regions including <pre>, <code>, <textarea>, <script>, and <style> elements so code tutorials and multiline text inputs remain completely intact.',
        ],
        subheading: 'Before and After Compression',
        codeTitle: 'Safe HTML Minification Output',
        code: `<!-- Original (118 bytes) -->\n<section class="hero">\n  <!-- Main Heading -->\n  <h1>RajDevBox</h1>\n  <pre><code>  keep  spaces  </code></pre>\n</section>\n\n<!-- Minified (84 bytes) -->\n<section class="hero"><h1>RajDevBox</h1><pre><code>  keep  spaces  </code></pre></section>`,
      },
      {
        heading: 'Combining HTML Minification with Brotli/Gzip',
        paragraphs: [
          'While HTTP compression (Brotli or Gzip) already compresses repeating tokens, minifying HTML beforehand eliminates comments and formatting overhead permanently—yielding smaller transfer sizes and faster browser tokenization.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can HTML minification affect SEO?',
        answer:
          'Proper HTML minification never removes title tags, headings, meta descriptions, or semantic markup—and faster page load times positively support Core Web Vitals.',
      },
    ],
    relatedTools: ['html-minifier', 'html-formatter', 'code-minifier'],
    relatedArticles: [
      'html-formatting-best-practices',
      'what-is-code-minification',
      'how-to-optimize-website-code',
    ],
  },
  {
    slug: 'how-to-format-css',
    title: 'How to Format CSS',
    description:
      'Keep CSS stylesheets readable and maintainable with consistent declaration formatting, media query nesting, and PostCSS Prettier rules.',
    category: 'HTML & CSS',
    readTime: '4 min read',
    publishedAt: '2026-01-27',
    intro:
      'Whether you are inspecting a minified third-party stylesheet or cleaning up a rapidly prototyped UI component, formatting CSS restores visual structure to selectors, declarations, and responsive breakpoints.',
    sections: [
      {
        heading: 'Anatomy of Clean CSS Formatting',
        paragraphs: [
          'Place each selector on its own line when grouping multiple selectors, put one property declaration per line indented by 2 spaces, include a space after each colon, and terminate every declaration with a semicolon.',
          'For responsive rules like @media and @supports, keep nested selectors indented clearly so breakpoint overrides stand out immediately during debugging.',
        ],
        subheading: 'Formatting Modern CSS Variables & Media Queries',
        codeTitle: 'Prettier-Formatted Stylesheet',
        code: `:root {\n  --primary: #7c3aed;\n  --accent: #06b6d4;\n}\n\n.card {\n  padding: 1.5rem;\n  border-radius: 24px;\n  border: 1px solid #ede9fe;\n}\n\n@media (min-width: 768px) {\n  .card {\n    padding: 2rem;\n  }\n}`,
      },
    ],
    faqs: [
      {
        question: 'Can I unminify a .min.css file using the CSS Formatter?',
        answer:
          'Yes. Paste any single-line minified stylesheet into the RajDevBox CSS Formatter and Prettier expands all rules cleanly into readable lines.',
      },
    ],
    relatedTools: ['css-formatter', 'css-minifier', 'color-code-converter'],
    relatedArticles: [
      'how-to-minify-css',
      'how-to-reduce-css-and-javascript-file-size',
      'hex-rgb-and-hsl-explained',
    ],
  },
  {
    slug: 'how-to-minify-css',
    title: 'How to Minify CSS',
    description:
      'Learn how CSS minification speeds up first paint by stripping comments and redundant characters while protecting calc() and strings.',
    category: 'Performance & Minification',
    readTime: '4 min read',
    publishedAt: '2026-01-30',
    intro:
      'CSS is render-blocking in web browsers: the browser delays painting page pixels until external stylesheets are downloaded and parsed into the CSSOM. Minifying production CSS reduces bytes over the wire with zero visual changes.',
    sections: [
      {
        heading: 'Safe CSS Minification Techniques',
        paragraphs: [
          'A reliable CSS minifier strips block comments (/* ... */), removes line breaks and spaces surrounding punctuation ({ } : ; , > ~), and omits the redundant trailing semicolon before a closing brace.',
          'At the same time, it must protect quoted content strings (such as content: " → ") and keep mandatory whitespace around + and - operators inside calc(100% - 24px) expressions.',
        ],
        subheading: 'Example Size Reduction',
        codeTitle: 'Minified CSS Preserving calc()',
        code: `/* Original */\n.sidebar {\n  width: calc(100% - 2rem);\n  background: #ffffff;\n}\n\n/* Minified */\n.sidebar{width:calc(100% - 2rem);background:#ffffff}`,
      },
    ],
    faqs: [
      {
        question: 'Why must spaces around + and - inside calc() stay intact?',
        answer:
          'The CSS Values specification requires whitespace around + and - inside calc() so the parser distinguishes binary subtraction from negative lengths or hyphenated tokens.',
      },
    ],
    relatedTools: ['css-minifier', 'css-formatter', 'code-minifier'],
    relatedArticles: [
      'how-to-format-css',
      'how-to-reduce-css-and-javascript-file-size',
      'what-is-code-minification',
    ],
  },
  {
    slug: 'javascript-formatting-guide',
    title: 'JavaScript Formatting Guide',
    description:
      'Master consistent ES2022+ JavaScript formatting with Prettier—covering indentation, quotes, semicolons, and AST-based printing.',
    category: 'JavaScript',
    readTime: '5 min read',
    publishedAt: '2026-02-02',
    intro:
      'Debating tabs versus spaces or trailing commas wastes engineering time. Automated AST-based JavaScript formatting with Prettier guarantees every file follows one clean, deterministic style.',
    sections: [
      {
        heading: 'Why AST Formatters Outperform Regex Beautifiers',
        paragraphs: [
          'Naive string-replacement beautifiers easily break template literals, regular expression literals (/a\\/b/g), or automatic semicolon insertion edge cases. Prettier parses JavaScript into an Abstract Syntax Tree (AST) via Babel and reprints it cleanly from scratch.',
        ],
        subheading: 'Key Style Decisions for Teams',
        codeTitle: 'Clean Modern ES Module Style',
        code: `export async function loadTools(category) {\n  const response = await fetch(\`/api/tools/\${encodeURIComponent(category)}\`);\n  if (!response.ok) {\n    throw new Error(\`HTTP \${response.status}\`);\n  }\n  return response.json();\n}`,
      },
      {
        heading: 'Formatting Snippets Quickly in the Browser',
        paragraphs: [
          'When reviewing minified third-party scripts or code copied from documentation, open the RajDevBox JavaScript Formatter to toggle 2/4-space indentation, single quotes, and semicolons instantly without configuring a local project.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Should JavaScript projects use semicolons or omit them?',
        answer:
          'Explicit semicolons avoid rare Automatic Semicolon Insertion (ASI) pitfalls around leading brackets [ or parentheses (, though Prettier handles both modes safely.',
      },
    ],
    relatedTools: ['javascript-formatter', 'javascript-minifier', 'json-formatter'],
    relatedArticles: [
      'javascript-minification-explained',
      'how-to-reduce-css-and-javascript-file-size',
      'developer-productivity-tips-and-tools',
    ],
  },
  {
    slug: 'javascript-minification-explained',
    title: 'JavaScript Minification Explained',
    description:
      'Discover how Terser compresses modern JavaScript through AST dead-code elimination, constant folding, and safe local identifier mangling.',
    category: 'JavaScript',
    readTime: '5 min read',
    publishedAt: '2026-02-05',
    intro:
      'JavaScript is the most expensive asset byte-for-byte on the web because browsers must download, decompress, parse, compile, and execute it. Production minifiers like Terser dramatically shrink JS payloads without altering runtime behavior.',
    sections: [
      {
        heading: 'How Terser Goes Beyond Whitespace Removal',
        paragraphs: [
          'First, Terser parses ES6+ source into an AST and drops comments and redundant whitespace. Next, its compression pass folds constant expressions (turning 60 * 60 * 24 into 86400), removes unreachable branches after return statements, and simplifies boolean expressions.',
          'Finally, its mangler shortens scoped local variable and parameter names to single letters (e, t, n) while leaving exported API names and global identifiers untouched.',
        ],
        subheading: 'Example Terser Transformation',
        codeTitle: 'Source vs. Terser Output',
        code: `// Original (139 bytes)\nfunction computeArea(width, height) {\n  const factor = 1;\n  return width * height * factor;\n}\n\n// Terser Minified (38 bytes)\nfunction computeArea(n,t){return n*t*1}`,
      },
    ],
    faqs: [
      {
        question: 'Does JavaScript minification hide my business logic securely?',
        answer:
          'No. Minification is a performance optimization, not security. Never embed API secrets or private keys in client-side JavaScript.',
      },
    ],
    relatedTools: ['javascript-minifier', 'javascript-formatter', 'code-minifier'],
    relatedArticles: [
      'what-is-code-minification',
      'how-to-reduce-css-and-javascript-file-size',
      'javascript-formatting-guide',
    ],
  },
  {
    slug: 'what-is-code-minification',
    title: 'What Is Code Minification?',
    description:
      'A clear introduction to code minification across HTML, CSS, JavaScript, and JSON—how it works, when to use it, and measurable byte savings.',
    category: 'Performance & Minification',
    readTime: '4 min read',
    publishedAt: '2026-02-08',
    intro:
      'Code minification is the process of removing all non-essential characters from source code—comments, line breaks, indentation, and verbose local variable names—without changing how the program executes.',
    sections: [
      {
        heading: 'Minification Across Web Asset Types',
        paragraphs: [
          'For HTML and CSS, minification eliminates comments and extra whitespace while preserving rendered layout. For JSON, compact serialization strips pretty-print indentation. For JavaScript, AST compressors like Terser also mangle local identifiers and simplify syntax trees.',
        ],
        subheading: 'Minification vs. Compression (Gzip/Brotli)',
        codeTitle: 'Two Complementary Optimization Layers',
        code: `Source File (100 KB)\n  -> Minification (removes comments, spaces, long local names) -> ~60 KB\n  -> Brotli / Gzip HTTP transfer compression                   -> ~18 KB`,
      },
      {
        heading: 'When Not to Minify',
        paragraphs: [
          'Keep source files unminified in your Git repository and local development environment for readable stack traces and clean code reviews. Apply minification as part of your production build or test one-off assets using the RajDevBox Code Minifier.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How much smaller do files get after minification?',
        answer:
          'Typical savings range from 20% to 60% depending on comment density, indentation depth, and JavaScript identifier lengths.',
      },
    ],
    relatedTools: ['code-minifier', 'javascript-minifier', 'css-minifier'],
    relatedArticles: [
      'how-to-optimize-website-code',
      'how-to-reduce-css-and-javascript-file-size',
      'javascript-minification-explained',
    ],
  },
];
