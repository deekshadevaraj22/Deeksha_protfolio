# 🚀 Deployment Guide

Complete step-by-step guide to deploy your portfolio to production.

---

## 📋 Pre-Deployment Checklist

- [ ] All content updated (name, email, social links)
- [ ] Projects updated with your work
- [ ] Skills customized
- [ ] Profile image added
- [ ] Resume link verified
- [ ] All external links tested
- [ ] Mobile responsiveness checked
- [ ] Dark mode tested
- [ ] Contact form works (or EmailJS setup)
- [ ] No console errors

---

## 🏗️ Build for Production

```bash
cd c:\Deeksha_portfolio
npm run build
```

This creates an optimized `dist/` folder ready for deployment.

### Verify Build Output
```bash
npm run preview
```

Open `http://localhost:4173` to test production build.

---

## 🌐 Deployment Option 1: Vercel (Recommended)

### Why Vercel?
- ✅ Fastest deployment
- ✅ Auto HTTPS
- ✅ Free tier with limits
- ✅ Custom domain support
- ✅ Auto deployments on git push
- ✅ Environment variables support

### Deploy with Vercel CLI

**Step 1**: Install Vercel CLI
```bash
npm install -g vercel
```

**Step 2**: Deploy
```bash
cd c:\Deeksha_portfolio
vercel
```

**Step 3**: Follow prompts
```
? Set up and deploy "~/deeksha-portfolio"? [Y/n] → y
? Which scope do you want to deploy to? → Your account
? Link to existing project? [y/N] → n
? What's your project's name? → deeksha-portfolio
? In which directory is your code located? → ./
? Want to modify these settings? [y/N] → n
```

**Step 4**: Your site is live! 🎉

URL will be: `https://deeksha-portfolio.vercel.app`

### Add Custom Domain (Optional)
1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Select your project
3. **Settings** → **Domains**
4. Add custom domain
5. Follow DNS setup instructions

---

## 🌐 Deployment Option 2: Netlify

### Why Netlify?
- ✅ Easy drag & drop deployment
- ✅ Free HTTPS
- ✅ GitHub integration
- ✅ Environment variables
- ✅ 100GB/month bandwidth free

### Deploy with Git

**Step 1**: Create GitHub Repository
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/deeksha-portfolio.git
git push -u origin main
```

**Step 2**: Go to [Netlify.com](https://netlify.com)
1. Click **"New site from Git"**
2. Choose **GitHub**
3. Select **deeksha-portfolio** repo
4. Click **Deploy**

**Step 3**: Your site is live!

URL: `https://deeksha-portfolio.netlify.app`

### Deploy with Drag & Drop

