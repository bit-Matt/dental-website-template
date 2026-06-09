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
          {template.clinicProfile.categories && template.clinicProfile.categories.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {template.clinicProfile.categories.slice(0, 5).map((category) => (
                <span
                  key={category}
                  className="inline-flex items-center rounded-full bg-sky-100/70 px-2.5 py-0.5 text-xs font-semibold text-sky-800"
                >
                  {category}
                </span>
              ))}
            </div>
          )}
          <h1 className="gradient-heading mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
            {template.heroTitle}
          </h1>
          <p className="mt-5 max-w-xl text-lg text-zinc-700">{template.heroSubtitle}</p>
          {template.clinicProfile.practiceDescription && (
            <p className="mt-4 max-w-xl text-sm text-zinc-600 leading-relaxed italic border-l-2 border-sky-200 pl-3">
              &ldquo;{template.clinicProfile.practiceDescription}&rdquo;
            </p>
          )}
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
        <div className="rounded-3xl border border-sky-100 bg-white p-8 shadow-md transition-all duration-300 hover:shadow-lg">
          <div className="overflow-hidden rounded-2xl border border-sky-100 bg-sky-50">
            <Image
              src={template.heroImageSrc}
              alt="Dental clinic hero placeholder image"
              width={1200}
              height={900}
              className="h-52 w-full object-cover transition-transform duration-500 hover:scale-105"
              priority
            />
          </div>
          <h2 className="mt-6 text-xl font-bold text-zinc-900">Why patients choose us</h2>
          <ul className="mt-4 space-y-3 text-zinc-700">
            {template.trustPoints.map((point) => (
              <li key={point} className="flex items-start">
                <svg className="mr-2.5 mt-1 h-5 w-5 shrink-0 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-sm font-medium">{point}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex items-center justify-between border-t border-zinc-100 pt-4">
            <p className="text-sm font-semibold text-sky-800">
              {template.clinicProfile.doctorName}
            </p>
            <span className="inline-flex items-center rounded-full bg-sky-50 px-2.5 py-0.5 text-xs font-semibold text-sky-700">
              {template.clinicProfile.doctorSpecialty}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
