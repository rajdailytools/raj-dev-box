import { ArticleDefinition } from './articles';

export const ARTICLES_PART_2: ArticleDefinition[] = [
  {
    slug: 'base64-encoding-explained',
    title: 'Base64 Encoding Explained',
    description:
      'Understand how Base64 maps binary and UTF-8 bytes into 64 ASCII characters, why = padding exists, and where Base64 is used in web development.',
    category: 'Encoding & Web Standards',
    readTime: '5 min read',
    publishedAt: '2026-02-11',
    intro:
      'Base64 converts arbitrary binary data or UTF-8 text into a safe 64-character ASCII alphabet (A–Z, a–z, 0–9, +, /). It solves a classic engineering problem: transporting raw bytes safely through text-only channels like JSON, HTTP headers, and email.',
    sections: [
      {
        heading: 'How Base64 Groups Bits',
        paragraphs: [
          'Base64 reads input 3 bytes (24 bits) at a time and splits those 24 bits into four 6-bit numbers ranging from 0 to 63. Each 6-bit number indexes directly into the 64-character lookup table.',
          'Because 3 bytes become 4 ASCII characters, Base64 output is always approximately 33% larger than the original byte sequence. When input bytes are not a multiple of 3, one or two "=" padding characters complete the final 4-character block.',
        ],
        subheading: 'Handling UTF-8 Safely in JavaScript',
        codeTitle: 'UTF-8 Safe Encoding Pattern',
        code: `const bytes = new TextEncoder().encode('RajDevBox — Dev Tools');\nconst binary = String.fromCharCode(...bytes);\nconst base64 = btoa(binary);\n// Output: UmFqRGV2Qm94IOKAlCBEZXYgVG9vbHM=`,
      },
      {
        heading: 'Standard vs. URL-Safe Base64',
        paragraphs: [
          'Standard Base64 uses + and /, which have special meanings in URLs. URL-safe Base64 (RFC 4648 Section 5, used by JWTs) swaps + for -, / for _, and usually omits trailing = padding.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Why does Base64 increase data size by about 33%?',
        answer:
          'Every 3 raw bytes (24 bits) are represented using 4 ASCII characters (32 bits), creating a 4/3 size expansion ratio.',
      },
    ],
    relatedTools: ['base64-encoder', 'base64-decoder', 'url-encoder'],
    relatedArticles: [
      'base64-encoding-vs-encryption',
      'how-url-encoding-works',
      'sha-256-hashing-explained',
    ],
  },
  {
    slug: 'base64-encoding-vs-encryption',
    title: 'Base64 Encoding vs Encryption',
    description:
      'Avoid critical security mistakes by understanding the exact difference between Base64 encoding, symmetric encryption, and cryptographic hashing.',
    category: 'Security & Encoding',
    readTime: '5 min read',
    publishedAt: '2026-02-14',
    intro:
      'One of the most frequent security misconceptions among junior developers is treating Base64 strings as "encrypted" data. Although Base64 looks scrambled to the human eye, it provides zero confidentiality.',
    sections: [
      {
        heading: 'Three Distinct Primitives: Encoding, Encryption, and Hashing',
        paragraphs: [
          'Encoding (Base64, URL percent-encoding) transforms data format for safe transport using a public algorithm with no secret key—anyone can reverse it instantly.',
          'Encryption (AES-GCM, ChaCha20) protects confidentiality by locking plaintext with a secret cryptographic key. Without the key, ciphertext cannot be read.',
          'Hashing (SHA-256, SHA-512) produces a fixed-length one-way fingerprint used for integrity verification—even with the algorithm, a hash cannot be reversed back to the original input.',
        ],
        subheading: 'Practical Comparison',
        codeTitle: 'Comparing Outputs for the Same Input',
        code: `Input:   "api-secret"\nBase64:  "YXBpLXNlY3JldA=="   // Instantly reversible by anyone\nSHA-256: "7b3c...91fa"        // One-way digest, cannot be decrypted\nAES-GCM: <ciphertext + IV>    // Reversible ONLY with secret key`,
      },
    ],
    faqs: [
      {
        question: 'Are JWT payloads encrypted because they are Base64-encoded?',
        answer:
          'No! Standard JWS tokens (JSON Web Signatures) only Base64URL-encode the header and payload. Anyone holding the token can decode and read its claims—never store passwords inside a JWT.',
      },
    ],
    relatedTools: ['base64-encoder', 'base64-decoder', 'hash-generator'],
    relatedArticles: [
      'base64-encoding-explained',
      'sha-256-hashing-explained',
      'sha-256-vs-sha-512',
    ],
  },
  {
    slug: 'how-url-encoding-works',
    title: 'How URL Encoding Works',
    description:
      'Master RFC 3986 percent-encoding, reserved URL delimiters, and when to call encodeURIComponent vs encodeURI in JavaScript.',
    category: 'Encoding & Web Standards',
    readTime: '4 min read',
    publishedAt: '2026-02-17',
    intro:
      'URLs can only contain a limited set of unreserved ASCII characters (A–Z, a–z, 0–9, -, _, ., ~). Any space, Unicode letter, or reserved punctuation inside a parameter value must be percent-encoded so servers parse query strings unambiguously.',
    sections: [
      {
        heading: 'How Percent-Encoding Maps Characters',
        paragraphs: [
          'Percent-encoding converts a character into its UTF-8 byte sequence and writes each byte as a "%" followed by two hexadecimal digits. A space (0x20) becomes %20, an ampersand becomes %26, and multibyte Unicode characters expand to multiple %XX sequences.',
        ],
        subheading: 'encodeURIComponent vs. encodeURI',
        codeTitle: 'Choosing the Right JavaScript Function',
        code: `const redirect = 'https://rajdevbox.online/tools?a=1&b=2';\n\n// Correct for query parameter values:\nconst url = \`/login?next=\${encodeURIComponent(redirect)}\`;\n// /login?next=https%3A%2F%2Frajdevbox.online%2Ftools%3Fa%3D1%26b%3D2`,
      },
      {
        heading: 'Avoiding Double-Encoding Bugs',
        paragraphs: [
          'When you see %2520 in an access log, the string was encoded twice (%20 became %2520 because "%" encodes to %25). Always build query strings using URLSearchParams or encode values exactly once at the serialization boundary.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Why do form submissions sometimes encode spaces as "+" instead of "%20"?',
        answer:
          'The application/x-www-form-urlencoded specification historically maps spaces to "+", whereas RFC 3986 path and query encoding uses "%20".',
      },
    ],
    relatedTools: ['url-encoder', 'url-decoder', 'base64-encoder'],
    relatedArticles: [
      'base64-encoding-explained',
      'essential-tools-for-web-developers',
      'best-free-online-developer-tools',
    ],
  },
  {
    slug: 'uuid-explained-types-and-uses',
    title: 'UUID Explained: Types and Uses',
    description:
      'Explore RFC 4122 and RFC 9562 UUID versions (v1, v4, v5, v7), 128-bit structure, and when to choose random vs. time-ordered UUIDs.',
    category: 'Developer Utilities',
    readTime: '5 min read',
    publishedAt: '2026-02-20',
    intro:
      'A Universally Unique Identifier (UUID) is a 128-bit label written as 32 hexadecimal digits split into five hyphen-separated groups (8-4-4-4-12). UUIDs allow distributed services to mint primary keys independently without a central auto-increment coordinator.',
    sections: [
      {
        heading: 'Anatomy of a UUID v4 String',
        paragraphs: [
          'In a standard UUID like f47ac10b-58cc-4372-a567-0e02b2c3d479, 6 bits are reserved for version and variant metadata while the remaining 122 bits are generated from a cryptographically secure random source.',
          'The 13th hexadecimal character always indicates the UUID version (4 for random UUID v4), and the 17th character is always 8, 9, a, or b to identify the RFC 4122 variant.',
        ],
        subheading: 'Comparing Major UUID Versions',
        codeTitle: 'UUID Version Summary',
        code: `UUID v1: Timestamp + MAC address (leaks hardware/time info)\nUUID v4: 122 bits CSPRNG randomness (best general-purpose default)\nUUID v5: Deterministic SHA-1 hash of namespace + name\nUUID v7: Unix millisecond timestamp + random (sortable DB indexes)`,
      },
    ],
    faqs: [
      {
        question: 'Are UUID v4 values safe for public URLs?',
        answer:
          'Yes. Because UUID v4 values are unpredictable and non-sequential, they prevent attackers from enumerating records simply by incrementing /users/101 to /users/102.',
      },
    ],
    relatedTools: ['uuid-generator', 'hash-generator', 'timestamp-converter'],
    relatedArticles: [
      'how-to-generate-uuid-values',
      'unix-timestamp-explained',
      'best-free-online-developer-tools',
    ],
  },
  {
    slug: 'how-to-generate-uuid-values',
    title: 'How to Generate UUID Values',
    description:
      'Learn how to generate cryptographically secure UUID v4 values in browsers, Node.js, Python, and PostgreSQL—plus bulk generation tips.',
    category: 'Developer Utilities',
    readTime: '4 min read',
    publishedAt: '2026-02-23',
    intro:
      'Modern runtimes ship native, cryptographically secure UUID generators out of the box—eliminating the need for legacy Math.random() hacks that risk collisions under load.',
    sections: [
      {
        heading: 'Native UUID Generation Across Popular Languages',
        paragraphs: [
          'In modern browsers and Node.js 19+, crypto.randomUUID() produces a compliant RFC 4122 Version 4 UUID in one line with zero external dependencies.',
        ],
        subheading: 'Code Examples',
        codeTitle: 'Browser / Node.js / Python / SQL',
        code: `// Browser & Node.js\nconst id = crypto.randomUUID();\n\n// Python\nimport uuid\nid = str(uuid.uuid4())\n\n// PostgreSQL\nSELECT gen_random_uuid();`,
      },
      {
        heading: 'Bulk UUID Generation for Seed Data & Testing',
        paragraphs: [
          'When preparing database seed scripts, mock JSON fixtures, or API integration tests, use the RajDevBox UUID Generator to mint up to 100 cryptographic UUIDs formatted as plain lines, quoted CSV, or a ready-to-paste JSON array.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Why should I avoid generating UUIDs with Math.random()?',
        answer:
          'Math.random() is a non-cryptographic pseudo-random generator with limited internal state and predictable outputs. Always use Web Crypto (crypto.randomUUID or crypto.getRandomValues).',
      },
    ],
    relatedTools: ['uuid-generator', 'json-formatter', 'hash-generator'],
    relatedArticles: [
      'uuid-explained-types-and-uses',
      'developer-productivity-tips-and-tools',
      'essential-tools-for-web-developers',
    ],
  },
  {
    slug: 'regular-expressions-explained',
    title: 'Regular Expressions Explained',
    description:
      'Demystify regular expression syntax—character classes, quantifiers, anchors, capture groups, and regex flags with clear examples.',
    category: 'Testing & Regex',
    readTime: '6 min read',
    publishedAt: '2026-02-26',
    intro:
      'Regular expressions (regex) provide a compact pattern-matching language supported by nearly every programming language, text editor, and command-line utility. Once you learn its core tokens, complex text extraction takes seconds.',
    sections: [
      {
        heading: 'Essential Regex Tokens Every Developer Uses',
        paragraphs: [
          'Anchors (^ and $) assert the start and end of a line or string without consuming characters. Character classes like \\d (digit), \\w (word character), \\s (whitespace), and custom sets like [A-Fa-f0-9] define which characters can match.',
          'Quantifiers specify repetition: * means zero or more, + means one or more, ? means optional (0 or 1), and {m,n} matches between m and n occurrences.',
        ],
        subheading: 'Capture Groups and Flags',
        codeTitle: 'Parsing ISO Dates with Named Capture Groups',
        code: `const regex = /(?<year>\\d{4})-(?<month>\\d{2})-(?<day>\\d{2})/g;\nconst match = regex.exec('Release date: 2026-12-09');\n// match.groups -> { year: '2026', month: '12', day: '09' }`,
      },
    ],
    faqs: [
      {
        question: 'What is the difference between greedy and lazy quantifiers?',
        answer:
          'A greedy quantifier like .* matches as many characters as possible, whereas adding a question mark (.*?) makes it lazy so it stops at the earliest possible match.',
      },
    ],
    relatedTools: ['regex-tester', 'javascript-formatter', 'json-validator'],
    relatedArticles: [
      'regex-testing-guide-for-beginners',
      'developer-productivity-tips-and-tools',
      'essential-tools-for-web-developers',
    ],
  },
  {
    slug: 'regex-testing-guide-for-beginners',
    title: 'Regex Testing Guide for Beginners',
    description:
      'A practical step-by-step workflow for writing, testing, and debugging regular expressions safely while avoiding catastrophic backtracking.',
    category: 'Testing & Regex',
    readTime: '5 min read',
    publishedAt: '2026-03-01',
    intro:
      'Writing a complex regular expression in one shot almost always leads to edge-case bugs. Testing incrementally against both valid and invalid sample strings turns regex authoring into a predictable process.',
    sections: [
      {
        heading: 'Build Patterns Incrementally',
        paragraphs: [
          'Start by matching the smallest concrete token (such as a 4-digit year), verify highlights in the RajDevBox Regex Tester, and layer separators and capture groups one piece at a time.',
          'Always include negative test cases—strings that should NOT match—to confirm your anchors (^ and $) and word boundaries (\\b) prevent accidental partial matches.',
        ],
        subheading: 'Watch Out for Catastrophic Backtracking',
        codeTitle: 'Prefer Specific Character Classes Over Nested Quantifiers',
        code: `// Avoid nested ambiguous quantifiers like (a+)+\n// Prefer explicit, bounded character classes:\n^[a-z0-9]+(?:-[a-z0-9]+)*$  // Clean URL slug matcher`,
      },
    ],
    faqs: [
      {
        question: 'Why does my dot (.) fail to match across multiple lines?',
        answer:
          'By default, "." matches any character except newline breaks. Toggle the "s" (dotAll) flag if you want "." to include line breaks.',
      },
    ],
    relatedTools: ['regex-tester', 'url-decoder', 'javascript-formatter'],
    relatedArticles: [
      'regular-expressions-explained',
      'javascript-formatting-guide',
      'best-free-online-developer-tools',
    ],
  },
  {
    slug: 'unix-timestamp-explained',
    title: 'Unix Timestamp Explained',
    description:
      'Understand Unix epoch time (January 1, 1970 UTC), seconds vs. milliseconds, timezone neutrality, and the Year 2038 32-bit integer limit.',
    category: 'Developer Utilities',
    readTime: '4 min read',
    publishedAt: '2026-03-04',
    intro:
      'A Unix timestamp (also called POSIX time or Epoch time) is a single integer counting how many seconds have elapsed since 00:00:00 UTC on January 1, 1970—excluding leap seconds.',
    sections: [
      {
        heading: 'Why Engineering Systems Rely on Epoch Integers',
        paragraphs: [
          'Unlike formatted strings ("04/05/2026" — is that April 5 or May 4?), a Unix timestamp is completely unambiguous, immune to daylight saving shifts, compact to index in databases, and trivial to subtract when computing elapsed durations.',
        ],
        subheading: 'Seconds vs. Milliseconds & Year 2038',
        codeTitle: 'Epoch Units in Practice',
        code: `// Unix Seconds (10 digits — JWT exp/iat, Linux, PostgreSQL)\n1735689600   // 2025-01-01T00:00:00.000Z\n\n// Unix Milliseconds (13 digits — JavaScript Date.now(), Java)\n1735689600000`,
      },
      {
        heading: 'The Year 2038 Limit',
        paragraphs: [
          'Signed 32-bit integers overflow at 2,147,483,647 seconds (January 19, 2038 at 03:14:07 UTC). Modern 64-bit systems and JavaScript Number timestamps safely represent dates thousands of years into the future.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can a Unix timestamp be negative?',
        answer:
          'Yes. Negative Unix timestamps represent instants prior to January 1, 1970 UTC (for example, -86400 represents December 31, 1969 UTC).',
      },
    ],
    relatedTools: ['timestamp-converter', 'uuid-generator', 'json-formatter'],
    relatedArticles: [
      'how-to-convert-unix-timestamps',
      'uuid-explained-types-and-uses',
      'essential-tools-for-web-developers',
    ],
  },
  {
    slug: 'how-to-convert-unix-timestamps',
    title: 'How to Convert Unix Timestamps',
    description:
      'Convert Unix seconds and milliseconds to UTC ISO-8601 and local dates in JavaScript, Python, SQL, and online tools without timezone mistakes.',
    category: 'Developer Utilities',
    readTime: '4 min read',
    publishedAt: '2026-03-07',
    intro:
      'The most common bug when converting Unix timestamps in JavaScript is passing a 10-digit seconds integer directly to new Date(ts)—landing your app unexpectedly in January 1970! Remembering to multiply seconds by 1,000 prevents the issue.',
    sections: [
      {
        heading: 'Converting Timestamps in JavaScript & Python',
        paragraphs: [
          'JavaScript’s Date constructor expects milliseconds, whereas APIs like JWT tokens and Stripe webhooks typically supply seconds. Always check the digit count (10 digits = seconds, 13 digits = milliseconds).',
        ],
        subheading: 'Quick Reference Code',
        codeTitle: 'Safe Bidirectional Conversion',
        code: `// JavaScript: Unix seconds -> ISO UTC string\nconst sec = 1735689600;\nconst iso = new Date(sec * 1000).toISOString();\n\n// JavaScript: Current Unix seconds\nconst nowSec = Math.floor(Date.now() / 1000);`,
      },
    ],
    faqs: [
      {
        question: 'Why should APIs transmit UTC ISO-8601 or Unix timestamps instead of local time?',
        answer:
          'Transmitting UTC or epoch values keeps backend storage timezone-neutral; only the client UI should localize dates into the viewer’s regional timezone.',
      },
    ],
    relatedTools: ['timestamp-converter', 'json-formatter', 'regex-tester'],
    relatedArticles: [
      'unix-timestamp-explained',
      'what-is-json-and-how-to-format-json',
      'developer-productivity-tips-and-tools',
    ],
  },
  {
    slug: 'sha-256-hashing-explained',
    title: 'SHA-256 Hashing Explained',
    description:
      'Learn how SHA-256 produces deterministic 256-bit cryptographic digests, why it is strictly one-way, and how to compute it with Web Crypto.',
    category: 'Security & Cryptography',
    readTime: '5 min read',
    publishedAt: '2026-03-10',
    intro:
      'SHA-256 (Secure Hash Algorithm 256-bit) is part of the SHA-2 cryptographic family designed by the NSA and published by NIST. It maps any input message—from a single character to a multi-gigabyte release image—into a unique 64-character hexadecimal fingerprint.',
    sections: [
      {
        heading: 'Key Properties of Cryptographic Hash Functions',
        paragraphs: [
          'SHA-256 is deterministic (the same input always produces the exact same digest), fast to compute, pre-image resistant (you cannot reverse a digest back into the input), and exhibits a strong avalanche effect where altering one bit scrambles roughly half of the output bits.',
        ],
        subheading: 'Computing SHA-256 Natively in Browsers',
        codeTitle: 'Web Crypto SubtleCrypto API',
        code: `async function sha256(message) {\n  const data = new TextEncoder().encode(message);\n  const hashBuffer = await crypto.subtle.digest('SHA-256', data);\n  return [...new Uint8Array(hashBuffer)]\n    .map((b) => b.toString(16).padStart(2, '0'))\n    .join('');\n}`,
      },
      {
        heading: 'Important Note About Password Storage',
        paragraphs: [
          'While SHA-256 is excellent for file integrity checksums, Git commits, and HMAC webhook signatures, fast unsalted SHA-256 should never be used alone for storing user passwords. Password storage requires slow, salted key-derivation functions such as Argon2id, scrypt, or bcrypt.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can a SHA-256 hash be decrypted?',
        answer:
          'No. SHA-256 is a one-way cryptographic hash function, not encryption. There is no decryption key or inverse formula.',
      },
    ],
    relatedTools: ['hash-generator', 'base64-encoder', 'uuid-generator'],
    relatedArticles: [
      'sha-256-vs-sha-512',
      'base64-encoding-vs-encryption',
      'uuid-explained-types-and-uses',
    ],
  },
];
