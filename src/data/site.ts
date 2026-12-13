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
  phone: "+94 70 1551 878",
  email: "hellonalvora@gmail.com",
  address: "Online Counseling & Telehealth\nConfidential Video Consultations",
  openingHours: [
    { label: "Mon – Fri", value: "8:00 – 19:30" },
    { label: "Sat", value: "8:00 – 17:30" },
    { label: "Sun", value: "Closed" },
  ],
  socials: [] as { label: string; href: string; name: string }[],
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
      question: "How are counseling sessions conducted?",
      answer:
        "All Nalvora sessions are currently conducted online via secure, confidential video consultations, allowing you to connect with our counselors from the comfort and privacy of your home.",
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
