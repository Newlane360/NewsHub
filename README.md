# NewsHub - Professional News Website

A modern, feature-rich news platform built with React, TypeScript, and Tailwind CSS. Fetches real-time news from News API across multiple categories.

## Features

- **Real-time News**: Fetches latest articles from News API
- **5 Categories**: Political, Business, Technology, Entertainment, Sports
- **Hero Carousel**: Auto-rotating featured stories
- **Breaking News Ticker**: Scrolling headlines bar
- **Search Functionality**: Search across all news articles
- **Trending Sidebar**: Most read articles widget
- **Ad Integration Ready**: Placeholder zones for future monetization
- **Newsletter Signup**: Email subscription form
- **Responsive Design**: Mobile-first, fully responsive layout
- **GitHub Compatible**: Ready for version control and deployment

## Setup Instructions

### 1. Clone Repository
```bash
git clone <your-repo-url>
cd newshub
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure News API
1. Visit [https://newsapi.org/register](https://newsapi.org/register)
2. Sign up for a free API key
3. Copy `.env.example` to `.env`
4. Add your API key to `.env`:
```
VITE_NEWS_API_KEY=your_actual_api_key_here
```

### 4. Run Development Server
```bash
npm run dev
```

### 5. Build for Production
```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── news/
│   │   ├── Header.tsx
│   │   ├── NewsHero.tsx
│   │   ├── NewsCard.tsx
│   │   ├── CategorySection.tsx
│   │   ├── TrendingSidebar.tsx
│   │   ├── BreakingNewsTicker.tsx
│   │   ├── NewsletterSignup.tsx
│   │   ├── AdPlaceholder.tsx
│   │   └── Footer.tsx
│   └── AppLayout.tsx
├── services/
│   └── newsApi.ts
├── hooks/
│   └── useNews.ts
├── types/
│   └── news.ts
└── config/
    └── newsCategories.ts
```

## Ad Integration

Ad placeholder zones are ready for integration:
- **Leaderboard**: 728x90 (top of page)
- **Rectangle**: 300x250 (sidebar and in-feed)
- **Skyscraper**: 160x600 (available for sidebar)

Replace `AdPlaceholder` components with your ad network code (Google AdSense, etc.)

## Deployment

### GitHub Pages
```bash
npm run build
# Deploy dist/ folder
```

### Vercel/Netlify
1. Connect your GitHub repository
2. Set environment variable: `VITE_NEWS_API_KEY`
3. Deploy automatically on push

## Technologies

- React 18
- TypeScript
- Tailwind CSS
- Vite
- News API

## License

MIT License - Feel free to use for personal or commercial projects
