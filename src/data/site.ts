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
  trustHighlights: [
    "100% Confidential Sessions",
    "15+ Years of Experience",
    "Evidence-Based Counseling",
    "Online Telehealth Worldwide",
    "Compassionate & Non-Judgmental Care",
    "Individual, Couple & Family Support",
    "Flexible Scheduling",
    "A New Beginning For Change",
  ],
  pricingPlans: [
    {
      name: "INDIVIDUAL THERAPY",
      price: "Rs. 3,000",
      usdEquivalent: "$10 USD",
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
      price: "Rs. 5,000",
      usdEquivalent: "$17 USD",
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
      price: "Rs. 10,000",
      usdEquivalent: "$33 USD",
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
      question: "How do I book my first counseling session & how long does confirmation take?",
      answer:
        "You can request a session anytime through our Book an Appointment or Contact page, or call/message us on +94 70 1551 878. Our care coordinator confirms your preferred date and time within 24 hours during operating hours (Mon–Fri 8:00–19:30, Sat 8:00–17:30).",
    },
    {
      question: "How are Nalvora counseling sessions conducted?",
      answer:
        "All Nalvora sessions are currently conducted 100% online via secure, confidential video consultations. This allows clients across Sri Lanka and Sri Lankans living abroad to connect with an experienced counselor from the comfort and privacy of home.",
    },
    {
      question: "What are the session fees and accepted payment methods?",
      answer:
        "Individual therapy is Rs. 3,000 (≈ $10 USD), Family therapy is Rs. 5,000 (≈ $17 USD), and Group therapy is Rs. 10,000 (≈ $33 USD) per session. Payment instructions (Sri Lankan bank transfer or online transfer for international clients) are shared upon booking confirmation.",
    },
    {
      question: "What is your cancellation and rescheduling policy?",
      answer:
        "We kindly request at least 24 hours' advance notice if you need to reschedule or cancel an appointment. Sessions cancelled with 24+ hours' notice can be rescheduled at no extra charge; late cancellations or missed sessions without prior notice may remain chargeable.",
    },
    {
      question: "How confidential are my sessions and personal details?",
      answer:
        "Everything you share with your counselor is treated with strict professional confidentiality. Records are never shared with third parties, except in rare legal or safety circumstances involving imminent risk of harm to yourself or others.",
    },
    {
      question: "What happens during the initial consultation?",
      answer:
        "Your first 50-minute session focuses on listening to your concerns in a warm, non-judgmental space, understanding your goals, and collaboratively outlining a personalized counseling plan at your pace.",
    },
    {
      question: "What should I do in a mental health emergency or crisis?",
      answer:
        "Nalvora provides scheduled online counseling and is not a 24/7 emergency service. If you or someone you know is in immediate danger or distress in Sri Lanka, please call 1926 (National Mental Health Helpline – NIMH), 1333 (CCCline Emotional Support), 1990 (Suwa Seriya Ambulance), or 119 (Police Emergency) immediately.",
    },
  ],
};
