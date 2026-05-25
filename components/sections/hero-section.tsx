import Image from "next/image";

import { TrackedCta } from "@/components/ui/tracked-cta";
import type { DentalTemplateDefinition } from "@/templates/dental/types";

interface HeroSectionProps {
  template: DentalTemplateDefinition;
}

export function HeroSection({ template }: HeroSectionProps) {
  const [primaryCta, secondaryCta] = template.ctas;

  return (
    <section id="top" className="w-full bg-gradient-to-b from-sky-50 to-white py-16 md:py-20">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 md:grid-cols-2 md:px-10">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-sky-700">
            {template.clinicProfile.practiceName}
          </p>
          <h1 className="gradient-heading mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
            {template.heroTitle}
          </h1>
          <p className="mt-5 max-w-xl text-lg text-zinc-700">{template.heroSubtitle}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <TrackedCta
              ctaId="hero-booking-cta"
              label={primaryCta.label}
              href={primaryCta.href}
              templateSlug={template.slug}
              eventName={primaryCta.eventName}
              eventSource={primaryCta.id}
            />
            <TrackedCta
              label={secondaryCta.label}
              href={secondaryCta.href}
              templateSlug={template.slug}
              eventName={secondaryCta.eventName}
              eventSource={secondaryCta.id}
              variant="secondary"
            />
          </div>
        </div>
        <div className="rounded-3xl border border-sky-100 bg-white p-8 shadow-sm">
          <div className="overflow-hidden rounded-2xl border border-sky-100">
            <Image
              src={template.heroImageSrc}
              alt="Dental clinic hero placeholder image"
              width={1200}
              height={900}
              className="h-52 w-full object-cover"
              priority
            />
          </div>
          <h2 className="mt-5 text-xl font-semibold">Why patients choose us</h2>
          <ul className="mt-5 space-y-3 text-zinc-700">
            {template.trustPoints.map((point) => (
              <li key={point}>• {point}</li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-zinc-500">
            {template.clinicProfile.doctorName} - {template.clinicProfile.doctorSpecialty}
          </p>
        </div>
      </div>
    </section>
  );
}
