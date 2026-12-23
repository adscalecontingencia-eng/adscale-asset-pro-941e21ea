import CommercialLanding from "@/components/CommercialLanding";
import content from "@/data/bmVerificada.json";
import { RelatedLinksP1 } from "@/components/LinksP1";

// Title, description, H1, seções, FAQ, depoimentos e casos vêm de src/data/bmVerificada.json — a mesma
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
      "Entrega acompanhada passo a passo",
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
        title: "Garantia e reposição",
        description:
          "Cada caso é avaliado individualmente, e as condições são informadas antes de fechar.",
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
    testimonials={content.testimonials}
    testimonialsHeading={content.testimonialsHeading}
    testimonialsNotice={content.testimonialsNotice}
    useCases={content.useCases}
    useCasesBadge={content.useCasesBadge}
    useCasesHeading={content.useCasesHeading}
    afterFaq={<RelatedLinksP1 slug="bm-verificada" className="mt-20" />}
    showOffer
    ctaPrimary="Quero uma BM Verificada"
  />
);

export default BmVerificada;
