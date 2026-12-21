# Morrison website — existing architecture and scoped revisions

React 19, TypeScript, Tailwind, Wouter and Vite remain unchanged. Express serves development and production responses through `server/_core/vite.ts`. Keep hosting, data capabilities, dependencies, forms, tracking and consent unchanged.

## Reader-first acquisition revision — December 21, 2026

Reuse the established Modern Heritage design: authentic Center photography, warm cream, deep pine, restrained amber, Cormorant Garamond headings and Inter body text. Clear local utility leads; the agency's name remains incidental to the reader's question. Do not use corporate imagery, extra decorative assets or headshot-first design.

`LocalAgentHero.tsx` isolates a compact, responsive homepage offer and one primary call-to-agent action. It reuses `IMAGES.heroPanoramic` as a high-priority image with dimensions, retains a readable green overlay, and does not depend on entrance animation for the first answer or action. Lower homepage content remains in `Home.tsx`.

`ContactFirstStep.tsx` supplies the first-screen phone, email, existing-form anchor, regular office hours and plain next-step explanation. `Contact.tsx` retains the actual HubSpot embed, puts the form first in the phone content order and moves optional preparation after primary contact content. Desktop retains the established two-column form/details arrangement. Responsive changes are scoped to acquisition classes in `index.css`.

The acquisition initial-HTML helper renders the exact seven existing page components through React's server renderer with Wouter's server path, for all visitors. It fills only empty application roots and applies a scoped initial-visibility rule to existing fade-up content. It does not execute effects, submit forms or replace the normal client `createRoot` protocol. `articleMeta.ts` supplies self-identifying initial metadata for those same paths. Both Express HTML paths use the helper. Other routes and the farm-specific renderer are preserved.

Tests cover route identity, same-component initial answers and anchors, nonempty-root preservation, query stripping, unaffected farm rendering and meaningful route isolation. Preview screenshots verify responsive hierarchy; public before screenshots remain distinct from unpublished revision screenshots. A blind AI review is advisory and is not a conversion experiment.

## Preserved farm article refresh — December 14, 2026

`ArticleFarmVsHomeowners.tsx` remains the single content component. Its exported constants define canonical slug, visible/search titles, description, image and dates. `articleMeta.ts` retains the metadata registry with synchronization tests.

`farmArticleHtml.ts` renders that same article through `renderToString` and Wouter for its exact route, fills only an empty root, and adds matching Article/Breadcrumb structured data and scoped initial visibility. Other routes are unchanged by that helper. Both existing HTML response paths call it. TypeScript's automatic JSX runtime supports the server bundle.

RSS retains the original guid/publication date; title and description reflect the refresh. Sitemap retains the exact article URL with its modification date. Existing article/layout, link, metadata and discovery-entry tests remain applicable.
