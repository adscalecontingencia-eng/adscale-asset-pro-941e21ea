import type { ReactNode } from "react";
import {
  BadgeCheck,
  Building2,
  UserCircle2,
  FileText,
  Globe,
  MessageSquare,
  Activity,
  
  RotateCcw,
  Flame,
  Layers,
  type LucideIcon,
} from "lucide-react";
import type { AssetItem } from "@/components/AssetsSection";
import type { FAQItem } from "@/components/FAQSection";
import type { ContentSection } from "@/components/CommercialLanding";
import businessManagerGuide from "@/data/businessManagerGuide.json";
import perfisFacebookGuide from "@/data/perfisFacebookGuide.json";
import bmIlimitadaGuide from "@/data/bmIlimitadaGuide.json";
import paginasFacebookGuide from "@/data/paginasFacebookGuide.json";

export interface ProductLandingData {
  slug: string;
  seo: {
    title: string; // ≤60 chars
    description: string; // ≤155 chars
    keywords: string[];
    canonical: string;
    /** Data ISO da última alteração real de conteúdo (JSON-LD WebPage.dateModified). */
    dateModified?: string;
  };
  hero: {
    eyebrow: string;
    badgeText: string;
    headline?: ReactNode;
    headlineMobile?: ReactNode;
    subheadline?: string;
    subheadlineMobile?: string;
    trustItems?: { value: string; label: string }[];
  };
  /** Seções educacionais (H2 + texto) exibidas logo após o topo; mesma fonte do prerender. */
  guide?: { h1?: string; updatedLabel?: string; dateModified?: string; sections: ContentSection[] };
  assets: {
    badge: string;
    heading: ReactNode;
    intro: string;
    items: AssetItem[];
    footerLine: string;
  };
  faq: {
    heading: ReactNode;
    items: FAQItem[];
  };
  cta: {
    heading: ReactNode;
    description: string;
    ctaLabel: string;
  };
  /** slugs de blogPosts para a seção "Conteúdo estratégico" */
  featuredGuideSlugs: string[];
  /** Blocos de conteúdo + links internos contextuais (SEO semântico) */
  crossLinks?: {
    heading: string;
    blocks: {
      h2: string;
      text: string;
      links?: { href: string; label: string }[];
    }[];
  };
}

const trustDefault = [
  { value: "Alto", label: "Trust Score" },
  { value: "Antigos", label: "BMs & Perfis" },
  { value: "Verificado", label: "Ativos validados" },
];

// ---------- Helpers ----------
const mk = (
  icon: LucideIcon,
  tag: string,
  title: string,
  description: string,
  bullets: string[],
): AssetItem => ({ icon, tag, title, description, bullets });

// ============================================================
// 1. Business Manager
// ============================================================
const businessManager: ProductLandingData = {
  slug: "business-manager",
  seo: {
    title: "O que é Business Manager no Facebook? Como Estruturar",
    description:
      "Entenda o que é o Business Manager (BM) no Facebook, como ele organiza perfis, páginas e contas de anúncios e como estruturar permissões na sua operação.",
    keywords: [
      "o que é business manager",
      "business manager facebook",
      "como estruturar business manager",
      "gerenciador de negócios facebook",
      "business manager meta",
      "tipos de bm",
      "permissões business manager",
    ],
    canonical: "/business-manager",
  },
  hero: {
    eyebrow: "GUIA: BUSINESS MANAGER NO FACEBOOK",
    badgeText: "Conceito, estrutura e tipos de BM",
    headline: businessManagerGuide.h1,
    headlineMobile: businessManagerGuide.h1,
    subheadline:
      "Guia sobre a Business Manager (BM) do Facebook: o que ela é, como se diferencia de perfil, página e conta de anúncios, como organizar administradores, permissões de equipe e ativos vinculados, e um resumo dos tipos de BM.",
    subheadlineMobile:
      "O que é a Business Manager, como organizar perfis, permissões e ativos, e os tipos de BM.",
    trustItems: [
      { value: "Guia", label: "Conceito e estrutura" },
      { value: "4 tipos", label: "de BM comparados" },
      { value: "FAQ", label: "Dúvidas frequentes" },
    ],
  },
  guide: businessManagerGuide,
  assets: {
    badge: "COMPARATIVO DE TIPOS DE BM",
    heading: (
      <>
        Tipos de BM: <span className="text-gradient">o que muda em cada um</span>
      </>
    ),
    intro:
      "Resumo dos quatro tipos de Business Manager citados no mercado — nova, antiga, verificada e ilimitada — para comparar o que muda em histórico, verificação e limite de gasto. Uma operação pode combinar mais de um tipo.",
    items: [
      mk(BadgeCheck, "VERIFICADA", "BM verificada", "Business Manager com verificação de negócio concluída junto à Meta, requisito de parte das integrações oficiais, como a WhatsApp Cloud API. Tem página própria, com o que a verificação inclui e como funciona a entrega.", [
        "Verificação de negócio concluída",
        "Usada em integrações oficiais do WhatsApp",
        "Continua sujeita às políticas da Meta",
      ]),
      mk(Building2, "ANTIGA", "BM antiga", "Business Manager com tempo de existência e histórico anterior de uso. O histórico é uma característica do ativo, não uma garantia de estabilidade ou de resultado.", [
        "Tempo de existência na plataforma",
        "Histórico anterior de utilização",
        "Continua sujeita às políticas da Meta",
      ]),
      mk(Layers, "ILIMITADA", "BM ilimitada", "Termo de mercado para a estrutura cuja conta de anúncios não tem limite de gasto diário pré-definido. Costuma ser avaliada por operações de maior volume.", [
        "Sem limite de gasto diário pré-definido",
        "Avaliada por operações de maior volume",
        "Limites podem ser revistos pela Meta",
      ]),
      mk(Globe, "NOVA", "BM nova", "Business Manager criada recentemente, sem histórico de uso. Serve como ponto de partida para quem está organizando a estrutura do zero.", [
        "Sem histórico anterior",
        "Ponto de partida da estrutura",
        "Exige configuração de acessos e ativos",
      ]),
    ],
    footerLine: "Disponibilidade e características de cada estrutura são confirmadas na consulta.",
  },
  faq: {
    heading: (
      <>
        Dúvidas sobre <span className="text-gradient">Business Manager</span>
      </>
    ),
    items: [
      {
        question: "O que é Business Manager no Facebook?",
        answer:
          "É o ambiente empresarial da Meta que reúne páginas, contas de anúncios, pixels e domínios de uma empresa e controla quem tem acesso a cada ativo. Também é chamado de Gerenciador de Negócios ou, nas telas mais recentes, de portfólio empresarial.",
      },
      {
        question: "Qual a diferença entre Business Manager e conta de anúncios?",
        answer:
          "A Business Manager é a estrutura que organiza ativos e permissões. A conta de anúncios é um dos ativos dentro dela: é onde as campanhas são criadas e onde ficam a forma de pagamento e o histórico de veiculação.",
      },
      {
        question: "Preciso de um perfil pessoal para usar a Business Manager?",
        answer:
          "Sim. O acesso à BM é feito por perfis do Facebook, que recebem papéis dentro da estrutura. O perfil identifica a pessoa; os ativos pertencem à Business Manager.",
      },
      {
        question: "Quantos administradores uma Business Manager deve ter?",
        answer:
          "Não há um número único. O recomendado é ter mais de um administrador, cada um com perfil próprio e autenticação em dois fatores, para que a estrutura não dependa de uma única pessoa.",
      },
      {
        question: "Qual a diferença entre BM nova, antiga, verificada e ilimitada?",
        answer:
          "São rótulos de mercado. BM nova foi criada recentemente; BM antiga tem tempo de existência e histórico de uso; BM verificada concluiu a verificação de negócio da Meta; BM ilimitada é a estrutura cuja conta de anúncios não tem limite de gasto diário pré-definido.",
      },
      {
        question: "Uma BM verificada ou antiga pode ser restringida?",
        answer:
          "Sim. Qualquer Business Manager continua sujeita às políticas e às análises da Meta e pode ser revisada, restringida ou desativada, independentemente do tipo.",
      },
      {
        question: "A AD Scale tem vínculo oficial com a Meta?",
        answer:
          "Não. A AD Scale é uma empresa independente e não possui vínculo oficial com a Meta.",
      },
    ],
  },
  cta: {
    heading: (
      <>
        Precisa de uma Business Manager <span className="text-gradient italic">para a sua operação?</span>
      </>
    ),
    description:
      "Explique o seu cenário pelo WhatsApp para entender qual tipo de estrutura faz sentido e consultar a disponibilidade.",
    ctaLabel: "CONSULTAR OPÇÕES DE BM",
  },
  featuredGuideSlugs: [
    "o-que-e-business-manager-verificada-meta",
    "estrutura-bm-conta-pixel-pagina-relacao",
    "permissoes-equipe-bm-papeis-acesso-correto",
  ],
  crossLinks: {
    heading: "Tipos de BM, guias e estrutura da Business Manager",
    blocks: [
      {
        h2: "Quando avaliar uma BM verificada ou ilimitada",
        text: "Este guia explica o conceito e a organização da Business Manager. Se a sua operação precisa de uma estrutura com verificação de negócio concluída — por exemplo, para integrações oficiais do WhatsApp —, a página dedicada explica o que a verificação inclui, para quem é indicada e como funcionam entrega, acesso e suporte.",
        links: [
          { href: "/bm-verificada", label: "comprar BM Facebook verificada" },
          { href: "/bm-ilimitada", label: "BM ilimitada para operações de alto volume" },
          { href: "/blog/tipos-de-bm-meta-nova-antiga-verificada-ilimitada", label: "comparativo entre os tipos de BM" },
        ],
      },
      {
        h2: "Guias educacionais sobre Business Manager",
        text: "O pilar de Business Manager reúne os materiais sobre verificação, tipos de BM, permissões de equipe e organização das contas de anúncio dentro da estrutura.",
        links: [
          { href: "/blog/pilar/business-manager", label: "guia de Business Manager" },
          { href: "/blog/permissoes-equipe-bm-papeis-acesso-correto", label: "permissões dentro da BM" },
          { href: "/blog/estrutura-bm-conta-pixel-pagina-relacao", label: "relação entre BM, conta, pixel e página" },
        ],
      },
      {
        h2: "O perfil administrador dentro da Business Manager",
        text: "A Business Manager organiza ativos e permissões, mas quem acessa a estrutura é um perfil. Operações que utilizam estruturas com histórico também podem avaliar um perfil Facebook antigo.",
        links: [
          { href: "/perfis-facebook", label: "opções de perfis Facebook" },
          { href: "/perfil-facebook-antigo", label: "perfil antigo para Meta Ads" },
        ],
      },
    ],
  },
};

