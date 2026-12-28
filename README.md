# Midhula Farm Hut

A responsive, static React website MVP for Midhula Farm Hut.

## Features

- Home, fish catalogue, farm, about, gallery, fish care and contact sections
- Multi-term catalogue search across product names, categories, tags and descriptions
- Category filters with live listing counts
- Stock-status filtering and alphabetical/category sorting
- Fish detail modal
- Product-specific WhatsApp enquiries with product, category, listed price and displayed stock status
- Enquiry prompts for specimen photos, size, care, delivery or pickup details and optional PIN code
- WhatsApp enquiry links
- Instagram and YouTube links
- Responsive sticky header, keyboard-accessible mobile navigation and shared footer
- Floating WhatsApp contact and scroll-aware back-to-top control
- Search-engine metadata, social sharing previews, LocalBusiness structured data and domain-aware sitemap generation
- Prioritised hero image loading, lazy-loaded supporting photography and responsive catalogue image sizing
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
6. Confirm the social preview image URL in `index.html` is publicly accessible and represents the business accurately.

## SEO and social sharing

The document head in `index.html` includes a descriptive page title, search description, crawler directives, Open Graph metadata, a large-image Twitter card and LocalBusiness JSON-LD structured data. Keep business details consistent across the website and public business profiles.

The repository does not assume a production domain. The build script `scripts/prepare-seo.mjs` reads the `SITE_URL` environment variable and, when it is set to the final HTTPS site origin, injects the canonical URL and matching `og:url`, generates `dist/sitemap.xml`, and appends the sitemap location to `dist/robots.txt`. Without `SITE_URL`, the build intentionally skips domain-specific output rather than publishing a guessed address.

Before the first production deployment:
1. Set `SITE_URL` in the Vercel or Netlify project environment variables to the final HTTPS origin only (for example, `https://www.your-real-domain.in`, without a path).
2. Trigger a fresh production build so the canonical URL, sitemap and robots sitemap directive are generated for that domain.
3. Register the domain with Google Search Console and submit `https://YOUR-REAL-DOMAIN/sitemap.xml`.
4. Validate the structured data and social preview using the relevant search and social platform testing tools.

A sample is provided in `.env.example`; replace the example value and configure the same variable in the hosting provider. Do not publish a guessed canonical URL or sitemap host. The current SEO metadata improves page description and link previews, but does not guarantee search ranking or indexing.

## Updating the fish catalogue

The catalogue is maintained in `src/data/fish.ts`; this MVP does not have an admin dashboard or database.

To update a listing:
1. Edit the matching item in `fishCollection`.
2. Update its `price`, `description`, `tag` and `availability` fields using confirmed information from the farm.
3. Set `availability` to one of the supported values: `"Enquire"`, `"Limited"` or `"Currently unavailable"`.
4. Add only farm-approved image URLs to `image` and `galleryImages`. Set `imageIsIllustrative` to `false` only when the image genuinely shows the listed farm specimen or product.
5. Run `npm run build` and commit the changes.

The public catalogue includes a stock-status filter. Unavailable listings remain visible so customers can ask about future availability. Product-specific WhatsApp messages include the listing's displayed price and stock status as enquiry context, plus prompts to confirm the actual specimen, size, care and delivery or pickup details. Customers can enter their PIN code in the message before sending. WhatsApp enquiries are not orders and do not reserve stock. Confirm stock, price, specimen and delivery details directly before accepting an order.

## Deploy

Deployment presets are included for both supported static hosts:

- **Vercel:** import the repository; `vercel.json` sets the Vite build command, `dist` output and SPA fallback.
- **Netlify:** import the repository; `netlify.toml` sets the Vite build command, `dist` publish directory and SPA fallback.

No host account, production domain or deployment credentials are stored in this repository. Connect the repository in your chosen host account to publish it. After the first deployment, configure the canonical URL, sitemap and Search Console steps above using the real HTTPS domain.

This is a static showcase and enquiry website. Product availability is indicative and must be confirmed directly with the farm.

## Continuous integration

GitHub Actions runs the production build on pushes and pull requests targeting `main` or `master`. The workflow uses npm install so a lockfile is not required for this starter commit.


## Accessibility and mobile interaction

The site includes a keyboard skip link, visible focus indicators, labelled catalogue controls, and touch-friendly mobile controls. The product detail dialog moves focus to its close control, keeps Tab navigation inside the dialog, closes with Escape, and returns focus to the product control that opened it. The mobile navigation can also be dismissed with Escape. Reduced-motion preferences are respected by the stylesheet.

