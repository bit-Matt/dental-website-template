import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ClinicDetailsSection } from "@/components/sections/clinic-details-section";
import { ContactFormSection } from "@/components/sections/contact-form-section";
import { FaqsSection } from "@/components/sections/faqs-section";
import { HeroSection } from "@/components/sections/hero-section";
import { OfferHighlightsSection } from "@/components/sections/offer-highlights-section";
import { ProductsSection } from "@/components/sections/products-section";
import { ReviewsSection } from "@/components/sections/reviews-section";
import { ServicesSection } from "@/components/sections/services-section";
import { LandingNavbar } from "@/components/ui/landing-navbar";
import { MobileStickyCta } from "@/components/ui/mobile-sticky-cta";
import { TEMPLATE_SLUGS, type TemplateSlug } from "@/lib/config";
import { getDentalTemplateBySlug } from "@/templates/dental";

interface ClinicPageProps {
  params: Promise<{
    clinicSlug: string;
    templateSlug: string;
  }>;
}

function toTemplateSlug(slug: string): TemplateSlug | null {
  return TEMPLATE_SLUGS.includes(slug as TemplateSlug) ? (slug as TemplateSlug) : null;
}

export async function generateStaticParams() {
  return [
    { clinicSlug: "beyondsmile-dental", templateSlug: "new-patient-offer" },
  ];
}

export async function generateMetadata({ params }: ClinicPageProps): Promise<Metadata> {
  const { clinicSlug } = await params;
  const resolvedSlug = toTemplateSlug(clinicSlug);

  if (!resolvedSlug) {
    return {
      title: "Clinic Not Found",
      description: "The requested clinic is not available.",
    };
  }

  const template = getDentalTemplateBySlug(resolvedSlug);
  return {
    title: template.pageTitle,
    description: template.pageDescription,
  };
}

export default async function ClinicTemplatePage({ params }: ClinicPageProps) {
  const { clinicSlug } = await params;
  const resolvedSlug = toTemplateSlug(clinicSlug);

  if (!resolvedSlug) {
    notFound();
  }

  const template = getDentalTemplateBySlug(resolvedSlug);

  return (
    <main className="flex min-h-screen w-full flex-col bg-white text-zinc-900">
      <LandingNavbar
        templateSlug={template.slug}
        practiceName={template.clinicProfile.practiceName}
        bookingCtaLabel={template.bookingCtaLabel}
      />
      <HeroSection template={template} />
      <ServicesSection template={template} />
      <ProductsSection template={template} />
      <ReviewsSection template={template} />
      <FaqsSection template={template} />
      <OfferHighlightsSection template={template} />
      <ClinicDetailsSection template={template} />
      <ContactFormSection template={template} />
      <MobileStickyCta templateSlug={template.slug} label={template.bookingCtaLabel} />
    </main>
  );
}