// ============================================================
// 2. BM Ilimitada
// ============================================================
const bmIlimitada: ProductLandingData = {
  slug: "bm-ilimitada",
  seo: {
    title: "BM Ilimitada Meta Ads e BM de Disparo 2027 | AD Scale",
    description:
      "BM ilimitada para quem anuncia em volume no Meta Ads e BM de disparo. Escolhidas uma a uma, com entrega acompanhada passo a passo. Fale com a gente.",
    keywords: [
      "bm ilimitada",
      "bm sem limite",
      "bm desbloqueada",
      "bm com limite alto",
      "bm 250 dólares",
      "business manager ilimitada",
    ],
    canonical: "/bm-ilimitada",
    dateModified: bmIlimitadaGuide.dateModified,
  },
  guide: bmIlimitadaGuide,
  hero: {
    eyebrow: "PARA QUEM ANUNCIA EM VOLUME NO META ADS",
    badgeText: "BM ilimitada · Para volume · Verificadas",
    trustItems: [
      { value: "Sem limite", label: "diário pré-definido" },
      { value: "Volume", label: "para quem anuncia muito" },
      { value: "Verificado", label: "Perfil + BM" },
    ],
  },
  assets: {
    badge: "🛡️ COMBINAÇÕES PARA BM ILIMITADA",
    heading: (
      <>
        BM ilimitada não é uma peça só, é um <span className="text-gradient">conjunto.</span>
      </>
    ),
    intro:
      "A BM ilimitada funciona junto com outras peças: perfil administrador, BM com histórico e tudo ligado do jeito certo. A gente cuida do conjunto com você.",
    items: [
      mk(Layers, "UNLIMITED", "BM Ilimitada", "Contas de anúncios sem limite de gasto diário pré-definido. Quem define e pode rever o limite é a Meta.", [
        "Sem limite diário pré-definido",
        "Com histórico de gastos",
        "Para quem anuncia em volume",
      ]),
      mk(BadgeCheck, "VERIFIED", "Perfil Verificado", "Perfil pessoal verificado para administrar a BM. Muita gente usa junto com a BM ilimitada.", [
        "Selo de verificação ativo",
        "Com histórico",
        "Ligado à BM com acompanhamento",
      ]),
      mk(Building2, "ANTIGOS", "BM antiga de base", "BM com anos de histórico de gastos, usada como base do conjunto.", [
        "Histórico de gastos conferido",
        "Sem pendências na entrega",
        "Conferida antes da entrega",
      ]),
      mk(Globe, "DOMAIN", "Domínio verificado", "Domínio verificado na Meta dentro da mesma BM, para o Pixel e a API de Conversões (CAPI) ficarem organizados no mesmo lugar.", [
        "Verificação ativa na Meta",
        "CAPI configurada",
        "Tudo na mesma BM",
      ]),
    ],
    footerLine: "BM ilimitada funciona melhor quando todo o conjunto combina.",
  },
  faq: {
    heading: (
      <>
        Tudo sobre <span className="text-gradient">BM Ilimitada</span>
      </>
    ),
    items: [
      {
        question: "BM ilimitada significa gastar quanto eu quiser já no primeiro dia?",
        answer:
          "Não. Significa que as contas não vêm com um limite diário pré-definido pela Meta. Mesmo assim, é preciso aumentar o investimento aos poucos. Subir do zero para um valor muito alto de um dia para o outro costuma chamar revisão.",
      },
      {
        question: "Qual a diferença entre BM 250, BM 1k, BM 10k e BM ilimitada?",
        answer:
          "São degraus do limite de gasto da Meta. 250 e 1k são limites iniciais; 10k já pede uma verificação de documentos mais completa; a ilimitada não tem limite pré-definido. Cada degrau pede mais histórico e mais confiança da Meta na conta.",
      },
      {
        question: "BM ilimitada é arriscada?",
        answer:
          "Como qualquer BM, depende do uso. Anúncios dentro das regras, tudo ligado do jeito certo e investimento subindo aos poucos ajudam. Fazer tudo com pressa aumenta o risco em qualquer BM.",
      },
      {
        question: "Vocês entregam BM ilimitada para qualquer nicho?",
        answer:
          "Não. Em nichos mais sensíveis (apostas, suplementos, cripto), a gente avalia com mais cuidado e separa o que vai ser usado. Os detalhes a gente combina na conversa.",
      },
      {
        question: "Quanto custa uma BM ilimitada?",
        answer:
          "Depende da combinação (perfil verificado, BM antiga e domínio verificado), do nicho e de quanto você pretende investir. A gente passa os valores na conversa, pelo WhatsApp.",
      },
      {
        question: "Uma BM ilimitada pode ter o limite reduzido ou entrar em revisão pela Meta?",
        answer:
          "Pode. Quem define o limite de gasto das contas é a Meta, e ela pode mudar esse limite. A BM também segue as regras e análises da plataforma, como qualquer outra.",
      },
      {
        question: "Preciso de perfil verificado e página pronta para usar uma BM ilimitada?",
        answer:
          "Você precisa de pelo menos um perfil administrador para entrar na BM e de uma página para rodar anúncios. Perfil verificado e página com histórico não são obrigatórios: dependem de como você quer se organizar. Na conversa, a gente indica o que faz sentido para o seu caso.",
      },
      {
        question: "Qual a diferença entre BM ilimitada para anúncios e BM de disparo?",
        answer:
          "BM ilimitada tem a ver com o limite de gasto das contas de anúncios no Meta Ads. BM de disparo é como o mercado chama a BM usada com a API oficial do WhatsApp, onde as faixas são de volume de mensagens. São usos diferentes, então conte para a gente qual é o seu objetivo.",
      },
    ],
  },
  cta: {
    heading: (
      <>
        Precisa anunciar em volume? <span className="text-gradient italic">Fale com a gente.</span>
      </>
    ),
    description: "BM ilimitada com perfil verificado e domínio configurado, escolhidos um a um. Para quem precisa anunciar em volume com tudo organizado.",
    ctaLabel: "QUERO BM ILIMITADA",
  },
  featuredGuideSlugs: [
    "preco-bm-verificada-2026-quanto-custa",
    "arquitetura-contingencia-meta-ads-operacao-alto-volume",
    "trust-score-meta-ads-como-medir-aumentar",
  ],
  crossLinks: {
    heading: "A BM é só uma parte do conjunto",
    blocks: [
      {
        h2: "Entenda como funciona uma BM antes de escalar",
        text: "Antes de aumentar o volume, vale entender como a Business Manager organiza contas, acessos e limites. Nosso guia reúne esse conteúdo.",
        links: [
          { href: "/blog/pilar/business-manager", label: "entenda como funciona uma BM" },
          { href: "/blog/pilar/escala-e-performance", label: "escala e performance no Meta Ads" },
          { href: "/blog/limite-de-gasto-facebook-ads-como-aumentar", label: "limite de gasto no Facebook Ads" },
        ],
      },
      {
        h2: "Perfil administrador e organização de acessos",
        text: "A Business Manager é só uma parte. O perfil administrador também pesa na hora de organizar quem acessa cada conta e página.",
        links: [
          { href: "/perfis-facebook", label: "perfis Facebook para operações de Meta Ads" },
          { href: "/perfil-facebook-antigo", label: "perfil com histórico" },
        ],
      },
      {
        h2: "Verificação, páginas e reservas",
        text: "Verificação de negócio, páginas e ativos de reserva completam o que fica em volta da BM ilimitada. Cada um tem sua função, e todos seguem as regras da Meta.",
        links: [
          { href: "/bm-verificada", label: "BM verificada para Meta Ads" },
          { href: "/paginas-facebook", label: "páginas Facebook por nicho" },
          { href: "/contingencia-meta-ads", label: "estrutura de contingência Meta Ads" },
        ],
      },
    ],
  },
};

