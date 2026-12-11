# Keyuri Gadhvi — Social Media Manager & Front-End Developer Portfolio

Personal portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Lucide Icons**, and optional **Vercel Analytics**. Designed for fast loading, Lighthouse 90+ scores, accessibility (360px+ mobile-first, keyboard navigable, `prefers-reduced-motion` aware), and zero-backend Vercel deployment.

---

## Folder Structure

```text
├── public/
│   ├── placeholders/              # Built-in SVG phone-frame placeholders (replace with real exports)
│   └── Keyuri-Gadhvi-Resume.pdf   # (Add your resume PDF here)
├── src/
│   ├── app/
│   │   ├── globals.css            # Theme tokens (light/dark), typography & reduced-motion rules
│   │   ├── icon.tsx               # Dynamic PNG favicon ("KG")
│   │   ├── layout.tsx             # Fonts, SEO metadata, Person JSON-LD schema, Vercel Analytics
│   │   ├── not-found.tsx          # Custom 404 page
│   │   ├── opengraph-image.tsx    # Dynamic Open Graph social preview card
│   │   ├── twitter-image.tsx      # Twitter summary_large_image card
│   │   ├── page.tsx               # Home page composing all sections
│   │   ├── robots.ts              # Generated /robots.txt
│   │   ├── sitemap.ts             # Generated /sitemap.xml
│   │   └── work/[slug]/page.tsx   # Standalone static case study pages
│   ├── components/
│   │   ├── CaseStudiesSection.tsx
│   │   ├── ContactSection.tsx
│   │   ├── Footer.tsx
│   │   ├── HeroSection.tsx
│   │   ├── MotionPrimitives.tsx
│   │   ├── Navbar.tsx
│   │   ├── PlatformsAndProcess.tsx
│   │   ├── ResultsStrip.tsx
│   │   ├── ShowcaseSection.tsx
│   │   ├── TestimonialsSlider.tsx
│   │   ├── ThemeToggle.tsx
│   │   └── ToolsAndHybridSection.tsx
│   └── data/
│       └── portfolio.ts           # SINGLE SOURCE OF TRUTH for all content, metrics, and links
├── .env.example
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## 1. How to Edit All Content in One File

Every piece of editable content—bio, positioning, social links, metrics, case studies, showcase items, platform strengths, tools, experience timeline, and testimonials—lives in:

`src/data/portfolio.ts`

1. Open `src/data/portfolio.ts`.
2. Update `profile.socialLinks` (`linkedin`, `instagram`, `behance`, `github`) and `profile.calendlyUrl`.
3. Update `hybridSection.project.liveDemoUrl` and `repoUrl` with your **Shoes Kart** live link and GitHub repository URL.

---

## 2. How to Replace Placeholder Metrics, Images, and Resume

### Metrics
- In `src/data/portfolio.ts`, update `resultsStrip`:
  - Replace `[XX% engagement growth]`, `[X K followers]`, `[X leads at ₹X CPL]`, etc. with real verified numbers.
  - To enable animated count-up on a metric card, set:
    ```ts
    {
      id: "engagement",
      value: "42%",
      numericTarget: 42,
      suffix: "%",
      label: "Engagement Growth",
      context: "Across Tierce India Instagram & LinkedIn (Q1–Q4 2025)",
      isPlaceholder: false,
    }
    ```
- Also update `headlineMetric` and `results` inside `caseStudies`, plus `metricBadge` inside `showcaseItems`, and replace the placeholder quotes in `testimonials`.

### Showcase Images & Embedded Video Links
1. Export your Reels covers, carousel slides, static posts, Story frames, and paid ad creatives (recommended `9:16` or `4:5` `.webp`/`.jpg`/`.png`).
2. Save them inside `public/showcase/` (create the folder, e.g., `public/showcase/reel-1.webp`).
3. Update each item's `imageUrl` in `src/data/portfolio.ts` (e.g. `"/showcase/reel-1.webp"`), set `externalUrl` to the real Instagram/LinkedIn/YouTube URL, and optionally set `youtubeEmbedId` (the ID after `v=` or `/shorts/`) for inline YouTube modal playback.

### Downloadable Resume PDF
1. Export your latest resume as a PDF named `Keyuri-Gadhvi-Resume.pdf`.
2. Place it directly at `public/Keyuri-Gadhvi-Resume.pdf` (the download button links to `/Keyuri-Gadhvi-Resume.pdf`).

---

## 3. Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

To verify types and production build locally:

```bash
npm run typecheck
npm run build
```

---

## 4. Deploy on Vercel (Exact Steps)

1. Push this folder to a **GitHub** (or GitLab/Bitbucket) repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import your repository.
3. Confirm the **Build & Output Settings** (Vercel auto-detects Next.js):
   - **Framework Preset**: `Next.js`
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next` *(leave default)*
   - **Install Command**: `npm install`
4. Add **Environment Variables** (under **Project Settings → Environment Variables**):
   - `NEXT_PUBLIC_SITE_URL` → Your deployed URL (e.g., `https://keyurigadhvi.vercel.app` or your custom domain)
   - `NEXT_PUBLIC_FORMSPREE_ID` → Your Formspree form ID from [formspree.io](https://formspree.io) *(optional; if left empty, the contact form automatically falls back to `mailto:gadhvikeyuri@gmail.com`)*
   - `NEXT_PUBLIC_CALENDLY_URL` → Your Calendly booking link *(optional)*
   - `NEXT_PUBLIC_ENABLE_VERCEL_ANALYTICS` → `true` *(set to `false` to disable Vercel Analytics)*
5. Click **Deploy**. Every page (`/`, `/work/[slug]`, `/sitemap.xml`, `/robots.txt`, `/opengraph-image`) builds statically with zero backend setup.

---

## 5. Connect a Custom Domain on Vercel

1. In your Vercel project dashboard, open **Settings → Domains**.
2. Enter your domain (e.g., `keyurigadhvi.com` or `www.keyurigadhvi.com`) and click **Add**.
3. At your domain registrar (GoDaddy, Namecheap, Cloudflare, etc.), add the DNS records Vercel displays:
   - Apex domain (`@`): **A record** pointing to `76.76.21.21` (or Vercel's displayed IP)
   - `www` subdomain: **CNAME record** pointing to `cname.vercel-dns.com`
4. Wait for DNS propagation (usually a few minutes). Vercel automatically provisions SSL/HTTPS.
5. Update `NEXT_PUBLIC_SITE_URL` in Vercel **Environment Variables** to `https://yourdomain.com` and redeploy so `sitemap.xml`, `robots.txt`, and Open Graph tags point to your custom domain.
