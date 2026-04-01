# GitHub Pages Deployment Guide for Swagat Kolhe Portfolio

## ✅ Step 1: COMPLETED

I've configured your project for GitHub Pages deployment:

### Changes Made:

1. **Updated `next.config.ts`:**
   - Added `output: 'export'` for static site generation
   - Added `images: { unoptimized: true }` for static export compatibility
   - Configured for User Site (swagat-kolhe.github.io) - no basePath needed

2. **Updated `package.json`:**
   - Added `"export": "next build"` script
   - Added `"deploy": "gh-pages -d out -b gh-pages"` script

3. **Installed `gh-pages` package:**
   - Added to devDependencies for deployment

4. **Created `.nojekyll` file:**
   - Ensures GitHub Pages serves Next.js files correctly

---

## 📋 Next Steps (For You to Execute)

### Step 2: Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: **`swagat-kolhe.github.io`** (Important: use your exact username)
3. Description: "Professional portfolio website"
4. ✅ Public
5. ❌ Do NOT initialize with README, .gitignore, or license
6. Click **Create repository**

---

### Step 3: Initialize Git and Push to GitHub

Open terminal in your project folder and run:

```bash
# Initialize git repository
git init

# Set default branch to main
git branch -M main

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Professional portfolio website"

# Add remote (your repo)
git remote add origin https://github.com/swagat-kolhe/swagat-kolhe.github.io.git

# Push to GitHub
git push -u origin main
```

---

### Step 4: Build and Deploy

```bash
# Build the static site
npm run export

# Deploy to GitHub Pages
npm run deploy
```

**What happens:**
- Creates a production build in the `out/` folder
- Creates a `gh-pages` branch
- Pushes the build to GitHub Pages

---

### Step 5: Configure GitHub Pages

1. Go to: https://github.com/swagat-kolhe/swagat-kolhe.github.io/settings/pages
2. Under **Source**:
   - Branch: `gh-pages`
   - Folder: `/ (root)`
3. Click **Save**
4. Wait 1-2 minutes for deployment

---

### Step 6: Access Your Live Site

**Your portfolio will be live at:**
https://swagat-kolhe.github.io

**First visit:**
- May take 1-2 minutes to go live
- Hard refresh if needed (Ctrl+F5 or Cmd+Shift+R)

---

## 🔄 Future Updates

Whenever you make changes to your portfolio:

```bash
# 1. Make your code changes in the project

# 2. Commit changes
git add .
git commit -m "Update portfolio content"
git push origin main

# 3. Rebuild and redeploy
npm run export
npm run deploy

# Your site will update in 1-2 minutes
```

---

## 🌐 Custom Domain (Optional - Later)

If you want to use a custom domain like `swagatkolhe.com`:

### 1. Buy Domain
- Namecheap, GoDaddy, or Google Domains (~$10-15/year)

### 2. Add CNAME File
Create `/public/CNAME` with your domain:
```
swagatkolhe.com
```

### 3. Configure DNS at Domain Provider

**A Records (for root domain):**
```
Type: A
Host: @
Value: 185.199.108.153

Type: A
Host: @
Value: 185.199.109.153

Type: A
Host: @
Value: 185.199.110.153

Type: A
Host: @
Value: 185.199.111.153
```

**CNAME Record (for www subdomain):**
```
Type: CNAME
Host: www
Value: swagat-kolhe.github.io
```

### 4. Update GitHub Settings
1. Go to repository Settings → Pages
2. Custom domain: Enter `swagatkolhe.com`
3. ✅ Enforce HTTPS
4. Click Save
5. Wait 24-48 hours for DNS propagation

---

## ⚠️ Important Notes

### Repository Name Must Match
- Must be: `swagat-kolhe.github.io`
- This gives you: https://swagat-kolhe.github.io
- If you use a different name, URL will be: https://swagat-kolhe.github.io/repo-name

### First Deployment
- Takes 1-2 minutes to go live
- Check Actions tab for deployment status
- Green checkmark = deployed successfully

### Files to Verify
- ✅ `next.config.ts` - Has `output: 'export'`
- ✅ `package.json` - Has `export` and `deploy` scripts
- ✅ `public/.nojekyll` - Exists (empty file)
- ✅ `.gitignore` - Includes `/out/` and `/.next/`

### Resume PDF Access
After deployment, your resume will be at:
- https://swagat-kolhe.github.io/Swagat_Kolhe_Resume_ATS.pdf
- https://swagat-kolhe.github.io/Swagat_Kolhe_Resume.pdf