// ============================================================
// 3. Perfis Facebook (Farmados)
// ============================================================
const perfisFacebook: ProductLandingData = {
  slug: "perfis-facebook",
  seo: {
    title: "Comprar Perfil Facebook para Meta Ads 2027 | AD Scale",
    description:
      "Comprar perfil Facebook para Meta Ads: perfis para cuidar das suas BMs e contas de anúncios, com ajuda na hora de configurar. Veja o que está disponível.",
    keywords: [
      "comprar perfil facebook",
      "comprar perfil facebook para anúncios",
      "perfil facebook para anúncios",
      "perfis facebook",
      "perfil facebook meta ads",
      "perfil para business manager",
      "perfil administrador",
      "perfis para meta ads",
    ],
    canonical: "/perfis-facebook",
    dateModified: perfisFacebookGuide.dateModified,
  },
  guide: perfisFacebookGuide,
  hero: {
    eyebrow: "PERFIS FACEBOOK PARA ANUNCIAR NO META ADS",
    badgeText: "Perfis para anúncios, BM e contas de anúncio",
    headline: (
      <>
        Comprar <span className="text-gradient">Perfil Facebook</span> para Anúncios
      </>
    ),
    headlineMobile: (
      <>
        Comprar <span className="text-gradient">Perfil Facebook</span> para Anúncios
      </>
    ),
    subheadline:
      "Perfis para você montar a sua operação de Meta Ads e cuidar de Business Managers, páginas e contas de anúncios. Todos seguem as regras e análises da Meta.",
    subheadlineMobile: "Perfis para cuidar das suas Business Managers, páginas e contas de anúncios no Meta Ads.",

    trustItems: [
      { value: "Antigos", label: "2+ anos" },
      { value: "Real", label: "Atividade orgânica" },
      { value: "Verificado", label: "Selo opcional" },
    ],
  },
  assets: {
    badge: "🛡️ PERFIS DISPONÍVEIS",
    heading: (
      <>
        Perfil de verdade tem <span className="text-gradient">história, não só idade.</span>
      </>
    ),
    intro:
      "A gente confere cada perfil antes de entregar: atividade, histórico de login e dados de acesso. Você não recebe um perfil qualquer de prateleira.",
    items: [
      mk(UserCircle2, "ANTIGOS", "Perfil antigo (2+ anos)", "Perfis com 2 a 5+ anos de uso, com login, amigos e linha do tempo coerentes.", [
        "Linha do tempo ativa",
        "Amigos e fotos orgânicos",
        "Histórico de login sem pendências",
      ]),
      mk(BadgeCheck, "VERIFIED", "Perfil Verificado", "Perfil com selo de verificação ativo, para quem prefere um administrador já verificado.", [
        "Verificação ativa na Meta",
        "Status conferido na entrega",
        "Pode ser usado com a BM ilimitada",
      ]),
      mk(Flame, "FARMED", "Perfil novo preparado", "Perfis criados e cuidados pela nossa equipe, com uso feito por pessoas no dia a dia.", [
        "Preparado por pessoas, não por robôs",
        "Acesso só seu",
        "Pronto para BM nova",
      ]),
      mk(Layers, "MULTI", "Perfil para várias BMs", "Perfis para quem cuida de mais de uma BM e quer um acesso separado para cada uma.", [
        "Um perfil para cada BM",
        "Acessos separados por pessoa",
        "Ajuda para organizar os acessos",
      ]),
    ],
    footerLine: "A BM depende do perfil que cuida dela. Vale escolher com calma.",
  },
  faq: {
    heading: (
      <>
        Tudo sobre <span className="text-gradient">Perfis Facebook</span>
      </>
    ),
    items: [
      {
        question: "Qual a diferença entre perfil antigo, preparado e verificado?",
        answer:
          "Antigo: tem anos de uso e linha do tempo orgânica. Preparado: foi cuidado por pessoas da nossa equipe, com uso de verdade no dia a dia. Verificado: tem o selo oficial da Meta. Um mesmo perfil pode ser os três.",
      },
      {
        question: "O perfil já vem pronto para entrar na BM?",
        answer:
          "Vem. Ele chega com autenticação em dois fatores, e-mail próprio e recuperação de acesso configurados. A gente também explica como fazer o primeiro login com cuidado.",
      },
      {
        question: "Posso cuidar de várias BMs com o mesmo perfil?",
        answer:
          "Dá, mas aí tudo fica dependendo de um perfil só. O mais organizado é cada perfil cuidar de uma BM principal e deixar outros perfis de reserva na contingência.",
      },
      {
        question: "Como funciona a entrega do perfil?",
        answer:
          "A entrega é acompanhada passo a passo, ao vivo: você entra no perfil, troca a senha e ativa a autenticação em dois fatores no seu aparelho, com a gente junto. Nas primeiras 72h, o suporte fica de prontidão no WhatsApp.",
      },
      {
        question: "Existe perfil PJ?",
        answer:
          "No Facebook, não: perfil é sempre de pessoa física. Quem é de empresa é a página, a BM e a verificação de negócio. Para nichos mais sensíveis, a gente combina um perfil antigo com uma BM verificada.",
      },
      {
        question: "Quantos administradores uma Business Manager precisa ter em 2027?",
        answer:
          "Não existe um número obrigatório. O recomendado é ter mais de um, para você não perder o acesso à BM se um perfil for desativado ou cair em verificação. O resto da equipe recebe só o acesso de que precisa.",
      },
      {
        question: "Posso usar o perfil comprado no mesmo computador da minha conta pessoal?",
        answer:
          "O Facebook deixa alternar entre perfis no mesmo aparelho. O cuidado é com a organização: cada perfil com sua senha, seu e-mail de recuperação e sua autenticação em dois fatores, e combinado claro de quem usa qual. Na entrega, a gente explica como usar.",
      },
      {
        question: "Qual a diferença entre comprar um perfil Facebook e contratar acesso gerenciado?",
        answer:
          "Comprando o perfil, o acesso passa para você e é você quem cuida dele. No acesso gerenciado, você usa contas de anúncios de uma estrutura que outra empresa mantém, sem ficar com os ativos. A escolha depende de quanto controle você quer ter.",
      },
    ],
  },
  cta: {
    heading: (
      <>
        Sua BM só dura <span className="text-gradient italic">o que o perfil aguenta.</span>
      </>
    ),
    description: "Perfis para a sua operação de Meta Ads, com entrega acompanhada passo a passo e suporte nas primeiras 72h.",
    ctaLabel: "Ver opções disponíveis",
  },
  featuredGuideSlugs: [
    "trust-score-meta-ads-como-medir-aumentar",
    "warm-up-perfil-facebook-passo-a-passo",
    "arquitetura-contingencia-meta-ads-operacao-alto-volume",
  ],
  crossLinks: {
    heading: "Qual perfil Facebook escolher?",
    blocks: [
      {
        h2: "Guias sobre perfis e páginas Facebook",
        text: "Nosso guia de perfis e páginas explica o histórico do perfil, como cuidar de contas e páginas e o papel da página na operação.",
        links: [
          { href: "/blog/pilar/perfis-e-paginas", label: "conteúdo sobre perfis e páginas" },
          { href: "/blog/perfil-aged-facebook-por-que-administrador-importa", label: "por que o perfil administrador importa" },
          { href: "/blog/saude-perfil-administrador-bm-rotina-semanal", label: "rotina de saúde do perfil administrador" },
        ],
      },
      {
        h2: "Perfil Facebook antigo",
        text: "Perfis que já existem e são usados há mais tempo, para quem monta uma operação profissional de Meta Ads. Se ele serve para você depende de como a sua operação está organizada.",
        links: [{ href: "/perfil-facebook-antigo", label: "entenda os perfis antigos" }],
      },
      {
        h2: "Perfil Aged Facebook",
        text: "“Aged” é o nome em inglês que o mercado usa para o mesmo tipo de perfil com histórico. A página dele explica as características, as faixas de tempo e o uso.",
        links: [{ href: "/perfil-aged", label: "guia sobre perfil aged" }],
      },
      {
        h2: "Perfil Facebook e Business Manager",
        text: "O perfil pode receber acesso ao que a empresa organiza dentro de uma Business Manager: páginas, contas de anúncios, pixels e catálogos.",
        links: [
          { href: "/business-manager", label: "estrutura de Business Manager" },
          { href: "/bm-verificada", label: "entenda como funciona uma Business Manager verificada" },
          { href: "/bm-ilimitada", label: "opções de BM para operações de Meta Ads" },
        ],
      },
      {
        h2: "Perfil Facebook e Conta de Anúncios",
        text: "Não são a mesma coisa. O perfil é a pessoa que tem acesso; a conta de anúncios é onde ficam as campanhas e o investimento, normalmente dentro de uma BM.",
      },
      {
        h2: "Como funciona uma estrutura completa de Meta Ads?",
        text: "Perfil → Business Manager → Página → Conta de anúncios → Campanhas. Esse é um desenho simplificado; na prática, pode mudar conforme a sua operação.",
        links: [
          { href: "/contingencia-meta-ads", label: "estrutura de contingência Meta Ads" },
          { href: "/paginas-facebook", label: "páginas Facebook para campanhas" },
        ],
      },
    ],
  },
};

