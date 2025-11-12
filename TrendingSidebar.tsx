import React from 'react';
import { NewsArticle } from '../../types/news';

interface TrendingSidebarProps {
  articles: NewsArticle[];
}

export const TrendingSidebar: React.FC<TrendingSidebarProps> = ({ articles }) => {
  const trendingArticles = articles.slice(0, 5);

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-xl font-bold mb-4 pb-2 border-b-2 border-red-600">Most Read</h3>
      <div className="space-y-4">
        {trendingArticles.map((article, index) => (
          <div key={article.id} className="flex gap-3 cursor-pointer hover:bg-gray-50 p-2 rounded transition" onClick={() => window.open(article.url, '_blank')}>
            <span className="text-3xl font-bold text-gray-300">{index + 1}</span>
            <div className="flex-1">
              <h4 className="font-semibold text-sm line-clamp-3 hover:text-red-600">{article.title}</h4>
              <p className="text-xs text-gray-500 mt-1">{article.source.name}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
