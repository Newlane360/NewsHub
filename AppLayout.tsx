import React, { useState } from 'react';
import { useNews } from '../hooks/useNews';
import { Header } from './news/Header';
import { NewsHero } from './news/NewsHero';
import { BreakingNewsTicker } from './news/BreakingNewsTicker';
import { CategorySection } from './news/CategorySection';
import { TrendingSidebar } from './news/TrendingSidebar';
import { AdPlaceholder } from './news/AdPlaceholder';
import { NewsletterSignup } from './news/NewsletterSignup';
import { Footer } from './news/Footer';
import { NEWS_CATEGORIES } from '../config/newsCategories';
import { searchNews } from '../services/newsApi';
import { NewsArticle } from '../types/news';

export default function AppLayout() {
  const { newsByCategory, loading, error } = useNews();
  const [searchResults, setSearchResults] = useState<NewsArticle[] | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const handleSearch = async (query: string) => {
    const results = await searchNews(query);
    setSearchResults(results);
    setSelectedCategory(null);
  };

  const handleCategoryClick = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setSearchResults(null);
    document.getElementById(categoryId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const allArticles = Object.values(newsByCategory).flat();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-red-600 mx-auto mb-4"></div>
          <p className="text-xl font-semibold text-gray-700">Loading News...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center max-w-md">
          <p className="text-xl font-semibold text-red-600 mb-4">{error}</p>
          <button onClick={() => window.location.reload()} className="bg-red-600 text-white px-6 py-2 rounded hover:bg-red-700">
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onSearch={handleSearch} onCategoryClick={handleCategoryClick} />
      
      {!searchResults && <BreakingNewsTicker articles={allArticles} />}
      
      {!searchResults && allArticles.length > 0 && <NewsHero articles={allArticles} />}

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <AdPlaceholder size="leaderboard" className="mx-auto" />
        </div>

        {searchResults ? (
          <div>
            <h2 className="text-3xl font-bold mb-6">Search Results</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {searchResults.map((article) => (
                <div key={article.id} onClick={() => window.open(article.url, '_blank')} className="cursor-pointer">
                  <img src={article.urlToImage} alt={article.title} className="w-full h-48 object-cover rounded" />
                  <h3 className="font-bold mt-2 hover:text-red-600">{article.title}</h3>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              {NEWS_CATEGORIES.map((category) => (
                <div key={category.id} id={category.id}>
                  <CategorySection
                    title={category.label}
                    articles={newsByCategory[category.id] || []}
                    color={category.color}
                  />
                  <div className="mb-8">
                    <AdPlaceholder size="rectangle" className="mx-auto" />
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-6">
              <TrendingSidebar articles={allArticles} />
              <AdPlaceholder size="rectangle" />
              <AdPlaceholder size="rectangle" />
            </div>
          </div>
        )}
      </div>

      <NewsletterSignup />
      <Footer />
    </div>
  );
}
