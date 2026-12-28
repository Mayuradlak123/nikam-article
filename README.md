# Nikam Articles — Chartered Accountancy Knowledge Platform & PWA

A full-stack Progressive Web App (PWA) built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Prisma ORM**, and **Neon PostgreSQL**. Designed as a refined digital publication where Chartered Accountants, finance leaders, and students read taxation, GST, audit, corporate law, and Ind AS insights — complete with a separate protected **Admin CMS** side.

---

## Features

### Reader / User Side
- **Editorial Landing Page** — Lead hero brief, latest dispatches rail, practice area strip, editor's selection, article archive grid, and weekly briefing signup.
- **CA Articles Library (`/articles`)** — Instant search, category filtering (Direct Tax, GST & Indirect Tax, Audit & Assurance, Corporate Law, Financial Reporting), and Latest / Most Read sorting.
- **Immersive Article Reader (`/articles/[slug]`)** — Editorial serif typography (`Newsreader`), reading progress hairline, text size toggle (`A / A / A`), sticky Table of Contents, GFM Markdown tables & blockquotes, share/copy link, likes, and related articles.
- **Saved Reading List (`/bookmarks`)** — Database-synced bookmarks for signed-in users with `localStorage` fallback for guest readers.
- **Progressive Web App (PWA)** — Web App Manifest, custom Service Worker (`public/sw.js`), installable prompt, offline reading fallback (`/offline`), and crisp monogram icons (`192`, `512`, `maskable`, `apple-touch-icon`).
- **Light & Dark Paper Modes** — Calm parchment light mode and low-glare charcoal dark mode.
- **About & Contact Pages** — Practice area overview and advisory/editorial inquiry form stored in PostgreSQL.

### Admin Side (`/admin`)
- Protected by JWT session cookies (`httpOnly`, `sameSite: lax`) via Next.js 16 `proxy.ts` **and** server-side `requireAdmin()` checks on every layout and API handler.
- **Overview Dashboard** — Published/draft counts, total reads, users, subscribers, unread inquiries, and live Neon DB connection indicator.
- **Article CMS** — Full CRUD with Markdown editor, live preview, auto-slug generation, curated cover picker, tags, Draft/Publish toggle, and Featured spotlight toggle.
- **Category Manager** — Create/delete CA practice area categories with accent colors.
- **Inquiries Inbox** — Review contact form submissions and mark them resolved.
- **Newsletter Subscribers** — View audience list and export CSV.
- **Users & Roles** — View registered readers and manage `ADMIN` / `USER` roles.

---

## Tech Stack
- **Framework:** Next.js 16 (App Router, Turbopack, TypeScript)
- **Styling:** Tailwind CSS v4 + custom editorial design tokens
- **Database:** Neon PostgreSQL (`DATABASE_URL` pooled + `DIRECT_URL` direct)
- **ORM & Migrations:** Prisma v6 (`prisma/schema.prisma`, `prisma/migrations/20261228000000_init/migration.sql`)
- **Auth:** `jose` (HS256 JWT) + `bcryptjs` password hashing
- **Validation:** `zod`
- **Content Rendering:** `react-markdown` + `remark-gfm`

---

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Configure Neon PostgreSQL
Create a free PostgreSQL database at [console.neon.tech](https://console.neon.tech), copy `.env.example` to `.env`, and set:

```bash
cp .env.example .env
```

Fill in:
- `DATABASE_URL` (Neon **pooled** connection string)
- `DIRECT_URL` (Neon **direct** connection string)
- `AUTH_SECRET` (generate with `openssl rand -base64 32`)
- `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD`

### 3. Apply Prisma Migrations & Seed Data
The initial PostgreSQL migration is already committed in `prisma/migrations/20261228000000_init/migration.sql`.

```bash
# Apply existing migrations to Neon DB
npm run db:migrate:deploy

# Seed admin user, demo reader, 5 CA categories, and 6 curated articles
npm run db:seed
```

For future schema changes:
```bash
npm run db:migrate
```

### 4. Run the Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> **Tip:** Before connecting `DATABASE_URL`, the public reader pages gracefully render curated CA sample articles so you can preview the design immediately. Admin publishing, accounts, and inquiries activate as soon as Neon DB is configured.

---

## Default Seed Accounts (after running `npm run db:seed`)
| Role | Email | Password |
| --- | --- | --- |
| **Admin** | `admin@nikamarticles.in` (or `SEED_ADMIN_EMAIL`) | `ChangeMe@2026` (or `SEED_ADMIN_PASSWORD`) |
| **Reader** | `reader@nikamarticles.in` | `Reader@2026` |

Change the admin password immediately in production.

---

## Useful Scripts
| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Next.js development server |
| `npm run build` | Build production bundle |
| `npm run start` | Run production server |
| `npm run lint` | Run ESLint |
| `npm run db:generate` | Regenerate Prisma Client |
| `npm run db:migrate` | Create & apply a new dev migration |
| `npm run db:migrate:deploy` | Apply committed migrations in production / Neon DB |
| `npm run db:seed` | Seed initial CA articles, categories, and users |
| `npm run db:studio` | Open Prisma Studio visual DB explorer |
