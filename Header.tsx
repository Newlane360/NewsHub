import React, { useState } from 'react';
import { NEWS_CATEGORIES } from '../../config/newsCategories';

interface HeaderProps {
  onSearch: (query: string) => void;
  onCategoryClick: (category: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ onSearch, onCategoryClick }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery);
    }
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="bg-gray-900 text-white py-2">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center text-sm">
          <div>{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-red-500">About</a>
            <a href="#" className="hover:text-red-500">Contact</a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-4xl font-bold text-gray-900">NewsHub</h1>
          
          <form onSubmit={handleSearch} className="hidden md:flex gap-2">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search news..."
              className="px-4 py-2 border border-gray-300 rounded w-64"
            />
            <button type="submit" className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded font-semibold transition">
              Search
            </button>
          </form>

          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        <nav className={`${mobileMenuOpen ? 'block' : 'hidden'} md:flex gap-6 border-t pt-4`}>
          {NEWS_CATEGORIES.map((category) => (
            <button
              key={category.id}
              onClick={() => onCategoryClick(category.id)}
              className="block md:inline-block font-semibold text-gray-700 hover:text-red-600 transition py-2"
            >
              {category.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
};
