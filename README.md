# Sapientum™

**AI Leadership Readiness & Workforce Gap Intelligence Platform**
*A product of BIIM.EDUCATION*

Diagnose the gap. Prescribe the learning. Measure the transformation.

---

## Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Deploy to Vercel (Recommended)

### Option A: GitHub + Vercel (Easiest)

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Sapientum v1.0"
   git remote add origin https://github.com/YOUR-USERNAME/sapientum.git
   git push -u origin main
   ```

2. **Connect to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel auto-detects Next.js — click "Deploy"
   - Live in ~60 seconds

3. **Add Custom Domain:**
   - In Vercel dashboard → your project → Settings → Domains
   - Add your domain (e.g., `sapientum.ai`)
   - Update your domain's DNS:
     - **A Record:** `76.76.21.21`
     - **CNAME:** `cname.vercel-dns.com`
   - SSL is automatic

### Option B: Vercel CLI (Fastest)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy (follow prompts)
vercel

# Deploy to production
vercel --prod

# Add custom domain
vercel domains add sapientum.ai
```

## Custom Domain Setup

After deploying, add your domain in Vercel:

1. Go to **Project Settings → Domains**
2. Enter your domain (e.g., `sapientum.ai`)
3. Add DNS records at your registrar:

| Type  | Name | Value               |
|-------|------|---------------------|
| A     | @    | 76.76.21.21         |
| CNAME | www  | cname.vercel-dns.com |

SSL certificate is provisioned automatically.

## Project Structure

```
sapientum-app/
├── app/
│   ├── layout.jsx      # Root layout, metadata, fonts
│   └── page.jsx        # Main Sapientum application
├── public/             # Static assets (add favicon, OG image)
├── package.json
├── next.config.js
├── .gitignore
└── README.md
```

## Tech Stack

- **Framework:** Next.js 15
- **UI:** React 19
- **Typography:** DM Serif Display + Plus Jakarta Sans
- **Styling:** Inline styles (zero dependencies)
- **Hosting:** Vercel (recommended)

## Pages

| Route     | Page                |
|-----------|---------------------|
| Dashboard | Home / Hero         |
| Problem   | Market data & research |
| How       | 5-phase closed loop |
| Compare   | Competitive matrix  |
| Pricing   | 3-tier pricing      |
| Courses   | BIIM.EDUCATION catalog |
| Team      | Co-Founders         |
| Contact   | Demo request form   |
| Assess    | Assessment intake   |
| Quiz      | 25-question assessment |
| Results   | SRI™ dashboard      |

---

© 2026 BIIM.EDUCATION — All Rights Reserved
Founded in New York City
