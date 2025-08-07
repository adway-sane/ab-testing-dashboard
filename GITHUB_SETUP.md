# GitHub Setup Instructions

Follow these steps to push your A/B Testing Dashboard to GitHub:

## Option 1: Using GitHub CLI (if installed)

```bash
# Install GitHub CLI if not installed
brew install gh

# Login to GitHub
gh auth login

# Create repository and push
gh repo create ab-testing-dashboard --public --description "Interactive A/B Testing Dashboard with Next.js, Chart.js, and Express.js" --push
```

## Option 2: Manual Setup (Recommended)

1. **Go to GitHub.com** and create a new repository:
   - Repository name: `ab-testing-dashboard`
   - Description: `Interactive A/B Testing Dashboard with Next.js, Chart.js, and Express.js - Visualize CTR, bounce rate, and retention metrics across user cohorts`
   - Make it public
   - Don't initialize with README (we already have one)

2. **Add remote origin and push**:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/ab-testing-dashboard.git
   git branch -M main
   git push -u origin main
   ```

Replace `YOUR_USERNAME` with your actual GitHub username.

## Repository Features

Once pushed, your repository will include:

- ✅ Complete Next.js + Express.js application
- ✅ Interactive A/B testing dashboard
- ✅ Chart.js visualizations
- ✅ Responsive design with Tailwind CSS
- ✅ TypeScript support
- ✅ Development and production scripts
- ✅ Comprehensive README with setup instructions

## Next Steps

After pushing to GitHub, you can:

1. **Deploy Frontend to Vercel**:
   - Connect your GitHub repo to Vercel
   - Deploy with default Next.js settings

2. **Deploy Backend to Railway/Heroku**:
   - Connect your GitHub repo
   - Set start command to `npm run start:backend`
   - Update frontend API URL in environment variables

3. **Share Your Project**:
   - Add the GitHub repository URL to your portfolio
   - Include screenshots of the dashboard
   - Document the technologies and features used
