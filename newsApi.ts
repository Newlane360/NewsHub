import { NewsArticle } from '../types/news';
import { NEWS_API_KEY, NEWS_API_BASE_URL } from '../config/newsCategories';
import { generateFallbackArticles } from '../data/fallbackNews';

const USE_FALLBACK = !NEWS_API_KEY || NEWS_API_KEY === 'YOUR_API_KEY_HERE';

export const fetchNewsByCategory = async (category: string, pageSize: number = 12): Promise<NewsArticle[]> => {
  if (USE_FALLBACK) {
    return generateFallbackArticles(category, pageSize);
  }
  
  try {
    const response = await fetch(
      `${NEWS_API_BASE_URL}/top-headlines?category=${category}&pageSize=${pageSize}&apiKey=${NEWS_API_KEY}`
    );
    
    if (!response.ok) throw new Error('Failed to fetch news');
    
    const data = await response.json();
    return data.articles.map((article: any, index: number) => ({
      ...article,
      id: `${category}-${index}-${Date.now()}`,
      category,
    }));
  } catch (error) {
    console.error('Error fetching news:', error);
    return generateFallbackArticles(category, pageSize);
  }
};


export const searchNews = async (query: string): Promise<NewsArticle[]> => {
  if (USE_FALLBACK) {
    return generateFallbackArticles('general', 20).filter(article => 
      article.title.toLowerCase().includes(query.toLowerCase())
    );
  }
  
  try {
    const response = await fetch(
      `${NEWS_API_BASE_URL}/everything?q=${query}&pageSize=20&apiKey=${NEWS_API_KEY}`
    );
    
    if (!response.ok) throw new Error('Failed to search news');
    
    const data = await response.json();
    return data.articles.map((article: any, index: number) => ({
      ...article,
      id: `search-${index}-${Date.now()}`,
    }));
  } catch (error) {
    console.error('Error searching news:', error);
    return [];
  }
};

