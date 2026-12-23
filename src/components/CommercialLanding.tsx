import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, ShieldCheck, Zap, Star, Quote, TrendingUp } from "lucide-react";
import Navbar from "@/components/Navbar";
import FooterSection from "@/components/FooterSection";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import SEO from "@/components/SEO";
import { WHATSAPP_URL } from "@/lib/whatsapp";
import OfertaComercial from "@/components/OfertaComercial";

export interface Testimonial {
  name: string;
  role: string;
  operation: string;
  quote: string;
  metric?: string;
  metricLabel?: string;
  volume?: string;
}

export interface UseCase {
  title: string;
  scenario: string;
  action: string;
  result: string;
  segment: string;
}

/** Converte `[rótulo](/rota)` em links internos; o restante fica como texto. */
export const renderInline = (text: string) =>
  text.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    return m ? (
      <Link key={i} to={m[2]} className="text-primary hover:underline">
        {m[1]}
      </Link>
    ) : (
      part
    );
  });

export interface ContentSection {
  h2: string;
  paragraphs?: string[];
  bullets?: string[];
  /** Tabela comparativa exibida depois da lista. */
  table?: { headers: string[]; rows: string[][] };
  /** Parágrafos exibidos depois da lista. */
  after?: string[];
}

/** Tabela comparativa de uma seção; rola na horizontal em telas estreitas. */
export const SectionTable = ({ table }: { table: NonNullable<ContentSection["table"]> }) => (
  <div className="overflow-x-auto rounded-lg border border-border/50">
    <table className="w-full min-w-[640px] text-sm text-left border-collapse">
      <thead className="bg-card/80 text-foreground">
        <tr>
          {table.headers.map((h) => (
            <th key={h} scope="col" className="px-4 py-3 font-semibold border-b border-border/50">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {table.rows.map((row) => (
          <tr key={row[0]} className="border-b border-border/30 last:border-b-0 align-top">
            {row.map((cell, i) =>
              i === 0 ? (
                <th key={i} scope="row" className="px-4 py-3 font-semibold text-foreground">
                  {renderInline(cell)}
                </th>
              ) : (
                <td key={i} className="px-4 py-3 text-muted-foreground">
                  {renderInline(cell)}
                </td>
              ),
            )}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export interface CommercialLandingProps {
  seo: {
    title: string;
    description: string;
    keywords: string[];
    canonical: string;
  };
  eyebrow: string;
  h1: string;
  subheadline: string;
  bullets: string[];
  benefits: { title: string; description: string }[];
  faqs: { question: string; answer: string }[];
  /** Seções de conteúdo (H2 + texto) exibidas entre os benefícios e os depoimentos. */
  sections?: ContentSection[];
  relatedPosts: { slug: string; label: string }[];
  internalLinks: { href: string; label: string }[];
  testimonials?: Testimonial[];
  useCases?: UseCase[];
  /** Título e aviso da seção de depoimentos. */
  testimonialsHeading?: string;
  testimonialsNotice?: string;
  /** Selo e título da seção de casos. */
  useCasesBadge?: string;
  useCasesHeading?: string;
  /** Conteúdo extra exibido logo depois das perguntas frequentes. */
  afterFaq?: ReactNode;
  /** Exibe a faixa de preço (src/data/ofertaComercial.json) logo abaixo do topo. */
  showOffer?: boolean;
  ctaPrimary?: string;
  /** Selo discreto de atualização exibido abaixo do H1. */
  updatedLabel?: string;
  /** Data ISO da última alteração real de conteúdo (JSON-LD WebPage.dateModified). */
  dateModified?: string;
}

const CommercialLanding = ({
  seo,
  eyebrow,
  h1,
  subheadline,
  bullets,
  benefits,
  faqs,
  sections,
  relatedPosts,
  internalLinks,
  testimonials,
  useCases,
  testimonialsHeading = "Relatos de operadores que escalam com AD Scale",
  testimonialsNotice = "* Nomes abreviados por privacidade. Os depoimentos refletem operações específicas e não representam resultado típico ou garantido. Resultados individuais variam conforme nicho, oferta, criativo e gestão.",
  useCasesBadge = "Casos de uso reais",
  useCasesHeading = "Como operações resolveram problemas críticos",
  afterFaq,
  showOffer = false,
  ctaPrimary = "Falar com o time no WhatsApp",
  updatedLabel,
  dateModified,
}: CommercialLandingProps) => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: h1,
        description: seo.description,
        provider: { "@type": "Organization", name: "AD Scale" },
        areaServed: "BR",
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
      ...(dateModified
        ? [
            {
              "@type": "WebPage",
              url: `https://www.adscalecontingencia.com${seo.canonical}`,
              name: seo.title,
              description: seo.description,
              dateModified,
            },
          ]
        : []),
    ],
  };

  return (
    <div className="min-h-screen bg-background overflow-x-hidden w-full max-w-[100vw]">
      <SEO
        title={seo.title}
        description={seo.description}
        keywords={seo.keywords}
        canonical={seo.canonical}
        jsonLd={jsonLd}
      />
      <Navbar />

      <main className="pt-32 pb-20">
        <section className="container max-w-5xl px-4">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link to="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li>/</li>
              <li className="text-foreground">{eyebrow}</li>
            </ol>
          </nav>

          <div className="flex flex-col gap-4 max-w-3xl">
            <span className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
              <Star className="w-3 h-3" /> {eyebrow}
            </span>
            <h1 className="font-display text-4xl md:text-5xl font-bold leading-tight">{h1}</h1>
            {updatedLabel && <p className="text-xs text-muted-foreground">{updatedLabel}</p>}
            <p className="text-lg text-muted-foreground leading-relaxed">{subheadline}</p>

            <ul className="grid sm:grid-cols-2 gap-2 mt-4">
              {bullets.map((b) => (
                <li key={b} className="flex items-start gap-2 text-sm text-foreground">
                  <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3 mt-6">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gradient-primary text-primary-foreground font-bold px-7 py-3.5 rounded-lg transition-all hover:scale-105"
              >
                {ctaPrimary}
                <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 border border-border/60 px-7 py-3.5 rounded-lg text-foreground hover:border-primary/40 transition-colors"
              >
                Ver guias técnicos
              </Link>
            </div>
          </div>
        </section>

        {showOffer && <OfertaComercial className="mt-14 !max-w-5xl" />}

        <section className="container max-w-5xl px-4 mt-20">
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-8">Por que operações sérias escolhem a AD Scale</h2>
          <div className="grid md:grid-cols-3 gap-5">
            {benefits.map((b) => (
              <div key={b.title} className="border border-border/50 bg-card/60 rounded-lg p-6">
                <ShieldCheck className="w-6 h-6 text-primary mb-3" />
                <h3 className="font-semibold text-foreground mb-2">{b.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{b.description}</p>
              </div>
            ))}
          </div>
        </section>

        {sections && sections.length > 0 && (
          <section className="container max-w-3xl px-4 mt-20 space-y-12">
            {sections.map((s) => (
              <div key={s.h2}>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4">{s.h2}</h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  {s.paragraphs?.map((p) => <p key={p}>{renderInline(p)}</p>)}
                  {s.bullets && (
                    <ul className="space-y-2">
                      {s.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2 text-foreground/90">
                          <Check className="w-4 h-4 text-primary mt-1 shrink-0" />
                          <span>{renderInline(b)}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {s.table && <SectionTable table={s.table} />}
                  {s.after?.map((p) => <p key={p}>{renderInline(p)}</p>)}
                </div>
              </div>
            ))}
          </section>
        )}

        {testimonials && testimonials.length > 0 && (
          <section className="container max-w-6xl px-4 mt-20" aria-labelledby="depoimentos-heading">
            <div className="flex flex-col gap-2 mb-8">
              <span className="text-sm text-primary font-semibold">Depoimentos · Resultados individuais variam</span>
              <h2 id="depoimentos-heading" className="font-display text-2xl md:text-3xl font-bold">
                {testimonialsHeading}
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-5">
              {testimonials.map((t) => (
                <article key={t.name} className="border border-border/50 bg-card/60 rounded-lg p-6 flex flex-col">
                  <Quote className="w-6 h-6 text-primary mb-3" />
                  <p className="text-sm text-foreground/90 leading-relaxed mb-5">"{t.quote}"</p>
                  <div className="mt-auto pt-4 border-t border-border/50">
                    <div className="flex items-center gap-1 mb-2 text-primary">
                      {[0, 1, 2, 3, 4].map((i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                    <p className="font-semibold text-foreground text-sm">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role} · {t.operation}</p>
                    {t.metric && (
                      <div className="mt-3 flex items-baseline gap-2">
                        <span className="font-display text-lg font-bold text-primary">{t.metric}</span>
                        <span className="text-xs text-muted-foreground">{t.metricLabel}</span>
                      </div>
                    )}
                    {t.volume && <p className="text-xs text-muted-foreground mt-1">Volume: {t.volume}</p>}
                  </div>
                </article>
              ))}
            </div>
            <p className="text-xs text-muted-foreground mt-6 max-w-3xl">
              {testimonialsNotice}
            </p>
          </section>
        )}


        {useCases && useCases.length > 0 && (
          <section className="container max-w-6xl px-4 mt-20" aria-labelledby="casos-heading">
            <div className="flex flex-col gap-2 mb-8">
              <span className="text-sm text-primary font-semibold">{useCasesBadge}</span>
              <h2 id="casos-heading" className="font-display text-2xl md:text-3xl font-bold">
                {useCasesHeading}
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-5">
              {useCases.map((c) => (
                <article key={c.title} className="border border-border/50 bg-card/60 rounded-lg p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-2.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
                      {c.segment}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-foreground mb-3">{c.title}</h3>
                  <div className="space-y-3 text-sm">
                    <div>
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">Cenário</p>
                      <p className="text-foreground/90 leading-relaxed">{c.scenario}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">Ação</p>
                      <p className="text-foreground/90 leading-relaxed">{c.action}</p>
                    </div>
                    <div className="flex items-start gap-2 pt-3 border-t border-border/50">
                      <TrendingUp className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                      <p className="text-foreground font-medium leading-relaxed">{c.result}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        <section className="container max-w-3xl px-4 mt-20" aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="font-display text-2xl md:text-3xl font-bold mb-8">Perguntas frequentes</h2>
          <div className="space-y-4">
            {faqs.map((f) => (
              <details key={f.question} className="group border border-border/50 rounded-lg p-5 bg-card/60">
                <summary className="cursor-pointer font-semibold text-foreground list-none flex items-start justify-between gap-4">
                  <span>{f.question}</span>
                  <Zap className="w-4 h-4 text-primary shrink-0 mt-1 group-open:rotate-90 transition-transform" />
                </summary>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{f.answer}</p>
              </details>
            ))}
          </div>
        </section>

        {afterFaq}

        <section className="container max-w-5xl px-4 mt-20">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="border border-border/50 rounded-lg p-6 bg-card/60">
              <h2 className="font-display text-xl font-bold mb-4">Leituras técnicas relacionadas</h2>
              <div className="flex flex-col gap-3 text-sm">
                {relatedPosts.map((r) => (
                  <Link key={r.slug} to={`/blog/${r.slug}`} className="text-primary hover:underline">
                    {r.label}
                  </Link>
                ))}
              </div>
            </div>
            <div className="border border-border/50 rounded-lg p-6 bg-card/60">
              <h2 className="font-display text-xl font-bold mb-4">Outros serviços AD Scale</h2>
              <div className="flex flex-col gap-3 text-sm">
                {internalLinks.map((l) => (
                  <Link key={l.href} to={l.href} className="text-primary hover:underline">
                    {l.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="container max-w-3xl px-4 mt-20">
          <div className="p-8 rounded-lg border border-primary/30 bg-primary/5 text-center">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-3">
              Pronto para estabilizar sua operação no Meta e Facebook Ads?
            </h2>
            <p className="text-muted-foreground mb-6">
              Ativos validados e suporte direto com nosso time.
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-primary text-primary-foreground font-bold px-8 py-3.5 rounded-lg transition-all hover:scale-105"
            >
              {ctaPrimary}
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </section>
      </main>

      <FooterSection />
      <WhatsAppFloat />
    </div>
  );
};

export default CommercialLanding;
