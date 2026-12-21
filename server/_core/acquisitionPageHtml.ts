import { createElement, type ComponentType } from "react";
import { renderToString } from "react-dom/server";
import { Router } from "wouter";
import Home from "../../client/src/pages/Home";
import Contact from "../../client/src/pages/Contact";
import AutoInsurance from "../../client/src/pages/AutoInsurance";
import HomeInsurance from "../../client/src/pages/HomeInsurance";
import BusinessInsurance from "../../client/src/pages/BusinessInsurance";
import FarmRanchInsurance from "../../client/src/pages/FarmRanchInsurance";
import Resources from "../../client/src/pages/Resources";

/** Exact existing routes only; no catch-all, alternate copy or user-agent branch. */
const ACQUISITION_PAGES = new Map<string, ComponentType>([
  ["/", Home],
  ["/contact", Contact],
  ["/auto-insurance", AutoInsurance],
  ["/home-insurance", HomeInsurance],
  ["/business-insurance", BusinessInsurance],
  ["/farm-ranch-insurance", FarmRanchInsurance],
  ["/resources", Resources],
]);

/**
 * Render the actual page component for every visitor, following farmArticleHtml.
 * Deliberately omit App/main and their client providers, navigation and tracking.
 * React effects do not run here: QuoteForm renders only its existing wrapper.
 * The unchanged client createRoot mount replaces this initial content, not
 * hydrates it. The visibility override stops applying when that wrapper leaves.
 */
export function injectAcquisitionPageHtml(
  html: string,
  requestPath: string,
): string {
  const pagePath = requestPath.split("?")[0];
  const Page = ACQUISITION_PAGES.get(pagePath);
  if (!Page) return html;

  const emptyRoot = /<div\s+id=["']root["']\s*>\s*<\/div>/i;
  if (!emptyRoot.test(html)) return html;

  const content = renderToString(
    createElement(Router, {
      ssrPath: pagePath,
      children: createElement(Page),
    }),
  );
  const initialStyle = '<style id="acquisition-page-initial-style">.acquisition-page-initial-html .fade-up{opacity:1;transform:none}</style>\n';

  return html
    .replace(
      emptyRoot,
      () => `<div id="root"><div class="acquisition-page-initial-html">${content}</div></div>`,
    )
    .replace(/<\/head>/i, () => `${initialStyle}</head>`);
}
