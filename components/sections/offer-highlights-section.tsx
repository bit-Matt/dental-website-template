import { SectionShell } from "@/components/ui/section-shell";
import type { DentalTemplateDefinition } from "@/templates/dental/types";

interface OfferHighlightsSectionProps {
  template: DentalTemplateDefinition;
}

export function OfferHighlightsSection({ template }: OfferHighlightsSectionProps) {
  return (
    <SectionShell title="New patient offer highlights" subtitle="Built for conversion without sacrificing trust.">
      <div className="grid gap-4 md:grid-cols-3">
        {template.highlights.map((highlight) => (
          <article key={highlight.title} className="rounded-2xl border border-zinc-200 bg-white p-6">
            <h3 className="text-lg font-semibold">{highlight.title}</h3>
            <p className="mt-3 text-zinc-600">{highlight.description}</p>
          </article>
        ))}
      </div>
    </SectionShell>
  );
}
