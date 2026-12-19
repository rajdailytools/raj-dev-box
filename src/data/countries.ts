export type CountrySlug =
  | 'india'
  | 'usa'
  | 'uk'
  | 'canada'
  | 'australia'
  | 'germany'
  | 'france'
  | 'uae'
  | 'singapore'
  | 'japan';

export interface CountryConfig {
  slug: CountrySlug;
  name: string;
  shortName: string;
  flag: string;
  code: string;
  region: string;
  primaryTimezone: string;
  timezoneLabel: string;
  locale: string;
  currency: string;
  dateFormatExample: string;
  numberFormatExample: number;
  ecosystemSummary: string;
  developerNotes: string[];
  popularToolSlugs: string[];
  seoTitle: string;
  seoDescription: string;
}

export const COUNTRIES: CountryConfig[] = [
  {
    slug: 'india',
    name: 'India',
    shortName: 'India',
    flag: 'IN',
    code: 'IN',
    region: 'South Asia',
    primaryTimezone: 'Asia/Kolkata',
    timezoneLabel: 'IST (UTC+05:30)',
    locale: 'en-IN',
    currency: 'INR',
    dateFormatExample: 'DD/MM/YYYY',
    numberFormatExample: 1234567.89,
    ecosystemSummary:
      'Built for India’s massive full-stack, SaaS, UPI fintech, and enterprise engineering hubs across Bengaluru, Hyderabad, Pune, Delhi NCR, and Chennai.',
    developerNotes: [
      'Local timestamps default cleanly to Asia/Kolkata (IST, UTC+05:30) with ISO-8601 comparison.',
      'Indian number grouping (12,34,567.89) and DD/MM/YYYY date conventions are handy when testing API responses.',
      'Fast client-side tools work smoothly even on variable mobile or office bandwidth.',
    ],
    popularToolSlugs: ['json-formatter', 'jwt-decoder', 'csv-to-json-converter', 'regex-tester', 'sql-formatter', 'uuid-generator'],
    seoTitle: 'Developer Tools for India – Free Coding Utilities (IST) | RajDevBox',
    seoDescription:
      'Explore free online developer tools tailored for engineers in India. JSON formatter, JWT decoder, SQL beautifier, Regex tester, and IST timestamp converter.',
  },
  {
    slug: 'usa',
    name: 'United States',
    shortName: 'USA',
    flag: 'US',
    code: 'US',
    region: 'North America',
    primaryTimezone: 'America/New_York',
    timezoneLabel: 'ET (UTC−05:00 / −04:00)',
    locale: 'en-US',
    currency: 'USD',
    dateFormatExample: 'MM/DD/YYYY',
    numberFormatExample: 1234567.89,
    ecosystemSummary:
      'Designed for cloud-native, AI, frontend, and DevOps teams working across Silicon Valley, Seattle, Austin, New York, and remote US timezones.',
    developerNotes: [
      'Preview live US Eastern Time (America/New_York) alongside UTC ISO-8601 for webhook and log debugging.',
      'Keep sensitive API payloads, OAuth/JWT tokens, and staging JSON inside browser memory with zero server uploads.',
      'Compare MM/DD/YYYY frontend formats against UTC epoch values in REST and GraphQL integrations.',
    ],
    popularToolSlugs: ['json-formatter', 'json-validator', 'jwt-decoder', 'code-minifier', 'base64-encoder', 'text-diff-checker'],
    seoTitle: 'Developer Tools for United States – Free Coding Utilities | RajDevBox',
    seoDescription:
      'Free browser-based developer tools for US software engineers. Format JSON, decode JWTs, minify JS/CSS, test regex, and convert UTC timestamps.',
  },
  {
    slug: 'uk',
    name: 'United Kingdom',
    shortName: 'UK',
    flag: 'GB',
    code: 'GB',
    region: 'Europe',
    primaryTimezone: 'Europe/London',
    timezoneLabel: 'GMT / BST (UTC+00:00 / +01:00)',
    locale: 'en-GB',
    currency: 'GBP',
    dateFormatExample: 'DD/MM/YYYY',
    numberFormatExample: 1234567.89,
    ecosystemSummary:
      'Serving fintech, gov-tech, e-commerce, and engineering teams across London, Manchester, Edinburgh, Bristol, and Cambridge.',
    developerNotes: [
      'Reference Europe/London GMT/BST daylight saving transitions against Unix epoch timestamps.',
      'Client-side processing aligns naturally with GDPR-conscious data minimization for staging configs and sample payloads.',
      'Format Open Banking JSON, XML feeds, and CSV exports directly in the browser.',
    ],
    popularToolSlugs: ['xml-formatter', 'json-formatter', 'sql-formatter', 'hash-generator', 'timestamp-converter', 'html-entity-encoder-decoder'],
    seoTitle: 'Developer Tools for United Kingdom – Free Coding Utilities | RajDevBox',
    seoDescription:
      'Free online developer tools for programmers in the UK. JSON/XML formatters, CSV converters, SHA hash generators, and GMT/BST timestamp utilities.',
  },
  {
    slug: 'canada',
    name: 'Canada',
    shortName: 'Canada',
    flag: 'CA',
    code: 'CA',
    region: 'North America',
    primaryTimezone: 'America/Toronto',
    timezoneLabel: 'ET (UTC−05:00 / −04:00)',
    locale: 'en-CA',
    currency: 'CAD',
    dateFormatExample: 'YYYY-MM-DD',
    numberFormatExample: 1234567.89,
    ecosystemSummary:
      'Practical coding utilities for SaaS, gaming, cloud infrastructure, and bilingual web teams in Toronto, Vancouver, Montreal, and Waterloo.',
    developerNotes: [
      'Verify ISO YYYY-MM-DD dates and bilingual UTF-8 encoding using Base64, URL, and HTML entity tools.',
      'Inspect live America/Toronto time alongside Unix epoch seconds and milliseconds.',
      'Convert spreadsheet exports cleanly between CSV and JSON for analytics pipelines.',
    ],
    popularToolSlugs: ['url-encoder', 'base64-encoder', 'json-to-csv-converter', 'javascript-formatter', 'text-diff-checker', 'case-converter'],
    seoTitle: 'Developer Tools for Canada – Free Coding Utilities | RajDevBox',
    seoDescription:
      'Free browser-based developer tools for engineers in Canada. Format code, encode UTF-8 URLs & Base64, convert CSV/JSON, and validate API payloads.',
  },
  {
    slug: 'australia',
    name: 'Australia',
    shortName: 'Australia',
    flag: 'AU',
    code: 'AU',
    region: 'Oceania',
    primaryTimezone: 'Australia/Sydney',
    timezoneLabel: 'AEST / AEDT (UTC+10:00 / +11:00)',
    locale: 'en-AU',
    currency: 'AUD',
    dateFormatExample: 'DD/MM/YYYY',
    numberFormatExample: 1234567.89,
    ecosystemSummary:
      'Fast browser utilities built for product engineers, agencies, and cloud teams in Sydney, Melbourne, Brisbane, Perth, and Adelaide.',
    developerNotes: [
      'Cross-check Australia/Sydney (AEST/AEDT) local time against UTC timestamps for distributed global teams.',
      'Minify HTML, CSS, and JavaScript bundles cleanly to keep mobile web apps snappy across regional networks.',
      'Generate UUID v4 IDs, WCAG-checked color codes, and clean placeholder text on demand.',
    ],
    popularToolSlugs: ['css-minifier', 'color-code-converter', 'timestamp-converter', 'json-minifier', 'lorem-ipsum-generator', 'word-character-counter'],
    seoTitle: 'Developer Tools for Australia – Free Coding Utilities | RajDevBox',
    seoDescription:
      'Free online developer tools for Australian web developers and engineers. Minify assets, format JSON/SQL, convert colors, and check AEST/AEDT timestamps.',
  },
  {
    slug: 'germany',
    name: 'Germany',
    shortName: 'Germany',
    flag: 'DE',
    code: 'DE',
    region: 'Europe',
    primaryTimezone: 'Europe/Berlin',
    timezoneLabel: 'CET / CEST (UTC+01:00 / +02:00)',
    locale: 'de-DE',
    currency: 'EUR',
    dateFormatExample: 'DD.MM.YYYY',
    numberFormatExample: 1234567.89,
    ecosystemSummary:
      'Precision-focused, privacy-first developer utilities tailored for industrial tech, automotive, backend, and SaaS teams across Berlin, Munich, Hamburg, and Frankfurt.',
    developerNotes: [
      '100% browser-side execution ensures zero third-party data transfer for GDPR-strict engineering workflows.',
      'Compare German decimal formatting (1.234.567,89) and DD.MM.YYYY dates when validating localized API schemas.',
      'Format XML/SOAP payloads, SQL queries, and JSON configs without installing local extensions.',
    ],
    popularToolSlugs: ['xml-formatter', 'sql-formatter', 'json-validator', 'hash-generator', 'text-diff-checker', 'jwt-decoder'],
    seoTitle: 'Developer Tools for Germany – Privacy-First Coding Utilities | RajDevBox',
    seoDescription:
      'Privacy-first, client-side online developer tools for engineers in Germany. Zero server uploads for JSON, XML, SQL, JWT decoding, and SHA hashing.',
  },
  {
    slug: 'france',
    name: 'France',
    shortName: 'France',
    flag: 'FR',
    code: 'FR',
    region: 'Europe',
    primaryTimezone: 'Europe/Paris',
    timezoneLabel: 'CET / CEST (UTC+01:00 / +02:00)',
    locale: 'fr-FR',
    currency: 'EUR',
    dateFormatExample: 'DD/MM/YYYY',
    numberFormatExample: 1234567.89,
    ecosystemSummary:
      'Clean, standards-driven developer utilities for frontend, open-source, data, and AI engineering teams in Paris, Lyon, Toulouse, and Nantes.',
    developerNotes: [
      'Full UTF-8 accent support across Base64, URL encoding/decoding, HTML entity escaping, and text counters.',
      'Reference Europe/Paris CET/CEST offsets with UTC epoch timestamps for API scheduling.',
      'Format and minify HTML, CSS, and modern JavaScript directly in your browser.',
    ],
    popularToolSlugs: ['html-entity-encoder-decoder', 'url-encoder', 'html-formatter', 'css-formatter', 'word-character-counter', 'case-converter'],
    seoTitle: 'Developer Tools for France – Free Coding Utilities | RajDevBox',
    seoDescription:
      'Free browser-based developer tools for engineers in France. UTF-8 safe Base64/URL/HTML entity encoders, Prettier formatters, and GDPR-friendly utilities.',
  },
  {
    slug: 'uae',
    name: 'United Arab Emirates',
    shortName: 'UAE',
    flag: 'AE',
    code: 'AE',
    region: 'Middle East',
    primaryTimezone: 'Asia/Dubai',
    timezoneLabel: 'GST (UTC+04:00)',
    locale: 'en-AE',
    currency: 'AED',
    dateFormatExample: 'DD/MM/YYYY',
    numberFormatExample: 1234567.89,
    ecosystemSummary:
      'High-speed developer utilities serving fintech, cloud, logistics, and digital transformation teams across Dubai, Abu Dhabi, and Sharjah.',
    developerNotes: [
      'Reference Asia/Dubai (GST, UTC+04:00) live with UTC epoch time for cross-regional microservice logs.',
      'Convert JSON and CSV payloads for enterprise reporting and payment integrations locally.',
      'Test regular expressions, validate JSON webhooks, and decode JWT authentication headers securely.',
    ],
    popularToolSlugs: ['json-formatter', 'jwt-decoder', 'csv-to-json-converter', 'json-to-csv-converter', 'uuid-generator', 'timestamp-converter'],
    seoTitle: 'Developer Tools for UAE – Free Coding Utilities (GST) | RajDevBox',
    seoDescription:
      'Explore free online developer tools for programmers in Dubai, Abu Dhabi, and across the UAE. Format JSON, decode JWTs, convert CSV, and inspect GST time.',
  },
  {
    slug: 'singapore',
    name: 'Singapore',
    shortName: 'Singapore',
    flag: 'SG',
    code: 'SG',
    region: 'Southeast Asia',
    primaryTimezone: 'Asia/Singapore',
    timezoneLabel: 'SGT (UTC+08:00)',
    locale: 'en-SG',
    currency: 'SGD',
    dateFormatExample: 'DD/MM/YYYY',
    numberFormatExample: 1234567.89,
    ecosystemSummary:
      'Built for APAC regional HQ teams, fintech engineers, cloud architects, and startups building high-throughput APIs in Singapore.',
    developerNotes: [
      'Inspect Asia/Singapore (SGT, UTC+08:00) alongside UTC timestamps for multi-region APAC deployments.',
      'Compute SHA-256/384/512 checksums, decode JWT claims, and diff configuration files safely on-device.',
      'Minify production web code and validate complex JSON responses instantaneously.',
    ],
    popularToolSlugs: ['json-validator', 'hash-generator', 'jwt-decoder', 'sql-formatter', 'javascript-minifier', 'regex-tester'],
    seoTitle: 'Developer Tools for Singapore – Free Coding Utilities (SGT) | RajDevBox',
    seoDescription:
      'Free client-side developer tools for software engineers in Singapore. JSON validation, SQL formatting, SHA hashing, JWT decoding, and SGT epoch conversion.',
  },
  {
    slug: 'japan',
    name: 'Japan',
    shortName: 'Japan',
    flag: 'JP',
    code: 'JP',
    region: 'East Asia',
    primaryTimezone: 'Asia/Tokyo',
    timezoneLabel: 'JST (UTC+09:00)',
    locale: 'ja-JP',
    currency: 'JPY',
    dateFormatExample: 'YYYY/MM/DD',
    numberFormatExample: 1234567,
    ecosystemSummary:
      'Reliable, UTF-8 accurate coding utilities crafted for backend, robotics, gaming, mobile, and web engineers across Tokyo, Osaka, and Fukuoka.',
    developerNotes: [
      'Accurate multibyte UTF-8 handling for Japanese strings across Base64, URL encoding, byte counters, and JSON.',
      'Live Asia/Tokyo (JST, UTC+09:00) clock and YYYY/MM/DD date formatting preview alongside UTC epoch time.',
      'Zero-latency browser processing for XML, JSON, CSS, JavaScript, and SQL formatting.',
    ],
    popularToolSlugs: ['base64-encoder', 'url-encoder', 'json-formatter', 'xml-formatter', 'word-character-counter', 'code-minifier'],
    seoTitle: 'Developer Tools for Japan – UTF-8 Safe Coding Utilities (JST) | RajDevBox',
    seoDescription:
      'Free online developer tools for engineers in Japan. UTF-8 safe encoding, JSON/XML formatting, minification, byte counters, and JST timestamp conversion.',
  },
];

export const COUNTRY_FLAG_EMOJI: Record<CountrySlug, string> = {
  india: '🇮🇳',
  usa: '🇺🇸',
  uk: '🇬🇧',
  canada: '🇨🇦',
  australia: '🇦🇺',
  germany: '🇩🇪',
  france: '🇫🇷',
  uae: '🇦🇪',
  singapore: '🇸🇬',
  japan: '🇯🇵',
};

export function getCountryBySlug(slug: string): CountryConfig | undefined {
  return COUNTRIES.find((c) => c.slug === slug.toLowerCase());
}

export function isCountrySlug(value: string): value is CountrySlug {
  return COUNTRIES.some((c) => c.slug === value);
}
