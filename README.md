# Midhula Farm Hut

A responsive, static React website MVP for Midhula Farm Hut.

## Features

- Home, fish catalogue, farm, about, gallery, fish care and contact sections
- Search and category filtering using local TypeScript data
- Fish detail modal
- WhatsApp enquiry links
- Instagram and YouTube links
- Responsive mobile navigation
- SEO metadata
- No backend, database, authentication, cart or checkout

## Requirements

- Node.js 20+
- npm

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Before publishing

1. The primary WhatsApp number is configured as +91 81291 20437. Confirm this number with the business before production.
2. Verify all product names, photos, availability and descriptions in `src/data/fish.ts`. The starter catalogue is illustrative and must be confirmed by the farm.
3. Replace the sample image URLs with approved Midhula Farm Hut photographs.
4. The YouTube channel, farm address, map directions and email are prefilled from the business website. Confirm these details before production.
5. Confirm all business contact details and shipping information.

## Deploy

Import this repository into Vercel or Netlify. Use `npm run build` as the build command and `dist` as the output directory.

This is a static showcase and enquiry website. Product availability is indicative and must be confirmed directly with the farm.

## Continuous integration

GitHub Actions runs the production build on pushes and pull requests targeting `main` or `master`. The workflow uses npm install so a lockfile is not required for this starter commit.
