import { NewsArticle } from '../types/news';

const FALLBACK_IMAGES = [
  'https://d64gsuwffb70l.cloudfront.net/69147d1607a150ac56d41e3d_1762950499301_3d352b6a.webp',
  'https://d64gsuwffb70l.cloudfront.net/69147d1607a150ac56d41e3d_1762950501044_6a5f960b.webp',
  'https://d64gsuwffb70l.cloudfront.net/69147d1607a150ac56d41e3d_1762950502825_98fbcf41.webp',
  'https://d64gsuwffb70l.cloudfront.net/69147d1607a150ac56d41e3d_1762950503571_97af64a5.webp',
  'https://d64gsuwffb70l.cloudfront.net/69147d1607a150ac56d41e3d_1762950505336_2ce371eb.webp',
  'https://d64gsuwffb70l.cloudfront.net/69147d1607a150ac56d41e3d_1762950507146_269a11e9.webp',
  'https://d64gsuwffb70l.cloudfront.net/69147d1607a150ac56d41e3d_1762950507918_b769e733.webp',
  'https://d64gsuwffb70l.cloudfront.net/69147d1607a150ac56d41e3d_1762950509665_49892261.webp',
  'https://d64gsuwffb70l.cloudfront.net/69147d1607a150ac56d41e3d_1762950511407_9b7f6c6e.webp',
  'https://d64gsuwffb70l.cloudfront.net/69147d1607a150ac56d41e3d_1762950512220_d0105a11.webp',
  'https://d64gsuwffb70l.cloudfront.net/69147d1607a150ac56d41e3d_1762950514043_788de442.webp',
  'https://d64gsuwffb70l.cloudfront.net/69147d1607a150ac56d41e3d_1762950515780_8e70e349.webp',
];

export const generateFallbackArticles = (category: string, count: number = 12): NewsArticle[] => {
  const titles: Record<string, string[]> = {
    politics: [
      'Senate Passes Major Infrastructure Bill',
      'President Announces New Climate Initiative',
      'Congressional Leaders Reach Budget Agreement',
      'Supreme Court Hears Landmark Case',
    ],
    business: [
      'Stock Market Reaches Record High',
      'Tech Giants Report Strong Earnings',
      'Federal Reserve Adjusts Interest Rates',
      'Major Merger Announced in Banking Sector',
    ],
    technology: [
      'New AI Breakthrough Transforms Industry',
      'Tech Company Unveils Revolutionary Product',
      'Cybersecurity Threats on the Rise',
      'Quantum Computing Makes Major Advance',
    ],
    entertainment: [
      'Award-Winning Film Breaks Box Office Records',
      'Music Festival Announces Star-Studded Lineup',
      'Streaming Platform Launches Original Series',
      'Celebrity Couple Announces Engagement',
    ],
    sports: [
      'Championship Game Ends in Dramatic Fashion',
      'Star Athlete Signs Record-Breaking Contract',
      'Olympic Team Announced for Upcoming Games',
      'Underdog Team Pulls Off Upset Victory',
    ],
  };

  const categoryTitles = titles[category] || titles.politics;
  
  return Array.from({ length: count }, (_, i) => ({
    id: `fallback-${category}-${i}`,
    title: categoryTitles[i % categoryTitles.length] + ` - Story ${i + 1}`,
    description: 'This is demo content. Configure your News API key in .env file to see real news articles.',
    url: '#',
    urlToImage: FALLBACK_IMAGES[i % FALLBACK_IMAGES.length],
    publishedAt: new Date(Date.now() - i * 3600000).toISOString(),
    source: { id: null, name: 'Demo Source' },
    author: 'Demo Author',
    content: 'Demo content',
    category,
  }));
};
