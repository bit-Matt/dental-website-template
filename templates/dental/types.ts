import type { TemplateSlug } from "@/lib/config";

export interface ClinicProfile {
  practiceName: string;
  practiceTagline: string;
  practicePhone: string;
  practiceAddress: string;
  practiceCity: string;
  practiceState: string;
  doctorName: string;
  doctorSpecialty: string;
  financingOptions: string;
  proceduresOffered: string;
}

export interface CtaConfig {
  id: string;
  label: string;
  href: string;
  eventName: "cta_click" | "booking_intent" | "form_start";
}

export interface OfferHighlight {
  title: string;
  description: string;
}

export interface DentalTemplateDefinition {
  slug: TemplateSlug;
  pageTitle: string;
  pageDescription: string;
  heroTitle: string;
  heroSubtitle: string;
  ctas: CtaConfig[];
  highlights: OfferHighlight[];
  trustPoints: string[];
  clinicProfile: ClinicProfile;
}
