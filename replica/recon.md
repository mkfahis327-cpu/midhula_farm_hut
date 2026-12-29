# Midhula Farm Hut — storefront reconnaissance

## Scope
- Product: Midhula Farm Hut public business website.
- Platform: responsive web (desktop, tablet and mobile).
- Audience: aquarium hobbyists and prospective ornamental-fish buyers.
- Core loop: discover the farm → browse/filter fish → inspect a listing → enquire directly on WhatsApp.

## Sources
| Source | Evidence |
| --- | --- |
| https://github.com/mkfahis327-cpu/midhula_farm_hut | Existing implementation, assets, sections and build setup. |
| https://www.instagram.com/midhula_farm_hut/ | Public farm identity and social destination. |
| https://www.youtube.com/@Midhula_Farm_Hut | Public video destination. |
| https://github.com/Jakeschincariol/replica-skill | Process reference: recon, design tokens, component states, build and test. |

## Screen inventory
| ID | Region | Purpose | Components / states |
| --- | --- | --- | --- |
| S01 | Home / hero | Introduce farm and guide visitors | Announcement, sticky header, hero image, CTAs; responsive and theme states |
| S02 | Intro | Explain aquatic focus | Editorial heading, copy, three value/stat items |
| S03 | Fish catalogue | Discover listings | Category chips, stock filter, search, sort, result count, cards, empty state |
| S04 | Farm | Establish farm context | Farm image, caption, description, CTA |
| S05 | About | Build trust | Story copy and value propositions |
| S06 | Gallery | Show farm imagery | Image tiles and social links |
| S07 | Fish care | Offer guidance | Numbered care rows and WhatsApp link |
| S08 | Contact | Convert interest to enquiry | WhatsApp CTA, contacts, map and Instagram |
| S09 | Product dialog | Inspect a listing | Image/fallback, facts, listed price, availability, enquiry; keyboard close and focus trap |
| S10 | Footer | Secondary links | Brand, social links and back-to-top |
| S11 | Preferences | Personalize presentation | Light/dark and English/Malayalam controls |

## Core flows
- F01 Discover: S01 → S02/S04/S05 → S08.
- F02 Find fish: S01 → S03 → filter/search/sort → S09.
- F03 Enquire: S03 or S09 → prefilled WhatsApp message → farm confirms actual specimen, price and availability.
- F04 Learn: S01 → S07 → WhatsApp guidance.
- F05 Follow: S06 → Instagram or YouTube.
- F06 Preferences: switch theme/language; keyboard navigation; open and close dialog.

## Data model observed
Fish listing: id, name, category, description, image, optional galleryImages, imageIsIllustrative, tag, price, availability (Enquire | Limited | Currently unavailable). Existing catalogue images are marked illustrative; price and availability require farm confirmation.

## Out of scope / caveats
- No checkout, cart, account system, payment, live stock feed or order tracking.
- WhatsApp enquiry does not confirm an order.
- Representative images must not be presented as verified photos of the actual specimen.
- Listing prices and stock are subject to farm confirmation.

## Assessment
Small-to-medium storefront redesign. Key quality areas: mobile catalogue controls, image truthfulness, keyboard-accessible product dialog, contrast in both themes and preserving WhatsApp enquiry context.
