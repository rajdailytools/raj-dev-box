import { useEffect } from 'react';

export const SITE_URL = 'https://rajdevbox.online';
export const SITE_NAME = 'RajDevBox';
export const FOUNDER_NAME = 'Raj Singh Sengar';
export const NETWORK_NAME = 'RajToolBox Network';
export const CONTACT_EMAIL = 'contact@rajdevbox.online';

export const ASSETS = {
  heroWorkspace: '/src/assets/images/hero_dev_workspace_1796874193620.jpg',
  devWorkflow: '/src/assets/images/dev_workflow_visual_1796874120055.jpg',
  browserPrivacy: '/src/assets/images/browser_privacy_visual_1796874119218.jpg',
} as const;

interface SeoHeadProps {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
  schemas?: Record<string, unknown>[];
  noindex?: boolean;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function SeoHead({
  title,
  description,
  path,
  type = 'website',
  schemas = [],
  noindex = false,
}: SeoHeadProps) {
  useEffect(() => {
    const cleanPath = path === '/' ? '/' : path.startsWith('/') ? path : `/${path}`;
    const canonicalUrl = `${SITE_URL}${cleanPath}`;

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow');
    upsertMeta('property', 'og:site_name', SITE_NAME);
    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);

    let canonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    // Clear previously injected dynamic JSON-LD blocks
    const existingScripts = document.head.querySelectorAll('script[data-rajdevbox-schema="true"]');
    existingScripts.forEach((node) => node.remove());

    schemas.forEach((schema) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-rajdevbox-schema', 'true');
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    });

    return () => {
      const scripts = document.head.querySelectorAll('script[data-rajdevbox-schema="true"]');
      scripts.forEach((node) => node.remove());
    };
  }, [title, description, path, type, schemas, noindex]);

  return null;
}

export function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: SITE_URL,
    founder: {
      '@type': 'Person',
      name: FOUNDER_NAME,
    },
    parentOrganization: {
      '@type': 'Organization',
      name: NETWORK_NAME,
    },
    email: CONTACT_EMAIL,
  };
}

export function buildWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: SITE_URL,
    description:
      'Powerful online developer tools for formatting, validating, converting, encoding and optimizing code.',
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
    },
  };
}

export function buildBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === '/' ? '/' : item.path}`,
    })),
  };
}

export function buildFaqSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}
