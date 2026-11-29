# The Wild Oasis — Guest Website

The public-facing cabin reservation website for **The Wild Oasis**, built with Next.js App Router, TypeScript, Tailwind CSS, NextAuth.js (v5), and Supabase.

## Features

- Browse cabins with capacity filter and live availability calendar
- Sign in with Google (NextAuth.js v5)
- Book a cabin, edit guests and notes, or cancel future reservations
- Guest profile with nationality and national ID

## Related Project

The staff-facing dashboard for the same hotel: [the-wild-oasis](https://github.com/Sameh-Gad/the-wild-oasis)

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

## Known Limitations

- **Concurrent Double-Booking Race Condition**: `createReservationAction` checks cabin availability with `getBookedDatesByCabinId` before inserting into `bookings`. Under concurrent requests for overlapping dates, two guests could pass the check at the same time before either insert commits. The proper database-level fix is a PostgreSQL **exclusion constraint** (`EXCLUDE USING gist`) on the `bookings` table over `cabinId` and `daterange("startDate", "endDate", '[)')` for active bookings.
- **UTC Date Boundary (`todayIso`)**: Server-side date comparisons use UTC (`todayIso()`), whereas the booking calendar uses the visitor's local date (`startOfToday()`). Guests in timezones ahead of UTC (such as Egypt, UTC+2) may briefly see a different "today" boundary right after local midnight until UTC catches up.
