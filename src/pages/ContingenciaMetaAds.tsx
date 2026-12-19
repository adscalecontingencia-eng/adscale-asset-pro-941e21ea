import CommercialLanding from "@/components/CommercialLanding";
import content from "@/data/contingenciaMetaAds.json";

// Title, description, H1, seções e FAQ vêm de src/data/contingenciaMetaAds.json — a mesma
// fonte lida por scripts/prerender.mjs (SPA = HTML inicial).

const ContingenciaMetaAds = () => (
  <CommercialLanding
    seo={{
      title: content.seo.title,
      description: content.seo.description,
      keywords: [
        "contingência meta ads",
        "contingência facebook ads",
        "estrutura de contingência facebook",
        "estrutura de contingência meta",
        "ativos de reserva meta ads",
        "ativos reserva facebook ads",
        "runbook contingência meta ads",
        "mapeamento de ativos meta ads",
        "bloqueio conta de anúncio facebook",
        "bloqueio bm facebook",
        "operação de alto volume meta ads",
      ],
      canonical: "/contingencia-meta-ads",
    }}
    eyebrow={content.eyebrow}
    h1={content.h1}
    subheadline={content.subheadline}
    sections={content.sections}
    bullets={[
      "Mapeamento dos ativos que a operação já usa",
      "Camadas: perfis, BMs, páginas, domínios e contas de anúncios",
      "Organização de acessos e permissões da equipe",
      "Documentação e runbook de retomada",
      "Orientação para seguir o processo oficial de análise da Meta",
      "Sem promessa de aprovação ou de ausência de restrições",
    ]}
    benefits={[
      {
        title: "Menos dependência de um único ativo",
        description:
          "A operação passa a ter alternativas organizadas quando um perfil, uma BM, uma página ou uma conta fica indisponível.",
      },
      {
        title: "Acessos e papéis definidos",
        description:
          "Cada pessoa com o próprio perfil e a permissão adequada à função, com revisão quando a equipe muda.",
      },
      {
        title: "Retomada documentada",
        description:
          "Um runbook descreve quem decide, quais são os passos e como registrar o ocorrido, em vez de improvisar.",
      },
    ]}
    faqs={content.faqs}
    relatedPosts={[
      { slug: "arquitetura-contingencia-meta-ads-operacao-alto-volume", label: "Arquitetura de contingência para alto volume" },
      { slug: "estrategia-3-camadas-bm-meta-ads-contingencia", label: "Estratégia de 3 camadas de BM" },
      { slug: "dia-do-bloqueio-runbook-emergencia-meta-ads", label: "Runbook do dia do bloqueio" },
    ]}
    internalLinks={[
      { href: "/perfis-facebook", label: "Perfis Facebook para anúncios" },
      { href: "/bm-verificada", label: "Comprar BM Facebook verificada" },
      { href: "/bm-ilimitada", label: "BM ilimitada" },
      { href: "/aluguel-de-contas-meta-ads", label: "Aluguel de contas Meta Ads por acesso gerenciado" },
      { href: "/business-manager", label: "O que é Business Manager" },
      { href: "/paginas-facebook", label: "Páginas Facebook" },
      { href: "/recuperacao-bm", label: "Recuperação de BM" },
    ]}
    ctaPrimary="Consultar estrutura de contingência"
  />
);

export default ContingenciaMetaAds;
