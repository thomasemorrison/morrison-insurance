import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { ARTICLE_META, injectArticleMeta } from "./_core/articleMeta";
import { injectFarmArticleHtml } from "./_core/farmArticleHtml";
import { FARM_ARTICLE } from "../client/src/pages/articles/ArticleFarmVsHomeowners";

const PATH = `/resources/${FARM_ARTICLE.slug}`;
const HTML = '<!doctype html><html><head><title>Generic</title></head><body><div id="root"></div><script src="/app.js"></script></body></html>';
const root = resolve(import.meta.dirname, "..");
const render = () => injectFarmArticleHtml(injectArticleMeta(HTML, ARTICLE_META[PATH]), PATH);

describe("farm article refresh", () => {
  it("keeps one existing route with synchronized search metadata", () => {
    expect(ARTICLE_META[PATH].title).toBe(FARM_ARTICLE.pageTitle);
    expect(ARTICLE_META[PATH].description).toBe(FARM_ARTICLE.description);
    expect(ARTICLE_META[PATH].image).toBe(FARM_ARTICLE.heroImage);
    const app = readFileSync(resolve(root, "client/src/App.tsx"), "utf8");
    expect(app.match(/path="\/resources\/farm-insurance-vs-homeowners-insurance"/g)).toHaveLength(1);
  });

  it("renders meaningful article text and one H1 without browser JavaScript", () => {
    const html = render();
    expect(html).toContain(FARM_ARTICLE.title);
    expect(html.match(/<h1\b/g)).toHaveLength(1);
    expect(html).toContain("Homeowners insurance focuses on your home");
    expect(html).toContain("Bring this checklist to a property review");
    expect(html).toContain("What is the difference between farm and homeowners insurance?");
    expect(html).not.toContain('<div id="root"></div>');
  });

  it("renders the real comparison table and private preparation links", () => {
    const html = render();
    expect(html).toContain('<th scope="col"');
    expect(html).toContain('<th scope="row"');
    expect(html).toContain('href="/prepare-for-a-conversation"');
    expect(html).toContain('href="/what-to-expect"');
    expect(html).toContain('href="tel:+19365982791"');
    expect(html).toContain("Keep policy numbers, contracts and personal documents out of public comments");
  });

  it("shows policy-dependent answers instead of categorical coverage promises", () => {
    const html = render();
    expect(html).toContain("Some activities");
    expect(html).toContain("may need an endorsement or different coverage");
    expect(html).not.toContain("open range situations are common");
    expect(html).not.toContain("this liability coverage is not optional");
    expect(html).not.toContain("damage, theft, and breakdown");
  });

  it("includes verified primary sources and preserves the existing unique hero", () => {
    const html = render();
    expect(html).toContain("https://www.tdi.texas.gov/pubs/consumer/cb025.html");
    expect(html).toContain("How-Landowners-Can-Protect-Themselves-From-Liability.pdf");
    expect(html).toContain(FARM_ARTICLE.heroImage);
    expect(html).toContain('property="og:image" content="https://morrison-ins.net' + FARM_ARTICLE.heroImage);
  });

  it("puts truthful original and update dates into visible text and structured data", () => {
    const html = render();
    const script = html.match(/<script id="schema-[^"]+" type="application\/ld\+json">([\s\S]*?)<\/script>/);
    expect(script).not.toBeNull();
    const [article, breadcrumbs] = JSON.parse(script![1]);
    expect(article.datePublished).toBe("2026-06-07");
    expect(article.dateModified).toBe("2026-12-14");
    expect(article.headline).toBe(FARM_ARTICLE.title);
    expect(breadcrumbs["@type"]).toBe("BreadcrumbList");
    expect(html).toContain('<time dateTime="2026-06-07">June 7, 2026</time>');
    expect(html).toContain('<time dateTime="2026-12-14">December 14, 2026</time>');
    expect(html).not.toContain("reviewedBy");
  });

  it("retains scripts, works with query strings and is idempotent", () => {
    const html = injectFarmArticleHtml(HTML, PATH + "?test=1");
    expect(html).toContain('<script src="/app.js"></script>');
    expect(injectFarmArticleHtml(html, PATH)).toBe(html);
  });

  it("does not inject the farm article into another page or an unknown URL", () => {
    for (const path of ["/", "/resources/not-an-article", "/resources/what-does-homeowners-insurance-cover-texas"]) {
      expect(injectFarmArticleHtml(HTML, path)).toBe(HTML);
    }
  });

  it("updates the existing RSS item without republishing it or duplicating its guid", () => {
    const rss = readFileSync(resolve(root, "client/public/rss.xml"), "utf8");
    const items = rss.match(/<item>[\s\S]*?<\/item>/g) || [];
    const matching = items.filter(item => item.includes(`https://morrison-ins.net${PATH}</link>`));
    expect(matching).toHaveLength(1);
    expect(matching[0]).toContain(`<title>${FARM_ARTICLE.title}</title>`);
    expect(matching[0]).toContain("Sun, 07 Jun 2026 00:00:00 +0000");
    expect(matching[0]).toContain(FARM_ARTICLE.heroImage);
    const sitemap = readFileSync(resolve(root, "client/public/sitemap.xml"), "utf8");
    const item = sitemap.match(/<url>[\s\S]*?<\/url>/g)!.find(item => item.includes(PATH));
    expect(item).toContain("<lastmod>2026-12-14</lastmod>");
  });

  it("adds a contextual inward link from the homeowners guide", () => {
    const home = readFileSync(resolve(root, "client/src/pages/articles/ArticleHomeownersInsuranceCover.tsx"), "utf8");
    expect(home).toContain('href="/resources/farm-insurance-vs-homeowners-insurance"');
    expect(home).toContain("Compare homeowners and farm insurance for a rural property");
  });
});
