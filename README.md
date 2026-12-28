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

1. Replace `91XXXXXXXXXX` in `src/App.tsx` with the farm's WhatsApp number (country code + number, digits only).
2. Verify all product names, photos, availability and descriptions in `src/data/fish.ts`. The starter catalogue is illustrative and must be confirmed by the farm.
3. Replace the sample image URLs with approved Midhula Farm Hut photographs.
4. Update the YouTube channel URL and add the actual farm address / Google Maps link.
5. Confirm all business contact details and shipping information.

## Deploy

Import this repository into Vercel or Netlify. Use `npm run build` as the build command and `dist` as the output directory.

This is a static showcase and enquiry website. Product availability is indicative and must be confirmed directly with the farm.

## Continuous integration

GitHub Actions runs the production build on pushes and pull requests targeting `main` or `master`.
