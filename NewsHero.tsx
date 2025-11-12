import React, { useState, useEffect } from 'react';
import { NewsArticle } from '../../types/news';

interface NewsHeroProps {
  articles: NewsArticle[];
}

export const NewsHero: React.FC<NewsHeroProps> = ({ articles }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const topArticles = articles.slice(0, 3);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % topArticles.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [topArticles.length]);

  if (topArticles.length === 0) return null;

  const currentArticle = topArticles[currentIndex];

  return (
    <div className="relative h-[500px] bg-gray-900 overflow-hidden">
      <img 
        src={currentArticle.urlToImage} 
        alt={currentArticle.title}
        className="absolute inset-0 w-full h-full object-cover opacity-60"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
      
      <div className="relative h-full max-w-7xl mx-auto px-4 flex items-end pb-16">
        <div className="max-w-3xl">
          <span className="inline-block bg-red-600 text-white px-4 py-1 text-sm font-bold uppercase mb-4">Breaking News</span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">{currentArticle.title}</h1>
          <p className="text-lg text-gray-200 mb-6">{currentArticle.description}</p>
          <button 
            onClick={() => window.open(currentArticle.url, '_blank')}
            className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded font-semibold transition"
          >
            Read Full Story
          </button>
        </div>
      </div>

      <div className="absolute bottom-6 right-6 flex gap-2">
        {topArticles.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-3 h-3 rounded-full transition ${index === currentIndex ? 'bg-red-600' : 'bg-white/50'}`}
          />
        ))}
      </div>
    </div>
  );
};
