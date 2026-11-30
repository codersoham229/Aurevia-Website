# Vercel Deployment Guide — Aurevia Health & Wellness

This project is fully configured and optimized for **1-click deployment on [Vercel](https://vercel.com)**.

---

## 🚀 Option 1: Deploy via GitHub (Recommended)

1. **Initialize Git & Push to GitHub** (if not already done):
   ```bash
   cd "clinic-demo"
   git init
   git add .
   git commit -m "feat: Aurevia Health & Wellness clinic website"
   ```
2. Create a new repository on [GitHub](https://github.com/new).
3. Push your repository:
   ```bash
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo-name>.git
   git push -u origin main
   ```
4. **Deploy on Vercel:**
   - Go to [vercel.com/new](https://vercel.com/new).
   - Select your GitHub repository and click **Import**.
   - **Framework Preset**: Next.js (automatically detected).
   - **Root Directory**:
     - If you pushed the `clinic-demo` directory itself, leave it as `./` (default).
     - If you pushed the parent folder containing `clinic-demo`, click **Edit** and set Root Directory to `clinic-demo`.
   - **Environment Variables**: None required! The app is completely self-contained.
   - Click **Deploy**.

---

## ⚡ Option 2: Deploy via Vercel CLI (Instant)

If you have the Vercel CLI installed or wish to deploy directly from your terminal:

```bash
cd "clinic-demo"
npx vercel
```

- When prompted:
  - *Set up and deploy?* `Y`
  - *Which scope?* (Select your Vercel account)
  - *Link to existing project?* `N`
  - *What's your project's name?* `aurevia-health` (or press Enter)
  - *In which directory is your code located?* `./` (press Enter)
  - *Want to modify settings?* `N` (Next.js is auto-detected)

To deploy directly to production:
```bash
npx vercel --prod
```

---

## 🛠 Project Configuration Details

- **Framework**: Next.js 15 (App Router)
- **Node.js**: `>= 20.0.0` (specified in `package.json`)
- **Image Optimization**: Configured in `next.config.mjs` for `images.unsplash.com`.
- **Security Headers**: Configured in `vercel.json` (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`).
- **Static Pages**: All 16 pages pre-render statically for instant global edge delivery.
- **Form Handling**: Client-side validated demo inquiry form with interactive confirmation states.
- **WhatsApp Concierge**: Fully integrated edge-to-edge floating action badge.
