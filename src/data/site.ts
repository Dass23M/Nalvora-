export const siteConfig = {
  name: "Nalvora",
  tagline: "A New Beginning For Change",
  description:
    "Nalvora — A New Beginning For Change. Compassionate counseling and mental health care for individuals, couples, families, and children. Evidence-based therapy for anxiety, depression, stress, and emotional well-being.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "https://nalvora.vercel.app"),
  phone: "+1 202 555 0147",
  email: "hello@yourbrand.com",
  address: "4th Floor, Plot No.22,145\nMurphy Canyon Rd. Las Vegas",
  openingHours: [
    { label: "Mon – Fri", value: "8:00 – 19:30" },
    { label: "Sat", value: "8:00 – 17:30" },
    { label: "Sun", value: "Closed" },
  ],
  socials: [
    { label: "FB", href: "https://facebook.com", name: "Facebook" },
    { label: "YT", href: "https://youtube.com", name: "YouTube" },
    { label: "IN", href: "https://linkedin.com", name: "LinkedIn" },
  ],
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Case Studies", href: "/case-studies" },
    { label: "Services", href: "/service" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  footerSecondaryLinks: [
    { label: "Team", href: "/team" },
    { label: "Blog", href: "/blog" },
    { label: "Reviews", href: "/review" },
    { label: "Book an Appointment", href: "/book-an-appointment" },
  ],
  clientLogos: [
    "/images/client-card-emwo442eo.svg",
    "/images/client-card-emwo442eo-2.svg",
    "/images/client-card-emwo442eo-3.svg",
    "/images/client-card-emwo442eo-4.svg",
    "/images/client-card-emwo442eo-5.svg",
    "/images/client-card-emwo442eo-6.svg",
    "/images/client-card-emwo442eo-7.svg",
    "/images/client-card-emwo442eo-8.svg",
    "/images/client-card-emwo442eo-9.svg",
    "/images/client-card-emwo442eo-10.svg",
  ],
  pricingPlans: [
    {
      name: "INDIVIDUAL THERAPY",
      price: "$10.99",
      period: "/session",
      features: [
        "50-minutes session",
        "Personalized treatment",
        "Flexible scheduling",
        "Access to therapy resources",
        "Community support",
      ],
    },
    {
      name: "FAMILY THERAPY",
      price: "$29.99",
      period: "/session",
      features: [
        "60-minutes session",
        "Collaborative goal-setting",
        "Develop coping skills",
        "Regular progress monitoring",
      ],
    },
    {
      name: "GROUP THERAPY",
      price: "$49.99",
      period: "/session",
      features: [
        "Discounts on additional services",
        "Identifying goals",
        "Priority scheduling",
        "Treatment strategies",
      ],
    },
  ],
  faqs: [
    {
      question: "How do I book my first therapy session?",
      answer:
        "You can schedule an appointment directly through our Book an Appointment page or submit a message on our Contact page. Our care coordinator will confirm your slot within 24 hours.",
    },
    {
      question: "Are online and in-person sessions both available?",
      answer:
        "Yes, we offer both confidential in-person sessions at our Las Vegas clinic and secure video telehealth consultations for your convenience.",
    },
    {
      question: "What happens during the initial consultation?",
      answer:
        "Your therapist will listen to your goals, discuss your background in a warm, non-judgmental space, and work with you to create a personalized care plan.",
    },
    {
      question: "How confidential are my therapy sessions?",
      answer:
        "All consultations and client records are strictly confidential and protected under professional healthcare privacy standards.",
    },
  ],
};
