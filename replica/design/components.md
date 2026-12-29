# Component specifications

## Global shell
- Announcement: compact high-contrast dark strip.
- Header: sticky translucent surface; brand link, section navigation, theme/language controls and contact CTA. Mobile menu uses an accessible toggle.
- Focus: visible 3px orange focus ring with offset.

## Buttons
- Primary: orange on light surfaces; dark ocean for header CTA; pill radius; 48–52px target height.
- Secondary: outlined or glass surface; pill radius.
- States: default, hover, active and focus-visible.
- Use semantic anchors for navigation and buttons for state changes.

## Catalogue controls
- Category chip: rounded pill, count badge, active dark-ocean fill and aria-pressed.
- Search: labelled input; clear action only when populated.
- Stock and sort: labelled native selects, full-width on mobile.
- Results: live status text; empty state offers clear-filters action.

## Fish card
- White elevated surface, 20px radius, responsive image, illustrative-image disclosure, category and availability metadata, name, description, listed price and enquiry action.
- Hover: slight lift and image zoom; reduced-motion preference is respected.
- Image button opens the product dialog; enquiry action opens a prefilled WhatsApp conversation.

## Product detail dialog
- Two-column gallery/details on wide screens; stacked on narrow screens.
- Close button, focus trap, Escape to close, focus restoration and body scroll lock.
- Distinguish listed price from confirmed price and illustrative image from actual specimen photography.

## Editorial sections
- Farm, about, gallery and care use display serif headings, restrained body copy and generous vertical rhythm.
- Gallery tiles use rounded corners and descriptive alt text.
- Care rows use numbered markers and concise guidance.

## Contact and footer
- Dark ocean contact panel, orange WhatsApp CTA, contact details and social links.
- Floating WhatsApp shortcut remains clear of content and mobile safe areas.

## Theme and language
- Light/dark tokens switch through data-theme; English/Malayalam updates document language.
- Theme and language preferences remain separately persisted.
