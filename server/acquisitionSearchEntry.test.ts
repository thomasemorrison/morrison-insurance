import { afterEach, describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import fs from "node:fs";
import { resolve } from "node:path";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { Router } from "wouter";
import { serveStatic } from "./_core/vite";
import { injectAcquisitionPageHtml } from "./_core/acquisitionPageHtml";
import { ARTICLE_META, STATIC_PAGE_META, injectArticleMeta, injectStaticPageMeta } from "./_core/articleMeta";
import { injectFarmArticleHtml } from "./_core/farmArticleHtml";
import Home from "../client/src/pages/Home";
import Contact from "../client/src/pages/Contact";
import AutoInsurance from "../client/src/pages/AutoInsurance";
import HomeInsurance from "../client/src/pages/HomeInsurance";
import BusinessInsurance from "../client/src/pages/BusinessInsurance";
import FarmRanchInsurance from "../client/src/pages/FarmRanchInsurance";
import Resources from "../client/src/pages/Resources";

const HTML = '<!doctype html><html><head><title>Generic</title><meta name="description" content="Generic"/><link rel="canonical" href="https://morrison-ins.net/"/><meta property="og:url" content="https://morrison-ins.net/"/></head><body><div id="root"></div><script type="module" src="/src/main.tsx"></script></body></html>';
const PAGES = [
  ["/", Home],
  ["/contact", Contact],
  ["/auto-insurance", AutoInsurance],
  ["/home-insurance", HomeInsurance],
  ["/business-insurance", BusinessInsurance],
  ["/farm-ranch-insurance", FarmRanchInsurance],
  ["/resources", Resources],
] as const;
const render = (path: string, html = HTML) => injectAcquisitionPageHtml(
  injectStaticPageMeta(html, STATIC_PAGE_META[path.split("?")[0]]),
  path,
);
const escapeHtml = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("seven exact acquisition search entries", () => {
  for (const [path, Page] of PAGES) {
    it(`${path} renders the exact existing component with one H1 and real links`, () => {
      const componentHtml = renderToString(createElement(Router, {
        ssrPath: path,
        children: createElement(Page),
      }));
      const html = render(path);
      expect(html).toContain(`<div class="acquisition-page-initial-html">${componentHtml}</div>`);
      expect(html.match(/<h1\b/g)).toHaveLength(1);
      expect(html).toMatch(/<p\b[^>]*>[^<]{20,}/);
      expect(html).toMatch(/href="(?:tel:\+19365982791|\/contact)"/);
      expect(html).not.toContain('<div id="root"></div>');
      expect(html.match(/id="root"/g)).toHaveLength(1);
      expect(html.match(/id="acquisition-page-initial-style"/g)).toHaveLength(1);
    });

    it(`${path} has complete self-canonical search and social identity`, () => {
      const meta = STATIC_PAGE_META[path];
      const html = render(path);
      expect(meta.canonicalPath).toBe(path);
      expect(meta.title).toContain("Morrison Insurance");
      expect(meta.description.length).toBeGreaterThan(40);
      expect(html).toContain(`<title>${escapeHtml(meta.title)}</title>`);
      expect(html).toContain(`<meta name="description" content="${escapeHtml(meta.description)}" />`);
      expect(html).toContain(`<link rel="canonical" href="https://morrison-ins.net${path}" />`);
      expect(html).toContain(`<meta property="og:url" content="https://morrison-ins.net${path}" />`);
      expect(html).toContain(`<meta property="og:title" content="${escapeHtml(meta.title)}" />`);
      expect(html).toContain(`<meta name="twitter:title" content="${escapeHtml(meta.title)}" />`);
      expect(render(path + "?utm_source=review&next=%3Cscript%3E")).toBe(html);
      expect(render(path, html)).toBe(html);
      expect(html.match(/rel="canonical"/g)).toHaveLength(1);
      expect(html.match(/property="og:title"/g)).toHaveLength(1);
      expect(html.match(/name="description"/g)).toHaveLength(1);
    });
  }

  it("keeps Home and Contact metadata synchronized with the actual client pages", () => {
    const root = resolve(import.meta.dirname, "..");
    for (const [path, filename] of [["/", "Home"], ["/contact", "Contact"]]) {
      const source = readFileSync(resolve(root, `client/src/pages/${filename}.tsx`), "utf8");
      const hook = source.match(/useSeoMeta\(\s*"([^"]+)",\s*"([^"]+)"/);
      expect(hook).not.toBeNull();
      expect(STATIC_PAGE_META[path].title).toBe(hook![1]);
      expect(STATIC_PAGE_META[path].description).toBe(hook![2]);
    }
  });

  it("renders the revised local question-led homepage and contact entry", () => {
    const home = render("/");
    expect(home).toContain("Insurance questions?");
    expect(home).toContain("Talk with a local agent in Center.");
    expect(home).toContain("For a renewal, a change at home or work, or a new quote");
    expect(home).toContain('href="tel:+19365982791"');
    expect(home).toContain('href="/contact#send-a-question"');
    expect(home).toContain("Serving Shelby County &amp; Deep East Texas since 1923.");
    const contact = render("/contact");
    expect(contact).toContain('<h1 id="contact-heading">A question is enough to start.</h1>');
    expect(contact).toContain('href="#send-a-question"');
    expect(contact).toContain('id="send-a-question"');
    expect(contact).toContain("Send a question or request a quote");
    expect(contact).not.toContain("in touch shortly");
  });

  it("preserves exact service heading, first answer, audience and contact CTAs", () => {
    const checks = [
      ["/auto-insurance", "Car Insurance in Center, TX — Local Auto Coverage for Shelby County Drivers", "Whether you are commuting to work", "Shelby County"],
      ["/home-insurance", "Home Insurance in Center, TX — Protecting What You&#x27;ve Built", "Your home is likely your most valuable asset", "mobile homes"],
      ["/business-insurance", "Business Insurance in Center, TX — Protecting What You&#x27;ve Built", "Running a business in East Texas takes hard work", "Contractors, restaurants, retail &amp; professional services"],
      ["/farm-ranch-insurance", "Farm &amp; Ranch Insurance in East Texas — Protecting the Land You Work", "Rural life comes with risks", "Land, equipment, livestock &amp; rural structures"],
    ];
    for (const [path, heading, answer, audience] of checks) {
      const html = render(path);
      expect(html).toContain(heading);
      expect(html).toContain(answer);
      expect(html).toContain(audience);
      expect(html).toContain('href="/start-here"');
      expect(html).toContain("Start with your question");
      expect(html).toContain('href="/contact"');
      expect(html).toContain("Speak with a Local Agent");
    }
  });

  it("gives auto visitors a preparation-first answer without changing contact or related-reading paths", () => {
    const html = render("/auto-insurance");
    expect(html).toContain("Start with your auto insurance question");
    expect(html).toContain("Tell us whether you are comparing a renewal, adding a driver or changing vehicles.");
    expect(html).toContain("You do not need every answer to start.");
    expect(html).toContain("(936) 598-2791");
    expect(html).toContain("Your current policy summary or renewal notice");
    expect(html).toContain("how the vehicles are used, and what has changed");
    expect(html).toContain("coverages, limits or deductibles you want to compare");
    expect(html).toContain("Ask the team how to share documents rather than attaching them to a first message.");
    expect(html).not.toContain("What auto insurance actually covers");
    expect(html).toContain('href="/contact"');
    expect(html).toContain('href="/start-here"');
    for (const guide of ["auto-insurance-center-tx", "car-insurance-quotes-center-tx", "car-insurance-agents-center-tx", "car-insurance-companies-center-tx"]) {
      expect(html).toContain(`href="/resources/${guide}"`);
    }
  });

  it("exposes Resources article links and local human next steps", () => {
    const html = render("/resources");
    expect(html).toContain("Plain-language guides for East Texans");
    expect(html).toContain("Insurance can be confusing.");
    expect(html.match(/href="\/resources\/[^" ]+"/g)!.length).toBeGreaterThan(10);
    expect(html).toContain('href="/resources/farm-insurance-vs-homeowners-insurance"');
    expect(html).toContain("Talk to a local agent");
  });

  it("does not render alternate pages, utility paths, articles, trailing slashes or unknown routes", () => {
    for (const path of ["/about", "/start-here", "/prepare-for-a-conversation", "/what-to-expect", "/resources/not-an-article", "/resources/farm-insurance-vs-homeowners-insurance", "/contact/", "/auto-insurance-more", "/toString", "/__proto__"]) {
      expect(injectAcquisitionPageHtml(HTML, path)).toBe(HTML);
    }
  });

  it("leaves an existing populated root or missing root untouched", () => {
    const populated = HTML.replace('<div id="root"></div>', '<div id="root"><p>Existing content</p></div>');
    expect(injectAcquisitionPageHtml(populated, "/")).toBe(populated);
    expect(injectAcquisitionPageHtml("<html><head></head><body></body></html>", "/contact")).toBe("<html><head></head><body></body></html>");
    const whitespaceRoot = HTML.replace('<div id="root"></div>', "<div id='root'> \n </div>");
    expect(injectAcquisitionPageHtml(whitespaceRoot, "/contact")).toContain('class="acquisition-page-initial-html"');
  });

  it("requires no browser globals or render-time requests and preserves the client script", () => {
    const fetch = vi.fn(() => { throw new Error("No requests during render"); });
    vi.stubGlobal("fetch", fetch);
    const forbiddenBrowserApi = new Proxy({}, { get() { throw new Error("No browser APIs during render"); } });
    for (const name of ["window", "document", "localStorage", "IntersectionObserver"]) vi.stubGlobal(name, forbiddenBrowserApi);
    for (const [path] of PAGES) {
      const html = render(path);
      expect(html).toContain('<script type="module" src="/src/main.tsx"></script>');
      expect(html).not.toMatch(/<script[^>]+src="https?:/);
      expect(html).not.toContain("hsforms.net");
      expect(html).not.toContain("hs-form-frame");
      expect(html).not.toContain("data-portal-id");
      for (const script of html.match(/<script\b[^>]*>[\s\S]*?<\/script>/g) ?? []) {
        if (script.includes("application/ld+json")) {
          const json = script.replace(/^<script\b[^>]*>/, "").replace(/<\/script>$/, "");
          expect(() => JSON.parse(json)).not.toThrow();
          expect(json).not.toContain("<");
        } else expect(script).toBe('<script type="module" src="/src/main.tsx"></script>');
      }
    }
    expect(fetch).not.toHaveBeenCalled();
  });

  it("escapes static metadata rather than injecting HTML or replacement tokens", () => {
    const unsafe = 'Review & "quote" </title><script>alert(1)</script> $&';
    const html = injectStaticPageMeta(HTML, { title: unsafe, description: unsafe, image: '/image" onerror="alert(1)', canonicalPath: '/path" data-test="unsafe' });
    expect(html).toContain(`<title>${escapeHtml(unsafe)}</title>`);
    expect(html).toContain(`content="${escapeHtml(unsafe)}"`);
    expect(html).not.toContain("<script>alert(1)</script>");
    expect(html).not.toContain('href="https://morrison-ins.net/path" data-test=');
    expect(html).not.toContain('content="https://morrison-ins.net/image" onerror=');
    const withoutTitle = HTML.replace(/<title>.*?<\/title>/, "");
    expect(injectStaticPageMeta(withoutTitle, STATIC_PAGE_META["/contact"])).toContain(`<title>${STATIC_PAGE_META["/contact"].title}</title>`);
  });

  it("preserves the farm article renderer and existing metadata registries", () => {
    const path = "/resources/farm-insurance-vs-homeowners-insurance";
    const existing = injectFarmArticleHtml(injectArticleMeta(HTML, ARTICLE_META[path]), path);
    expect(injectAcquisitionPageHtml(existing, path)).toBe(existing);
    expect(injectFarmArticleHtml(injectAcquisitionPageHtml(HTML, path), path)).toBe(injectFarmArticleHtml(HTML, path));
    expect(existing).toContain("Homeowners insurance focuses on your home");
    expect(existing).not.toContain("acquisition-page-initial-style");
    for (const utility of ["/start-here", "/prepare-for-a-conversation", "/what-to-expect"]) expect(STATIC_PAGE_META[utility].canonicalPath).toBe(utility);
    expect(Object.keys(ARTICLE_META)).toHaveLength(30);
  });

  it("production HTML fallback returns each repaired page without network or form requests", async () => {
    vi.spyOn(fs, "existsSync").mockReturnValue(true);
    vi.spyOn(fs, "readFile").mockImplementation((_path: any, _encoding: any, callback: any) => {
      callback(null, HTML);
    });
    const use = vi.fn();
    serveStatic({ use } as any);
    const handler = use.mock.calls.find(([route]) => route === "*")![1];
    for (const [path] of PAGES) {
      let resolveResponse!: (html: string) => void;
      const completed = new Promise<string>(resolve => { resolveResponse = resolve; });
      const response = {
        status: vi.fn(() => response),
        set: vi.fn(() => response),
        send: vi.fn((html: string) => { resolveResponse(html); return response; }),
      };
      handler({ originalUrl: `${path}?utm_source=review` }, response);
      expect(await completed).toBe(render(path));
      expect(response.status).toHaveBeenCalledWith(200);
      expect(response.set).toHaveBeenCalledWith({ "Content-Type": "text/html" });
    }
  });

  it("keeps client createRoot and wires the helper into both HTML delivery paths", () => {
    const root = resolve(import.meta.dirname, "..");
    const client = readFileSync(resolve(root, "client/src/main.tsx"), "utf8");
    const server = readFileSync(resolve(root, "server/_core/vite.ts"), "utf8");
    expect(client).toContain('createRoot(document.getElementById("root")!).render(');
    expect(client).not.toContain("hydrateRoot");
    const [development, production] = server.split("export function serveStatic");
    expect(development).toContain("injectAcquisitionPageHtml(");
    expect(production).toContain("injectAcquisitionPageHtml(");
    expect(development).toContain("vite.ssrLoadModule(");
    expect(production).toContain("express.static(distPath, { index: false })");
    expect(development).toContain("injectFarmArticleHtml(");
    expect(production).toContain("injectFarmArticleHtml(");
  });
});
