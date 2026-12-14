import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { Router } from "wouter";
import ArticleFarmVsHomeowners, {
  FARM_ARTICLE,
} from "../../client/src/pages/articles/ArticleFarmVsHomeowners";

const ARTICLE_PATH = `/resources/${FARM_ARTICLE.slug}`;
const ARTICLE_URL = `https://morrison-ins.net${ARTICLE_PATH}`;
const SCHEMA_ID = `schema-${ARTICLE_URL.replace(/[^a-z0-9]/gi, "-")}`;

/**
 * This one-page refresh renders the actual React article into the initial root
 * for every visitor, not a bot-only substitute. The normal client app replaces
 * this initial root on mount. Other routes and the hosting setup are unchanged.
 */
export function injectFarmArticleHtml(html: string, requestPath: string): string {
  if (requestPath.split("?")[0] !== ARTICLE_PATH) return html;

  const emptyRoot = /<div\s+id=["']root["']\s*>\s*<\/div>/i;
  if (!emptyRoot.test(html)) return html;

  const article = renderToString(
    createElement(
      Router,
      { ssrPath: ARTICLE_PATH, children: createElement(ArticleFarmVsHomeowners) },
    ),
  );
  const breadcrumbs = [
    { name: "Home", url: "https://morrison-ins.net/" },
    { name: "Resources", url: "https://morrison-ins.net/resources" },
    { name: FARM_ARTICLE.title, url: ARTICLE_URL },
  ];
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: FARM_ARTICLE.title,
      description: FARM_ARTICLE.description,
      url: ARTICLE_URL,
      mainEntityOfPage: { "@type": "WebPage", "@id": ARTICLE_URL },
      datePublished: FARM_ARTICLE.datePublished,
      dateModified: FARM_ARTICLE.dateModified,
      author: { "@type": "Organization", name: "Morrison Insurance", url: "https://morrison-ins.net" },
      publisher: { "@type": "Organization", name: "Morrison Insurance", url: "https://morrison-ins.net" },
      image: `https://morrison-ins.net${FARM_ARTICLE.heroImage}`,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbs.map((crumb, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: crumb.name,
        item: crumb.url,
      })),
    },
  ];
  const safeSchema = JSON.stringify(schema).replace(/</g, "\\u003c");
  const head = `<style id="farm-article-initial-style">.farm-article-initial-html .fade-up{opacity:1;transform:none}</style>\n<script id="${SCHEMA_ID}" type="application/ld+json">${safeSchema}</script>\n`;

  return html
    .replace(emptyRoot, () => `<div id="root"><div class="farm-article-initial-html">${article}</div></div>`)
    .replace("</head>", () => `${head}</head>`);
}
