import Image from "next/image";

import { SectionShell } from "@/components/ui/section-shell";
import type { DentalTemplateDefinition } from "@/templates/dental/types";

interface ProductsSectionProps {
  template: DentalTemplateDefinition;
}

export function ProductsSection({ template }: ProductsSectionProps) {
  return (
    <SectionShell id="products" title="Products" subtitle="High-demand treatment pathways patients ask about most.">
      <div className="grid gap-6 md:grid-cols-3">
        {template.products.map((product, index) => (
          <article key={product.name} className="grid-card rounded-2xl border border-zinc-200 p-5">
            <div className="overflow-hidden rounded-xl">
              <Image
                src={product.imageSrc}
                alt={`${product.name} image`}
                width={900}
                height={650}
                className="h-44 w-full object-cover"
                priority={index === 0}
              />
            </div>
            <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-zinc-500">{product.priceFrom}</p>
            <h3 className="mt-1 text-lg font-semibold">{product.name}</h3>
            <p className="mt-2 text-sm leading-6 text-zinc-600">{product.summary}</p>
          </article>
        ))}
      </div>
    </SectionShell>
  );
}