Before launch, perform a manual keyboard-only check and test the deployed site with a screen reader and an automated accessibility checker. This code-level refinement is not a substitute for testing with assistive technology on the final deployed site.


## Production readiness checklist

- [ ] Confirm the WhatsApp number, second contact number, email and farm address with the business.
- [ ] Confirm every product name, price, description and availability.
- [ ] Replace representative catalogue images with farm-approved specimen photographs where available.
- [ ] Test WhatsApp enquiries, Instagram, YouTube and map links on a real phone.
- [ ] Complete a keyboard-only and screen-reader check on the deployed site.
- [ ] Connect the repository to Vercel or Netlify and confirm the production build.
- [ ] Add the real production domain to canonical metadata and publish a sitemap.
- [ ] Check the deployed page title, social preview image and LocalBusiness structured data.


## Phase 2 – Shared layout

The shared site shell includes a sticky responsive header, brand link, desktop and mobile navigation, contact call-to-action, social/contact footer, floating WhatsApp link and an accessible back-to-top control that appears after scrolling. The mobile menu closes after navigation and supports Escape; focus indicators and reduced-motion preferences are respected. The WhatsApp and back-to-top controls remain separate so both actions are easy to reach on mobile.


## Visual theme – aquatic palette

The website uses a restrained 60/30/10 visual balance: approximately 60% white surfaces, 30% deep ocean-blue and blue-grey structure, and 10% goldfish-orange highlights for primary actions, badges and important interactive elements. The palette is shared across the header, hero, catalogue, farm and gallery sections, contact area, product dialog and footer. Bright sky blue is not used as the primary brand blue.


## Visual theme

The interface uses a restrained aquatic palette: white as the primary surface, deep ocean blue for structure and navigation, and goldfish orange for key calls to action and small highlights. The catalogue and gallery sit on soft blue-grey section backgrounds, while product cards use rounded white surfaces and subtle shadows for clearer separation. The layout adapts to tablet and mobile screens with a two-column fish catalogue on phones.


## Light and dark appearance

Visitors can switch between light and dark themes using the theme control in the site header. The selected theme is saved in the browser and restored on later visits. On a first visit without a saved choice, the site follows the device's light/dark preference. Both themes retain the aquatic ocean-blue and goldfish-orange identity, with contrast-adjusted surfaces, text, catalogue cards and product details.



## English and Malayalam coverage

The header language switch changes the visible site interface between English and Malayalam. Translations cover navigation, homepage content, catalogue categories and filters, stock labels, search and sorting controls, product cards and detail dialogs, photo notices, farm/about sections, gallery links, fish-care guidance, contact labels, footer and WhatsApp product enquiry field labels. Product and variety names, prices, contact details and social handles remain unchanged so customers can identify listings accurately. The chosen language is saved separately from the light/dark theme preference. Review Malayalam wording with the business before launch, especially fish-care terminology and any farm-specific claims.


## Phase 2 – completion and release acceptance

Phase 2 delivers the shared responsive site shell, ocean-blue and goldfish-orange visual system, persistent light/dark appearance, English/Malayalam interface, catalogue discovery and enquiry experience, keyboard-accessible navigation and product dialog, SEO metadata and domain-aware sitemap generation, and Vercel/Netlify hosting presets. The theme switch also updates the browser theme colour, while the language switch updates the document language.

Automated release checks run the TypeScript/Vite production build both with and without a sample HTTPS `SITE_URL`, and verify that the canonical URL, sitemap file and `robots.txt` sitemap directive are generated for the sample domain. The sample domain is used only in CI and is not a production domain.

The following remain external launch sign-offs, not unfinished source-code features: connect the hosting account and publish the site; supply the real production domain and configure `SITE_URL`; confirm business contact details and all product prices/stock; replace representative catalogue images with farm-approved photographs where available; review Malayalam copy with the business; and perform final real-device, browser and assistive-technology checks on the deployed website. Do not describe the site as publicly deployed until the hosting provider confirms a successful deployment.


## Phase 3 – Business content and production launch

Phase 3 adds an automated content validation command (`npm run check:content`) and CI coverage for catalogue integrity, business metadata, enquiry integration, the production build, canonical URL, sitemap and robots output. The validator requires every listing to declare its image status; keep representative images marked as illustrative until the farm approves a genuine specimen photograph.

The detailed handover and deployment runbook is in [docs/PHASE3_LAUNCH_CHECKLIST.md](docs/PHASE3_LAUNCH_CHECKLIST.md). Genuine product photography, final prices and stock, business approval, Malayalam proofreading, hosting account access and the real production domain are external inputs. The website must not be described as launched until the chosen host confirms a successful deployment and the production URL is verified.
