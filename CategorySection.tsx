import React from 'react';
import { NewsArticle } from '../../types/news';
import { NewsCard } from './NewsCard';

interface CategorySectionProps {
  title: string;
  articles: NewsArticle[];
  color: string;
}

export const CategorySection: React.FC<CategorySectionProps> = ({ title, articles, color }) => {
  const displayArticles = articles.slice(0, 4);

  if (displayArticles.length === 0) return null;

  return (
    <section className="mb-12">
      <div className="flex items-center mb-6">
        <h2 className="text-3xl font-bold" style={{ color }}>{title}</h2>
        <div className="flex-1 h-1 ml-4" style={{ backgroundColor: color }} />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {displayArticles.map((article) => (
          <NewsCard key={article.id} article={article} variant="medium" />
        ))}
      </div>
    </section>
  );
};