// ============================================================
// 4. Perfil Antigos
// ============================================================
const perfilAged: ProductLandingData = {
  slug: "perfil-aged",
  seo: {
    title: "Comprar Perfil Aged Facebook 2010+ para BM | AD Scale",
    description:
      "Perfil aged do Facebook (2 a 10+ anos) com timeline orgânica, histórico limpo e Trust Score alto para administrar BM verificada e contas Meta Ads.",
    keywords: [
      "comprar perfil antigo",
      "perfil antigo",
      "perfil antigo facebook",
      "perfil antigo facebook ads",
      "comprar perfil",
      "comprar perfil verificado",
      "perfil verificado",
      "perfil aged facebook",
      "conta aged",
      "perfil 2010",
      "conta facebook antiga",
      "perfil administrador bm",
      "perfil para business manager",
      "bm conta de anuncios",
      "conta de anuncios facebook",
    ],
    canonical: "/perfil-aged",
  },
  hero: {
    eyebrow: "PERFIL ANTIGO FACEBOOK · 2 A 10+ ANOS DE TIMELINE REAL",
    badgeText: "Comprar perfil antigo · Perfil verificado 2010+",
    headline: (
      <>
        Comprar <span className="text-gradient">perfil antigo</span> Facebook: perfil verificado com 2 a 10+ anos para BM e Meta Ads.
      </>
    ),
    headlineMobile: (
      <>
        <span className="text-gradient">Perfil antigo</span> Facebook 2 a 10+ anos.
      </>
    ),
    subheadline:
      "Perfis antigos com timeline orgânica, amigos reais, fotos históricas e login limpo — ativos administradores para sustentar BM verificada, BM API oficial e contas de anúncio Meta com Trust Score elevado.",
    subheadlineMobile: "Perfis antigos com timeline orgânica e histórico real. Sustentam BM verificada e Trust Score.",
    trustItems: [
      { value: "2-10+", label: "anos de uso real" },
      { value: "Verificado", label: "selo opcional" },
      { value: "Limpo", label: "sem strike" },
    ],
  },
  assets: {
    badge: "🛡️ FAIXAS DE PERFIL ANTIGO FACEBOOK",
    heading: (
      <>
        Perfil antigo, perfil verificado e perfil administrador — <span className="text-gradient">o que realmente sustenta a BM.</span>
      </>
    ),
    intro:
      "Trabalhamos perfil antigo Facebook em três faixas de idade — cada uma resolve um cenário técnico específico da operação Meta Ads.",
    items: [
      mk(UserCircle2, "2-3 ANOS", "Perfil Antigos Médio", "Perfis com 2 a 3 anos, atividade orgânica e timeline coerente. Excelente custo-benefício para BM nova.", [
        "Timeline coerente",
        "Histórico limpo",
        "Bom para warm-up de BM nova",
      ]),
      mk(UserCircle2, "4-7 ANOS", "Perfil Antigos Sênior", "Perfis com 4 a 7 anos, amigos antigos e histórico de gastos pessoal. Sustenta BM verificada e operação pesada.", [
        "Resistência em auditoria",
        "Combinável com BM verificada",
        "Estável em vertical pesada",
      ]),
      mk(UserCircle2, "8-10+ ANOS", "Perfil Antigos Premium (2010+)", "Perfis criados em 2010-2014 com timeline rica e atividade orgânica de uma década. O topo da pirâmide.", [
        "Idade premium 2010+",
        "Timeline rica",
        "Pré-requisito para BM ilimitada",
      ]),
      mk(BadgeCheck, "VERIFICADO", "Perfil Antigos + Verificado", "Perfis antigos que também passaram pela verificação oficial do Meta — combinação rara e poderosa.", [
        "Idade + verificação",
        "Cap alto de BM destravado",
        "Estoque limitado",
      ]),
    ],
    footerLine: "Perfil antigos não se fabrica em uma noite. É anos de história validada.",
  },
  faq: {
    heading: (
      <>
        Tudo sobre <span className="text-gradient">Perfis Antigos</span>
      </>
    ),
    items: [
      {
        question: "Como vocês comprovam que o perfil tem mesmo a idade que dizem?",
        answer:
          "Pelo próprio Facebook: timestamp de criação no histórico de atividade, fotos antigas com data, primeiros amigos. Walkthrough ao vivo antes da entrega.",
      },
      {
        question: "Perfil antigos tem amigos reais ou comprados?",
        answer:
          "Reais. Perfil com amigos comprados dispara fingerprint de fazenda e queima a BM em uma semana. Os perfis que vendemos têm rede social orgânica.",
      },
      {
        question: "Posso usar perfil antigos para criar uma BM nova?",
        answer:
          "Pode e deve. Perfil antigos + BM nova é uma das combinações mais usadas em contingência: você queima a BM se precisar, mas mantém o perfil intacto.",
      },
      {
        question: "Qual a diferença real entre perfil 2 anos e perfil 10 anos?",
        answer:
          "Resistência a review e cap inicial de gasto. Perfil de 2 anos serve operação média; perfil de 10 anos sustenta vertical pesada e destrava cap mais alto na BM vinculada.",
      },
      {
        question: "Perfil aged é a mesma coisa que perfil Facebook antigo?",
        answer:
          "Perfil aged é um termo utilizado no mercado para se referir a um perfil Facebook com histórico anterior. No Brasil, esse tipo de perfil também costuma ser chamado de perfil Facebook antigo.",
      },
    ],
  },
  cta: {
    heading: (
      <>
        Trust Score alto começa com <span className="text-gradient italic">perfil de verdade.</span>
      </>
    ),
    description: "Perfis antigos validados em fingerprint, idade e histórico — com handover técnico ao vivo.",
    ctaLabel: "Consultar disponibilidade",
  },
  featuredGuideSlugs: [
    "trust-score-meta-ads-como-medir-aumentar",
    "warm-up-perfil-facebook-passo-a-passo",
    "como-escolher-fornecedor-bm-verificada-meta",
  ],
  crossLinks: {
    heading: "Perfil aged e perfil antigo: como os termos se relacionam",
    blocks: [
      {
        h2: "Material educacional sobre perfis com histórico",
        text: "Os artigos do pilar de perfis e páginas explicam o papel do perfil administrador, comparações entre perfis e cuidados de operação.",
        links: [
          { href: "/blog/pilar/perfis-e-paginas", label: "pilar de perfis e páginas" },
          { href: "/blog/perfil-aged-vs-perfil-antigo-facebook", label: "aged e antigo: a diferença na prática" },
        ],
      },
      {
        h2: "Aged é o termo técnico; antigo é a linguagem do mercado brasileiro",
        text: "Perfil aged é um termo utilizado no mercado para se referir a um perfil Facebook com histórico anterior. No Brasil, esse tipo de perfil também costuma ser chamado de perfil Facebook antigo.",
        links: [{ href: "/perfil-facebook-antigo", label: "perfil Facebook antigo" }],
      },
      {
        h2: "Onde o perfil aged entra na estrutura",
        text: "O perfil recebe permissões dentro da Business Manager, que organiza páginas e contas de anúncio. A configuração varia conforme a operação.",
        links: [
          { href: "/business-manager", label: "estrutura de Business Manager" },
          { href: "/perfis-facebook", label: "opções de perfis Facebook" },
        ],
      },
    ],
  },
};

