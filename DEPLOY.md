# GitHub Pages Deployment Guide

This guide walks you through deploying your portfolio to GitHub Pages.

## Prerequisites
- GitHub account
- Git installed locally
- Repository created on GitHub

---

## Step 1: Initialize Git Repository

```bash
cd portfolio
git init
git add .
git commit -m "Initial commit: Portfolio website"
```

---

## Step 2: Create GitHub Repository

1. Go to [github.com/new](https://github.com/new)
2. Repository name: `sahanranmuthu.github.io` (or your preferred name)
3. Make it **Public** (required for free GitHub Pages)
4. Don't initialize with README (we already have files)
5. Click **Create repository**

---

## Step 3: Connect & Push

```bash
# Replace USERNAME with your GitHub username
git remote add origin https://github.com/USERNAME/sahanranmuthu.github.io.git
git branch -M main
git push -u origin main
```

---

## Step 4: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** → **Pages** (left sidebar)
3. Under **Build and deployment**:
   - Source: **Deploy from a branch**
   - Branch: **main** / **(root)**
4. Click **Save**

---

## Step 5: Access Your Site

Your site will be available at:
- `https://USERNAME.github.io/sahanranmuthu.github.io/`
- Or if using username repo: `https://USERNAME.github.io/`

**Note:** First deployment takes 1-5 minutes. Check the **Actions** tab for build status.

---

## Custom Domain (Optional)

1. In repository **Settings** → **Pages**
2. Under **Custom domain**, enter your domain (e.g., `sahanranmuthu.com`)
3. Add DNS records at your domain provider:
   - Type: `CNAME`, Name: `@` or `www`, Value: `USERNAME.github.io`
   - Or Type: `A`, Name: `@`, Value: `185.199.108.153` (GitHub Pages IPs)
4. Check **Enforce HTTPS**

---

## Updating Your Site

```bash
# Make changes locally
git add .
git commit -m "Update: description of changes"
git push origin main
```

GitHub Pages auto-deploys on push to main.

---

## Adding Your CV

1. Save your CV as `Sahan_Ranmuthu_CV.pdf`
2. Place it in `assets/docs/`
3. Commit and push

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| 404 on pages | Ensure `index.html` is in repo root |
| Styles not loading | Check paths use relative URLs (`assets/css/...`) |
| Images broken | Verify image paths and file extensions |
| Form not working | Use Formspree/Netlify Forms endpoint in `form action` |

---

## Formspree Setup (for Contact Form)

1. Go to [formspree.io](https://formspree.io) → Create form
2. Copy your form endpoint (e.g., `https://formspree.io/f/xyz123`)
3. Update `index.html`:
   ```html
   <form action="https://formspree.io/f/YOUR_ID" method="POST">
   ```
4. Deploy — form will work without backend!

---

## Netlify Forms Alternative

1. Deploy to Netlify instead (drag & drop `portfolio` folder)
2. Add `data-netlify="true"` to form:
   ```html
   <form data-netlify="true" ...>
   ```
3. Submissions appear in Netlify dashboard

---

## Performance Checklist

- [ ] Optimize images (use WebP, compress)
- [ ] Enable gzip (automatic on GitHub Pages)
- [ ] Add `Cache-Control` headers (via `_headers` file for Netlify)
- [ ] Minify CSS/JS for production (optional)

---

## Useful Commands

```bash
# Check status
git status

# View remote
git remote -v

# Force push (use carefully)
git push -f origin main

# Delete remote branch
git push origin --delete branch-name
```

---

## Resources

- [GitHub Pages Docs](https://docs.github.com/en/pages)
- [Custom Domain Setup](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site)
- [Formspree](https://formspree.io/)
- [Netlify Forms](https://docs.netlify.com/forms/setup/)