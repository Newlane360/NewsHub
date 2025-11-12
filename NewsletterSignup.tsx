import React, { useState } from 'react';

export const NewsletterSignup: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && email.includes('@')) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail('');
        setSubscribed(false);
      }, 3000);
    }
  };

  return (
    <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h3 className="text-3xl font-bold mb-2">Stay Informed</h3>
        <p className="text-blue-100 mb-6">Get the latest news delivered to your inbox daily</p>
        
        {subscribed ? (
          <div className="bg-green-500 text-white px-6 py-3 rounded-lg inline-block font-semibold">
            Successfully subscribed! Check your email.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="max-w-md mx-auto flex gap-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded text-gray-900"
              required
            />
            <button type="submit" className="bg-red-600 hover:bg-red-700 px-8 py-3 rounded font-semibold transition">
              Subscribe
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
