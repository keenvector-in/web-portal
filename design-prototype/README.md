# KeenVector design prototype

An isolated, design-only prototype of a redesigned keenvector.in: visual direction, page concept and
scroll animation. It uses sample data and drawn product screens only. It calls no API and imports
nothing from `../src`; the production site in the parent folder is untouched.

## Run

    npm install
    npm run dev -- --host 0.0.0.0     # http://localhost:5182 (and the LAN address vite prints)
    npm run build

## Stack

React 19, TypeScript, Material UI 7, GSAP + ScrollTrigger, Motion for React, Lenis (mouse wheels only).
Brand colours come from the logo (blue → indigo → violet, teal signal); type is Inter Tight with
JetBrains Mono for labels and code.

## Routes (hash router)

`/` homepage, `features`, `pricing`, `about`, `contact`, `previews` (any page in desktop, tablet and mobile frames).

Pages other than the homepage live in `src/Pages.tsx` and reuse the homepage's exported sections
(`AutoReplies`, `TechProvider`, `WebsiteBuilder`, `Developers`, `FinalCta`).

| Page | Motion |
|---|---|
| Features | Sticky chip sub-nav whose pill follows the section in view; each feature's screen swings in from its side and drifts on scroll |
| Pricing | Yearly/monthly and contact-tier switches with a sliding pill; prices count to the new value; cards stagger in. Draft banner: billing isn't live |
| About | Mission statement inks in word by word as it scrolls; "Live now" list slides in, SMS marked coming soon |
| Contact | Form validates inline, success state springs in (prototype: nothing is sent); WhatsApp, email and docs cards lift on hover |

## Homepage sections and motion

| Section | Motion |
|---|---|
| Hero | One GSAP timeline: headline lines rise out of a mask, inbox rows slide in from alternating sides, chips pop; scroll parallax on the inbox, chips and glow |
| Connected channels | Staggered reveal. SMS shows "coming soon" |
| Product story | CSS sticky browser frame; each chapter (inbox, AI assistant, leads, templates) swaps the screen with a crossfade; scrubbed progress rail and tilt-in. Phones show each screen inline |
| How it fits together | Scrubbed SVG diagram: four channels draw into one inbox, which draws out to three outcomes. Phones get a vertical version |
| Who it is for | Horizontal row driven by vertical scroll on desktop (CSS sticky, no GSAP pin); phones swipe a native scroll-snap row |
| Website builder | Business name + colour re-skin the site live (Motion `layoutId` ring); clip-path reveal |
| Auto-replies | Tabs for Instagram comments, Instagram DMs and WhatsApp swap the phone demo (Motion `layoutId` outline); the rules console reveals with a clip-path |
| Meta Tech Provider | Words only, no Meta logo or badge; staggered reveal |
| Developers | Code lines stagger in |
| Getting started | Scrubbed connector line |

The app renders once the bundled fonts load (capped at 800 ms), so a font swap can't shift the page.

Every effect lives in `gsap.matchMedia` and is reverted on unmount. Under `prefers-reduced-motion`
nothing animates and every section shows its final state.

## Copy rules

Claims follow `vector/kb/08-market/problems-and-positioning.md`: only live channels (WhatsApp,
Instagram, website chat, email); SMS is "coming soon"; no workflow builder, revenue attribution or
partner badges. Since 2026-12-19 auto-replies (Instagram DMs and comments, WhatsApp) and "Meta Tech
Provider" (words only) are advertised. Pricing shows draft prices under a banner until billing is live. Businesses and conversations are labelled examples.
