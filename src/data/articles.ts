import { ARTICLES_PART_1 } from './articlesPart1';
import { ARTICLES_PART_2 } from './articlesPart2';
import { ARTICLES_PART_3 } from './articlesPart3';

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  paragraphs2?: string[];
  subheading?: string;
  codeTitle?: string;
  code?: string;
}

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface ArticleDefinition {
  slug: string;
  title: string;
  description: string;
  category: string;
  readTime: string;
  publishedAt: string;
  intro: string;
  sections: ArticleSection[];
  faqs: ArticleFaq[];
  relatedTools: string[];
  relatedArticles: string[];
}

export const ARTICLES: ArticleDefinition[] = [
  ...ARTICLES_PART_1,
  ...ARTICLES_PART_2,
  ...ARTICLES_PART_3,
];

export function getArticleBySlug(slug: string): ArticleDefinition | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export const ARTICLE_CATEGORIES: string[] = Array.from(
  new Set(ARTICLES.map((a) => a.category))
);
