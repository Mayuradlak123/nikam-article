# Nikam Articles — Open-Access CA Journal & PWA

A full-stack Progressive Web App (PWA) built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Tiptap Rich Text Editor**, **Vercel Blob Storage**, **Prisma ORM**, and **Neon PostgreSQL**.

- **Readers (Public Side):** Completely **open — zero login or registration required**. Read, search, filter, bookmark (stored locally in browser), like, share, subscribe, or submit inquiries freely.
- **Admin Side (`/admin`):** Protected editorial CMS for publishing CA articles using a rich WYSIWYG editor, uploading images to **Vercel Blob**, and managing categories, inquiries, and subscribers.

---

## Features

### Open Reader Website (No Authentication)
- **Editorial Landing Page (`/`)** — Lead brief, latest dispatches rail, CA practice area strip, editor's selection, archive grid, and weekly newsletter signup.
- **Articles Library (`/articles`)** — Search, category filtering (Direct Tax, GST & Indirect Tax, Audit & Assurance, Corporate Law, Financial Reporting), and Latest / Most Read sorting.
- **Article Reader (`/articles/[slug]`)** — Editorial serif typography (`Newsreader`), reading progress bar, text size switcher, sticky Table of Contents, renders **sanitized rich HTML** (from Tiptap) and Markdown seamlessly, share/copy link, likes, and related articles.
- **Reading List (`/bookmarks`)** — Offline-friendly bookmarks saved directly in browser `localStorage` (no account needed).
- **PWA** — Web App Manifest, Service Worker (`public/sw.js`), install prompt, `/offline` fallback page, and custom monogram icons.
- **Light & Dark Paper Modes** — Calm parchment light mode and low-glare dark mode.

### Admin Editorial Portal (`/admin`)
- Protected with HS256 JWT `httpOnly` cookies via `src/proxy.ts` + server-side `requireAdmin()` checks on all `/admin` layouts and `/api/admin/**` routes.
- **Rich Text Editor (Tiptap WYSIWYG)** — Headings (H2/H3), Bold, Italic, Underline, Strike, Text Alignment, Lists, Blockquote, Code Block, Links, **Tables**, Horizontal Rule, Undo/Redo, and **direct inline image upload to Vercel Blob**.
- **Cover Image Upload** — Upload cover photos directly to **Vercel Blob Storage** or pick from 6 curated presets.
- **Media Library (`/admin/media`)** — Browse, upload, copy URLs, and delete images in Vercel Blob.
- **Full Management Suite** — Articles CRUD, Categories, Contact Inquiries Inbox, Newsletter Subscribers (+ CSV export), and Admin Roles.

---

## Vercel Deployment Setup

The repository ships with [`vercel.json`](./vercel.json) configured for **Next.js** in **`bom1` (Mumbai)** with `prisma generate && next build`, PWA headers, and security headers.

1. Import `Mayuradlak123/nikam-article` in [vercel.com/new](https://vercel.com/new).
2. Add **Neon PostgreSQL** and **Vercel Blob** from the Vercel **Storage** tab (or configure manually).
3. Ensure these Environment Variables are set in Vercel:
   - `DATABASE_URL` (Neon pooled connection string)
   - `DIRECT_URL` (Neon direct connection string)
   - `BLOB_READ_WRITE_TOKEN` (auto-added when connecting Vercel Blob)
   - `AUTH_SECRET` (random 32+ char string: `openssl rand -base64 32`)
   - `NEXT_PUBLIC_SITE_URL` (your deployed Vercel URL)
4. Run migrations and seed against your Neon DB:
   ```bash
   npm run db:migrate:deploy
   npm run db:seed
   ```
5. Deploy!

---

## Local Development

```bash
npm install
cp .env.example .env
# Fill in DATABASE_URL, DIRECT_URL, BLOB_READ_WRITE_TOKEN, and AUTH_SECRET
npm run db:migrate:deploy
npm run db:seed
npm run dev
```

Default seeded Admin login (change in production via `.env`):
- **URL:** `/login` (or visit `/admin`)
- **Email:** `admin@nikamarticles.in`
- **Password:** `ChangeMe@2026`
