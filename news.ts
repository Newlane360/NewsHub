export interface NewsArticle {
  id: string;
  title: string;
  description: string;
  url: string;
  urlToImage: string;
  publishedAt: string;
  source: {
    id: string | null;
    name: string;
  };
  author: string | null;
  content: string;
  category?: string;
}

export type NewsCategory = 'political' | 'business' | 'technology' | 'entertainment' | 'sports';

export interface NewsCategoryConfig {
  id: NewsCategory;
  label: string;
  apiCategory: string;
  color: string;
}
