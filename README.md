**Live demo:** https://the-wild-oasis-guest-five.vercel.app
**Demo login:** click "Continue with Google" on the login page - no password to type. Browsing cabins is public.

# The Wild Oasis — Guest Website

The public-facing cabin reservation website for **The Wild Oasis**, built with Next.js App Router, TypeScript, Tailwind CSS, NextAuth.js (v5), and Supabase.

**Live demo:** [the-wild-oasis-guest-five.vercel.app](https://the-wild-oasis-guest-five.vercel.app) — sign in with Google to book; browsing cabins is public.

## Screenshots

![Guest home page](https://github.com/user-attachments/assets/107ee032-66a5-4980-8127-ce829b25c62c)

![Cabins list with the capacity filter](https://github.com/user-attachments/assets/9f326fd2-6cb8-41bb-9af6-3ac51d31ae83)

![Cabin detail with the booking calendar](https://github.com/user-attachments/assets/46e73388-03ff-4e90-bb40-beb1aeb31770)

## Features

- Browse cabins with capacity filter and live availability calendar
- Sign in with Google (NextAuth.js v5)
- Book a cabin, edit guests and notes, or cancel future reservations
- Guest profile with nationality and national ID

## Related Project

The staff-facing dashboard for the same hotel: [the-wild-oasis](https://github.com/Sameh-Gad/the-wild-oasis)

## AI-Assisted UI Work

I used v0 to assist with selected UI and page-level refinements. I reviewed and integrated the resulting changes into the project. The commit history preserves the original attribution for tool-authored commits.

## Attribution & What Was Added

This project is based on Jonas Schmedtmann's *The Ultimate React Course* (Next.js App Router section) and was extended and hardened with:

- **Next.js 16 & React 19**: Upgraded to Next.js 16 with Turbopack, Cache Components (`"use cache"`), and Partial Prerendering (PPR) with `Suspense` boundaries.
- **TypeScript**: Strict type definitions across data services, server actions, components, and NextAuth session/JWT types.
- **Server-Side Security & Validation**:
  - Guest profile updates accept a country code (`EG`, `US`, etc.) and resolve the country name and flag URL from a server-side allowlist rather than trusting client-supplied URLs.
  - Reservation creation and updates validate guest counts, cabin capacity, date ranges, future check-in rules, and observation length (`<= 1000` chars) on the server.
  - Explicit `status`, `hasBreakfast`, `isPaid`, and `extrasPrice` values are written on booking creation so the companion staff dashboard never relies on implicit DB defaults.
- **JWT Session Caching**: Stores `guestId` in the NextAuth JWT token to avoid querying Supabase on every `auth()` call.

## Environment Variables

Copy `.env.example` to `.env.local` and fill in the values:

```bash
cp .env.example .env.local
```

| Variable | Description |
| --- | --- |
| `SUPABASE_URL` | Your Supabase project URL |
| `SUPABASE_SECRET_KEY` | Server-only Supabase secret/service role key (never prefix with `NEXT_PUBLIC_`) |
| `AUTH_SECRET` | Random secret used by NextAuth.js to sign/encrypt sessions (`npx auth secret`) |
| `AUTH_GOOGLE_ID` | Google OAuth 2.0 Client ID |
| `AUTH_GOOGLE_SECRET` | Google OAuth 2.0 Client Secret |

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Google OAuth Production Checklist

Before deploying to production:

1. In Google Cloud Console -> **OAuth consent screen**, publish the app from **Testing** to **In production** (the basic `email` and `profile` scopes do not require Google verification).
2. Add your production callback URL under **Authorized redirect URIs**:
   `https://YOUR-DOMAIN/api/auth/callback/google`

## Database Setup: Overlap Protection

Overlapping active reservations for the same cabin are rejected by PostgreSQL. Apply this once to any new Supabase project (it needs the `btree_gist` extension):

```sql
create extension if not exists btree_gist;

alter table public.bookings
  add constraint bookings_no_overlap
  exclude using gist (
    "cabinId" with =,
    daterange("startDate", "endDate", '[)') with &&
  )
  where (status in ('unconfirmed', 'confirmed', 'checked-in'));
```

Stays are half-open ranges, so a booking that ends on the 10th does not conflict with one that starts on the 10th. The server action still checks availability first to show a friendly message, and maps Postgres error `23P01` (exclusion violation) to a clear error if two requests race.

## Photography

All photos are Unsplash stock images used under the Unsplash License. They are illustrative and do not show real cabins. Photographers and sources are listed in [`public/images/IMAGE-CREDITS.md`](public/images/IMAGE-CREDITS.md).

## Known Limitations

- **Date boundary near midnight.** Server-side date checks use UTC (`todayIso()`), while the booking calendar uses the visitor's local date (`startOfToday()`). For users ahead of UTC (for example Egypt, UTC+2), "today" can differ briefly right after local midnight. Planned fix: one shared date helper for both.
- **Illustrative photography.** Cabin and page photos are stock images (credits in `public/images/IMAGE-CREDITS.md`) and may not represent the actual cabins.
