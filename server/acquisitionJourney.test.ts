import { describe, it, expect } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Router } from "wouter";
import LocalAgentHero from "../client/src/components/LocalAgentHero";
import ContactPage from "../client/src/pages/Contact";
import ResourcesPage, { articles, getResourceArticles } from "../client/src/pages/Resources";

const render = (component: Parameters<typeof createElement>[0], path: string) =>
  renderToStaticMarkup(createElement(Router, { ssrPath: path }, createElement(component)));

describe("December 21 local acquisition journey", () => {
  it("puts the local offer, established proof and direct primary action in the real hero", () => {
    const html = render(LocalAgentHero, "/");
    expect(html).toContain("Insurance questions?");
    expect(html).toContain("Talk with a local agent in Center.");
    expect(html).toContain('href="tel:+19365982791"');
    expect(html).toContain('href="/contact#send-a-question"');
    expect(html).toContain("since 1923");
    expect(html).not.toContain('class="fade-up"');
  });
  it("preserves first-screen contact alternatives and puts the actual form before optional preparation", () => {
    const html = render(ContactPage, "/contact");
    const form = html.indexOf('id="send-a-question"');
    const officePhoto = html.indexOf('alt="Morrison Insurance Agency office');
    const optional = html.indexOf('aria-label="Optional help');
    expect(form).toBeGreaterThan(0);
    expect(officePhoto).toBeGreaterThan(form);
    expect(optional).toBeGreaterThan(form);
    expect(html.slice(0, form)).toContain('href="#send-a-question"');
    expect(html.slice(0, form)).toContain('href="mailto:hello@morrison-ins.net"');
    expect(html).not.toContain("in touch shortly");
    expect(html).toContain("private documents");
  });
});

describe("Resources topic filtering", () => {
  it("keeps every existing guide in the All view", () => {
    expect(getResourceArticles("All")).toEqual(articles);
    expect(new Set(articles.map(article => article.href)).size).toBe(articles.length);
  });
  it.each(["Home Insurance", "Auto Insurance", "Business Insurance", "Farm & Ranch", "General", "Claims", "Recreational"])("returns only matching %s guides without dropping a match", category => {
    const result = getResourceArticles(category);
    expect(result.length).toBeGreaterThan(0);
    expect(result.every(article => article.category === category)).toBe(true);
    expect(result).toEqual(articles.filter(article => article.category === category));
  });
  it("returns no unrelated guides for an unknown category", () => {
    expect(getResourceArticles("Unknown")).toEqual([]);
  });
  it("renders real accessible controls and all existing article destinations before JavaScript", () => {
    const html = render(ResourcesPage, "/resources");
    expect((html.match(/aria-pressed=/g) || []).length).toBe(8);
    expect((html.match(/aria-pressed="true"/g) || []).length).toBe(1);
    expect(html).toContain('id="resource-results"');
    expect(html).toContain('role="status"');
    for (const article of articles) expect(html).toContain(`href="${article.href}"`);
  });
  it("removes unsupported or undated comparative summaries from the index", () => {
    const summaries = articles.map(article => article.excerpt).join(" ");
    for (const phrase of ["41 confirmed infestations", "21 Texas counties", "20–40%", "highest rates", "Many small business owners in East Texas are underinsured", "costs less than most people think", "wipe out savings"])
      expect(summaries).not.toContain(phrase);
  });
});
