import { describe, it, expect } from "vitest";
import { productLandings } from "@/data/landings";
import bmVerificada from "@/data/bmVerificada.json";
import perfisGuide from "@/data/perfisFacebookGuide.json";
import bmIlimitadaGuide from "@/data/bmIlimitadaGuide.json";
import paginasGuide from "@/data/paginasFacebookGuide.json";

// Pacote SEO 2027 das 4 páginas comerciais principais: títulos e descrições exatos,
// frescor (selo + dateModified), tabela comparativa, FAQs e links internos.

const EXPECTED: Record<string, { title: string; description: string }> = {
  "perfis-facebook": {
    title: "Comprar Perfil Facebook para Meta Ads 2027 | AD Scale",
    description:
      "Perfis Facebook com histórico e verificação para administrar BMs e contas de Meta Ads. Entrega com orientação técnica 1 a 1. Consulte disponibilidade.",
  },
  "bm-ilimitada": {
    title: "BM Ilimitada Meta Ads e BM de Disparo 2027 | AD Scale",
    description:
      "BM ilimitada para operações em escala no Meta Ads e BM de disparo. Curadoria individual, entrega assistida e suporte técnico. Consulte disponibilidade.",
  },
  "paginas-facebook": {
    title: "Comprar Página Facebook para Meta Ads 2027 | AD Scale",
    description:
      "Páginas Facebook estruturadas por nicho com histórico e engajamento orgânico para campanhas de Meta Ads. Curadoria manual e suporte. Consulte agora.",
  },
};

const GUIDES = {
  "perfis-facebook": perfisGuide,
  "bm-ilimitada": bmIlimitadaGuide,
  "paginas-facebook": paginasGuide,
} as const;

const REQUIRED_LINKS: Record<string, string[]> = {
  "bm-verificada": ["/perfis-facebook", "/bm-ilimitada", "/paginas-facebook", "/contingencia-meta-ads"],
  "perfis-facebook": ["/bm-verificada", "/bm-ilimitada", "/paginas-facebook", "/contingencia-meta-ads"],
  "bm-ilimitada": ["/bm-verificada", "/perfis-facebook", "/paginas-facebook", "/contingencia-meta-ads"],
  "paginas-facebook": ["/bm-verificada", "/perfis-facebook", "/bm-ilimitada", "/contingencia-meta-ads"],
};

const UPDATED_LABEL = "Guia e estrutura atualizados — dezembro de 2026 / 2027";
const DATE_MODIFIED = "2026-12-21";

const FORBIDDEN = [
  "antiban",
  "sem ban",
  "blindada",
  "100% garantido",
  "nunca bloqueia",
  "bypass",
  "burle",
  "contorne",
  "zero bloqueios",
  "conta indestrutível",
  "idade real",
  "envelhecid",
];

const expectClean = (text: string) => {
  const lower = text.toLowerCase();
  FORBIDDEN.forEach((term) => expect(lower).not.toContain(term));
};

describe("SEO 2027 — /bm-verificada", () => {
  it("usa o título e a descrição exatos", () => {
    expect(bmVerificada.seo.title).toBe("Comprar BM Facebook Verificada 2027 | Meta Ads | AD Scale");
    expect(bmVerificada.seo.description).toBe(
      "Comprar BM Facebook verificada para Meta Ads e WhatsApp Cloud API. Curadoria manual, handover 1 a 1 e suporte consultivo. Consulte disponibilidade.",
    );
  });

  it("tem selo de atualização e dateModified", () => {
    expect(bmVerificada.updatedLabel).toBe(UPDATED_LABEL);
    expect(bmVerificada.dateModified).toBe(DATE_MODIFIED);
  });

  it("abre com a resposta direta e a tabela comparativa de 4 colunas e 5 linhas", () => {
    const first = bmVerificada.sections[0];
    expect(first.h2).toBe("Qual a diferença prática entre BM verificada e BM comum para anunciar em 2027?");
    expect(first.table?.headers).toEqual(["Critério", "BM Comum (nova)", "BM Verificada", "BM Ilimitada"]);
    expect(first.table?.rows.map((r) => r[0])).toEqual([
      "Verificação de negócio",
      "Uso em WhatsApp Cloud API",
      "Organização para agências/times",
      "Sujeita às políticas da Meta",
      "Indicação principal",
    ]);
  });

  it("tem 12 FAQs (9 anteriores + 3 de cauda longa)", () => {
    expect(bmVerificada.faqs.length).toBe(12);
  });

  it("linka as outras páginas da estrutura e não usa termos proibidos", () => {
    const text = JSON.stringify(bmVerificada);
    REQUIRED_LINKS["bm-verificada"].forEach((href) => expect(text).toContain(`(${href})`));
    expectClean(text);
  });
});

(Object.keys(GUIDES) as (keyof typeof GUIDES)[]).forEach((slug) => {
  describe(`SEO 2027 — /${slug}`, () => {
    const data = productLandings[slug];
    const guide = GUIDES[slug];

    it("usa o título e a descrição exatos", () => {
      expect(data.seo.title).toBe(EXPECTED[slug].title);
      expect(data.seo.description).toBe(EXPECTED[slug].description);
    });

    it("tem selo de atualização e dateModified vindos do guia", () => {
      expect(data.guide?.updatedLabel).toBe(UPDATED_LABEL);
      expect(data.seo.dateModified).toBe(DATE_MODIFIED);
    });

    it("tem 3 seções de guia, com tabela comparativa na segunda", () => {
      expect(guide.sections.length).toBe(3);
      const table = (guide.sections[1] as { table?: { headers: string[]; rows: string[][] } }).table;
      expect(table?.headers.length).toBe(4);
      table?.rows.forEach((r) => expect(r.length).toBe(4));
    });

    it("tem 8 FAQs", () => {
      expect(data.faq.items.length).toBe(8);
    });

    it("linka as outras páginas da estrutura no guia e nos blocos de links", () => {
      const guideText = JSON.stringify(guide);
      const cross = (data.crossLinks?.blocks ?? []).flatMap((b) => b.links ?? []).map((l) => l.href);
      REQUIRED_LINKS[slug].forEach((href) => {
        expect(guideText).toContain(`(${href})`);
        expect(cross).toContain(href);
      });
    });

    it("não usa termos proibidos no guia, no SEO e nas FAQs", () => {
      expectClean(JSON.stringify(guide));
      expectClean(JSON.stringify(data.seo.title + data.seo.description));
      expectClean(JSON.stringify(data.faq.items));
    });
  });
});
