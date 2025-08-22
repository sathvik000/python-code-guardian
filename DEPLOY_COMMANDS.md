# Quick Deployment Commands

## Test Build Locally First
```bash
npm run build
npm run preview
```

## Option 1: Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow prompts, set environment variables in dashboard
```

## Option 2: Netlify CLI
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Build and deploy
npm run build
netlify deploy --prod --dir=dist

# Or connect GitHub and auto-deploy
```

## Option 3: GitHub Pages
```bash
# Install gh-pages
npm install --save-dev gh-pages

# Deploy
npm run deploy
```

## Environment Variables Needed:
- `VITE_CLERK_PUBLISHABLE_KEY=pk_test_bmVlZGVkLXBob2VuaXgtMTEuY2xlcmsuYWNjb3VudHMuZGV2JA`
- `VITE_GEMINI_API_KEY=AIzaSyDmHVGO_8H0jz6x4-2f_x0Wmn9wdG-jgho`

## Important Notes:
1. Make sure to add environment variables in the hosting platform
2. Test the build locally before deploying
3. Vercel/Netlify will auto-deploy on every GitHub push
4. Your app will be available at a custom URL within minutes!

## Free Tier Limits:
- **Vercel**: 100GB bandwidth, unlimited personal projects
- **Netlify**: 100GB bandwidth, 300 build minutes
- **GitHub Pages**: 1GB storage, 100GB bandwidth
- **Render**: 500 build hours/month
