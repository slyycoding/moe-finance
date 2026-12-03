# Moe Financial

Marketing site for [moefinancial.com.au](https://moefinancial.com.au) — Melbourne finance broker.

## Stack

- Next.js 16 (App Router, static export) + React 19 with the React Compiler
- Tailwind CSS v4
- Contact form posts to Formspree (`src/components/sections/contact-section.tsx`)

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build    # static site written to ./out
```

## Content

Contact details, stats, services, lender panel and FAQs live in `src/lib/site.ts`.
Update them there — every section reads from that file.

## Deployment

Every push to `master` runs `.github/workflows/deploy.yml`, which builds the static export and
publishes `./out` to GitHub Pages. The custom domain is set by `public/CNAME`.
