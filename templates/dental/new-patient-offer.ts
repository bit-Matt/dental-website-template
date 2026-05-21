import type { DentalTemplateDefinition } from "@/templates/dental/types";

export const newPatientOfferTemplate: DentalTemplateDefinition = {
  slug: "new-patient-offer",
  pageTitle: "New Patient Offer | Modern Dental Care",
  pageDescription:
    "Book your first visit with transparent pricing, modern imaging, and a patient-first dental team.",
  heroTitle: "Book Your New Patient Visit With Confidence",
  heroSubtitle:
    "Get a complete exam, digital imaging, and a personalized care plan from a team focused on comfort and clarity.",
  ctas: [
    {
      id: "hero-book-now",
      label: "Book My New Patient Visit",
      href: "#lead-form",
      eventName: "booking_intent",
    },
    {
      id: "hero-call-practice",
      label: "Call The Clinic",
      href: "tel:{{custom_values.practice_phone}}",
      eventName: "cta_click",
    },
  ],
  highlights: [
    {
      title: "Transparent First-Visit Pricing",
      description:
        "No surprises. Your first visit includes a clear step-by-step overview of recommendations and expected costs.",
    },
    {
      title: "Comfort-First Experience",
      description:
        "We design each appointment around anxiety reduction, communication, and minimally invasive workflows.",
    },
    {
      title: "Fast Scheduling",
      description:
        "Our team helps you move from inquiry to confirmed appointment quickly through SMS, email, or phone.",
    },
  ],
  trustPoints: [
    "Same-week consultations available",
    "Modern digital imaging and diagnosis",
    "Flexible financing options for treatment plans",
    "Personalized post-visit follow-up workflow",
  ],
  clinicProfile: {
    practiceName: "{{custom_values.practice_name}}",
    practiceTagline: "{{custom_values.practice_tagline}}",
    practicePhone: "{{custom_values.practice_phone}}",
    practiceAddress: "{{custom_values.practice_address}}",
    practiceCity: "{{custom_values.practice_city}}",
    practiceState: "{{custom_values.practice_state}}",
    doctorName: "{{custom_values.doctor_name}}",
    doctorSpecialty: "{{custom_values.doctor_specialty}}",
    financingOptions: "{{custom_values.financing_options}}",
    proceduresOffered: "{{custom_values.procedures_offered}}",
  },
};
