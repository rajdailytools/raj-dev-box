import { ArticleDefinition } from './articles';

export const ARTICLES_PART_3: ArticleDefinition[] = [
  {
    slug: 'sha-256-vs-sha-512',
    title: 'SHA-256 vs SHA-512',
    description:
      'Compare SHA-256, SHA-384, and SHA-512 across digest length, 32-bit vs 64-bit CPU performance, collision resistance, and real-world adoption.',
    category: 'Security & Cryptography',
    readTime: '5 min read',
    publishedAt: '2026-03-13',
    intro:
      'Both SHA-256 and SHA-512 belong to the trusted SHA-2 family, yet they differ in internal word size, digest length, and CPU throughput. Choosing the right digest depends on your hardware architecture and protocol requirements.',
    sections: [
      {
        heading: 'Structural & Performance Differences',
        paragraphs: [
          'SHA-256 operates on 32-bit words over 64 rounds and outputs a 256-bit (64 hex character) digest. SHA-512 operates on 64-bit words over 80 rounds and outputs a 512-bit (128 hex character) digest.',
          'Surprisingly, on modern 64-bit servers and laptops, SHA-512 often processes large streams faster per byte than SHA-256 because it handles twice as much data per 64-bit register instruction—unless hardware SHA-256 acceleration extensions are present.',
        ],
        subheading: 'Digest Comparison Summary',
        codeTitle: 'SHA-2 Family Specifications',
        code: `SHA-256: 256 bits |  64 hex chars | 32-bit words | Standard in TLS, JWT HS256, Git\nSHA-384: 384 bits |  96 hex chars | 64-bit words | Truncated SHA-512 (immune to length extension)\nSHA-512: 512 bits | 128 hex chars | 64-bit words | Maximum security margin, fast on 64-bit CPUs`,
      },
    ],
    faqs: [
      {
        question: 'Is SHA-256 still considered secure?',
        answer:
          'Yes. SHA-256 remains cryptographically secure with zero practical collision attacks and is the default integrity standard across TLS certificates, software checksums, and APIs.',
      },
    ],
    relatedTools: ['hash-generator', 'base64-encoder', 'uuid-generator'],
    relatedArticles: [
      'sha-256-hashing-explained',
      'base64-encoding-vs-encryption',
      'essential-tools-for-web-developers',
    ],
  },
  {
    slug: 'hex-rgb-and-hsl-explained',
    title: 'HEX, RGB and HSL Explained',
    description:
      'Master the three primary CSS color models—HEX, RGB, and HSL—so you can build cohesive design systems, hover states, and accessible contrasts.',
    category: 'Color & Frontend Design',
    readTime: '5 min read',
    publishedAt: '2026-03-16',
    intro:
      'Every color displayed on a monitor is ultimately mixed from red, green, and blue light, yet CSS gives designers and frontend developers three distinct notations—HEX, RGB, and HSL—each suited to a different workflow.',
    sections: [
      {
        heading: 'When to Use HEX, RGB, or HSL',
        paragraphs: [
          'HEX (#7C3AED) is compact and ideal for brand style guides and copy-pasting from design tools. RGB (rgb(124, 58, 237)) maps directly to 0–255 digital channels and pairs naturally with alpha transparency.',
          'HSL (hsl(262, 83%, 58%)) describes Hue (0–360° color wheel angle), Saturation (intensity %), and Lightness (brightness %). Because lightness is isolated cleanly, generating hover states or dark-mode tints becomes effortless.',
        ],
        subheading: 'Same Brand Color in Three Formats',
        codeTitle: 'RajDevBox Primary Purple in CSS',
        code: `:root {\n  --purple-hex: #7C3AED;\n  --purple-rgb: rgb(124, 58, 237);\n  --purple-hsl: hsl(262, 83%, 58%);\n  /* 8% darker hover shade using HSL lightness */\n  --purple-hover: hsl(262, 83%, 50%);\n}`,
      },
    ],
    faqs: [
      {
        question: 'Does HSL support transparency like RGBA?',
        answer:
          'Yes. Modern CSS supports both hsla(262, 83%, 58%, 0.5) and space-separated syntax hsl(262 83% 58% / 50%).',
      },
    ],
    relatedTools: ['color-code-converter', 'css-formatter', 'css-minifier'],
    relatedArticles: [
      'how-to-convert-hex-to-rgb',
      'how-to-format-css',
      'frontend-development-utilities',
    ],
  },
  {
    slug: 'how-to-convert-hex-to-rgb',
    title: 'How to Convert HEX to RGB',
    description:
      'Learn the exact base-16 math behind converting 3-digit and 6-digit HEX codes into RGB values—with clean JavaScript code and live tool tips.',
    category: 'Color & Frontend Design',
    readTime: '4 min read',
    publishedAt: '2026-03-19',
    intro:
      'HEX color codes are simply RGB channel values written in base-16 (hexadecimal). Understanding the two-digit pairing makes mental estimates and programmatic conversions straightforward.',
    sections: [
      {
        heading: 'Step-by-Step Base-16 Conversion',
        paragraphs: [
          'Take a 6-digit HEX string like #7C3AED and split it into three pairs: 7C (Red), 3A (Green), and ED (Blue). Multiply the first digit of each pair by 16 and add the second digit (where A=10 through F=15).',
          'For 7C: (7 × 16) + 12 = 124. For 3A: (3 × 16) + 10 = 58. For ED: (14 × 16) + 13 = 237. Together, #7C3AED equals rgb(124, 58, 237).',
        ],
        subheading: 'Reusable TypeScript Helper',
        codeTitle: 'HEX to RGB Parser Function',
        code: `function hexToRgb(hex: string) {\n  const clean = hex.replace(/^#/, '');\n  const full = clean.length === 3\n    ? clean.split('').map((c) => c + c).join('')\n    : clean;\n  const n = parseInt(full, 16);\n  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };\n}`,
      },
    ],
    faqs: [
      {
        question: 'How do 3-digit shorthand HEX codes like #0AF expand?',
        answer:
          'Each digit is duplicated: #0AF expands to #00AAFF, which converts to rgb(0, 170, 255).',
      },
    ],
    relatedTools: ['color-code-converter', 'css-formatter', 'html-formatter'],
    relatedArticles: [
      'hex-rgb-and-hsl-explained',
      'how-to-format-css',
      'frontend-development-utilities',
    ],
  },
  {
    slug: 'best-free-online-developer-tools',
    title: 'Best Free Online Developer Tools',
    description:
      'A curated rundown of the most impactful free browser-based utilities every programmer bookmarks for daily formatting, encoding, and debugging.',
    category: 'Developer Guides',
    readTime: '5 min read',
    publishedAt: '2026-03-22',
    intro:
      'Even with a heavily customized IDE, developers constantly need quick standalone utilities to inspect an API payload, decode a URL parameter, test a regular expression, or compute a SHA-256 checksum without spinning up a scratch project.',
    sections: [
      {
        heading: 'High-Impact Browser Utilities Worth Bookmarking',
        paragraphs: [
          'The highest-value browser utilities share three qualities: zero login friction, real open-source parsing engines (such as Prettier and Terser), and strict local client-side execution so proprietary snippets remain private.',
          'Core daily standouts include a JSON Formatter & Validator for API triage, a live Regex Tester with capture group tables, a UTF-8 Base64 & URL Encoder/Decoder, a cryptographic UUID v4 generator, a Unix Timestamp converter, and a Web Crypto SHA hash calculator.',
        ],
        subheading: 'Quick Daily Toolkit Mapping',
        codeTitle: 'Task -> Recommended RajDevBox Tool',
        code: `Inspect API payload       -> /json-formatter & /json-validator\nMinify production assets  -> /code-minifier & /javascript-minifier\nDebug OAuth query strings -> /url-decoder & /base64-decoder\nGenerate test IDs & dates -> /uuid-generator & /timestamp-converter`,
      },
    ],
    faqs: [
      {
        question: 'Why prefer client-side browser tools over server-side utility sites?',
        answer:
          'Client-side utilities respond instantaneously with zero network round-trip latency and guarantee your code or tokens are never transmitted to remote servers.',
      },
    ],
    relatedTools: ['json-formatter', 'regex-tester', 'code-minifier'],
    relatedArticles: [
      'essential-tools-for-web-developers',
      'developer-productivity-tips-and-tools',
      'frontend-development-utilities',
    ],
  },
  {
    slug: 'essential-tools-for-web-developers',
    title: 'Essential Tools for Web Developers',
    description:
      'Discover the core web development utilities that bridge backend APIs, frontend styling, security verification, and asset optimization.',
    category: 'Developer Guides',
    readTime: '5 min read',
    publishedAt: '2026-03-25',
    intro:
      'Modern web engineering spans markup, stylesheets, TypeScript/JavaScript bundles, HTTP headers, cryptographic checksums, and structured JSON payloads. Having reliable browser utilities ready streamlines every phase from prototype to deployment.',
    sections: [
      {
        heading: 'From Development to Production Optimization',
        paragraphs: [
          'During active development, formatters (JSON, HTML, CSS, JavaScript) and interactive testers (Regex Tester, Color Code Converter) accelerate troubleshooting and design handoff.',
          'Before shipping to production, minifiers (HTML, CSS, and Terser-based JavaScript compression) verify how aggressively static bundles can shrink while preserving syntax integrity.',
        ],
        subheading: 'Checking Payload Hygiene Before Release',
        codeTitle: 'Pre-Deployment Verification Checklist',
        code: `1. Validate JSON config manifests against RFC 8259\n2. Verify regex patterns against edge-case inputs\n3. Check brand color WCAG contrast ratios (>= 4.5:1 for AA)\n4. Minify standalone CSS/JS/HTML assets for faster FCP`,
      },
    ],
    faqs: [
      {
        question: 'Do I still need browser tools if I use VS Code extensions?',
        answer:
          'Yes—browser utilities require zero workspace setup when debugging on another machine, reviewing logs from mobile devices, or isolating one-off payload conversions.',
      },
    ],
    relatedTools: ['json-validator', 'javascript-formatter', 'color-code-converter'],
    relatedArticles: [
      'best-free-online-developer-tools',
      'frontend-development-utilities',
      'how-to-optimize-website-code',
    ],
  },
  {
    slug: 'frontend-development-utilities',
    title: 'Frontend Development Utilities',
    description:
      'Speed up UI engineering with dedicated HTML/CSS/JS formatters, minifiers, WCAG color converters, and live regex validation.',
    category: 'Color & Frontend Design',
    readTime: '5 min read',
    publishedAt: '2026-03-28',
    intro:
      'Frontend engineers juggle semantic HTML accessibility, responsive CSS architecture, accessible color contrast, and lean JavaScript bundles. Purpose-built frontend utilities eliminate repetitive manual math and formatting.',
    sections: [
      {
        heading: 'Core Frontend Utility Workflows',
        paragraphs: [
          'Use the Color Code Converter to translate design-system HEX tokens into HSL for programmatic dark-mode shades while verifying WCAG 2.1 contrast ratios immediately.',
          'Use Prettier-backed HTML, CSS, and JavaScript formatters to clean exported templates, then verify production payload reduction using dedicated HTML, CSS, and Terser JS minifiers.',
        ],
        subheading: 'Accessible Color & Clean Markup Together',
        codeTitle: 'Checking Design Token Contrast & Formatting',
        code: `/* Primary button verified at > 5.7:1 contrast on white */\n.cta-button {\n  background-color: #7c3aed;\n  color: #ffffff;\n  border-radius: 16px;\n}`,
      },
    ],
    faqs: [
      {
        question: 'What WCAG contrast ratio should normal UI body text achieve?',
        answer:
          'WCAG 2.1 Level AA requires at least 4.5:1 contrast for normal body text and 3:1 for large headings (18pt+ or 14pt bold).',
      },
    ],
    relatedTools: ['color-code-converter', 'html-formatter', 'css-formatter'],
    relatedArticles: [
      'hex-rgb-and-hsl-explained',
      'html-formatting-best-practices',
      'how-to-format-css',
    ],
  },
  {
    slug: 'how-to-optimize-website-code',
    title: 'How to Optimize Website Code',
    description:
      'Actionable techniques for optimizing website HTML, CSS, JavaScript, and JSON payloads to boost Core Web Vitals and page speed.',
    category: 'Performance & Minification',
    readTime: '6 min read',
    publishedAt: '2026-04-01',
    intro:
      'Website speed directly impacts user retention, conversion rates, and search visibility. Clean code optimization starts by trimming unnecessary bytes from HTML, CSS, and JavaScript assets before they ever reach the network.',
    sections: [
      {
        heading: 'Four High-Leverage Code Optimizations',
        paragraphs: [
          'First, minify HTML, CSS, and JavaScript in production to remove comments, dead code, and formatting whitespace. Second, eliminate unused CSS selectors and third-party scripts that block main-thread hydration.',
          'Third, compress static responses with Brotli or Gzip and set long-lived immutable cache headers on hashed asset filenames. Fourth, keep API JSON responses lean by omitting unused nested fields.',
        ],
        subheading: 'Measuring Before and After Optimization',
        codeTitle: 'Quantifying Byte Savings Locally',
        code: `// Always measure real UTF-8 byte delta:\nconst before = new TextEncoder().encode(rawSource).length;\nconst after  = new TextEncoder().encode(minified).length;\nconst saved  = ((before - after) / before * 100).toFixed(1) + '%';`,
      },
    ],
    faqs: [
      {
        question: 'Which Core Web Vitals benefit most from code optimization?',
        answer:
          'Smaller CSS and HTML improve First Contentful Paint (FCP) and Largest Contentful Paint (LCP), while leaner JavaScript improves Interaction to Next Paint (INP).',
      },
    ],
    relatedTools: ['code-minifier', 'html-minifier', 'javascript-minifier'],
    relatedArticles: [
      'how-to-reduce-css-and-javascript-file-size',
      'what-is-code-minification',
      'how-to-minify-html',
    ],
  },
  {
    slug: 'how-to-reduce-css-and-javascript-file-size',
    title: 'How to Reduce CSS and JavaScript File Size',
    description:
      'Practical guide to shrinking CSS and JavaScript bundle footprints via Terser minification, tree-shaking, code splitting, and clean stylesheets.',
    category: 'Performance & Minification',
    readTime: '5 min read',
    publishedAt: '2026-04-04',
    intro:
      'Bloated CSS and JavaScript files are the primary culprit behind sluggish mobile load times. Combining build-time bundling discipline with reliable minification routinely cuts asset weight by half or more.',
    sections: [
      {
        heading: 'Shrinking JavaScript Bundles',
        paragraphs: [
          'Use ES module imports (import { debounce } from ...) so bundlers can tree-shake unused exports, lazy-load heavy secondary routes with dynamic import(), and run Terser with both AST compression and variable mangling enabled.',
        ],
        subheading: 'Shrinking CSS Stylesheets',
        paragraphs2: [],
        codeTitle: 'Lean CSS & Tree-Shakeable JS Example',
        code: `// Prefer named ES module imports over importing entire utility libraries\nimport { minify } from 'terser';\n\n/* Minify production CSS to strip comments and extra delimiters */\n.badge{padding:.25rem .75rem;color:#7c3aed}`,
      },
    ],
    faqs: [
      {
        question: 'Does variable mangling in Terser break exported functions?',
        answer:
          'No. Terser only mangles internal local scope bindings while keeping module exports and object property keys safe by default.',
      },
    ],
    relatedTools: ['javascript-minifier', 'css-minifier', 'code-minifier'],
    relatedArticles: [
      'javascript-minification-explained',
      'how-to-minify-css',
      'how-to-optimize-website-code',
    ],
  },
  {
    slug: 'common-json-errors-and-how-to-fix-them',
    title: 'Common JSON Errors and How to Fix Them',
    description:
      'Fix the 7 most frequent JSON parsing errors—trailing commas, single quotes, unescaped newlines, comments, and NaN—in seconds.',
    category: 'JSON & Data',
    readTime: '5 min read',
    publishedAt: '2026-04-07',
    intro:
      'Every developer has encountered "Unexpected token } in JSON at position..." during a deployment or API integration. Most JSON syntax errors stem from mixing JavaScript object literal habits with strict RFC 8259 JSON rules.',
    sections: [
      {
        heading: 'Top 5 JSON Mistakes and Instant Fixes',
        paragraphs: [
          '1. Trailing commas after the last property in an object or array. 2. Single quotes around keys or strings instead of mandatory double quotes. 3. Unquoted object keys (like { port: 3000 }).',
          '4. Inline // or /* */ comments left inside JSON configuration files. 5. Raw unescaped line breaks or unescaped backslashes (\\) inside string literals—Windows file paths must double every backslash (\\\\).',
        ],
        subheading: 'Broken vs. Fixed JSON Reference',
        codeTitle: 'Fixing Multiple JSON Violations at Once',
        code: `// BROKEN (trailing comma, single quotes, comment, raw backslash)\n{\n  'path': 'C:\\dev\\app', // project root\n  "enabled": true,\n}\n\n// VALID RFC 8259 JSON\n{\n  "path": "C:\\\\dev\\\\app",\n  "enabled": true\n}`,
      },
    ],
    faqs: [
      {
        question: 'Why does JSON reject undefined, NaN, and Infinity?',
        answer:
          'RFC 8259 only defines finite decimal numbers and null so JSON remains completely language-agnostic across C, Go, Python, Java, and JavaScript.',
      },
    ],
    relatedTools: ['json-validator', 'json-formatter', 'code-minifier'],
    relatedArticles: [
      'how-to-validate-json-online',
      'what-is-json-and-how-to-format-json',
      'json-formatter-vs-json-validator',
    ],
  },
  {
    slug: 'developer-productivity-tips-and-tools',
    title: 'Developer Productivity Tips and Tools',
    description:
      'High-signal habits, keyboard shortcuts, and client-side browser utilities that keep programmers in deep focus and ship cleaner code faster.',
    category: 'Developer Guides',
    readTime: '5 min read',
    publishedAt: '2026-04-10',
    intro:
      'True developer productivity is not about typing faster—it is about eliminating context-switching friction, automating formatting decisions, and keeping trustworthy diagnostic tools one shortcut away.',
    sections: [
      {
        heading: 'Automate Mechanical Work & Bookmark Instant Utilities',
        paragraphs: [
          'Automate code formatting with Prettier so style nitpicks disappear from pull requests. Keep a lean bookmark folder (or RajDevBox’s local bookmarks & Ctrl+K quick search) for instant JSON validation, Base64/URL inspection, Unix timestamp conversion, and regex testing.',
          'Break ambiguous debugging into verifiable small checks: validate data shape first, isolate regular expressions against minimal sample text, and verify cryptographic hashes deterministically.',
        ],
        subheading: 'Keyboard-First Navigation on RajDevBox',
        codeTitle: 'Fast Developer Utility Shortcuts',
        code: `Ctrl + K / Cmd + K  -> Open instant tool & guide search anywhere on RajDevBox\nBookmark icon       -> Pin your daily utilities to the homepage locally\nLight / Dark toggle -> Match your IDE theme for late-night debugging`,
      },
    ],
    faqs: [
      {
        question: 'How do bookmarks work on RajDevBox without an account?',
        answer:
          'RajDevBox stores your bookmarked tool slugs and theme preference locally in browser localStorage—giving instant access with zero sign-up.',
      },
    ],
    relatedTools: ['json-formatter', 'regex-tester', 'uuid-generator'],
    relatedArticles: [
      'best-free-online-developer-tools',
      'essential-tools-for-web-developers',
      'javascript-formatting-guide',
    ],
  },
];