**Alternative**: No git needed
1. Build: `npm run build`
2. Go to [Netlify](https://netlify.com)
3. Drag `dist/` folder
4. Done! 🎉

---

## 🌐 Deployment Option 3: GitHub Pages

### Why GitHub Pages?
- ✅ Free hosting
- ✅ Integrated with GitHub
- ✅ Custom domain support
- ✅ Perfect for portfolios

### Setup

**Step 1**: Update `package.json`
```json
{
  "homepage": "https://yourusername.github.io/deeksha-portfolio"
}
```

**Step 2**: Install gh-pages
```bash
npm install --save-dev gh-pages
```

**Step 3**: Add deploy scripts to `package.json`
```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

**Step 4**: Deploy
```bash
npm run deploy
```

**Step 5**: Enable Pages
1. Go to GitHub repo **Settings**
2. **Pages** section
3. Set source to **gh-pages** branch
4. Save

Your site is at: `https://yourusername.github.io/deeksha-portfolio`

---

## 🔧 Deployment with Environment Variables

### Step 1: Create `.env.production`
```
VITE_EMAILJS_SERVICE_ID=service_xxxxx
VITE_EMAILJS_TEMPLATE_ID=template_xxxxx
VITE_EMAILJS_PUBLIC_KEY=public_xxxxx
```

### Step 2: Use in Production Build
```bash
npm run build
```

### Step 3: Set in Deployment Platform

**Vercel**:
1. Dashboard → Settings → Environment Variables
2. Add each variable

**Netlify**:
1. Site settings → Build & Deploy → Environment
2. Add each variable

---

## 📱 Domain Setup (Custom Domain)

### Option A: Vercel Domain
1. Dashboard → Settings → Domains
2. Add domain name
3. Add DNS records (auto-generated)

### Option B: External Domain
1. Purchase domain (GoDaddy, Namecheap, etc.)
2. Point nameservers to deployment platform
3. Verify in deployment dashboard

### Example: Add Domain to Vercel
1. Go to [Vercel Dashboard](https://vercel.com)
2. Select project
3. Settings → Domains
4. Enter domain: `deeksha-portfolio.com`
5. Update DNS at registrar:
   - Add `@` A record: `76.76.19.165`
   - Add `www` CNAME: `cname.vercel.app`

---

## 🔐 Security Checklist

- [ ] Remove sensitive keys from code
- [ ] Use environment variables
- [ ] Enable HTTPS (auto on Vercel/Netlify)
- [ ] Add security headers
- [ ] Test form validation
- [ ] Check for exposed API keys
- [ ] Review deployed code

---

## 📊 Post-Deployment Testing

### Performance Testing
1. Run Lighthouse audit
2. Check Core Web Vitals
3. Test mobile performance
4. Check load time

### Functionality Testing
- [ ] All links work
- [ ] Dark mode toggles
- [ ] Contact form submits
- [ ] Social links open correctly
- [ ] Scroll animations smooth
- [ ] Mobile menu works
- [ ] Images load properly

### Browser Testing
- [ ] Chrome
- [ ] Firefox
- [ ] Safari
- [ ] Edge
- [ ] Mobile browsers

---

## 🚨 Troubleshooting Deployments

### Issue: Build fails
```bash
# Try clearing cache and rebuilding
rm -r dist
npm run build
```

### Issue: Site shows 404
- Check build directory settings
- Verify `vite.config.js` base URL
- For GitHub Pages: check repo name matches

### Issue: Styles not loading
- Check Tailwind CSS in build
- Verify import statements
- Check for CSS errors in console

### Issue: Animations not smooth
- Check Framer Motion import
- Verify GPU acceleration CSS
- Test on different browsers

### Issue: Contact form not working
- Check EmailJS setup
- Verify environment variables
- Check browser console for errors
- Test in production mode

---

## 📈 Monitoring & Maintenance

### Setup Monitoring
1. **Vercel Analytics**: Auto-enabled
2. **Netlify Analytics**: Enable in settings
3. **Google Analytics**: Add script to index.html

### Regular Updates
- [ ] Update dependencies monthly
- [ ] Check for security vulnerabilities
- [ ] Update projects showcase
- [ ] Refresh skills/experience
- [ ] Monitor contact submissions

### Dependency Updates
```bash
npm update
npm audit fix
```

---

## 🎯 SEO After Deployment

### Add to Search Engines
1. **Google Search Console**: https://search.google.com/search-console
2. **Bing Webmaster Tools**: https://www.bing.com/webmaster

### Optimize Meta Tags
In `index.html`:
```html
<meta name="description" content="Your portfolio description">
<meta name="keywords" content="Data Science, AI, Portfolio">
<meta name="author" content="Deeksha L D">
<meta property="og:title" content="Deeksha L D • Portfolio">
<meta property="og:image" content="https://yoursite.com/og-image.jpg">
```

### Create Sitemap
```
/sitemap.xml
```

### Create Robots.txt
```
User-agent: *
Allow: /
Sitemap: https://yoursite.com/sitemap.xml
```

---

## 💰 Cost Summary

| Platform | Free Tier | Cost | Recommendation |
|----------|-----------|------|-----------------|
| Vercel | ✅ Yes | $0-20/mo | **Best** |
| Netlify | ✅ Yes | $0-19/mo | Great |
| GitHub Pages | ✅ Yes | $0 | Good |

---

## 🎓 Deployment Comparison

| Feature | Vercel | Netlify | GitHub Pages |
|---------|--------|---------|--------------|
| **Ease** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ |
| **Speed** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ |
| **Support** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐ |
| **Price** | $0-20/mo | $0-19/mo | $0 |
| **Custom Domain** | ✅ | ✅ | ✅ |
| **Auto Deploy** | ✅ | ✅ | Manual |

---

## 📞 Support Links

- **Vercel Docs**: https://vercel.com/docs
- **Netlify Docs**: https://docs.netlify.com
- **GitHub Pages**: https://pages.github.com

---

## ✅ Final Deployment Checklist

- [ ] Built for production: `npm run build`
- [ ] Tested production build: `npm run preview`
- [ ] Updated all personal info
- [ ] All links tested
- [ ] Mobile responsiveness verified
- [ ] No console errors
- [ ] Environment variables set (if needed)
- [ ] Domain purchased (if custom)
- [ ] DNS configured (if custom domain)
- [ ] Deployment completed
- [ ] Site is live and accessible
- [ ] Added to search engines
- [ ] Monitored for issues

---

## 🎉 Congratulations!

Your portfolio is **live and ready** to impress recruiters, interviewers, and potential collaborators!

**Next Steps**:
1. Share your portfolio link
2. Add to LinkedIn/GitHub profiles
3. Send to potential employers
4. Monitor analytics
5. Keep content updated

---

**Your portfolio is production-ready! 🚀**

Made with React • Vite • Tailwind • Framer Motion
