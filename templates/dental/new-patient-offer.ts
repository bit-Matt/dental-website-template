import type { DentalTemplateDefinition } from "@/templates/dental/types";

export const newPatientOfferTemplate: DentalTemplateDefinition = {
  slug: "new-patient-offer",
  pageTitle: "New Patient Offer | Modern Dental Care",
  pageDescription:
    "Book your first visit with transparent pricing, modern imaging, and a patient-first dental team.",
  heroTitle: "Book Your New Patient Visit With Confidence",
  heroSubtitle:
    "Get a complete exam, digital imaging, and a personalized care plan from a team focused on comfort and clarity.",
  heroImageSrc: "/images/hero-clinic.svg",
  bookingCtaLabel: "Book My New Patient Visit",
  ctas: [
    {
      id: "hero-book-now",
      label: "Book My New Patient Visit",
      href: "#booking",
      eventName: "booking_intent",
    },
    {
      id: "hero-call-practice",
      label: "Call The Clinic",
      href: "tel:+639999999999",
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
  services: [
    {
      title: "Preventive Care",
      description:
        "Routine exams, digital X-rays, and deep-cleaning programs designed to keep small issues from turning into expensive treatment.",
      imageSrc: "/images/service-preventive.svg",
      category: "preventive",
    },
    {
      title: "Cosmetic Dentistry",
      description:
        "Smile-forward treatments including whitening, bonding, and aesthetic planning that preserves function while improving confidence.",
      imageSrc: "/images/service-cosmetic.svg",
      category: "cosmetic",
    },
    {
      title: "Restorative Dentistry",
      description:
        "Crowns, implants, and bite rehabilitation plans using modern imaging and guided workflows for predictable outcomes.",
      imageSrc: "/images/service-restorative.svg",
      category: "restorative",
    },
  ],
  products: [
    {
      name: "Professional Whitening",
      summary: "In-clinic and take-home protocols with shade tracking and sensitivity-safe progression.",
      imageSrc: "/images/product-whitening.svg",
      priceFrom: "From $249",
    },
    {
      name: "Clear Aligner Pathway",
      summary: "A staged smile-correction plan with digital scans, remote check-ins, and chairside refinement.",
      imageSrc: "/images/product-aligners.svg",
      priceFrom: "From $89/mo",
    },
    {
      name: "Implant Consult Package",
      summary: "3D planning, financing overview, and phased treatment mapping for long-term tooth replacement.",
      imageSrc: "/images/product-implants.svg",
      priceFrom: "From $129 consult",
    },
  ],
  reviews: [
    {
      name: "Andrea M.",
      result: "Whitening and cleaning in one week",
      quote:
        "The team explained everything clearly and helped me book around my work schedule. The experience felt premium from start to finish.",
      imageSrc: "/images/review-ava-one.svg",
    },
    {
      name: "Kevin R.",
      result: "Pain-free emergency restoration",
      quote:
        "I came in with severe pain and left with a full plan, transparent pricing, and same-week follow-up. Communication was excellent.",
      imageSrc: "/images/review-ava-two.svg",
    },
    {
      name: "Sofia L.",
      result: "Aligner treatment started in 10 days",
      quote:
        "The consult was fast, organized, and reassuring. Every step felt intentional, and the booking process was simple on mobile.",
      imageSrc: "/images/review-ava-three.svg",
    },
  ],
  faqs: [
    {
      question: "What is included in the new patient visit?",
      answer:
        "Your first visit includes a clinical exam, digital imaging, and a treatment roadmap with transparent fee discussion before any major procedures.",
    },
    {
      question: "Do you offer financing for treatment plans?",
      answer:
        "Yes. Financing options are reviewed during your consult so you can compare phased treatment and monthly budget scenarios.",
    },
    {
      question: "How quickly can I schedule an appointment?",
      answer:
        "Most new patient consults are available within the same week, and urgent issues are prioritized when capacity allows.",
    },
    {
      question: "Can I book online and still call if I have questions?",
      answer:
        "Absolutely. You can use the booking form for speed, then our team can confirm details by call, SMS, or email based on your preference.",
    },
  ],
  trustPoints: [
    "Same-week consultations available",
    "Modern digital imaging and diagnosis",
    "Flexible financing options for treatment plans",
    "Personalized post-visit follow-up workflow",
  ],
  clinicProfile: {
    practiceName: "Luna General Dentistry",
    practiceTagline: "Smile like the Moon",
    practicePhone: "+63 999 999 9999",
    practiceAddress: "Mandurriao",
    practiceCity: "Iloilo city",
    practiceState: "Iloilo",
    doctorName: "Luna Cruz",
    doctorSpecialty: "General Dentistry",
    financingOptions: "Dental Finance & Insurance",
    proceduresOffered: "Cosmetic & Repair Surgery",
  },
};
