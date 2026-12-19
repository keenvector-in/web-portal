# KeenVector design prototype

An isolated, design-only prototype of a redesigned keenvector.in: visual direction, page concept and
scroll animation. It uses sample data and drawn product screens only. It calls no API and imports
nothing from `../src`; the production site in the parent folder is untouched.

## Run

    npm install
    npm run dev -- --host 0.0.0.0     # http://localhost:5182 (and the LAN address vite prints)
    npm run build

## Stack

React 19, TypeScript, Material UI 7, Motion for React. GSAP's ScrollTrigger is kept only to
highlight the Features sub-nav; nothing is animated by scroll.

## Look (restyle 2026-12-19)

The site now shares the business admin app's identity instead of a generic SaaS look:

- **Type:** Schibsted Grotesk for everything (headings at weight 800). System monospace is used
  for code samples only.
- **Colour:** white and `#F1F2F4` grounds, ink `#121317`, one flat brand colour, indigo `#4346EF`.
  The logo mark keeps its own gradient; nothing else uses one.
- **Layout:** pages are light, with a plain white nav bar and left-aligned section heads. Two
  solid ink bands carry the channel diagram and the developer section.
- **The one bold thing:** the hero headline, set very large beside a plain inbox.
- **Removed:** the dark hero with its grid and glow, gradient words in headlines, caps mono
  eyebrows and labels, arrows on buttons and the button glow, the floating pill nav, toast chips,
  line-by-line headline reveals, scroll parallax, scroll-in fades, the sticky product story and
  Lenis smooth scroll.

## Routes (hash router)

`/` homepage, `features`, `pricing`, `about`, `contact`, `previews` (any page in desktop, tablet and mobile frames).

Pages other than the homepage live in `src/Pages.tsx` and reuse the homepage's exported sections
(`AutoReplies`, `TechProvider`, `WebsiteBuilder`, `Developers`, `FinalCta`).

Motion left on the site happens only when a visitor acts:
- tab and segment pills slide to the choice;
- pricing figures count to the new value;
- the website builder re-skins live as you type or pick a colour;
- the contact form shows its success state.

The product story is now four stacked rows, each a heading and a product screen. The app renders
once the bundled font loads (capped at 800 ms), so a font swap can't shift the page.

## Copy rules

Claims follow `vector/kb/08-market/problems-and-positioning.md`: only live channels (WhatsApp,
Instagram, website chat, email); SMS is "coming soon"; no workflow builder, revenue attribution or
partner badges. Since 2026-12-19 auto-replies (Instagram DMs and comments, WhatsApp) and "Meta Tech
Provider" (words only) are advertised. Pricing shows draft prices under a banner until billing is live. Businesses and conversations are labelled examples.
