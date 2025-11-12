import { useState, useEffect } from 'react';
import { NewsArticle } from '../types/news';
import { fetchNewsByCategory } from '../services/newsApi';
import { NEWS_CATEGORIES } from '../config/newsCategories';

export const useNews = () => {
  const [newsByCategory, setNewsByCategory] = useState<Record<string, NewsArticle[]>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadNews = async () => {
      try {
        setLoading(true);
        const newsData: Record<string, NewsArticle[]> = {};
        
        for (const category of NEWS_CATEGORIES) {
          const articles = await fetchNewsByCategory(category.apiCategory, 12);
          newsData[category.id] = articles;
        }
        
        setNewsByCategory(newsData);
        setError(null);
      } catch (err) {
        setError('Failed to load news. Please try again later.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadNews();
  }, []);

  return { newsByCategory, loading, error };
};