// ============================================================
// 5. Páginas Facebook / Fan Pages
// ============================================================
const paginasFacebook: ProductLandingData = {
  slug: "paginas-facebook",
  seo: {
    title: "Comprar Página Facebook para Meta Ads 2027 | AD Scale",
    description:
      "Comprar página Facebook para Meta Ads: páginas por nicho, com histórico e público orgânico, escolhidas uma a uma. Fale com a gente pelo WhatsApp.",
    keywords: [
      "comprar fan page",
      "fan page antiga",
      "página facebook ads",
      "página com seguidores",
      "página aged",
      "fan page verificada",
      "comprar página facebook",
    ],
    canonical: "/paginas-facebook",
    dateModified: paginasFacebookGuide.dateModified,
  },
  guide: paginasFacebookGuide,
  hero: {
    eyebrow: "FAN PAGES PRONTAS PARA RODAR ANÚNCIO",
    badgeText: "Páginas antigas · Engajamento real · Verificáveis",
    headline: (
      <>
        Fan Pages <span className="text-gradient">antigas</span>, com engajamento real e nicho coerente.
      </>
    ),
    headlineMobile: (
      <>
        Fan Pages <span className="text-gradient">antigas</span> e por nicho.
      </>
    ),
    subheadline:
      "Páginas Facebook com anos de uso, seguidores orgânicos e engajamento de verdade. Elas dão uma cara séria aos seus anúncios e combinam com o público do seu nicho.",
    subheadlineMobile:
      "Páginas com anos de uso, seguidores orgânicos e engajamento de verdade para os seus anúncios.",
    trustItems: [
      { value: "Antigas", label: "com anos de uso" },
      { value: "Real", label: "Engajamento orgânico" },
      { value: "Nicho", label: "Combina com a oferta" },
    ],
  },
  assets: {
    badge: "🛡️ TIPOS DE PÁGINA",
    heading: (
      <>
        Página não é detalhe. <span className="text-gradient">É a cara da sua oferta no anúncio.</span>
      </>
    ),
    intro:
      "A página aparece em todo anúncio, então ela pesa na impressão que o público tem da sua oferta. Temos quatro tipos, um para cada momento da sua operação.",
    items: [
      mk(FileText, "ANTIGOS", "Página Antiga (2+ anos)", "Páginas com 2 a 8+ anos de criação, publicações orgânicas e seguidores de verdade.", [
        "Tempo de criação conferido",
        "Seguidores orgânicos",
        "Histórico de publicações",
      ]),
      mk(BadgeCheck, "VERIFIED", "Página Verificada (selo)", "Páginas com o selo azul oficial, que ajuda o público a reconhecer a marca.", [
        "Selo azul ativo",
        "Identificação oficial da Meta",
        "Marca fácil de reconhecer",
      ]),
      mk(Layers, "NICHE", "Página por Nicho", "Páginas com público e engajamento do seu nicho: fitness, finanças, beleza, infoprodutos.", [
        "Público do seu nicho",
        "Tema alinhado com a oferta",
        "Combina com o seu anúncio",
      ]),
      mk(Flame, "ENGAGED", "Página com Engajamento Alto", "Páginas com seguidores ativos, que comentam, curtem e compartilham.", [
        "Engajamento orgânico ativo",
        "Boa para prova social",
        "Boa para impulsionar publicações",
      ]),
    ],
    footerLine: "Sua oferta merece uma página à altura. A gente escolhe uma a uma, por nicho.",
  },
  faq: {
    heading: (
      <>
        Tudo sobre <span className="text-gradient">Fan Pages</span>
      </>
    ),
    items: [
      {
        question: "Vocês têm página do meu nicho específico?",
        answer:
          "A gente escolhe páginas por nicho: fitness, finanças, beleza, infoprodutos, e-commerce, apostas, suplementos. Mande o nicho da sua oferta no WhatsApp e a gente vê o que está disponível.",
      },
      {
        question: "Página verificada (selo azul) ainda existe pra comprar?",
        answer:
          "Existe, mas são poucas, e a gente avalia caso a caso. O selo azul ajuda o público a reconhecer a marca; ele não muda as regras da Meta.",
      },
      {
        question: "Posso mudar o nome da página depois de comprar?",
        answer:
          "Pode, mas com calma. Trocar o nome passa por análise da Meta, e mudar tudo de uma vez pode chamar revisão. Na entrega, a gente explica como mudar nome, foto e descrição aos poucos.",
      },
      {
        question: "Página antiga garante que o anúncio não vai cair?",
        answer:
          "Não. A página é só uma parte, junto com a BM, o perfil e o anúncio. Uma página com histórico ajuda a organizar a operação e a apresentar melhor a marca, mas segue as regras da Meta como qualquer outra.",
      },
      {
        question: "Como vocês validam que os seguidores não são bot?",
        answer:
          "A gente confere na mão: como são os comentários, quando os seguidores foram criados e de onde eles são. Uma página com muitos seguidores falsos vale menos do que uma página menor com público orgânico.",
      },
      {
        question: "Quantas páginas reserva uma operação de Meta Ads deve ter em 2027?",
        answer:
          "Não existe número certo. Depende de quantas ofertas você tem, de quantas campanhas roda e de quanto tempo pode ficar parado. A ideia é não deixar todas as campanhas em uma página só e ter pelo menos uma reserva já ligada à Business Manager.",
      },
      {
        question: "Como passar uma página Facebook para a minha Business Manager com segurança?",
        answer:
          "Isso é feito nas configurações do negócio: a BM pede o acesso ou a propriedade da página, e um administrador da página aprova. Use um perfil administrador com autenticação em dois fatores ativa e, no final, confira quem ficou com o controle total. A gente ajuda você nesse passo na entrega.",
      },
      {
        question: "A qualidade da página afeta a entrega e o custo dos anúncios?",
        answer:
          "Pode afetar. A opinião do público sobre a página e sobre os anúncios é um dos sinais que a Meta observa, e avaliações negativas repetidas podem atrapalhar a entrega. Não existe um número que valha para todo mundo: acompanhe o status na área de Qualidade da Conta.",
      },
    ],
  },
  cta: {
    heading: (
      <>
        Página fraca queima criativo bom. <span className="text-gradient italic">Equilibre a balança.</span>
      </>
    ),
    description: "Páginas antigas, verificadas e por nicho. A gente confere o engajamento e acompanha a entrega passo a passo.",
    ctaLabel: "QUERO MINHA FAN PAGE",
  },
  crossLinks: {
    heading: "Onde a página entra na sua operação",
    blocks: [
      {
        h2: "Página, perfil e Business Manager",
        text: "A página fica ligada a uma Business Manager e é cuidada por um perfil. Cada um tem um papel diferente na operação.",
        links: [
          { href: "/perfis-facebook", label: "perfis Facebook para administrar ativos" },
          { href: "/business-manager", label: "estrutura de Business Manager" },
          { href: "/bm-verificada", label: "BM verificada" },
        ],
      },
      {
        h2: "Páginas principais e páginas reserva",
        text: "Separar páginas principais de páginas reserva faz parte do planejamento, junto com as BMs que recebem cada página. Todas seguem as regras da Meta.",
        links: [
          { href: "/contingencia-meta-ads", label: "contingência para Meta Ads" },
          { href: "/bm-ilimitada", label: "BM ilimitada para operações em escala" },
        ],
      },
      {
        h2: "Conteúdo sobre páginas Facebook",
        text: "Nosso guia de perfis e páginas reúne os conteúdos sobre o efeito da página antiga nos resultados e sobre páginas restritas.",
        links: [
          { href: "/blog/pilar/perfis-e-paginas", label: "conteúdo sobre perfis e páginas" },
          { href: "/blog/pagina-antiga-facebook-impacto-na-performance", label: "impacto da página antiga na performance" },
          { href: "/blog/recuperar-pagina-facebook-restrita-passo-a-passo", label: "página restrita: o que fazer" },
        ],
      },
    ],
  },
  featuredGuideSlugs: [
    "arquitetura-contingencia-meta-ads-operacao-alto-volume",
    "como-escolher-fornecedor-bm-verificada-meta",
    "trust-score-meta-ads-como-medir-aumentar",
  ],
};

