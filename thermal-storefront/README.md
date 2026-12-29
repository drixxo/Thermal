# Thermal storefront

A Vercel-ready Next.js 15 storefront starter with a red / charcoal visual identity.

## Run locally
1. Install Node.js 20.9+.
2. In this folder run `npm install`.
3. Run `npm run dev`.
4. Open http://localhost:3000.

## Deploy to Vercel
1. Upload this project to a GitHub repository.
2. In Vercel choose **Add New → Project** and import that repository.
3. Keep the framework preset as Next.js and deploy.

## Included routes
- `/` Home
- `/products` Catalog with search, game filter, and operational-only filter
- `/product/[slug]` Product details
- `/status` Status board
- `/reviews` Review layout
- `/cart` Cart with browser-local persistence
- `/login` Sign-in UI placeholder
- `/dashboard`, `/orders`, `/tickets`
- `/terms`, `/privacy`

## Before accepting real orders
This is a front-end starter. Authentication, checkout, payment processing, order fulfillment, support ticket delivery, live product telemetry, and verified reviews are not connected. The status and review pages contain sample/demo content. Connect a backend (for example Supabase) and a payment provider (for example Stripe) before taking payments. Replace legal templates with policies reviewed for your business and jurisdiction. Add your actual product descriptions, prices, compatibility notes, and Discord/support URLs in `lib/products.ts` and the footer.

The site intentionally uses original Thermal copy and CSS artwork rather than Atomix assets or source code.
