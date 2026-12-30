# BAKE BYTE

Static HTML website for fully customized homemade cakes. Pickup only, minimum 24-hour preorder. Pricing is discussed directly with the owner.

## Run locally

Python 3:

    python -m http.server 8000 --bind 127.0.0.1

Open http://localhost:8000. The prebuilt React enhancements are in assets/ui. After editing TypeScript or Tailwind sources, run npm run build and refresh. No build is required to preview the committed output.

## React, TypeScript, Tailwind and shadcn-compatible structure

The original project was static HTML. It now includes React islands for the sticky gallery and guided inquiry; existing .html routes and Python preview remain supported.

- components/ui: reusable sticky-scroll, balloons, button and toggle components. This conventional shadcn location keeps CLI-generated imports and @/components/ui paths predictable.
- components/cake-inquiry.tsx: guided occasion, cake details and review flow.
- src/tailwind.css: Tailwind entry; css/site.css and css/refinements.css: bakery styling.
- components.json: shadcn aliases and Tailwind CSS path.
- tsconfig.json: strict TypeScript and @/ paths.
- vite.config.ts: builds assets/ui/app.js and app.css for the existing HTML pages.

Dependencies and configuration are already installed; there is no need to run a scaffold over the site. To add a future shadcn control use npx shadcn@latest add <component> from this folder. Run npm run build afterward.

## Pages

- index.html: hero, real featured cake designs, inquiry CTA
- about.html: About the Chef, with clearly marked demo biography and a portrait placeholder
- how-it-works.html: compatibility route showing About the Chef
- cake-gallery.html: sticky React gallery with five enhanced Reel thumbnails and two newer Instagram photos, all linking to their originals
- customization.html: guided three-step inquiry, validation, review, balloon launch and explicit WhatsApp link
- menu.html: menu from the supplied menu card and additional requested treats
- contact.html: guided inquiry route kept for old links
- faq.html: ordering questions
- privacy.html: actual form, storage and third-party data handling

## Editing the menu and chef introduction

Menu items are in `src/menu-data.json`. Chef demo copy and the homepage introduction are in `scripts/page-sections.mjs`. Shared navigation and the scrolling bulk/event-order announcement are in `scripts/generate-beige-pages.mjs`; their styles are in `css/menu-and-chef.css`. After changing the data or page templates, run `node scripts/generate-beige-pages.mjs`, then `npm run build`.

## Inquiry

Customers share event/pickup date and time, servings, flavor, design idea and approximate INR budget. Dates must be at least 24 hours ahead. The browser opens a composed WhatsApp message addressed to +918008823037. No message is sent automatically and no order is booked. Details stay in the page until the customer continues to WhatsApp.

## Assets

Original logo supplied by the owner. Gallery sources: assets/images/gallery/SOURCES.md. Thumbnails are a manual snapshot, not an automatically synchronized feed. Instagram may require login to watch a Reel.

Process illustrations: assets/images/process-sheet.png, displayed as CSS crops of a generated contact sheet; replace with actual making-of photographs when available.

## Checks

    npm install
    npm test
    npm run build

Design tokens and motion notes are documented in DESIGN.md.