// ============================================================
// 6. Domínios Verificados
// ============================================================
const dominiosVerificados: ProductLandingData = {
  slug: "dominios-verificados",
  seo: {
    title: "Domínios Verificados Meta | Para Facebook Ads",
    description:
      "Domínios verificados no Meta para Facebook Ads, conversions API e WhatsApp Cloud API. Verificação ativa, DNS configurado e Trust Score alto.",
    keywords: [
      "domínio verificado meta",
      "verificação de domínio facebook",
      "domínio com trust",
      "domínio aquecido",
      "domain verification meta",
    ],
    canonical: "/dominios-verificados",
  },
  hero: {
    eyebrow: "DOMÍNIO É A CAMADA QUE GOOGLE E META OBSERVAM",
    badgeText: "Verificação ativa · DNS · CAPI ready",
    headline: (
      <>
        Domínios <span className="text-gradient">verificados no Meta</span> e prontos para CAPI.
      </>
    ),
    headlineMobile: (
      <>
        Domínios <span className="text-gradient">verificados no Meta</span>.
      </>
    ),
    subheadline:
      "Domínios com verificação ativa no Business Manager, DNS configurado, e-mail profissional e idade. Pré-requisito para iOS 14+, CAPI e WhatsApp Cloud API estável.",
    subheadlineMobile:
      "Domínios verificados no Meta, com DNS e e-mail. Pré-requisito para CAPI e iOS 14+.",
    trustItems: [
      { value: "Verificado", label: "Meta domain" },
      { value: "DNS", label: "Configurado" },
      { value: "Antigos", label: "do ativo" },
    ],
  },
  assets: {
    badge: "🛡️ TIPOS DE DOMÍNIO",
    heading: (
      <>
        Domínio resolve mais coisa do que parece. <span className="text-gradient">Especialmente pós iOS 14.</span>
      </>
    ),
    intro:
      "Verificação de domínio destrava 8 eventos de conversão no iOS 14+, melhora atribuição CAPI e dá camada extra de Trust Score.",
    items: [
      mk(Globe, "VERIFIED", "Domínio Verificado Meta", "Domínio com selo de verificação ativo no Business Manager — destrava priorização de eventos.", [
        "8 eventos prioritários",
        "Atribuição estável",
        "Pré-requisito CAPI",
      ]),
      mk(Activity, "ANTIGOS", "Domínio Antigos + DNS", "Domínios com 1+ ano de registro, DNS configurado e histórico limpo.", [
        "Idade no WHOIS",
        "DNS produção",
        "Sem blacklist",
      ]),
      mk(MessageSquare, "WABA", "Domínio para WhatsApp Cloud API", "Domínio dedicado preparado para verificação WABA + Meta + Cloud API.", [
        "WABA ready",
        "Verificação documental orientada",
        "E-mail profissional",
      ]),
      mk(BadgeCheck, "PREMIUM", "Domínio Premium aquecido", "Domínios com tráfego orgânico residual e histórico de campanha — máxima credibilidade.", [
        "Tráfego orgânico residual",
        "Histórico Meta limpo",
        "Trust Score topo",
      ]),
    ],
    footerLine: "Domínio certo é a base silenciosa que o Meta observa em todo o checkout.",
  },
  faq: {
    heading: (
      <>
        Tudo sobre <span className="text-gradient">Domínios Verificados</span>
      </>
    ),
    items: [
      {
        question: "Por que verificar domínio no Meta é importante hoje?",
        answer:
          "Pós iOS 14+, só domínios verificados destravam os 8 eventos de conversão prioritários. Sem verificação, atribuição cai e otimização engasga.",
      },
      {
        question: "Vocês entregam domínio já com verificação ativa?",
        answer:
          "Sim. O domínio chega com verificação ativa no Business Manager que indicarmos, ou orientamos passo a passo a transferência para a sua BM.",
      },
      {
        question: "Posso usar o domínio para WhatsApp Cloud API também?",
        answer:
          "Sim. Para WABA, recomendamos domínio dedicado com e-mail profissional configurado — a curadoria leva isso em conta.",
      },
      {
        question: "Domínio aquecido vale mais?",
        answer:
          "Para vertical sensível, vale muito. Domínio com histórico de tráfego orgânico residual passa por menos review automática que domínio recém-criado.",
      },
    ],
  },
  cta: {
    heading: (
      <>
        CAPI sem domínio verificado é <span className="text-gradient italic">métrica chutada.</span>
      </>
    ),
    description: "Domínios verificados, antigos e WABA-ready com DNS e e-mail configurados.",
    ctaLabel: "QUERO DOMÍNIO VERIFICADO",
  },
  crossLinks: {
    heading: "Conteúdo sobre domínio e mensuração",
    blocks: [
      {
        h2: "Domínio verificado e performance",
        text: "A verificação de domínio faz parte da camada de mensuração e de escala da operação.",
        links: [
          { href: "/blog/pilar/escala-e-performance", label: "escala e performance" },
          { href: "/blog/dominio-verificado-facebook-como-configurar-ios14", label: "como configurar o domínio verificado" },
        ],
      },
    ],
  },
  featuredGuideSlugs: [
    "arquitetura-contingencia-meta-ads-operacao-alto-volume",
    "trust-score-meta-ads-como-medir-aumentar",
    "o-que-e-business-manager-verificada-meta",
  ],
};

// ============================================================
// 7. WhatsApp Cloud API
// ============================================================
const whatsappCloudApi: ProductLandingData = {
  slug: "whatsapp-cloud-api",
  seo: {
    title: "WhatsApp Cloud API + BM Verificada | AD Scale",
    description:
      "BM Verificada para WhatsApp Cloud API: WABA verificada, número high quality, templates aprovados e tier 1k/10k/100k para disparo oficial.",
    keywords: [
      "whatsapp cloud api",
      "bm para whatsapp api",
      "disparo whatsapp api",
      "whatsapp business api oficial",
      "waba verificada",
      "tier whatsapp api",
      "comprar bm whatsapp api",
    ],
    canonical: "/whatsapp-cloud-api",
  },
  hero: {
    eyebrow: "ESTRUTURA OFICIAL PARA DISPARO VIA API",
    badgeText: "WABA · BM Verificada · Tier 1k/10k/100k",
    headline: (
      <>
        BM Verificada e WABA para <span className="text-gradient">WhatsApp Cloud API</span> que escala.
      </>
    ),
    headlineMobile: (
      <>
        BM + WABA para <span className="text-gradient">WhatsApp Cloud API</span>.
      </>
    ),
    subheadline:
      "Estrutura oficial Meta: BM verificada, WABA verificada, número high quality, templates aprovados e tier 1k/10k/100k. Disparo dentro da policy, sem queda de número.",
    subheadlineMobile:
      "BM + WABA verificadas, número HQ, templates aprovados e tier 1k/10k/100k. Dentro da policy.",
    trustItems: [
      { value: "Tier 100k", label: "WhatsApp" },
      { value: "HQ", label: "Quality Rating" },
      { value: "Verificado", label: "WABA + BM" },
    ],
  },
  assets: {
    badge: "🛡️ STACK COMPLETO WHATSAPP API",
    heading: (
      <>
        WABA verificada não é um produto. <span className="text-gradient">É uma cadeia.</span>
      </>
    ),
    intro:
      "Disparo via Cloud API estável depende de cinco peças encaixadas. Trabalhamos a cadeia inteira para sua operação não cair no número 0800.",
    items: [
      mk(BadgeCheck, "VERIFIED", "BM Verificada para API", "Business Manager com verificação documental ativa — pré-requisito para tier alto na WABA.", [
        "Verificação documental Meta",
        "Cap alto de envio",
        "Sustenta tier 100k",
      ]),
      mk(MessageSquare, "WABA", "WABA Verificada", "WhatsApp Business Account oficialmente verificada, com selo verde e templates pré-aprovados.", [
        "Selo verde ativo",
        "Templates aprovados",
        "Pronta para disparo",
      ]),
      mk(Activity, "TIER", "Número High Quality (HQ)", "Número aquecido com Quality Rating verde, sem strike e pronto para tier 1k/10k/100k.", [
        "Quality Rating HQ",
        "Sem histórico de bloqueio",
        "Aquecimento orientado",
      ]),
      mk(Globe, "DOMAIN", "Domínio + E-mail profissional", "Domínio verificado e e-mail corporativo necessários para verificação Meta da WABA.", [
        "Domínio verificado",
        "E-mail profissional",
        "Documentação orientada",
      ]),
    ],
    footerLine: "Disparo estável só nasce de estrutura oficial. Sem gambiarra, sem número queimado.",
  },
  faq: {
    heading: (
      <>
        Tudo sobre <span className="text-gradient">WhatsApp Cloud API</span>
      </>
    ),
    items: [
      {
        question: "Qual a diferença entre WhatsApp Business App e Cloud API?",
        answer:
          "Business App é o aplicativo no celular (envio manual, limites baixos). Cloud API é a API oficial Meta — o caminho recomendado para disparo em escala dentro da política do WhatsApp Business Platform.",
      },

      {
        question: "Como subir o tier da WABA de 1k para 10k ou 100k?",
        answer:
          "Quality Rating verde + volume crescente + zero bloqueios. A Meta sobe automaticamente quando os critérios são atendidos. BM verificada acelera muito o processo.",
      },
      {
        question: "Vocês entregam WABA já verificada ou só a BM?",
        answer:
          "Pacote completo: BM verificada + WABA verificada + número HQ + templates aprovados + domínio verificado. Você recebe a estrutura inteira pronta para integrar no seu CRM/disparador.",
      },
      {
        question: "Como evitar que o número caia em disparo?",
        answer:
          "Quality Rating depende de: opt-in real, template dentro de policy, frequência sã, baixa taxa de bloqueio do destinatário. Disparo sem opt-in queima qualquer número, mesmo HQ.",
      },
      {
        question: "Posso integrar com qual disparador?",
        answer:
          "Cloud API é padrão Meta — integra com qualquer ferramenta que suporte WhatsApp Business Platform (Z-API, Twilio, MessageBird, custom). A gente entrega a credencial e orienta a integração.",
      },
    ],
  },
  cta: {
    heading: (
      <>
        Disparo profissional pede <span className="text-gradient italic">estrutura profissional.</span>
      </>
    ),
    description: "BM + WABA verificadas, número HQ, templates aprovados e tier alto. Tudo dentro da policy Meta.",
    ctaLabel: "QUERO ESTRUTURA WABA",
  },
  featuredGuideSlugs: [
    "o-que-e-business-manager-verificada-meta",
    "arquitetura-contingencia-meta-ads-operacao-alto-volume",
    "trust-score-meta-ads-como-medir-aumentar",
  ],
};

