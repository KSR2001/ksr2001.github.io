import type { BilingualText } from './portfolio-documents';

type BlogArticle = {
  id: string;
  title: BilingualText;
  summary: BilingualText;
  categories: readonly string[];
  date: string;
  content: readonly BilingualText[];
  readingMinutes: number;
  tags: readonly string[];
  references?: readonly { title: BilingualText; url: string }[];
  relatedProjects?: readonly string[];
  relatedResearch?: readonly string[];
  thumbnail?: { src: string; alt: BilingualText };
  status: 'draft' | 'published';
};

const articles: readonly BlogArticle[] = [];

export const publishedArticles = articles.filter(({ status }) => status === 'published');
