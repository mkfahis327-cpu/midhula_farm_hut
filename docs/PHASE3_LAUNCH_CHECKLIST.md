# Phase 3 – Business content and production launch

This phase prepares the static website for a real business launch while keeping unverified content clearly separated from approved content.

## Delivered in the repository

- Automated catalogue validation for required product fields, unique IDs, supported availability values and HTTPS image URLs.
- A required explicit illustrative/approved-photo flag on every catalogue entry; business approval is still a manual sign-off.
- Business metadata and enquiry-integration checks.
- CI checks for content validation, TypeScript/Vite production output, domain-aware canonical metadata, sitemap and robots directives.
- Hosting presets for Vercel and Netlify, plus the production `SITE_URL` environment-variable workflow.

## Business approval required before launch

The source repository cannot authoritatively establish live prices, stock, specimen identity, shipping coverage or business policies. The farm must approve these items.

### Product catalogue handover

For each of the eight current listings, supply:
- Confirmed public product/variety name and category.
- Current price and unit (single fish, pair, group, etc.).
- Availability and last-confirmed date.
- Actual specimen photographs, preferably original high-resolution images.
- Size/age/sex details where relevant, care notes and compatibility cautions.
- Pickup/delivery availability, packing/shipping terms and any applicable restrictions.

Until approved photos are added, keep `imageIsIllustrative: true`. Do not label a representative image as a farm specimen. Update `galleryImages` only with images approved for public use.

### Business profile approval

Confirm the primary and secondary phone numbers, WhatsApp recipient, email, exact public address, map pin, Instagram and YouTube links, business description and opening/contact hours. Confirm that the business is comfortable publishing each detail.

### Image preparation

- Use farm-owned or explicitly licensed images only.
- Keep an original master copy outside the website repository.
- Export responsive WebP/AVIF variants at appropriate dimensions and quality.
- Use descriptive filenames and accurate alt text.
- Avoid embedding customer faces, phone numbers, vehicle registrations or other personal information without consent.
- Verify that every public image loads over HTTPS and has a suitable mobile crop.

## Deployment runbook

1. Choose the production host (Vercel or Netlify) and connect this GitHub repository.
2. Use Node.js 20+, build command `npm run build`, output directory `dist`.
3. Set `SITE_URL` to the real HTTPS origin in the host's production environment. Do not use the CI example domain.
4. Deploy and confirm the host reports a successful production deployment.
5. Check the HTTPS certificate, custom-domain redirects, root page, mobile layout, images, fonts and all external links.
6. Open `/robots.txt` and `/sitemap.xml`; confirm both use the production host.
7. Register the domain in Google Search Console and submit the sitemap.
8. Validate LocalBusiness structured data and social preview cards with the relevant platform tools.
9. Test WhatsApp links from Android and iOS, including product-specific messages and URL encoding.
10. Complete keyboard-only, screen-reader and real-device checks before announcing the site publicly.

## Release acceptance checklist

- [ ] Business has signed off every listing, price, stock status and unit.
- [ ] All catalogue and gallery photographs are farm-owned/licensed and approved.
- [ ] Product photo labels and alt text match the actual image.
- [ ] Contact details, address, map pin and social accounts are confirmed.
- [ ] Malayalam copy has been reviewed by a fluent business representative.
- [ ] WhatsApp, email, telephone, Instagram, YouTube and map links work on real devices.
- [ ] Light/dark theme and English/Malayalam switch work on mobile and desktop.
- [ ] Keyboard navigation, focus visibility, dialog focus handling and screen-reader labels have been tested.
- [ ] Production deployment is successful on the selected host.
- [ ] Real domain, canonical URL, sitemap and robots file are correct.
- [ ] Search Console ownership and sitemap submission are complete.
- [ ] Final production build and GitHub Actions workflow are green.

## Scope and limitations

This remains a static catalogue and enquiry website. It does not process payments, reserve stock, calculate shipping, manage inventory or provide an authenticated admin panel. WhatsApp messages are enquiries, not confirmed orders. A backend, payment provider or order-management workflow should be planned separately if the business later needs those capabilities.
