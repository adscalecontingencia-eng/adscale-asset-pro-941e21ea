import { Link } from "react-router-dom";
import { renderInline } from "@/components/CommercialLanding";
import linksP1 from "@/data/linksP1.json";

// Links internos do pacote P1. A fonte é src/data/linksP1.json, o mesmo arquivo
// lido por scripts/prerender.mjs (SPA = HTML inicial).

type LinkItem = { href: string; label: string };
type PageLinks = { guides: LinkItem[]; pages: LinkItem[] };

const pages = linksP1.pages as Record<string, PageLinks>;
const contextual = linksP1.contextual as Record<string, string>;
const posts = linksP1.posts as Record<string, string>;

export const hasRelatedLinksP1 = (slug: string) => Boolean(pages[slug]);

const LinkList = ({ items }: { items: LinkItem[] }) => (
  <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2 text-sm">
    {items.map((l) => (
      <li key={l.href}>
        <Link to={l.href} className="text-primary hover:underline">
          {l.label}
        </Link>
      </li>
    ))}
  </ul>
);

/** Seção discreta "Guias e conteúdos relacionados" + "Páginas relacionadas". */
export const RelatedLinksP1 = ({ slug, className = "" }: { slug: string; className?: string }) => {
  const data = pages[slug];
  if (!data) return null;
  return (
    <section className={`container max-w-5xl px-4 ${className}`} aria-labelledby="guias-p1-heading">
      <div className="border-t border-border/50 pt-8">
        <h2 id="guias-p1-heading" className="font-display text-xl font-bold mb-4">
          Guias e conteúdos relacionados
        </h2>
        <LinkList items={data.guides} />
        <h3 className="font-display text-base font-semibold mt-8 mb-3">Páginas relacionadas</h3>
        <LinkList items={data.pages} />
      </div>
    </section>
  );
};

/** Parágrafo contextual com links (home, /business-manager, /bm-ilimitada). */
export const ContextualP1 = ({ id, className = "" }: { id: string; className?: string }) => {
  const text = contextual[id];
  if (!text) return null;
  return (
    <div className={`container max-w-3xl px-4 ${className}`}>
      <p className="text-muted-foreground leading-relaxed">{renderInline(text)}</p>
    </div>
  );
};

/** Parágrafo final de um artigo do blog listado em linksP1.posts. */
export const PostLinkP1 = ({ slug }: { slug: string }) => {
  const text = posts[slug];
  if (!text) return null;
  return <p className="text-muted-foreground leading-relaxed my-4">{renderInline(text)}</p>;
};
