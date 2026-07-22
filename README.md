# Visionary (Lenskart 2.0)

A modern, high-performance Next.js 16 luxury eyewear web application with dynamic 3D visualizers, virtual try-on features, curated catalog, and seamless shopping experience.

---

## 🚀 Deploying to Vercel

This repository is pre-configured for seamless deployment to **[Vercel](https://vercel.com)**.

### Option 1: Vercel GitHub / GitLab / Bitbucket Integration (Recommended)

1. Push this repository to your **GitHub** / GitLab / Bitbucket account.
2. Go to your [Vercel Dashboard](https://vercel.com/new) and click **"Add New Project"**.
3. Import your repository.
4. Vercel will automatically detect the configuration in [`vercel.json`](file:///c:/Users/Shivansh/Documents/Visionary%20%28Lenskart%202.0%29/vercel.json) and [`package.json`](file:///c:/Users/Shivansh/Documents/Visionary%20%28Lenskart%202.0%29/package.json):
   - **Framework Preset**: `Next.js`
   - **Build Command**: `npm run build --prefix client`
   - **Install Command**: `npm install --prefix client`
   - **Output Directory**: `client/.next`
5. Click **Deploy**.

*Note: If you choose to set the **Root Directory** to `client` in the Vercel project settings, Vercel will use [`client/vercel.json`](file:///c:/Users/Shivansh/Documents/Visionary%20%28Lenskart%202.0%29/client/vercel.json) automatically.*

### Option 2: Deploy via Vercel CLI

1. Install the Vercel CLI globally:
   ```bash
   npm i -g vercel
   ```
2. Run `vercel` from the root directory:
   ```bash
   vercel
   ```
3. For production deployment:
   ```bash
   vercel --prod
   ```

---

## 🛠 Local Development

```bash
# Clone the repository
git clone <your-repo-url>
cd "Visionary (Lenskart 2.0)"

# Install dependencies and start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the app.
