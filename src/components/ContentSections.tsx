import { Check } from "lucide-react";
import { renderInline, SectionTable, type ContentSection } from "@/components/CommercialLanding";

/** Seções de conteúdo (H2 + parágrafos + lista) vindas dos JSONs lidos também pelo prerender. */
const ContentSections = ({
  sections,
  className = "",
  updatedLabel,
}: {
  sections: ContentSection[];
  className?: string;
  /** Selo discreto de atualização exibido no topo do guia. */
  updatedLabel?: string;
}) => (
  <section className={`section-padding ${className}`}>
    <div className="container max-w-3xl space-y-12">
      {updatedLabel && <p className="text-xs text-muted-foreground -mb-6">{updatedLabel}</p>}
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
    </div>
  </section>
);

export default ContentSections;
