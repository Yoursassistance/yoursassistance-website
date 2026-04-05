# GlowBook

A health and beauty booking platform that generates branded mini-sites for beauty and spa business owners.

## Tech Stack

- **Framework**: Next.js 14 (App Router) + TypeScript
- **Styling**: Tailwind CSS + Google Fonts
- **Database**: Supabase (PostgreSQL + Auth + Storage)
- **Email**: Resend (booking confirmations)
- **Deployment**: Vercel

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up Supabase

1. Create a project at [supabase.com](https://supabase.com)
2. Run `supabase/schema.sql` in your SQL editor
3. Optionally run `supabase/seed.sql` for demo data

### 3. Configure environment

```bash
cp .env.local.example .env.local
# Fill in your Supabase and Resend keys
```

### 4. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
app/
  (marketing)/          — Landing page, examples
  (auth)/               — Login, signup
  (onboarding)/         — 5-step signup wizard
  (dashboard)/          — Owner dashboard
  [slug]/               — Public mini-site
  [slug]/review/        — Leave a review
  api/                  — API routes
components/
  templates/            — MiniSitePreview, MiniSitePage
  booking/              — Booking modal + steps
  onboarding/           — Wizard steps
  dashboard/            — Dashboard UI
  ui/                   — Shared primitives
lib/
  supabase.ts           — Supabase clients
  templates.ts          — Template tokens
  prefilled-services.ts — Pre-filled service data
  utils.ts              — Helpers
types/
  index.ts              — TypeScript types
supabase/
  schema.sql            — Database schema + RLS
  seed.sql              — Demo data (3 businesses)
```

## Templates

| Template | Style | Fonts |
|----------|-------|-------|
| **Luxe** | Dark bg, gold accents | Cormorant Garamond + DM Sans |
| **Soft Glow** | Blush/cream, rose | Playfair Display + DM Sans |
| **Bold Studio** | Black, coral/orange | Space Grotesk |
| **Serene** | Off-white, sage green | Cormorant Garamond + Outfit |

## Demo Businesses

After running seed.sql, visit:
- `/ava-monroe` — Luxe template (hair)
- `/jess-beauty` — Soft Glow template (lashes)
- `/studio-noir` — Bold Studio template (barber)

## Key Features

- ✅ 5-step onboarding wizard (< 3 min to launch)
- ✅ 4 premium templates with live preview
- ✅ Booking flow (< 60 sec for clients)
- ✅ Review system with owner approval
- ✅ Owner dashboard (bookings, services, reviews, editor)
- ✅ Booking confirmation emails (via Resend)
- ✅ Calendar .ics download
- ✅ Mobile-first responsive design
- ✅ Custom accent colour override
- ✅ Row-level security (owners see only their data)
