import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import oferta from "@/data/ofertaComercial.json";
import { WHATSAPP_URL } from "@/lib/whatsapp";

/** Slugs das páginas comerciais que exibem a faixa de preço. */
export const ofertaSlugs: string[] = oferta.slugs;

/** Faixa de preço e passos da entrega; mesmo JSON lido por scripts/prerender.mjs. */
const OfertaComercial = ({ className = "" }: { className?: string }) => (
  <section className={`container max-w-3xl px-4 ${className}`} aria-labelledby="oferta-heading">
    <div className="rounded-lg border border-primary/30 bg-primary/5 p-6 md:p-8">
      <h2 id="oferta-heading" className="font-display text-2xl md:text-3xl font-bold mb-3">
        {oferta.h2}
      </h2>
      <p className="text-muted-foreground leading-relaxed">{oferta.text}</p>
      <p className="font-semibold text-foreground mt-5 mb-2">{oferta.listTitle}</p>
      <ul className="space-y-2">
        {oferta.bullets.map((b) => (
          <li key={b} className="flex items-start gap-2 text-sm text-foreground/90">
            <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
            <span>{b}</span>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap items-center gap-4 mt-6">
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-gradient-primary text-primary-foreground font-bold px-6 py-3 rounded-lg transition-all hover:scale-105"
        >
          {oferta.whatsappLabel}
          <ArrowRight className="w-4 h-4" />
        </a>
        <Link to={oferta.link.href} className="text-sm text-primary hover:underline">
          {oferta.link.label}
        </Link>
      </div>
    </div>
  </section>
);

export default OfertaComercial;
