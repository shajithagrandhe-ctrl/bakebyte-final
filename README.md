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

- index.html: continuous Home, Cake gallery, Menu, About the Chef, and Plan a cake sections, with navigation highlighting the section in view
- about.html: About the Chef, with editable sample biography and a portrait placeholder
- how-it-works.html: compatibility route showing About the Chef
- cake-gallery.html: sticky React gallery with five enhanced Reel thumbnails and two newer Instagram photos, all linking to their originals
- customization.html: direct WhatsApp order button and ordering information
- menu.html: menu from the supplied menu card and additional requested treats
- contact.html: direct WhatsApp ordering route kept for old links
- faq.html: ordering questions
- privacy.html: storage and third-party data handling

## Editing the menu and chef introduction

Menu items are in `src/menu-data.json`. Chef demo copy and the homepage introduction are in `scripts/page-sections.mjs`. Shared navigation and the scrolling bulk/event-order announcement are in `scripts/generate-beige-pages.mjs`; their styles are in `css/menu-and-chef.css`. After changing the data or page templates, run `node scripts/generate-beige-pages.mjs`, then `npm run build`.

## Inquiry

Place order opens a direct WhatsApp chat with +918008823037. The website has no order form. Customers share their celebration details in WhatsApp, and the owner confirms availability, pricing, and pickup. No message is sent automatically.

## Assets

Original logo supplied by the owner. Gallery sources: assets/images/gallery/SOURCES.md. Thumbnails are a manual snapshot, not an automatically synchronized feed. Instagram may require login to watch a Reel.

Process illustrations: assets/images/process-sheet.png, displayed as CSS crops of a generated contact sheet; replace with actual making-of photographs when available.

## Section navigation

Header navigation scrolls through the homepage sections. The individual HTML routes remain available for saved links. `src/section-navigation.ts` keeps the matching navigation link active while scrolling and restores direct section links after the React gallery mounts. Phones up to 640px use a compact cake-photo grid; larger screens retain the animated showcase.

## Scroll motion

A single Lenis instance smooths mouse-wheel scrolling and pauses behind gallery overlays. `src/scroll-scenes.ts` adds section reveals and restrained photo parallax, observes React-mounted gallery content, and reverts its effects when reduced motion is enabled. Touch scrolling remains native. Lenis styles are included in the application bundle.

## Checks

    npm install
    npm test
    npm run build

Design tokens and motion notes are documented in DESIGN.md.
