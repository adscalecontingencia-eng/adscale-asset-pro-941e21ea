import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import FooterSection from "@/components/FooterSection";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";
import { WHATSAPP_URL } from "@/lib/whatsapp";
import { SITE_URL } from "@/lib/site";
import content from "@/data/garantiaReposicao.json";

// Title, description, H1, seções e links vêm de src/data/garantiaReposicao.json —
// a mesma fonte lida por scripts/prerender.mjs (SPA = HTML inicial).

type Section = { h2: string; paragraphs?: string[]; bullets?: string[]; after?: string[] };

const GarantiaReposicao = () => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    url: `${SITE_URL}${content.path}`,
    name: content.seo.title,
    description: content.seo.description,
    dateModified: content.dateModified,
  };

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <SEO
        title={content.seo.title}
        description={content.seo.description}
        canonical={content.path}
        jsonLd={jsonLd}
      />
      <Navbar />

      <main className="pt-32 pb-20">
        <div className="max-w-3xl mx-auto px-4">
          <Breadcrumbs
            items={[{ label: "Início", href: "/" }, { label: content.h1 }]}
            className="mb-8"
          />
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">{content.h1}</h1>
          <p className="text-muted-foreground text-lg leading-relaxed">{content.seo.description}</p>

          <div className="mt-12 space-y-12">
            {(content.sections as Section[]).map((s) => (
              <section key={s.h2}>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-4">{s.h2}</h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  {s.paragraphs?.map((p) => <p key={p}>{p}</p>)}
                  {s.bullets && (
                    <ul className="space-y-2">
                      {s.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2 text-foreground/90">
                          <Check className="w-4 h-4 text-primary mt-1 shrink-0" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {s.after?.map((p) => <p key={p}>{p}</p>)}
                </div>
              </section>
            ))}
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {content.links.map((l) => (
              <li key={l.href}>
                <Link to={l.href} className="text-primary hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex items-center gap-2 bg-gradient-primary text-primary-foreground font-bold px-8 py-3.5 rounded-lg transition-all hover:scale-105"
          >
            {content.whatsappLabel}
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </main>

      <FooterSection />
      <WhatsAppFloat />
    </div>
  );
};

export default GarantiaReposicao;
