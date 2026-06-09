import type { DentalTemplateDefinition } from "@/templates/dental/types";

export const beyondsmileDentalTemplate: DentalTemplateDefinition = {
  slug: "beyondsmile-dental",
  clinicSlug: "beyondsmile-dental",
  pageTitle: "BeyondSmile Dental Clinic | Dental Specialists Manila",
  pageDescription:
    "Book your visit at BeyondSmile Dental Clinic on D Recto Ave, Manila. Premium cosmetic dentistry, braces, dental implants, root canal therapy, and emergency care.",
  heroTitle: "Restore Your Confidence with Manila's Trusted Dental Specialists",
  heroSubtitle:
    "BeyondSmile Dental Clinic offers world-class care in orthodontics, implants, veneers, and emergency dental surgery right on D Recto Avenue.",
  heroImageSrc: "/images/hero-clinic.svg",
  bookingCtaLabel: "Schedule My Consultation",
  ctas: [
    {
      id: "hero-book-now",
      label: "Schedule Consultation",
      href: "#booking",
      eventName: "booking_intent",
    },
    {
      id: "hero-call-practice",
      label: "Call 0945 655 5114",
      href: "tel:09456555114",
      eventName: "cta_click",
    },
  ],
  highlights: [
    {
      title: "Specialist-Led Dental Care",
      description:
        "From orthodontics to advanced root canal therapy, our certified specialists ensure your treatment is precise, gentle, and highly effective.",
    },
    {
      title: "Convenient D Recto Ave Location",
      description:
        "Easily accessible in Manila with on-site digital radiology for immediate diagnostic imaging and treatment planning.",
    },
    {
      title: "Same-Day Emergency Relief",
      description:
        "Suffering from severe tooth pain? We offer quick same-day emergency slots to resolve your discomfort immediately.",
    },
  ],
  services: [
    {
      title: "Cosmetic Dentistry & Veneers",
      description:
        "Transform your smile with premium porcelain veneers, composite bonding, and professional teeth whitening customized for your face shape.",
      imageSrc: "/images/service-cosmetic.svg",
      category: "cosmetic",
    },
    {
      title: "Advanced Orthodontic Braces",
      description:
        "Straighten your teeth and improve oral function using traditional metal braces, aesthetic ceramic braces, or clear aligner solutions.",
      imageSrc: "/images/service-preventive.svg", // Fallback template image
      category: "preventive",
    },
    {
      title: "Gentle Root Canal Therapy",
      description:
        "Save damaged or infected teeth from extraction with our advanced endodontic therapy designed around patient comfort.",
      imageSrc: "/images/service-restorative.svg",
      category: "restorative",
    },
    {
      title: "Urgent Emergency Care",
      description:
        "Immediate intervention for toothaches, dental trauma, swelling, and infections to relieve pain and protect your dental health.",
      imageSrc: "/images/service-preventive.svg",
      category: "preventive",
    },
  ],
  products: [
    {
      name: "Porcelain Veneers Consult",
      summary: "Bespoke aesthetic planning with digital shade mapping and 3D mockups for a natural-looking smile.",
      imageSrc: "/images/product-whitening.svg",
      priceFrom: "Premium Quality",
    },
    {
      name: "Orthodontic Braces Package",
      summary: "Flexible payment plans on traditional and ceramic braces, including periodic checkups and adjustments.",
      imageSrc: "/images/product-aligners.svg",
      priceFrom: "Installments Available",
    },
    {
      name: "Checkup & Deep Cleaning",
      summary: "Comprehensive examination, tartar removal, and low-radiation digital dental X-ray scan.",
      imageSrc: "/images/product-implants.svg",
      priceFrom: "From ₱1,500",
    },
  ],
  reviews: [
    {
      name: "Maria C.",
      result: "Porcelain Veneers and Teeth Whitening",
      quote:
        "BeyondSmile completely transformed my smile! The veneer treatment was quick and painless, and the doctors explained every step. The price was highly transparent too.",
      imageSrc: "/images/review-ava-one.svg",
    },
    {
      name: "Juan R.",
      result: "Orthodontic Braces & Cleanings",
      quote:
        "I've been getting my braces adjusted here for a year. The clinic on D Recto Ave is very clean, and the staff is friendly. They send SMS reminders before appointments.",
      imageSrc: "/images/review-ava-two.svg",
    },
    {
      name: "Sophia T.",
      result: "Emergency Root Canal Treatment",
      quote:
        "I had an agonizing toothache and they got me in the same afternoon. Dr. BeyondSmile's team handled the root canal with ease. I felt immediate relief.",
      imageSrc: "/images/review-ava-three.svg",
    },
  ],
  faqs: [
    {
      question: "What cosmetic dentistry services do you offer?",
      answer:
        "We offer high-quality porcelain veneers, composite bonding, aesthetic crowns, and teeth whitening treatments customized to elevate your confidence.",
    },
    {
      question: "Do you offer installment plans for braces?",
      answer:
        "Yes, we understand braces are an investment. We provide budget-friendly downpayment terms and monthly installment schedules for our orthodontic treatments.",
    },
    {
      question: "How safe are digital dental X-rays?",
      answer:
        "Extremely safe. Our digital radiology equipment emits up to 90% less radiation than traditional X-rays, providing instant results for accurate diagnoses.",
    },
    {
      question: "How do I book an emergency appointment?",
      answer:
        "For urgent toothaches, fractures, or dental trauma, call our hotline at 0945 655 5114 or fill out the booking form to request a priority same-day slot.",
    },
  ],
  trustPoints: [
    "Certified Orthodontic and Cosmetic Specialists",
    "State-of-the-Art Digital Radiology on Site",
    "Same-Day Urgent Dental Emergency Appointments",
    "Conveniently located on D Recto Avenue, Manila",
  ],
  clinicProfile: {
    practiceName: "BeyondSmile Dental Clinic",
    practiceTagline: "Modern dental care on D Recto Ave, Manila — implants, braces, veneers, and emergency services.",
    practicePhone: "0945 655 5114",
    practiceAddress: "D Recto Ave",
    practiceCity: "Manila",
    practiceState: "Metro Manila",
    practicePostcode: "1008",
    practiceCountry: "Philippines",
    practiceWebsite: "https://beyondsmile.ph/",
    practiceDescription: "One of the trusted dental clinics in Manila offers a wide range of services like implants, surgery, dental braces, veneers, and more.",
    socialLinks: {
      facebook: "https://www.facebook.com/beyondsmile20",
      instagram: "https://www.instagram.com/beyondsmiledentalclinicph",
    },
    location: {
      lat: 14.6012969,
      lng: 120.9896886,
    },
    categories: [
      "Dental clinic",
      "Cosmetic dentist",
      "Dental radiology",
      "Dentist",
      "Emergency dental service",
      "Endodontist",
      "Orthodontist",
    ],
    doctorName: "BeyondSmile Specialist Team",
    doctorSpecialty: "Multi-Specialty Clinic",
    financingOptions: "Flexible payment plans for braces & implants",
    proceduresOffered: "Implants, Orthodontics, Veneers, Root Canal, Oral Surgery",
  },
};
