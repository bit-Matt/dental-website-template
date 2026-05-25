import Image from "next/image";

import { SectionShell } from "@/components/ui/section-shell";
import type { DentalTemplateDefinition } from "@/templates/dental/types";

interface ReviewsSectionProps {
  template: DentalTemplateDefinition;
}

export function ReviewsSection({ template }: ReviewsSectionProps) {
  return (
    <SectionShell
      id="reviews"
      title="Reviews"
      subtitle="Social proof from patients who booked through the same flow you're using now."
      className="section-tinted"
    >
      <div className="grid gap-5 md:grid-cols-3">
        {template.reviews.map((review) => (
          <article key={review.name} className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
            <Image
              src={review.imageSrc}
              alt={`${review.name} avatar`}
              width={320}
              height={320}
              className="h-16 w-16 rounded-full object-cover"
            />
            <p className="mt-4 text-sm text-amber-500">★★★★★</p>
            <p className="mt-3 text-sm leading-6 text-zinc-700">&ldquo;{review.quote}&rdquo;</p>
            <p className="mt-4 text-sm font-semibold text-zinc-900">{review.name}</p>
            <p className="text-xs text-zinc-500">{review.result}</p>
          </article>
        ))}
      </div>
    </SectionShell>
  );
}
