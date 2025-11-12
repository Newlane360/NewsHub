import React from 'react';
import { NEWS_CATEGORIES } from '../../config/newsCategories';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-white text-xl font-bold mb-4">NewsHub</h3>
            <p className="text-sm">Your trusted source for breaking news and in-depth analysis across politics, business, technology, entertainment, and sports.</p>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Categories</h4>
            <ul className="space-y-2 text-sm">
              {NEWS_CATEGORIES.map((category) => (
                <li key={category.id}>
                  <a href={`#${category.id}`} className="hover:text-red-500 transition">{category.label}</a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-red-500 transition">About Us</a></li>
              <li><a href="#" className="hover:text-red-500 transition">Contact</a></li>
              <li><a href="#" className="hover:text-red-500 transition">Careers</a></li>
              <li><a href="#" className="hover:text-red-500 transition">Advertise</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-red-500 transition">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-red-500 transition">Terms of Service</a></li>
              <li><a href="#" className="hover:text-red-500 transition">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row justify-between items-center text-sm">
          <p>&copy; 2025 NewsHub. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-red-500 transition">Twitter</a>
            <a href="#" className="hover:text-red-500 transition">Facebook</a>
            <a href="#" className="hover:text-red-500 transition">Instagram</a>
            <a href="#" className="hover:text-red-500 transition">RSS</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
