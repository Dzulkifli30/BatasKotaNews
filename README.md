# Artikelku

A personal news and article publication website built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Sanity CMS**. Designed with a clean editorial layout, Light/Dark Mode support, image optimization, SEO essentials, and caching/ISR to stay efficient within Sanity's quota.

## Key Features

- **Home & Featured Article** — Highlighted hero article (`FeaturedHero`) and latest articles list.
- **Article Pages** — Rich content rendering via `@portabletext/react` tailored for comfortable reading.
- **Categories & Search** — Browse articles by category (`/categories`, `/categories/[slug]`), latest feed (`/latest`), and search (`/search`).
- **About Page** — Author/publication profile and contact form (`/about`).
- **Dark / Light Mode** — Follows system preference by default with manual toggle using `next-themes` (flicker-free).
- **Embedded Sanity Studio** — Manage articles, categories, authors, and site settings directly at `/studio`.
- **On-Demand Revalidation** — Webhook endpoint at `/api/revalidate` to refresh ISR cache whenever content changes in Sanity.
- **Basic SEO** — Includes `sitemap.ts` and `robots.ts`.

## Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router, TypeScript strict mode)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Theme:** [`next-themes`](https://github.com/pacocoursey/next-themes)
- **CMS:** [Sanity CMS](https://www.sanity.io/) (`next-sanity`, `@sanity/image-url`, `@portabletext/react`)
- **Icons:** [Lucide React](https://lucide.dev/)

## Prerequisites

Before running this project locally, make sure you have:

- [Node.js](https://nodejs.org/) (latest LTS version recommended)
- `npm` (included with Node.js)
- A [Sanity](https://www.sanity.io/) account (Free Tier is sufficient)

## Getting Started (Local Development)

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd artikelku
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

> **Windows (PowerShell):**
> ```powershell
> Copy-Item .env.example .env.local
> ```

Open `.env.local` and fill in the values:

```env
# Project ID and dataset from https://www.sanity.io/manage
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production

# Random secret for the x-sanity-revalidate-secret header on Sanity webhooks
SANITY_REVALIDATE_SECRET=your_random_secret

# Public production URL, e.g. https://artikelku.com
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

> You can find your `PROJECT_ID` and `DATASET` name in your [Sanity Manage](https://www.sanity.io/manage) dashboard.

### 4. (Optional) Import Sample Data into Sanity

This repository includes a sample dataset file, `artikel_sanity_v2.ndjson`. To seed your Sanity dataset with starter content, run:

```bash
npx sanity dataset import artikel_sanity_v2.ndjson production
```

### 5. Run the Development Server

```bash
npm run dev
```

Open your browser and visit:

- **Website:** `http://localhost:3000`
- **Sanity Studio:** `http://localhost:3000/studio`

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Next.js development server |
| `npm run build` | Builds the application for production |
| `npm run start` | Runs the production build locally |
| `npm run lint` | Runs ESLint to check code quality |

## Project Structure

```text
src/
├── app/
│   ├── (site)/                 # Public pages (home, article, categories, latest, search, about)
│   ├── api/revalidate/         # ISR webhook endpoint for Sanity
│   ├── studio/[[...tool]]/     # Embedded Sanity Studio
│   ├── globals.css             # Global styles & semantic theme variables
│   ├── layout.tsx              # Root layout
│   ├── robots.ts               # robots.txt configuration
│   └── sitemap.ts              # sitemap.xml generator
├── components/                 # UI components (Navbar, Footer, ArticleCard, FeaturedHero, etc.)
└── sanity/
    ├── lib/                    # Client, image builder, GROQ queries, and types
    └── schemaTypes/            # Sanity schemas (post, category, author, siteSettings)
```

## Revalidation Webhook Setup (Production)

To automatically refresh pages whenever you publish or update content in Sanity:

1. Open your project in [Sanity Manage](https://www.sanity.io/manage) → **API** → **Webhooks**.
2. Create a new webhook with the URL:
   ```text
   https://<your-domain>/api/revalidate
   ```
3. Add an HTTP header:
   - Key: `x-sanity-revalidate-secret`
   - Value: must match `SANITY_REVALIDATE_SECRET` in your deployment environment variables.

## Deployment

This project is designed to be deployed on **Cloudflare Pages** or **Vercel** (staging/non-commercial). Make sure all variables listed in `.env.example` are configured in your hosting platform's environment settings.
