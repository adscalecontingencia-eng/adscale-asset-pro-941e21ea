import CommercialLanding from "@/components/CommercialLanding";
import content from "@/data/bmVerificada.json";

// Title, description, H1, seções e FAQ vêm de src/data/bmVerificada.json — a mesma
// fonte lida por scripts/prerender.mjs (SPA = HTML inicial).

const BmVerificada = () => (
  <CommercialLanding
    seo={{
      title: content.seo.title,
      description: content.seo.description,
      keywords: [
        "comprar bm facebook verificada",
        "bm facebook verificada",
        "bm facebook",
        "comprar bm verificada",
        "bm verificada",
        "bm verificada facebook",
        "bm verificada meta",
        "business manager verificada",
        "selo azul business manager",
        "bm meta ads",
        "comprar bm",
        "comprar bm meta",
        "bm api",
        "bm api oficial",
        "comprar bm via api",
        "bm de disparo",
        "comprar bm de disparo",
        "bm 250 disparos",
        "bm 2k disparo",
        "bm disparo",
        "disparo api oficial",
        "bms meta",
        "bm conta de anuncios",
        "conta de anuncios meta",
        "conta de agencia",
        "aluguel de contas",
      ],
      canonical: "/bm-verificada",
    }}
    eyebrow={content.eyebrow}
    h1={content.h1}
    subheadline={content.subheadline}
    sections={content.sections}
    updatedLabel={content.updatedLabel}
    dateModified={content.dateModified}
    bullets={[
      "BM Facebook verificada, com a verificação de negócio já feita",
      "BM API oficial, para integrações e disparo pela API oficial",
      "Faixas de BM de disparo: BM 250 disparos e BM 2k disparo",
      "Domínio verificado, Pixel e Conversions API (CAPI) prontos",
      "Organize quem acessa cada conta e página da sua equipe",
      "Entrega acompanhada passo a passo, com prioridade na reposição",
    ]}
    benefits={[
      {
        title: "Escolhidas uma a uma",
        description:
          "A gente avalia cada BM antes de entregar: tempo de uso, histórico de gasto, status da verificação e como estão as páginas e contas ligadas a ela.",
      },
      {
        title: "Pronta para crescer",
        description:
          "Tem espaço para a sua equipe, mais contas de anúncios, pixels e domínios verificados.",
      },
      {
        title: "Reposição com prioridade",
        description:
          "Estoque que se renova, com prioridade na reposição para quem já é cliente e para quem anuncia em volume.",
      },
    ]}
    faqs={content.faqs}
    relatedPosts={[
      { slug: "o-que-e-business-manager-verificada-meta", label: "O que é Business Manager verificada no Meta" },
      { slug: "como-escolher-fornecedor-bm-verificada", label: "Como escolher um fornecedor de BM verificada" },
      { slug: "trust-score-meta-ads-como-funciona", label: "Trust Score Meta Ads: como funciona" },
    ]}
    internalLinks={[
      { href: "/business-manager", label: "O que é Business Manager: guia e tipos de BM" },
      { href: "/bm-ilimitada", label: "BM ilimitada" },
      { href: "/contingencia-meta-ads", label: "Estrutura de contingência Meta Ads" },
      { href: "/consultoria-meta-ads", label: "Consultoria Meta Ads para alto volume" },
      { href: "/perfis-facebook", label: "Perfis Facebook para operações de Meta Ads" },
      { href: "/paginas-facebook", label: "Páginas Facebook para campanhas" },
      { href: "/perfil-facebook-antigo", label: "Perfil Facebook antigo com histórico" },
    ]}
    testimonials={[
      {
        name: "Rafael S.",
        role: "Gestor de Tráfego",
        operation: "E-commerce de moda",
        quote: "Migramos toda a operação para BMs verificadas da AD Scale. Saímos de bloqueios semanais para 60+ dias rodando estável no Facebook Ads.",
        metric: "60+",
        metricLabel: "dias de operação estável",
        volume: "R$ 90k/dia",
      },
      {
        name: "Camila P.",
        role: "Head de Performance",
        operation: "Infoproduto high-ticket",
        quote: "A BM veio com selo azul, domínio verificado e CAPI funcionando do primeiro dia. Subimos R$ 15k em 24h sem nenhum sinal de revisão.",
        metric: "R$ 15k",
        metricLabel: "no primeiro dia",
        volume: "R$ 120k/dia",
      },
      {
        name: "Diego A.",
        role: "Sócio de Agência",
        operation: "Múltiplos clientes",
        quote: "Para agência, BM verificada de qualidade é caixa-preta no mercado. Aqui temos handover técnico real e reposição quando precisamos.",
        metric: "8",
        metricLabel: "BMs ativas em paralelo",
        volume: "R$ 320k/dia",
      },
    ]}
    useCases={[
      {
        segment: "E-commerce",
        title: "Loja de cosméticos parou de perder Black Friday",
        scenario: "Operação rodando R$ 80k/dia em BM antiga não verificada começou a sofrer revisão de domínio na semana da Black Friday.",
        action: "Migração emergencial para BM Verificada com domínio re-verificado e Pixel/CAPI espelhados em 6 horas.",
        result: "Campanha voltou ao ar antes da virada de sexta-feira, com pico de R$ 140k em vendas no dia.",
      },
      {
        segment: "Infoproduto",
        title: "Lançamento de R$ 1M sem instabilidade",
        scenario: "Lançamento de curso com janela de 7 dias e meta de R$ 1M em vendas — qualquer bloqueio comprometeria o ROI.",
        action: "Estrutura com BM Verificada principal + 2 BMs reservas verificadas, todas com selo azul e histórico de gasto coerente.",
        result: "Lançamento entregou R$ 1,3M sem interrupção da operação nos 7 dias e CAC 22% abaixo do projetado.",
      },
    ]}
    ctaPrimary="Quero uma BM Verificada"
  />
);

export default BmVerificada;
