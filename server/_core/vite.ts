import express, { type Express } from "express";
import fs from "fs";
import { type Server } from "http";
import { nanoid } from "nanoid";
import path from "path";
import { createServer as createViteServer } from "vite";
import viteConfig from "../../vite.config";
import {
  ARTICLE_META,
  STATIC_PAGE_META,
  injectArticleMeta,
  injectStaticPageMeta,
} from "./articleMeta";
import { getLegacyArticleRedirect } from "./legacyArticleRedirects";
import { injectFarmArticleHtml } from "./farmArticleHtml";

export async function setupVite(app: Express, server: Server) {
  const serverOptions = {
    middlewareMode: true,
    hmr: { server },
    allowedHosts: true as const,
  };

  const vite = await createViteServer({
    ...viteConfig,
    configFile: false,
    server: serverOptions,
    appType: "custom",
  });

  app.use(vite.middlewares);
  app.use("*", async (req, res, next) => {
    const url = req.originalUrl;
    const redirect = getLegacyArticleRedirect(url);

    if (redirect) {
      res.redirect(301, redirect);
      return;
    }

    try {
      const clientTemplate = path.resolve(
        import.meta.dirname,
        "../..",
        "client",
        "index.html"
      );

      // always reload the index.html file from disk incase it changes
      let template = await fs.promises.readFile(clientTemplate, "utf-8");
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${nanoid()}"`
      );
      let page = await vite.transformIndexHtml(url, template);

      // Inject route-specific metadata for crawlers that do not run React.
      const articlePath = url.split("?")[0]; // strip query string
      const articleMeta = ARTICLE_META[articlePath];
      const staticPageMeta = STATIC_PAGE_META[articlePath];
      if (articleMeta) {
        page = injectArticleMeta(page, articleMeta);
      } else if (staticPageMeta) {
        page = injectStaticPageMeta(page, staticPageMeta);
      }
      page = injectFarmArticleHtml(page, articlePath);
      // Vite handles the existing page CSS imports and keeps source edits fresh.
      const { injectAcquisitionPageHtml } = await vite.ssrLoadModule(
        path.resolve(import.meta.dirname, "acquisitionPageHtml.ts"),
      ) as typeof import("./acquisitionPageHtml");
      page = injectAcquisitionPageHtml(page, articlePath);

      res.status(200).set({ "Content-Type": "text/html" }).end(page);
    } catch (e) {
      vite.ssrFixStacktrace(e as Error);
      next(e);
    }
  });
}

export function serveStatic(app: Express) {
  const distPath =
    process.env.NODE_ENV === "development"
      ? path.resolve(import.meta.dirname, "../..", "dist", "public")
      : path.resolve(import.meta.dirname, "public");
  if (!fs.existsSync(distPath)) {
    console.error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`
    );
  }

  // Keep assets static, but let "/" reach the same scoped HTML response as the
  // other acquisition routes instead of serving an unmodified index.html.
  app.use(express.static(distPath, { index: false }));

  // fall through to index.html, injecting route-specific meta for crawlers
  app.use("*", (req, res) => {
    const redirect = getLegacyArticleRedirect(req.originalUrl);

    if (redirect) {
      res.redirect(301, redirect);
      return;
    }

    const indexPath = path.resolve(distPath, "index.html");
    fs.readFile(indexPath, "utf-8", async (err, html) => {
      if (err) {
        res.status(500).send("Internal Server Error");
        return;
      }
      try {
        // The normal esbuild server bundle includes these exact page components.
        const { injectAcquisitionPageHtml } = await import("./acquisitionPageHtml");
        const articlePath = req.originalUrl.split("?")[0];
        const articleMeta = ARTICLE_META[articlePath];
        const staticPageMeta = STATIC_PAGE_META[articlePath];
        const page = articleMeta
          ? injectArticleMeta(html, articleMeta)
          : staticPageMeta
            ? injectStaticPageMeta(html, staticPageMeta)
            : html;
        const contentPage = injectAcquisitionPageHtml(
          injectFarmArticleHtml(page, articlePath),
          articlePath,
        );
        res.status(200).set({ "Content-Type": "text/html" }).send(contentPage);
      } catch (error) {
        console.error("Could not render initial page HTML", error);
        res.status(500).send("Internal Server Error");
      }
    });
  });
}
