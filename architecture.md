# Morrison website — existing architecture and scoped refresh

The existing application uses React 19, TypeScript, Tailwind, Wouter and Vite. Express serves development and production responses through `server/_core/vite.ts`. Keep the current application, hosting and data capabilities unchanged.

## Farm article refresh, December 14, 2026

Reuse `ArticleLayout`, `ArticleSection`, `ArticleH2`, `ArticleP`, `ArticleCallout` and the existing educational CTA. Preserve the warm cream/pine palette, serif headings, phone-first local contact path and current hosted farm hero. No new visual direction is introduced.

`ArticleFarmVsHomeowners.tsx` is the single article-content component. Its exported constants define the canonical slug, visible title, search title, description, image and dates. `server/_core/articleMeta.ts` keeps the existing metadata registry, covered by synchronization tests.

`server/_core/farmArticleHtml.ts` renders that same component through React's server renderer and a Wouter server route. It fills only an empty application root for this exact article URL, for all visitors. It adds matching Article/Breadcrumb structured data and a scoped initial-content visibility rule. Other routes are returned unchanged. Both existing HTML response paths call this narrow helper. The normal client application continues to mount using `createRoot`; no hydration protocol or database change is introduced.

TypeScript's automatic JSX runtime supports the existing React components when bundled on the server. No dependency or hosting configuration changes are required.

The RSS entry keeps its original guid and publication date. Its description and title are refreshed, and the existing sitemap URL receives the actual modification date. Tests cover article content in initial HTML, metadata/dates, links, route isolation and unique discovery entries.
