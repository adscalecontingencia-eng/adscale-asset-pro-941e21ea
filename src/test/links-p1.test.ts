import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import linksP1 from "@/data/linksP1.json";
import { blogPosts } from "@/data/blogPosts";
import { productLandingSlugs } from "@/data/landings";

// Pacote P1: todo destino de src/data/linksP1.json precisa existir no site.

const appSource = readFileSync(resolve("src/App.tsx"), "utf8");
const staticRoutes = [...appSource.matchAll(/<Route path="(\/[^":*]*)" element=\{<(?!Navigate)/g)].map((m) => m[1]);
const routes = new Set<string>([...staticRoutes, ...productLandingSlugs.map((s) => `/${s}`)]);
const postSlugs = new Set(blogPosts.map((p) => p.slug));

const exists = (href: string) =>
  href.startsWith("/blog/") && !href.startsWith("/blog/pilar/") ? postSlugs.has(href.slice("/blog/".length)) : routes.has(href);

const inlineHrefs = (text: string) => [...text.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)].map((m) => m[1]);

describe("linksP1.json", () => {
  it("lista de guias e páginas aponta só para rotas e artigos existentes", () => {
    for (const [slug, page] of Object.entries(linksP1.pages)) {
      expect(routes.has(`/${slug}`), slug).toBe(true);
      for (const l of [...page.guides, ...page.pages]) {
        expect(exists(l.href), `${slug} -> ${l.href}`).toBe(true);
        expect(l.href.endsWith("/"), l.href).toBe(false);
      }
    }
  });

  it("parágrafos contextuais apontam só para rotas existentes", () => {
    for (const [id, text] of Object.entries(linksP1.contextual)) {
      const hrefs = inlineHrefs(text);
      expect(hrefs.length, id).toBeGreaterThan(0);
      for (const h of hrefs) expect(exists(h), `${id} -> ${h}`).toBe(true);
    }
  });

  it("cada artigo listado existe e o parágrafo dele aponta para rotas existentes", () => {
    for (const [slug, text] of Object.entries(linksP1.posts)) {
      expect(postSlugs.has(slug), slug).toBe(true);
      const hrefs = inlineHrefs(text);
      expect(hrefs.length, slug).toBeGreaterThan(0);
      for (const h of hrefs) expect(exists(h), `${slug} -> ${h}`).toBe(true);
    }
  });
});

describe("/sobre", () => {
  it("não traz números nem os termos removidos", () => {
    const sobre = readFileSync(resolve("src/pages/Sobre.tsx"), "utf8");
    for (const term of ["500+", "60+", "handover"]) expect(sobre.includes(term), term).toBe(false);
  });
});