// ============================================================
// 8. Pixel + CAPI
// ============================================================
const pixelCapi: ProductLandingData = {
  slug: "pixel-capi",
  seo: {
    title: "Pixel Facebook + CAPI | Conversions API Meta",
    description:
      "Pixel verificado e Conversions API (CAPI) configurada para Facebook Ads pós iOS 14+: atribuição estável, eventos prioritários e domínio verificado.",
    keywords: [
      "pixel facebook capi",
      "conversions api meta",
      "capi facebook ads",
      "pixel verificado",
      "atribuição ios 14 facebook",
    ],
    canonical: "/pixel-capi",
  },
  hero: {
    eyebrow: "ATRIBUIÇÃO ESTÁVEL PÓS IOS 14+",
    badgeText: "Pixel + CAPI + Domínio Verificado",
    headline: (
      <>
        <span className="text-gradient">Pixel + CAPI</span> configurados pra parar de chutar atribuição.
      </>
    ),
    headlineMobile: (
      <>
        <span className="text-gradient">Pixel + CAPI</span> configurados.
      </>
    ),
    subheadline:
      "Pixel verificado, Conversions API rodando server-side, domínio verificado e 8 eventos prioritários. A camada técnica que a Meta exige pra otimizar com precisão.",
    subheadlineMobile: "Pixel + CAPI server-side e domínio verificado. A camada técnica que a Meta exige.",
    trustItems: [
      { value: "8 eventos", label: "prioritários" },
      { value: "Server", label: "side CAPI" },
      { value: "Verificado", label: "Domínio" },
    ],
  },
  assets: {
    badge: "🛡️ STACK ATRIBUIÇÃO",
    heading: (
      <>
        Sem CAPI, sua otimização é <span className="text-gradient">cega.</span>
      </>
    ),
    intro:
      "Pós iOS 14+, pixel sozinho perde até 40% dos eventos. Stack completo recupera atribuição e devolve a IA da Meta para o leilão.",
    items: [
      mk(Activity, "PIXEL", "Pixel Facebook configurado", "Pixel instalado em todas as páginas críticas com eventos padrão e eventos custom mapeados.", [
        "Eventos padrão + custom",
        "Match Quality alto",
        "Deduplicação configurada",
      ]),
      mk(Layers, "CAPI", "Conversions API server-side", "CAPI rodando direto do servidor, com hash de e-mail/telefone para Match Quality máximo.", [
        "Eventos server-side",
        "Hash SHA-256",
        "Sem perda iOS 14+",
      ]),
      mk(Globe, "DOMAIN", "Domínio Verificado Meta", "Domínio verificado destrava os 8 eventos prioritários — pré-requisito do iOS 14+.", [
        "8 eventos destravados",
        "Verificação ativa",
        "DNS validado",
      ]),
      mk(BadgeCheck, "BM", "BM Verificada hospedando", "BM verificada com pixel + CAPI ganha mais peso na atribuição da Meta.", [
        "BM verificada base",
        "Stack coerente",
        "Score combinado",
      ]),
    ],
    footerLine: "Atribuição certa é o que separa escala de chute. Stack completo, sem gambiarra.",
  },
  faq: {
    heading: (
      <>
        Tudo sobre <span className="text-gradient">Pixel + CAPI</span>
      </>
    ),
    items: [
      {
        question: "CAPI substitui o Pixel?",
        answer:
          "Não — complementa. O setup ideal é Pixel (client-side) + CAPI (server-side) com deduplicação. Cada um cobre o que o outro perde.",
      },
      {
        question: "Vocês configuram o CAPI no meu site/CRM?",
        answer:
          "Sim. Avaliamos sua stack (WordPress, Shopify, headless, custom) e implementamos via GTM, Stape, server custom ou nativo. Walkthrough técnico ao vivo.",
      },
      {
        question: "Sem CAPI eu perco quanto de atribuição?",
        answer:
          "Em iOS 14+ a perda chega a 30–40% dos eventos. Em e-commerce com checkout web, sem CAPI a IA da Meta otimiza com dados pela metade.",
      },
      {
        question: "Posso usar CAPI sem domínio verificado?",
        answer:
          "Pode, mas perde os 8 eventos prioritários. Verificação de domínio é o que devolve a hierarquia de eventos pós iOS 14+.",
      },
    ],
  },
  cta: {
    heading: (
      <>
        Pare de otimizar com <span className="text-gradient italic">métrica pela metade.</span>
      </>
    ),
    description: "Pixel + CAPI server-side + domínio verificado, configurados na sua stack com walkthrough técnico.",
    ctaLabel: "CONFIGURAR PIXEL + CAPI",
  },
  crossLinks: {
    heading: "Conteúdo sobre mensuração e performance",
    blocks: [
      {
        h2: "Guias de escala e performance",
        text: "Pixel e CAPI fazem parte da camada de mensuração. O pilar de escala e performance reúne o material sobre métricas, limites e diagnóstico de queda.",
        links: [
          { href: "/blog/pilar/escala-e-performance", label: "escala e performance no Meta Ads" },
          { href: "/blog/pixel-vs-capi-conversions-api-meta-ads", label: "Pixel e CAPI: a diferença" },
          { href: "/blog/instalar-pixel-meta-passo-a-passo", label: "como instalar o Pixel" },
        ],
      },
    ],
  },
  featuredGuideSlugs: [
    "trust-score-meta-ads-como-medir-aumentar",
    "arquitetura-contingencia-meta-ads-operacao-alto-volume",
    "o-que-e-business-manager-verificada-meta",
  ],
};

// ============================================================
// 9. Aquecimento de Contas
// ============================================================
const aquecimentoContas: ProductLandingData = {
  slug: "aquecimento-contas",
  seo: {
    title: "Aquecimento de Contas Facebook Ads | Warm-up",
    description:
      "Serviço de aquecimento (warm-up) profissional para contas Facebook Ads, BMs e perfis. Estratégia de cap, criativo e cadência para Trust Score alto.",
    keywords: [
      "aquecimento conta facebook",
      "warm up facebook ads",
      "esquentar bm",
      "esquentar conta ads",
      "aquecimento bm",
      "warm-up perfil facebook",
    ],
    canonical: "/aquecimento-contas",
  },
  hero: {
    eyebrow: "ATIVO NOVO QUEIMA SEM WARM-UP",
    badgeText: "Warm-up estruturado · Cap · Criativo · Cadência",
    headline: (
      <>
        <span className="text-gradient">Aquecimento profissional</span> de BMs, perfis e contas no Meta.
      </>
    ),
    headlineMobile: (
      <>
        <span className="text-gradient">Aquecimento profissional</span> no Meta.
      </>
    ),
    subheadline:
      "Warm-up estruturado em 14 a 30 dias: cadência de gasto, criativo dentro de policy, vinculação certa e leitura de Quality Rating diária. Trust Score sobe, ativo dura.",
    subheadlineMobile:
      "Warm-up estruturado: cadência de gasto, criativo certo e Quality Rating monitorado. Ativo dura.",
    trustItems: [
      { value: "14-30d", label: "Programa" },
      { value: "Daily", label: "Monitoria" },
      { value: "Alto", label: "Trust Score final" },
    ],
  },
  assets: {
    badge: "🛡️ MODALIDADES DE AQUECIMENTO",
    heading: (
      <>
        Não existe ativo "pronto para escalar". <span className="text-gradient">Existe ativo bem aquecido.</span>
      </>
    ),
    intro:
      "Warm-up errado queima ativo de R$ 30k em 72h. Trabalhamos quatro modalidades, conforme o tipo de ativo e o destino final.",
    items: [
      mk(Flame, "BM", "Warm-up de BM nova", "Cadência de gasto + vinculação + criativos seed durante 14 a 21 dias até liberar cap maior.", [
        "Plano D1-D21",
        "Criativos seed orientados",
        "Leitura de Quality Rating",
      ]),
      mk(UserCircle2, "PROFILE", "Warm-up de Perfil antigos", "Atividade orgânica controlada (login, browsing, interação) para devolver Trust Score ao perfil parado.", [
        "Atividade orgânica",
        "Geolocalização consistente",
        "Fingerprint protegido",
      ]),
      mk(MessageSquare, "WABA", "Warm-up de WABA / número API", "Aquecimento de número HQ no WhatsApp Cloud API — opt-in, template e cadência para subir tier.", [
        "Cadência por tier",
        "Quality Rating verde",
        "Subida 1k → 10k → 100k",
      ]),
      mk(Activity, "RESCUE", "Warm-up de resgate", "Reaquecimento de ativos com Trust Score derrubado por strike, pausa longa ou bloqueio recente.", [
        "Diagnóstico do strike",
        "Plano de recuperação",
        "Monitoria diária",
      ]),
    ],
    footerLine: "Warm-up não é tempo — é cadência. E cadência se faz com método.",
  },
  faq: {
    heading: (
      <>
        Tudo sobre <span className="text-gradient">Aquecimento</span>
      </>
    ),
    items: [
      {
        question: "Quanto tempo dura um warm-up profissional?",
        answer:
          "Depende do ativo. BM nova: 14 a 21 dias. Perfil antigos parado: 7 a 10 dias. WABA até tier 100k: 30 a 45 dias. Apressar queima.",
      },
      {
        question: "Vocês fazem o warm-up por mim ou eu executo seguindo um plano?",
        answer:
          "Os dois modelos. Done-for-you (a gente executa) ou Done-with-you (você opera, a gente orienta diariamente).",
      },
      {
        question: "Por que minha BM cai mesmo eu seguindo plano de warm-up que vi no YouTube?",
        answer:
          "Plano genérico ignora vertical, criativo e perfil vinculado. Warm-up de nutra é diferente de info, que é diferente de e-commerce. Cadência tem que ser específica.",
      },
      {
        question: "Posso pular warm-up se a BM é verificada?",
        answer:
          "Não. Mesmo BM verificada tem cap inicial e Quality Rating em formação. Warm-up é o que destrava o cap real.",
      },
    ],
  },
  cta: {
    heading: (
      <>
        Pare de queimar ativo de R$ 30k <span className="text-gradient italic">por pressa.</span>
      </>
    ),
    description: "Programa de warm-up estruturado para BMs, perfis e WABA, com monitoria diária de Quality Rating.",
    ctaLabel: "QUERO AQUECIMENTO PROFISSIONAL",
  },
  crossLinks: {
    heading: "Conteúdo sobre aquecimento e escala",
    blocks: [
      {
        h2: "Material educacional sobre warm-up",
        text: "O pilar de escala e performance explica warm-up, Trust Score e subida de limites de gasto em operações de maior volume.",
        links: [
          { href: "/blog/pilar/escala-e-performance", label: "guias de escala e performance" },
          { href: "/blog/warm-up-conta-anuncio-meta-passo-a-passo", label: "passo a passo de warm-up" },
          { href: "/guia-facebook-ads-alto-volume", label: "operações de maior volume" },
        ],
      },
    ],
  },
  featuredGuideSlugs: [
    "warm-up-perfil-facebook-passo-a-passo",
    "trust-score-meta-ads-como-medir-aumentar",
    "arquitetura-contingencia-meta-ads-operacao-alto-volume",
  ],
};




