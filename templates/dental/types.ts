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
  practicePostcode?: string;
  practiceCountry?: string;
  practiceEmail?: string;
  practiceWebsite?: string;
  practiceDescription?: string;
  socialLinks?: SocialLinks;
  location?: GeoLocation;
  categories?: string[];
}

export interface SocialLinks {
  facebook?: string;
  instagram?: string;
  x?: string;
  linkedin?: string;
  youtube?: string;
}

export interface GeoLocation {
  lat: number;
  lng: number;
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

export interface ServiceItem {
  title: string;
  description: string;
  imageSrc: string;
  category: "preventive" | "cosmetic" | "restorative";
}

export interface ProductItem {
  name: string;
  summary: string;
  imageSrc: string;
  priceFrom: string;
}

export interface ReviewItem {
  name: string;
  result: string;
  quote: string;
  imageSrc: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface DentalTemplateDefinition {
  slug: TemplateSlug;
  clinicSlug?: string;
  pageTitle: string;
  pageDescription: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImageSrc: string;
  bookingCtaLabel: string;
  ctas: CtaConfig[];
  highlights: OfferHighlight[];
  services: ServiceItem[];
  products: ProductItem[];
  reviews: ReviewItem[];
  faqs: FaqItem[];
  trustPoints: string[];
  clinicProfile: ClinicProfile;
}
