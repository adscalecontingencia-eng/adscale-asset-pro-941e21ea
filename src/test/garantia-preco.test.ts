import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { productLandings } from "@/data/landings";
import garantia from "@/data/garantiaReposicao.json";
import oferta from "@/data/ofertaComercial.json";
import empresa from "@/data/empresa.json";
import bmVerificada from "@/data/bmVerificada.json";

// Pacote de 23/12/2026: página de garantia, faixa de preço, dados da empresa
// e depoimentos sem métricas.

const read = (p: string) => readFileSync(resolve(process.cwd(), p), "utf8");
const SITE = "https://www.adscalecontingencia.com";
const CNPJ = "68.929.144/0001-60";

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
  "sem trava",
];
const expectClean = (text: string) => {
  const lower = text.toLowerCase();
  FORBIDDEN.forEach((term) => expect(lower).not.toContain(term));
};

describe("/garantia-e-reposicao", () => {
  it("tem rota no App antes do catch-all", () => {
    const app = read("src/App.tsx");
    const route = app.indexOf('path="/garantia-e-reposicao"');
    expect(route).toBeGreaterThan(-1);
    expect(route).toBeLessThan(app.indexOf('path="*"'));
  });

  it("está no sitemap uma única vez, com lastmod 2026-12-23", () => {
    const sitemap = read("public/sitemap-paginas.xml");
    const entry = `<loc>${SITE}/garantia-e-reposicao</loc><lastmod>2026-12-23</lastmod>`;
    expect(sitemap.split(entry).length - 1).toBe(1);
    expect(sitemap.split("/garantia-e-reposicao<").length - 1).toBe(1);
  });

  it("usa título, descrição, H1 e H2 exatos", () => {
    expect(garantia.path).toBe("/garantia-e-reposicao");
    expect(garantia.seo.title).toBe("Garantia, Entrega e Reposição | AD Scale");
    expect(garantia.seo.description).toBe(
      "Veja como funcionam a entrega, a conferência no recebimento, o suporte e a reposição das estruturas da AD Scale.",
    );
    expect(garantia.h1).toBe("Garantia, Entrega e Reposição");
    expect(garantia.sections.map((s) => s.h2)).toEqual([
      "Como funciona a entrega",
      "Confira no recebimento",
      "Suporte e reposição",
      "O que não é garantido",
    ]);
  });

  it("linka termos, privacidade, sobre e as 4 páginas comerciais", () => {
    expect(garantia.links.map((l) => l.href)).toEqual([
      "/termos-de-uso",
      "/politica-de-privacidade",
      "/sobre",
      "/bm-verificada",
      "/perfis-facebook",
      "/bm-ilimitada",
      "/paginas-facebook",
    ]);
  });

  it("é pré-renderizada a partir do mesmo JSON", () => {
    const prerender = read("scripts/prerender.mjs");
    expect(prerender).toContain("src/data/garantiaReposicao.json");
    expect(prerender).toContain('"/garantia-e-reposicao": `');
  });

  it("não usa termos proibidos", () => {
    expectClean(JSON.stringify(garantia));
  });
});

describe("Faixa de preço", () => {
  it("parte de R$ 60,00 e não cita outro valor", () => {
    expect(oferta.h2).toBe("Estruturas a partir de R$ 60,00");
    expect(oferta.text.startsWith("R$ 60,00 é o ponto de partida")).toBe(true);
    const valores = JSON.stringify(oferta).match(/R\$\s?[\d.,]+/g) ?? [];
    valores.forEach((v) => expect(v.replace(/,$/, "")).toBe("R$ 60,00"));
  });

  it("vale só para as 4 páginas comerciais e leva à página de garantia", () => {
    expect([...oferta.slugs].sort()).toEqual(
      ["bm-ilimitada", "bm-verificada", "paginas-facebook", "perfis-facebook"],
    );
    expect(oferta.link.href).toBe("/garantia-e-reposicao");
    expect(oferta.bullets.length).toBe(4);
  });

  it("as 4 páginas têm lastmod 2026-12-23 no sitemap", () => {
    const sitemap = read("public/sitemap-paginas.xml");
    oferta.slugs.forEach((slug) =>
      expect(sitemap).toContain(`<loc>${SITE}/${slug}</loc><lastmod>2026-12-23</lastmod>`),
    );
  });

  it("não usa termos proibidos", () => {
    expectClean(JSON.stringify(oferta));
  });
});

describe("Dados da empresa", () => {
  it("mostra razão social, CNPJ e cidade na linha do rodapé", () => {
    expect(empresa.linha).toBe(`SCALE LIMITADA · AD SCALE · CNPJ ${CNPJ} · Desterro do Melo - MG`);
  });

  it("linka sobre, garantia, termos e privacidade", () => {
    expect(empresa.links).toEqual([
      { href: "/sobre", label: "Sobre a AD Scale" },
      { href: "/garantia-e-reposicao", label: "Garantia, entrega e reposição" },
      { href: "/termos-de-uso", label: "Termos de Uso" },
      { href: "/politica-de-privacidade", label: "Política de Privacidade" },
    ]);
  });

  it("tem legalName e taxID no Organization, sem endereço, telefone ou e-mail", () => {
    const html = read("index.html");
    const org = html.split('"@type": "Organization"')[1].split("</script>")[0];
    expect(org).toContain('"legalName": "SCALE LIMITADA"');
    expect(org).toContain(`"taxID": "${CNPJ}"`);
    ["address", "telephone", "email"].forEach((k) => expect(org).not.toContain(`"${k}"`));
  });
});

describe("/bm-verificada — depoimentos e casos", () => {
  it("não tem métricas, volumes nem valores", () => {
    bmVerificada.testimonials.forEach((t) => {
      expect(Object.keys(t).sort()).toEqual(["name", "operation", "quote", "role"]);
    });
    const text = JSON.stringify([bmVerificada.testimonials, bmVerificada.useCases]);
    expect(text).not.toMatch(/R\$|\d/);
  });

  it("usa os títulos e o aviso pedidos", () => {
    expect(bmVerificada.testimonialsHeading).toBe("Relatos de clientes da AD Scale");
    expect(bmVerificada.useCasesBadge).toBe("Exemplos de uso");
    expect(bmVerificada.useCasesHeading).toBe("Situações em que a organização ajuda");
    expect(bmVerificada.testimonialsNotice).toBe(
      "Nomes abreviados por privacidade. Os depoimentos refletem operações específicas e não representam resultado típico ou garantido.",
    );
  });

  it("não usa termos proibidos", () => {
    expectClean(JSON.stringify([bmVerificada.testimonials, bmVerificada.useCases]));
  });
});

describe("FAQ do tier da WABA", () => {
  it("não promete subida automática nem cita bloqueios", () => {
    const faq = productLandings["whatsapp-cloud-api"]?.faq.items.find((f) =>
      f.question.startsWith("Como subir o tier da WABA"),
    );
    const source = read("src/data/landings.tsx");
    expect(source).toContain(
      "Depende do Quality Rating e do volume de envios. A Meta avalia e define quando o limite muda.",
    );
    expect(source).not.toContain("zero bloqueios");
    if (faq) expectClean(faq.answer);
  });
});
