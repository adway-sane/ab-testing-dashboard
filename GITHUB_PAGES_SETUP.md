# 🚀 GitHub Pages Deployment Instructions

Follow these steps to deploy your A/B Testing Dashboard to GitHub Pages:

## Step 1: Create GitHub Repository

1. **Go to GitHub.com** and log in to your account
2. **Click the "+" icon** in the top right corner and select "New repository"
3. **Repository settings**:
   - Repository name: `ab-testing-dashboard`
   - Description: `Interactive A/B Testing Dashboard with Next.js and Chart.js - Live demo with CTR, bounce rate, and retention analytics`
   - Make it **Public** (required for GitHub Pages on free accounts)
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)

## Step 2: Push Your Code

After creating the repository, run these commands in your terminal:

```bash
# Add the GitHub repository as remote origin
git remote add origin https://github.com/YOUR_USERNAME/ab-testing-dashboard.git

# Push your code to GitHub
git branch -M main
git push -u origin main
```

**Replace `YOUR_USERNAME` with your actual GitHub username!**

## Step 3: Enable GitHub Pages

1. **Go to your repository** on GitHub.com
2. **Click on "Settings"** tab (in the repository, not your account settings)
3. **Scroll down to "Pages"** in the left sidebar
4. **Under "Source"**, select **"GitHub Actions"**
5. The deployment will start automatically!

## Step 4: Access Your Live Dashboard

After the GitHub Action completes (usually 2-3 minutes), your dashboard will be available at:

**https://YOUR_USERNAME.github.io/ab-testing-dashboard/**

For example, if your username is `adway-sane`, it will be:
**https://adway-sane.github.io/ab-testing-dashboard/**

## 🎯 What You'll Get

Your live dashboard will include:

✅ **Interactive Charts**: CTR, bounce rate, and retention visualizations  
✅ **Responsive Design**: Works perfectly on desktop and mobile  
✅ **Static Data**: Pre-loaded with realistic A/B testing metrics  
✅ **Modern UI**: Professional dashboard with Tailwind CSS styling  
✅ **Fast Loading**: Optimized static site generation  

## 🔄 Automatic Updates

Every time you push changes to the `main` branch, GitHub Actions will automatically:
1. Build your Next.js application
2. Generate static files
3. Deploy to GitHub Pages
4. Update your live site

## 🛠️ Troubleshooting

**If the site doesn't load:**
1. Check the "Actions" tab in your GitHub repository for build errors
2. Make sure the repository is public
3. Verify GitHub Pages is enabled in Settings > Pages
4. Wait a few minutes for DNS propagation

**If you see a 404 error:**
- The site might still be deploying
- Check that the URL matches: `https://YOUR_USERNAME.github.io/ab-testing-dashboard/`

## 📱 Features Included

- **Summary Metrics Cards**: Total users, tests, conversion rates
- **Test Group Comparison**: Bar charts comparing performance
- **Time Series Analysis**: 30-day trend visualization  
- **User Cohort Analysis**: Segmented user performance
- **Conversion Funnel**: Step-by-step conversion tracking
- **Refresh Functionality**: Regenerate data with animation

## 🎨 Customization

To customize your dashboard:
1. Edit the mock data in `src/data/mockData.ts`
2. Modify components in `src/components/`
3. Update styling in the component files
4. Push changes to automatically redeploy

---

**Your A/B Testing Dashboard is ready to impress! 🎉**
