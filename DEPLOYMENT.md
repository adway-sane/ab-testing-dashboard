# Deployment Guide

## Quick Start

1. **Start Development Servers**:
   ```bash
   npm run dev
   ```
   - Frontend: http://localhost:3000
   - Backend: http://localhost:3001

2. **Test Individual Components**:
   ```bash
   # Frontend only
   npm run dev:frontend
   
   # Backend only
   npm run dev:backend
   ```

## Production Deployment

### Frontend (Vercel - Recommended)

1. Push your code to GitHub (see GITHUB_SETUP.md)
2. Go to [vercel.com](https://vercel.com) and import your repository
3. Configure environment variables:
   - `NEXT_PUBLIC_API_URL`: Your backend API URL
4. Deploy with default Next.js settings

### Backend Options

#### Option 1: Railway

1. Go to [railway.app](https://railway.app)
2. Connect your GitHub repository
3. Set the start command: `npm run start:backend`
4. Set environment variables:
   - `PORT`: Railway will provide this automatically
5. Deploy

#### Option 2: Heroku

1. Install Heroku CLI
2. Create a new Heroku app
3. Set buildpacks for Node.js
4. Configure environment variables
5. Deploy using Git

#### Option 3: Digital Ocean App Platform

1. Connect your GitHub repository
2. Configure the service:
   - Build Command: `npm install`
   - Run Command: `npm run start:backend`
3. Set environment variables and deploy

## Environment Variables

### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

### Backend
```env
PORT=3001
NODE_ENV=production
```

## API Endpoints

- Health Check: `GET /api/health`
- Dashboard Overview: `GET /api/ab-testing/overview`
- Cohort Data: `GET /api/ab-testing/cohorts`
- Time Series: `GET /api/ab-testing/time-series`
- Funnel Data: `GET /api/ab-testing/funnel`
- Test Group Metrics: `GET /api/ab-testing/metrics/:testGroup`

## Performance Optimization

### Frontend
- Static generation for improved performance
- Image optimization with Next.js
- Code splitting and lazy loading
- Bundle analysis with `npm run analyze`

### Backend
- Enable gzip compression
- Add caching headers
- Implement rate limiting
- Use CDN for static assets

## Monitoring

- Add error tracking (Sentry)
- Implement analytics (Google Analytics)
- Monitor API performance
- Set up uptime monitoring
