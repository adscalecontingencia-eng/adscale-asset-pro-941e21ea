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
      "BM ilimitada para operações em escala no Meta Ads e BM de disparo. Curadoria individual, entrega assistida e suporte técnico. Consulte disponibilidade.",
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
    eyebrow: "ESCALE SEM TRAVAR NO CAP DE GASTO",
    badgeText: "BM Ilimitada · Cap alto · Verificadas",
    trustItems: [
      { value: "Sem cap", label: "de gasto" },
      { value: "10k+", label: "USD/dia" },
      { value: "Verificado", label: "Profile + BM" },
    ],
  },
  assets: {
    badge: "🛡️ COMBINAÇÕES PARA BM ILIMITADA",
    heading: (
      <>
        BM ilimitada não é um ativo, é uma <span className="text-gradient">estrutura.</span>
      </>
    ),
    intro:
      "O que destrava o limite de gasto é a soma de perfil verificado + BM com histórico + vinculação certa. Trabalhamos a combinação inteira.",
    items: [
      mk(Layers, "UNLIMITED", "BM Ilimitada", "Cap de gasto desbloqueado pela Meta — 1k, 10k ou 100k+ USD/dia conforme combinação.", [
        "Sem trava de cap",
        "Histórico financeiro robusto",
        "Pronta para escalar pesado",
      ]),
      mk(BadgeCheck, "VERIFIED", "Perfil Verificado", "Perfil pessoal verificado é pré-requisito para destravar BM ilimitada na maioria das verticais.", [
        "Selo de verificação ativo",
        "Antigos",
        "Vinculação 1 a 1",
      ]),
      mk(Building2, "ANTIGOS", "BM Antigos base", "BM com anos de histórico de gastos limpos serve como camada-mãe da estrutura ilimitada.", [
        "Histórico de gastos comprovado",
        "Sem strike",
        "Estável em auditoria",
      ]),
      mk(Globe, "DOMAIN", "Domínio verificado", "Domínio verificado no Meta dentro do mesmo Business para garantir entrega estável de CAPI e atribuição limpa.", [
        "Verificação Meta ativa",
        "CAPI estável",
        "Atribuição confiável",
      ]),
    ],
    footerLine: "BM ilimitada de verdade só existe quando a estrutura inteira está coerente.",
  },
  faq: {
    heading: (
      <>
        Tudo sobre <span className="text-gradient">BM Ilimitada</span>
      </>
    ),
    items: [
      {
        question: "BM ilimitada significa gastar quanto eu quiser, no dia 1?",
        answer:
          "Não. Significa que o cap de gasto não está pré-travado pela Meta. Mesmo assim, warm-up estruturado é obrigatório — escalar do zero pra 10k USD/dia em 24h queima qualquer ativo.",
      },
      {
        question: "Qual a diferença entre BM 250, BM 1k, BM 10k e BM ilimitada?",
        answer:
          "São degraus do cap de gasto da Meta. 250 e 1k são caps iniciais; 10k já exige verificação documental robusta; ilimitada não tem cap pré-definido. Cada degrau exige um nível diferente de Trust Score e histórico.",
      },
      {
        question: "BM ilimitada é arriscada?",
        answer:
          "Como qualquer BM, depende do uso. Criativo dentro de policy, vinculação correta e warm-up bem feito mantém o ativo de pé. Operação afobada queima qualquer estrutura.",
      },
      {
        question: "Vocês entregam BM ilimitada para qualquer nicho?",
        answer:
          "Não. Em verticais agressivas (apostas, nutra pesado, cripto) a curadoria é mais rigorosa e o ativo é separado. Os detalhes a gente alinha no briefing.",
      },
      {
        question: "Quanto custa uma BM ilimitada?",
        answer:
          "Depende da combinação (perfil verificado + BM antigos + domínio verificado), do nicho e do tier de gasto desejado. Cotação 1 a 1 no WhatsApp.",
      },
      {
        question: "Uma BM ilimitada pode ter o limite reduzido ou entrar em revisão pela Meta?",
        answer:
          "Sim. O limite de gasto das contas de anúncios é definido e revisado pela Meta e pode mudar. A BM também continua sujeita às políticas e análises da plataforma, como qualquer outra estrutura.",
      },
      {
        question: "Preciso de perfil verificado e página estruturada para operar uma BM ilimitada?",
        answer:
          "Você precisa de ao menos um perfil administrador para acessar a BM e de uma página para veicular anúncios. Perfil verificado e página com histórico não são exigências universais: são escolhas de organização que dependem da operação. Na consulta, a equipe indica o que faz sentido para o seu cenário.",
      },
      {
        question: "Qual a diferença prática entre BM ilimitada para anúncios e BM de disparo?",
        answer:
          "BM ilimitada se refere ao limite de gasto das contas de anúncios no Meta Ads. BM de disparo é o termo de mercado para a BM usada com a API oficial do WhatsApp, em que as faixas se referem ao volume de mensagens. São usos diferentes, por isso informe o objetivo na consulta.",
      },
    ],
  },
  cta: {
    heading: (
      <>
        Pare de escalar travado em <span className="text-gradient italic">cap de gasto.</span>
      </>
    ),
    description: "BM ilimitada com perfil verificado, domínio configurado e curadoria 1 a 1. Para operações que precisam rodar volume sem amarras.",
    ctaLabel: "QUERO BM ILIMITADA",
  },
  featuredGuideSlugs: [
    "preco-bm-verificada-2026-quanto-custa",
    "arquitetura-contingencia-meta-ads-operacao-alto-volume",
    "trust-score-meta-ads-como-medir-aumentar",
  ],
  crossLinks: {
    heading: "A BM é uma parte da estrutura",
    blocks: [
      {
        h2: "Entenda como funciona uma BM antes de escalar",
        text: "Antes de aumentar volume, vale entender como a Business Manager organiza contas, permissões e limites. O pilar educacional reúne esse material.",
        links: [
          { href: "/blog/pilar/business-manager", label: "entenda como funciona uma BM" },
          { href: "/blog/pilar/escala-e-performance", label: "escala e performance no Meta Ads" },
          { href: "/blog/limite-de-gasto-facebook-ads-como-aumentar", label: "limite de gasto no Facebook Ads" },
        ],
      },
      {
        h2: "Perfil administrador e organização de acessos",
        text: "A Business Manager é apenas uma parte da estrutura. O perfil administrador também exerce papel importante na organização dos acessos e ativos.",
        links: [
          { href: "/perfis-facebook", label: "perfis Facebook para operações de Meta Ads" },
          { href: "/perfil-facebook-antigo", label: "perfil com histórico" },
        ],
      },
      {
        h2: "Verificação, páginas e ativos reserva",
        text: "Verificação de negócio, páginas vinculadas e ativos reserva completam a estrutura em volta da BM ilimitada. Cada um tem uma função diferente e todos seguem as políticas da Meta.",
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
      "Perfis Facebook com histórico e verificação para administrar BMs e contas de Meta Ads. Entrega com orientação técnica 1 a 1. Consulte disponibilidade.",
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
    eyebrow: "PERFIS FACEBOOK PARA ESTRUTURAS DE META ADS",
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
      "Perfis para compor estruturas profissionais de Meta Ads, Business Managers, páginas e contas de anúncios. Todos os ativos permanecem sujeitos às políticas e análises da plataforma.",
    subheadlineMobile: "Perfis para compor estruturas de Meta Ads, Business Managers, páginas e contas de anúncios.",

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
      "Cada perfil é validado em fingerprint, atividade orgânica e histórico de login antes de chegar em você. Sem perfil de catálogo.",
    items: [
      mk(UserCircle2, "ANTIGOS", "Perfil Antigos (2+ anos)", "Perfis com 2 a 5+ anos de ativantigos, login orgânico, amigos e timeline coerente.", [
        "Timeline real e ativa",
        "Amigos e fotos orgânicos",
        "Histórico de login limpo",
      ]),
      mk(BadgeCheck, "VERIFIED", "Perfil Verificado", "Perfil com selo de verificação ativo — pré-requisito para BM ilimitada e operações pesadas.", [
        "Verificação ativa no Meta",
        "Resistência a review",
        "Combinável com BM ilimitada",
      ]),
      mk(Flame, "FARMED", "Perfil Farmado fresh", "Perfis criados e farmados pelo nosso time — ativantigos, navegação humana e fingerprint limpo.", [
        "Farm humano, não bot",
        "Fingerprint exclusivo",
        "Pronto para BM nova",
      ]),
      mk(Layers, "MULTI", "Perfil para multi-conta", "Perfis preparados para operação multi-conta sem disparar fingerprint cruzado entre BMs.", [
        "Sem cruzamento de fingerprint",
        "Estável em operação paralela",
        "Setup de proxy orientado",
      ]),
    ],
    footerLine: "BM cai sem perfil sólido. Perfil sólido não se improvisa.",
  },
  faq: {
    heading: (
      <>
        Tudo sobre <span className="text-gradient">Perfis Facebook</span>
      </>
    ),
    items: [
      {
        question: "Qual a diferença entre perfil antigos, farmado e verificado?",
        answer:
          "Antigos: anos de uso real e timeline orgânica. Farmado: foi cuidado por humano (não bot) com navegação e atividade reais. Verificado: tem selo oficial do Meta. Um perfil pode ser todos os três ao mesmo tempo.",
      },
      {
        question: "Vocês entregam perfil 'BM ready' ou só o perfil cru?",
        answer:
          "BM ready: já com 2FA, e-mail dedicado, autenticador, recuperação configurada e orientação de login (proxy, fingerprint). É o que evita queda nas primeiras 72h.",
      },
      {
        question: "Posso operar várias BMs com o mesmo perfil?",
        answer:
          "Tecnicamente sim, mas é receita pra fingerprint cruzado. Em operação séria, cada perfil sustenta uma BM principal — e a contingência tem perfis paralelos.",
      },
      {
        question: "Como funciona o handover do perfil?",
        answer:
          "Walkthrough ao vivo: você assume login, troca senha, ativa 2FA no seu dispositivo e a gente valida fingerprint junto. Nas primeiras 72h, suporte técnico ativo.",
      },
      {
        question: "Existe perfil PJ?",
        answer:
          "Não no Facebook — perfil é sempre pessoal. Quem é PJ é a Página, a BM e a verificação documental. Para verticais sensíveis, combinamos perfil antigos + verificação documental da BM.",
      },
      {
        question: "Quantos perfis administradores uma Business Manager precisa ter em 2027?",
        answer:
          "Não existe um número obrigatório para todas as operações. A boa prática é ter mais de um administrador, para que a BM não fique inacessível se um perfil for desativado ou entrar em verificação, e dar aos demais usuários apenas as permissões que a função exige.",
      },
      {
        question: "Posso acessar o perfil comprado do mesmo computador da minha conta pessoal?",
        answer:
          "O Facebook permite alternar entre perfis no mesmo dispositivo. O ponto de atenção é a organização: mantenha senha, e-mail de recuperação e autenticação em dois fatores separados para cada perfil e defina quem da equipe usa cada acesso. As orientações de uso são passadas na entrega.",
      },
      {
        question: "Qual a diferença entre comprar perfil Facebook e contratar acesso gerenciado?",
        answer:
          "Ao comprar o perfil, o acesso é repassado a você, que passa a administrá-lo. No acesso gerenciado, você utiliza contas de anúncios de uma estrutura mantida por terceiros, sem assumir os ativos. São modelos diferentes, e a escolha depende de quanto controle a operação quer ter sobre a estrutura.",
      },
    ],
  },
  cta: {
    heading: (
      <>
        Sua BM só dura <span className="text-gradient italic">o que o perfil aguenta.</span>
      </>
    ),
    description: "Perfis para compor estruturas de Meta Ads — entregues com walkthrough técnico e suporte de 72h.",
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
        text: "O pilar de perfis e páginas reúne o conteúdo educacional sobre histórico de perfil, administração de ativos e o papel da página dentro da estrutura.",
        links: [
          { href: "/blog/pilar/perfis-e-paginas", label: "conteúdo sobre perfis e páginas" },
          { href: "/blog/perfil-aged-facebook-por-que-administrador-importa", label: "por que o perfil administrador importa" },
          { href: "/blog/saude-perfil-administrador-bm-rotina-semanal", label: "rotina de saúde do perfil administrador" },
        ],
      },
      {
        h2: "Perfil Facebook antigo",
        text: "Perfis com histórico anterior de existência e utilização, usados para compor estruturas profissionais de Meta Ads. A adequação depende da estrutura e da necessidade da operação.",
        links: [{ href: "/perfil-facebook-antigo", label: "entenda os perfis antigos" }],
      },
      {
        h2: "Perfil Aged Facebook",
        text: "“Aged” é o termo técnico que o mercado usa para o mesmo tipo de perfil com histórico. A página específica explica características, faixas de idade e uso.",
        links: [{ href: "/perfil-aged", label: "guia sobre perfil aged" }],
      },
      {
        h2: "Perfil Facebook e Business Manager",
        text: "O perfil pode receber permissões para acessar ativos empresariais organizados dentro de uma Business Manager: páginas, contas de anúncio, pixels e catálogos.",
        links: [
          { href: "/business-manager", label: "estrutura de Business Manager" },
          { href: "/bm-verificada", label: "entenda como funciona uma Business Manager verificada" },
          { href: "/bm-ilimitada", label: "opções de BM para operações de Meta Ads" },
        ],
      },
      {
        h2: "Perfil Facebook e Conta de Anúncios",
        text: "Não são o mesmo ativo. O perfil representa o usuário com permissões de acesso; a conta de anúncios é onde campanhas e investimento são efetivamente gerenciados, normalmente dentro de uma BM.",
      },
      {
        h2: "Como funciona uma estrutura completa de Meta Ads?",
        text: "Perfil → Business Manager → Página → Conta de anúncios → Campanhas. A representação é simplificada e estruturas reais podem variar conforme a configuração da operação.",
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
      "Páginas Facebook estruturadas por nicho com histórico e engajamento orgânico para campanhas de Meta Ads. Curadoria manual e suporte. Consulte agora.",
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
    badgeText: "Páginas antigos · Engajamento real · Verificáveis",
    headline: (
      <>
        Fan Pages <span className="text-gradient">antigos</span>, com engajamento real e nicho coerente.
      </>
    ),
    headlineMobile: (
      <>
        Fan Pages <span className="text-gradient">antigos</span> e por nicho.
      </>
    ),
    subheadline:
      "Páginas Facebook com anos de idade, seguidores orgânicos e engajamento real. Reduz risco de derrubada por denúncia, alimenta lookalikes melhores e dá cara séria ao criativo.",
    subheadlineMobile:
      "Páginas com idade, seguidores orgânicos e engajamento real. Reduz risco e melhora lookalike.",
    trustItems: [
      { value: "Antigos", label: "do ativo" },
      { value: "Real", label: "Engajamento orgânico" },
      { value: "Nicho", label: "Match com oferta" },
    ],
  },
  assets: {
    badge: "🛡️ TIPOS DE PÁGINA",
    heading: (
      <>
        Página não é detalhe. <span className="text-gradient">É a cara da sua oferta no leilão.</span>
      </>
    ),
    intro:
      "Página fraca derruba CTR, CPM e Trust Score. Trabalhamos quatro categorias para cada momento da operação.",
    items: [
      mk(FileText, "ANTIGOS", "Página Antiga (2+ anos)", "Páginas com 2 a 8+ anos de criação, posts orgânicos e seguidores reais.", [
        "Idade comprovada",
        "Seguidores orgânicos",
        "Histórico de posts",
      ]),
      mk(BadgeCheck, "VERIFIED", "Página Verificada (selo)", "Páginas com selo azul oficial — credibilidade máxima na timeline e proteção contra denúncias.", [
        "Selo azul ativo",
        "Resistência a denúncia",
        "Boost natural de CTR",
      ]),
      mk(Layers, "NICHE", "Página por Nicho", "Páginas com público e engajamento alinhados ao seu nicho — fitness, finanças, beleza, infoprodutos.", [
        "Público pré-segmentado",
        "Lookalike de qualidade",
        "Match com criativo",
      ]),
      mk(Flame, "ENGAGED", "Página com Engajamento Alto", "Páginas com base ativa de seguidores que comentam, curtem e compartilham — sustenta posts impulsionados.", [
        "Engajamento orgânico vivo",
        "Boa para social proof",
        "Performance em impulsionamento",
      ]),
    ],
    footerLine: "Sua oferta merece uma página à altura. Curadoria por nicho.",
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
          "Trabalhamos com curadoria por nicho — fitness, finanças, beleza, infoprodutos, ecommerce, apostas, nutra. Manda no WhatsApp o nicho da sua oferta e a gente verifica disponibilidade.",
      },
      {
        question: "Página verificada (selo azul) ainda existe pra comprar?",
        answer:
          "Sim, mas é estoque limitado e curadoria caso a caso. Página com selo azul ativo é o que dá maior credibilidade e mais resistência a denúncia.",
      },
      {
        question: "Posso renomear a página depois que comprar?",
        answer:
          "Pode, com técnica certa. Renomear errado dispara revisão. No handover orientamos cadência segura de mudança de nome, foto e descrição.",
      },
      {
        question: "Página antiga garante que o anúncio não vai cair?",
        answer:
          "Não. Página é uma camada — junto com BM, perfil e criativo. Mas reduz drasticamente o risco de derrubada por denúncia e melhora CTR no leilão.",
      },
      {
        question: "Como vocês validam que os seguidores não são bot?",
        answer:
          "Auditoria manual: padrão de comentários, datas de criação dos seguidores, geolocalização. Página com 100k seguidores fake vale menos que página com 5k orgânicos.",
      },
      {
        question: "Quantas páginas reservas uma operação de Meta Ads deve manter em 2027?",
        answer:
          "Não existe um número fixo. Depende da quantidade de ofertas, do volume de campanhas e de quanto tempo a operação pode ficar parada. O princípio é não concentrar todas as campanhas em uma única página e manter ao menos uma reserva já vinculada à Business Manager.",
      },
      {
        question: "Como transferir uma página Facebook para a minha Business Manager com segurança?",
        answer:
          "A transferência é feita pelas configurações do negócio: a BM solicita o acesso ou a propriedade da página e um administrador da página aprova. Faça o processo com um perfil administrador com autenticação em dois fatores ativa e confirme, ao final, quem ficou com o controle total. A equipe orienta esse passo na entrega.",
      },
      {
        question: "A qualidade da página interfere na entrega e no custo dos anúncios?",
        answer:
          "Pode interferir. O feedback do público sobre a página e sobre os anúncios é um dos sinais avaliados pela Meta, e avaliações negativas recorrentes podem afetar a entrega. Não existe um número universal para esse efeito: acompanhe o status na área de Qualidade da Conta.",
      },
    ],
  },
  cta: {
    heading: (
      <>
        Página fraca queima criativo bom. <span className="text-gradient italic">Equilibre a balança.</span>
      </>
    ),
    description: "Páginas antigos, verificadas e por nicho, com auditoria de engajamento e handover técnico.",
    ctaLabel: "QUERO MINHA FAN PAGE",
  },
  crossLinks: {
    heading: "Páginas Facebook dentro da estrutura",
    blocks: [
      {
        h2: "Página, perfil e Business Manager",
        text: "A página é vinculada a uma Business Manager e administrada por um perfil. Cada ativo tem função distinta dentro da operação.",
        links: [
          { href: "/perfis-facebook", label: "perfis Facebook para administrar ativos" },
          { href: "/business-manager", label: "estrutura de Business Manager" },
          { href: "/bm-verificada", label: "BM verificada" },
        ],
      },
      {
        h2: "Páginas principais e páginas reserva",
        text: "Separar páginas principais de páginas reserva faz parte do planejamento da operação, junto das Business Managers que recebem cada página. Todas continuam sujeitas às políticas da Meta.",
        links: [
          { href: "/contingencia-meta-ads", label: "contingência para Meta Ads" },
          { href: "/bm-ilimitada", label: "BM ilimitada para operações em escala" },
        ],
      },
      {
        h2: "Conteúdo sobre páginas Facebook",
        text: "O pilar de perfis e páginas reúne os guias sobre impacto da página antiga na performance e sobre páginas restritas.",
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