// ============================================================
// 11. Recuperação de BM
// ============================================================
const recuperacaoBm: ProductLandingData = {
  slug: "recuperacao-bm",
  seo: {
    title: "Recuperação de BM Bloqueada | Meta Ads | AD Scale",
    description:
      "Recuperação e desbloqueio de BM bloqueada no Meta Ads: diagnóstico, plano de defesa, contestação documental e contingência imediata para não parar operação.",
    keywords: [
      "bm bloqueada recuperar",
      "desbloqueio bm",
      "recuperar conta facebook ads",
      "bm restrita",
      "como desbloquear bm meta",
      "conta de anúncio bloqueada",
    ],
    canonical: "/recuperacao-bm",
  },
  hero: {
    eyebrow: "QUANDO A BM CAI, A OPERAÇÃO NÃO PODE PARAR",
    badgeText: "Diagnóstico · Defesa · Contingência imediata",
    trustItems: [
      { value: "24h", label: "Contingência" },
      { value: "Defense", label: "Documental" },
      { value: "Stand-by", label: "BMs reserva" },
    ],
  },
  assets: {
    badge: "🛡️ FRENTES DE RECUPERAÇÃO",
    heading: (
      <>
        Bloqueio não se resolve <span className="text-gradient">com botão "contestar".</span>
      </>
    ),
    intro:
      "Recuperar BM exige diagnóstico técnico, defesa documental e — principalmente — não parar a operação enquanto isso. Trabalhamos as quatro frentes em paralelo.",
    items: [
      mk(Activity, "DIAG", "Diagnóstico do bloqueio", "Análise do tipo de strike (policy, segurança, fraude), histórico recente da BM e probabilantigos de recuperação.", [
        "Tipo de strike identificado",
        "Histórico mapeado",
        "Probabilidade calculada",
      ]),
      mk(FileText, "DEFENSE", "Defesa documental", "Construção de dossiê com nota fiscal, comprovante de domínio, política de privacidade, KYC — tudo o que a Meta exige.", [
        "Dossiê completo",
        "Documentos certos",
        "Submissão orientada",
      ]),
      mk(RotateCcw, "APPEAL", "Contestação Meta", "Submissão estratégica do recurso, com follow-up e escalada via canal certo conforme o tipo de bloqueio.", [
        "Texto de contestação",
        "Canal correto",
        "Follow-up ativo",
      ]),
      mk(BadgeCheck, "STANDBY", "BM Stand-by ativada", "BM verificada de contingência ativada em 24h para a campanha não parar — paga só pelo uso.", [
        "BM verificada reserva",
        "Ativação em 24h",
        "Continuidade total",
      ]),
    ],
    footerLine: "Bloqueio é normal em volume. O que separa operação séria é tempo de retomada.",
  },
  faq: {
    heading: (
      <>
        Tudo sobre <span className="text-gradient">Recuperação de BM</span>
      </>
    ),
    items: [
      {
        question: "Toda BM bloqueada pode ser recuperada?",
        answer:
          "Não. Bloqueio por policy grave, fraude confirmada ou strike acumulado tem chance baixa. Mas o diagnóstico que fazemos no D0 já te diz se vale a pena tentar — antes de gastar tempo.",
      },
      {
        question: "Quanto tempo demora a recuperação?",
        answer:
          "Strike leve: 3 a 7 dias. Bloqueio por segurança/identidade: 7 a 21 dias. Bloqueio por fraude: 30+ dias com baixa probabilidade. Contingência (BM stand-by) é em 24h.",
      },
      {
        question: "Vocês recuperam BM que eu nem comprei aqui?",
        answer:
          "Sim. Atendemos recuperação de BMs próprias (sua operação) ou compradas em outro lugar. Avaliamos no diagnóstico inicial.",
      },
      {
        question: "Quanto custa o serviço?",
        answer:
          "Diagnóstico inicial é por consulta. O serviço de recuperação varia por complexidade do strike. BM stand-by é cobrada por uso. Cotação 1 a 1.",
      },
      {
        question: "Vale mais comprar uma BM nova do que recuperar?",
        answer:
          "Em alguns casos sim — e a gente fala isso com franqueza no diagnóstico. Não vendemos recuperação fadada ao fracasso.",
      },
    ],
  },
  cta: {
    heading: (
      <>
        BM caiu? <span className="text-gradient italic">Operação não pode esperar.</span>
      </>
    ),
    description: "Diagnóstico em horas, defesa documental, contestação Meta e BM stand-by ativada em 24h.",
    ctaLabel: "QUERO RECUPERAR MINHA BM",
  },
  crossLinks: {
    heading: "Conteúdo sobre segurança e bloqueios",
    blocks: [
      {
        h2: "Guias sobre bloqueios e segurança operacional",
        text: "O pilar de segurança e bloqueios reúne o conteúdo sobre causas de bloqueio, políticas de anúncio, autenticação em dois fatores e recuperação de ativos.",
        links: [
          { href: "/blog/pilar/seguranca-e-bloqueios", label: "conteúdo sobre bloqueios e restrições" },
          { href: "/blog/politicas-anuncios-meta-erros-comuns-reprovacao", label: "erros comuns de política" },
          { href: "/blog/autenticacao-2-fatores-conta-facebook-ads", label: "autenticação em dois fatores" },
        ],
      },
    ],
  },
  featuredGuideSlugs: [
    "bloqueio-conta-anuncio-meta-como-evitar",
    "recuperar-bm-bloqueada-meta-ads",
    "trust-score-meta-ads-como-medir-aumentar",
  ],
};

// ============================================================
// REGISTRY
// ============================================================
export const productLandings: Record<string, ProductLandingData> = {
  "business-manager": businessManager,
  "bm-ilimitada": bmIlimitada,
  "perfis-facebook": perfisFacebook,
  "perfil-aged": perfilAged,
  "paginas-facebook": paginasFacebook,
  "dominios-verificados": dominiosVerificados,
  "whatsapp-cloud-api": whatsappCloudApi,
  "pixel-capi": pixelCapi,
  "aquecimento-contas": aquecimentoContas,
  
  "recuperacao-bm": recuperacaoBm,
};

export const productLandingSlugs = Object.keys(productLandings);
