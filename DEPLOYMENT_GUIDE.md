# Deploy to Vercel - Step by Step Guide

## Prerequisites
1. GitHub account
2. Vercel account (free at vercel.com)

## Step 1: Prepare Your Project
```bash
# Make sure your project builds successfully
npm run build

# Create vercel.json configuration file (optional but recommended)
```

## Step 2: Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit with Clerk authentication"
git branch -M main
git remote add origin https://github.com/yourusername/python-code-guardian.git
git push -u origin main
```

## Step 3: Deploy on Vercel
1. Go to https://vercel.com
2. Sign up/login with GitHub
3. Click "New Project"
4. Import your GitHub repository
5. Configure environment variables:
   - `VITE_CLERK_PUBLISHABLE_KEY`: your_clerk_key
   - `VITE_GEMINI_API_KEY`: your_gemini_key

## Step 4: Deploy
- Vercel will automatically build and deploy
- You'll get a live URL like: https://your-project.vercel.app

## Benefits
- Free custom domain
- Automatic HTTPS
- Global CDN
- Instant deployments
- Preview deployments for PRs

---

## Alternative: Netlify

### Why Netlify?
- ✅ Free tier with 100GB bandwidth
- ✅ Drag & drop deployment
- ✅ GitHub integration
- ✅ Environment variables
- ✅ Form handling

### Steps:
1. Build your project: `npm run build`
2. Go to https://netlify.com
3. Drag the `dist` folder to Netlify
4. Or connect GitHub repo for auto-deploy
5. Set environment variables in site settings

---

## Alternative: GitHub Pages

### Steps:
1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json scripts:
   ```json
   "homepage": "https://yourusername.github.io/python-code-guardian",
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```
3. Run: `npm run deploy`

---

## Alternative: Render

### Steps:
1. Go to https://render.com
2. Connect GitHub repo
3. Choose "Static Site"
4. Build command: `npm run build`
5. Publish directory: `dist`
