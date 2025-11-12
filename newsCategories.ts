import { NewsCategoryConfig } from '../types/news';

export const NEWS_CATEGORIES: NewsCategoryConfig[] = [
  { id: 'political', label: 'Political', apiCategory: 'politics', color: '#3b82f6' },
  { id: 'business', label: 'Business', apiCategory: 'business', color: '#10b981' },
  { id: 'technology', label: 'Technology', apiCategory: 'technology', color: '#8b5cf6' },
  { id: 'entertainment', label: 'Entertainment', apiCategory: 'entertainment', color: '#f59e0b' },
  { id: 'sports', label: 'Sport', apiCategory: 'sports', color: '#ef4444' },
];

export const NEWS_API_KEY = import.meta.env.VITE_NEWS_API_KEY || 'YOUR_API_KEY_HERE';
export const NEWS_API_BASE_URL = 'https://newsapi.org/v2';
