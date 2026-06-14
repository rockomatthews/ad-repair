# AdPair AI

Paid creator-ad campaign desk for Shopify/DTC brands. The app sells one-time and subscription campaign credits, then generates production-ready human creator briefs with OpenAI.

## Stack

- Next.js App Router on Vercel
- Supabase Auth, Postgres, RLS
- Stripe Checkout and webhooks
- OpenAI Responses API with strict Zod output parsing
- Tailwind CSS

## Local Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Apply the database schema in `supabase/migrations/0001_adpair_initial.sql` to a Supabase project, then set the env vars from `.env.example`.

## Stripe

Create two Prices:

- `STRIPE_PRICE_PACK`: one-time `$29` payment
- `STRIPE_PRICE_STUDIO`: recurring `$99/month` subscription

Configure a webhook to:

```text
POST /api/stripe/webhook
```

Events:

- `checkout.session.completed`
- `customer.subscription.updated`
- `customer.subscription.deleted`

## Vercel

If deploying from the monorepo, set:

- Root Directory: `adpair-ai`
- Framework Preset: `Next.js`
- Build Command: `npm run build`
- Install Command: `npm install`

Add all `.env.example` values in Vercel Project Settings.

## Commands

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```
