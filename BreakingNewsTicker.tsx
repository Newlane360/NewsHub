import React from 'react';
import { NewsArticle } from '../../types/news';

interface BreakingNewsTickerProps {
  articles: NewsArticle[];
}

export const BreakingNewsTicker: React.FC<BreakingNewsTickerProps> = ({ articles }) => {
  const breakingNews = articles.slice(0, 5);

  return (
    <div className="bg-red-600 text-white py-2 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 flex items-center gap-4">
        <span className="font-bold text-sm uppercase whitespace-nowrap bg-white text-red-600 px-3 py-1">Breaking</span>
        <div className="flex-1 overflow-hidden">
          <div className="animate-marquee whitespace-nowrap">
            {breakingNews.map((article, index) => (
              <span key={article.id} className="inline-block mx-8">
                <a href={article.url} target="_blank" rel="noopener noreferrer" className="hover:underline">
                  {article.title}
                </a>
                {index < breakingNews.length - 1 && <span className="mx-4">•</span>}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
