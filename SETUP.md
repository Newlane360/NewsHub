# Quick Setup Guide

## Instant Demo (No API Key Required)
The site works immediately with demo content! Just run:
```bash
npm install
npm run dev
```

## Connect Real News API (Optional)

### Step 1: Get Your Free API Key
1. Visit [https://newsapi.org/register](https://newsapi.org/register)
2. Sign up with your email
3. Copy your API key from the dashboard

### Step 2: Configure Environment
1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Edit `.env` and add your key:
   ```
   VITE_NEWS_API_KEY=a26b441be04445ddbb7e4670e1a1476b
   ```

3. Restart the dev server:
   ```bash
   npm run dev
   ```

## GitHub Setup

### Initialize Repository
```bash
git init
git add .
git commit -m "Initial commit: NewsHub website"
```

### Connect to GitHub
```bash
git remote add origin https://github.com/yourusername/newshub.git
git branch -M main
git push -u origin main
```

### Deploy to GitHub Pages
1. Build the project:
   ```bash
   npm run build
   ```

2. Deploy the `dist/` folder to GitHub Pages

## Features Overview

✅ **5 News Categories**: Political, Business, Technology, Entertainment, Sports
✅ **Real-time News**: Fetches from News API
✅ **Search Function**: Search across all articles
✅ **Hero Carousel**: Auto-rotating featured stories
✅ **Breaking News Ticker**: Scrolling headlines
✅ **Trending Sidebar**: Most read articles
✅ **Ad Zones**: Ready for monetization
✅ **Newsletter Signup**: Email subscription
✅ **Fully Responsive**: Mobile-first design
✅ **Demo Mode**: Works without API key

## Troubleshooting

**Problem**: No news showing
**Solution**: Check if `.env` file exists and has valid API key

**Problem**: API rate limit exceeded
**Solution**: News API free tier has 100 requests/day. The site will use demo data as fallback.

**Problem**: Images not loading
**Solution**: Some news sources may not provide images. Demo images are used as fallback.

## Next Steps

1. Customize colors in `tailwind.config.js`
2. Replace ad placeholders with real ad code
3. Add analytics tracking
4. Set up email newsletter integration
5. Deploy to production
