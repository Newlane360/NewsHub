import React from 'react';
import { NewsArticle } from '../../types/news';

interface NewsCardProps {
  article: NewsArticle;
  variant?: 'large' | 'medium' | 'small';
}

export const NewsCard: React.FC<NewsCardProps> = ({ article, variant = 'medium' }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const handleClick = () => {
    window.open(article.url, '_blank');
  };

  if (variant === 'small') {
    return (
      <div onClick={handleClick} className="flex gap-3 cursor-pointer hover:bg-gray-50 p-2 rounded transition">
        <img src={article.urlToImage} alt={article.title} className="w-20 h-20 object-cover rounded" />
        <div className="flex-1">
          <h4 className="font-semibold text-sm line-clamp-2 hover:text-red-600">{article.title}</h4>
          <p className="text-xs text-gray-500 mt-1">{formatDate(article.publishedAt)}</p>
        </div>
      </div>
    );
  }

  return (
    <div onClick={handleClick} className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer hover:shadow-xl transition group">
      <div className="relative overflow-hidden">
        <img src={article.urlToImage} alt={article.title} className="w-full h-48 object-cover group-hover:scale-105 transition duration-300" />
        {article.category && (
          <span className="absolute top-3 left-3 bg-red-600 text-white px-3 py-1 text-xs font-bold uppercase rounded">{article.category}</span>
        )}
      </div>
      <div className="p-4">
        <h3 className={`font-bold mb-2 group-hover:text-red-600 transition ${variant === 'large' ? 'text-xl' : 'text-lg'}`}>
          {article.title}
        </h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{article.description}</p>
        <div className="flex justify-between items-center text-xs text-gray-500">
          <span className="font-semibold">{article.source.name}</span>
          <span>{formatDate(article.publishedAt)}</span>
        </div>
      </div>
    </div>
  );
};