---

## 🐛 Troubleshooting

### 404 Error
**Problem:** Site shows 404 Not Found

**Solutions:**
1. Verify `gh-pages` branch exists in GitHub
2. Check Settings → Pages → Source is set to `gh-pages`
3. Wait 2-3 minutes after first deploy
4. Hard refresh browser (Ctrl+F5 or Cmd+Shift+R)

### Styling Issues / Broken Layout
**Problem:** Site loads but styles are missing

**Solutions:**
1. Hard refresh browser (Ctrl+F5)
2. Check browser console (F12) for errors
3. Verify `next.config.ts` has `output: 'export'`
4. Clear browser cache

### Build Errors
**Problem:** `npm run export` fails

**Solutions:**
1. Run `npm install` to ensure all dependencies
2. Check for TypeScript errors: `npm run lint`
3. Test locally first: `npm run dev`
4. Read error message carefully

### Images Not Loading
**Problem:** Images show broken

**Solutions:**
1. Already configured with `unoptimized: true`
2. Verify images exist in `public/images/` folder
3. Check image paths (case-sensitive on GitHub)
4. Redeploy: `npm run deploy`

### Deploy Command Fails
**Problem:** `npm run deploy` gives error

**Solutions:**
1. Ensure `gh-pages` package is installed: `npm install gh-pages --save-dev`
2. Verify git remote exists: `git remote -v`
3. Check you're on main branch: `git branch`
4. Ensure you've pushed to GitHub first

### Site Not Updating
**Problem:** Made changes but site still shows old version

**Solutions:**
1. Run full deploy sequence:
   ```bash
   git add .
   git commit -m "Update"
   git push origin main
   npm run export
   npm run deploy
   ```
2. Wait 2-3 minutes for GitHub Pages to update
3. Hard refresh browser
4. Check GitHub Actions tab for deploy status

---

## 📊 Verification Checklist

After deployment, verify:

- [ ] Site loads at https://swagat-kolhe.github.io
- [ ] All sections display correctly (Hero, Experience, Skills, etc.)
- [ ] Images load (profile picture, company logos)
- [ ] Dark mode toggle works
- [ ] Navigation links work (smooth scroll)
- [ ] Resume download works
- [ ] Contact links (email, LinkedIn, GitHub) work
- [ ] Mobile responsive (test on phone)
- [ ] No console errors (F12 → Console)

---

## 🔐 Security & Best Practices

### Don't Commit Sensitive Data
- Never commit `.env` files with API keys
- Resume PDFs are public (ensure no sensitive info)
- Review all files before pushing

### Keep Dependencies Updated
```bash
# Check for updates
npm outdated

# Update dependencies
npm update

# Update Next.js
npm install next@latest react@latest react-dom@latest
```

### Backup Your Work
- Keep local backups
- GitHub is your primary backup
- Consider multiple remotes if critical

---

## 📞 Getting Help

### If You Encounter Issues:

1. **Check GitHub Actions Tab:**
   - https://github.com/swagat-kolhe/swagat-kolhe.github.io/actions
   - Shows deployment status and errors

2. **View Build Logs:**
   - Click on failed action
   - Read error messages
   - Google specific errors

3. **Test Locally First:**
   ```bash
   npm run export
   cd out
   npx serve
   ```
   - Visit http://localhost:3000
   - If it works locally, issue is with deployment

4. **Common Commands:**
   ```bash
   # Check git status
   git status

   # View remotes
   git remote -v

   # Check branches
   git branch -a

   # View recent commits
   git log --oneline -5
   ```

---

## 🎯 Quick Reference

### One-Time Setup (Already Done)
```bash
✅ next.config.ts configured
✅ package.json scripts added
✅ gh-pages installed
✅ .nojekyll created
```

### Initial Deployment (You Do This)
```bash
git init
git branch -M main
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/swagat-kolhe/swagat-kolhe.github.io.git
git push -u origin main
npm run export
npm run deploy
```

### Regular Updates (Future)
```bash
git add .
git commit -m "Your message"
git push origin main
npm run export
npm run deploy
```

---

## ✅ Summary

**Current Status:** Ready for deployment!

**Your URL:** https://swagat-kolhe.github.io

**Next Action:** Follow Steps 2-6 to deploy

**Estimated Time:** 10-15 minutes for first deployment

**Support:** If stuck, share the error message and which step you're on

---

**Good luck with your deployment! 🚀**
