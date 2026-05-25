import Image from "next/image";

import { SectionShell } from "@/components/ui/section-shell";
import type { DentalTemplateDefinition } from "@/templates/dental/types";

interface ServicesSectionProps {
  template: DentalTemplateDefinition;
}

const categoryClassMap = {
  preventive: "category-card category-1",
  cosmetic: "category-card category-2",
  restorative: "category-card category-3",
} as const;

export function ServicesSection({ template }: ServicesSectionProps) {
  return (
    <SectionShell
      id="services"
      title="Services"
      subtitle="Comprehensive care designed around prevention, smile aesthetics, and long-term oral health."
      className="section-tinted"
    >
      <div className="grid gap-5 md:grid-cols-3">
        {template.services.map((service) => (
          <article key={service.title} className={categoryClassMap[service.category]}>
            <div className="relative overflow-hidden rounded-xl bg-white">
              <Image
                src={service.imageSrc}
                alt={`${service.title} illustration`}
                width={800}
                height={600}
                className="h-40 w-full object-cover"
              />
            </div>
            <h3 className="mt-4 text-lg font-semibold">{service.title}</h3>
            <p className="mt-2 text-sm text-zinc-700">{service.description}</p>
          </article>
        ))}
      </div>
    </SectionShell>
  );
}
