export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  excerpt: string;
  thumbnail: string;
  thumbnailLg: string;
  contentImage?: string;
  metaTitle?: string | null;
  metaDescription?: string | null;
  focusKeyword?: string | null;
  quickAnswer?: string | null;
  paragraphs: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "how-to-manage-anxiety-and-overthinking-naturally",
    title: "How to Manage Anxiety and Overthinking Naturally: 7 Grounding Habits",
    category: "Anxiety & Stress",
    date: "December 16, 2026",
    readTime: "6 min read",
    author: "Dinesh Pathirana",
    excerpt:
      "Practical, evidence-based grounding techniques to quiet racing thoughts, calm your nervous system, and regain emotional steadiness.",
    metaTitle: "How to Manage Anxiety & Overthinking Naturally | 7 Tips",
    metaDescription:
      "Learn 7 practical, therapist-recommended ways to calm anxiety and stop overthinking naturally—from breathing resets to online counseling support.",
    focusKeyword: "how to manage anxiety naturally",
    quickAnswer:
      "You can manage anxiety and overthinking naturally by regulating your nervous system first: use slow exhales (4 seconds in, 6 seconds out), practice the 5-4-3-2-1 sensory grounding exercise, limit late-night screen scrolling, and schedule a confidential counseling session when worry disrupts daily sleep or focus.",
    thumbnail:
      "/cms/blog/tips-for-finding-calm-in-everyday-life-through-mindfulness/thumbnail.jpg",
    thumbnailLg:
      "/cms/blog/tips-for-finding-calm-in-everyday-life-through-mindfulness/thumbnail-lg.jpg",
    paragraphs: [
      "Overthinking often feels like your mind is trying to protect you by rehearsing every possible mistake. Yet instead of creating clarity, endless mental loops keep the body trapped in a low-grade fight-or-flight state—causing chest tightness, fatigue, irritability, and restless sleep.",
      "The fastest way to interrupt anxious rumination is to calm the body before debating your thoughts. Try prolonged exhalation breathing: inhale gently through your nose for 4 seconds, pause briefly, and exhale slowly for 6 seconds. Repeating this for two minutes signals your nervous system that you are safe.",
      "Another clinically effective habit is the 5-4-3-2-1 grounding check. Quietly name five things you can see, four you can physically touch, three you can hear, two you can smell, and one you can taste. Pulling attention into physical reality breaks the momentum of catastrophic 'what-if' thinking.",
      "Pay close attention to daily triggers such as skipping meals, excess caffeine on an empty stomach, and doom-scrolling news or social media right before bed. Setting a 15-minute 'worry window' earlier in the afternoon helps prevent unresolved thoughts from flooding your mind at midnight.",
      "If anxiety has been interfering with your work, studies, or relationships for more than two weeks, you do not have to carry it alone. Speaking with an experienced counselor in a private online session at Nalvora can help you identify root triggers and build a personalized calm-down plan.",
    ],
  },
  {
    slug: "online-counseling-sri-lanka-what-to-expect",
    title: "Online Counseling in Sri Lanka: What to Expect, Costs & Privacy",
    category: "Online Counseling",
    date: "December 14, 2026",
    readTime: "6 min read",
    author: "Dinesh Pathirana",
    excerpt:
      "A clear guide to how confidential online therapy works in Sri Lanka—session format, privacy standards, transparent LKR fees, and booking.",
    metaTitle: "Online Counseling in Sri Lanka: Guide, Costs & Privacy",
    metaDescription:
      "Everything to know about online counseling in Sri Lanka: how video sessions work, privacy safeguards, LKR 3,000 individual fees, and how to book.",
    focusKeyword: "online counseling Sri Lanka",
    quickAnswer:
      "Online counseling in Sri Lanka connects you with an experienced counselor via a private, secure video call from home. At Nalvora, individual 50-minute sessions are Rs. 3,000 (≈ $10 USD), family sessions are Rs. 5,000, and group sessions are Rs. 10,000—with strict confidentiality and booking confirmation within 24 hours.",
    thumbnail:
      "/cms/blog/practices-for-nurturing-your-mind-body-and-spirit/thumbnail.jpg",
    thumbnailLg:
      "/cms/blog/practices-for-nurturing-your-mind-body-and-spirit/thumbnail-lg.jpg",
    contentImage:
      "/cms/blog/practices-for-nurturing-your-mind-body-and-spirit/content.jpg",
    paragraphs: [
      "More people across Sri Lanka—and Sri Lankans living overseas—are choosing online counseling over traditional clinic visits. Traffic, busy work or university schedules, and concerns about privacy often stop people from seeking timely mental health support. Secure video consultations remove those barriers completely.",
      "Your first 50-minute online session is designed to feel calm and unhurried. You do not need to prepare a perfect script. Your counselor will listen without judgment, ask gentle questions to understand what has been weighing on you, and collaborate with you on realistic goals tailored to your pace.",
      "Privacy is the foundation of ethical counseling. At Nalvora, all client details and session conversations remain strictly confidential in line with professional care standards and Sri Lanka's Personal Data Protection Act principles. Sessions are never recorded without written consent, and you can join from any quiet room using headphones.",
      "Transparent pricing helps you plan your care with peace of mind. Individual counseling sessions are Rs. 3,000 (≈ $10 USD for international clients), Family therapy is Rs. 5,000 (≈ $17 USD), and Group therapy is Rs. 10,000 (≈ $33 USD). Bank transfer details are provided once your appointment slot is confirmed.",
      "Taking the first step is often the hardest part, yet most clients feel noticeably lighter simply knowing they have a safe, dedicated space each week. You can request a confidential slot anytime through Nalvora's Book an Appointment page or by contacting +94 70 1551 878.",
    ],
  },
  {
    slug: "how-to-recover-from-work-burnout-and-chronic-stress",
    title: "Work Burnout & Chronic Stress: Warning Signs and Real Recovery Steps",
    category: "Workplace Wellness",
    date: "December 10, 2026",
    readTime: "6 min read",
    author: "Dinesh Pathirana",
    excerpt:
      "Exhausted even after sleeping? Recognize the early emotional and physical signs of burnout and rebuild sustainable daily energy.",
    metaTitle: "Work Burnout Recovery: Signs & Stress Relief Steps",
    metaDescription:
      "Spot the early warning signs of workplace burnout and chronic stress. Discover realistic boundaries, rest habits, and counseling strategies to recover.",
    focusKeyword: "work burnout recovery tips",
    quickAnswer:
      "Burnout is chronic workplace or caregiving stress marked by emotional exhaustion, cynicism, and reduced focus. Recovery starts by separating self-worth from constant productivity, setting firm after-hours boundaries, prioritizing restorative sleep, and addressing underlying pressure through structured counseling.",
    thumbnail:
      "/cms/blog/tips-and-strategies-for-boosting-productivity/thumbnail.jpg",
    thumbnailLg:
      "/cms/blog/tips-and-strategies-for-boosting-productivity/thumbnail-lg.jpg",
    contentImage:
      "/cms/blog/tips-and-strategies-for-boosting-productivity/content.jpg",
    paragraphs: [
      "Burnout is not simply feeling tired after a demanding week. It is a state of prolonged physical, mental, and emotional depletion caused by carrying too much pressure for too long without adequate recovery. Remote work, financial stress, and always-on messaging apps have made burnout more common than ever.",
      "Common warning signs include waking up exhausted before the workday begins, growing irritable over minor requests, struggling to concentrate on simple decisions, feeling detached from achievements, and experiencing frequent headaches, stomach tension, or disrupted sleep.",
      "True recovery requires more than taking a single weekend off. Start with micro-boundaries: mute work notifications outside agreed hours, protect a genuine 20-minute screen-free lunch break, and focus on two or three essential priorities each day instead of an endless to-do list.",
      "Equally important is reconnecting with activities that restore you without needing to be 'productive'—a quiet evening walk, unhurried time with family, music, or creative hobbies. Recovery is gradual, and small daily habits compound over weeks.",
      "When exhaustion leaves you feeling numb, trapped, or unsure how to slow down, guided counseling can help you unpack perfectionism, renegotiate healthy boundaries, and regain balance without sacrificing your career goals.",
    ],
  },
  {
    slug: "student-exam-stress-and-youth-mental-health-guide",
    title: "Student Exam Stress & Youth Mental Health: A Practical Support Guide",
    category: "Student Counseling",
    date: "December 04, 2026",
    readTime: "5 min read",
    author: "Dinesh Pathirana",
    excerpt:
      "How O/L, A/L, and university students can manage exam pressure, parental expectations, and digital overwhelm with confidence.",
    metaTitle: "Student Exam Stress & Youth Counseling Guide | Nalvora",
    metaDescription:
      "Practical advice for students and parents navigating O/L, A/L, and university exam stress, fear of failure, and youth mental health challenges.",
    focusKeyword: "student counseling exam stress Sri Lanka",
    quickAnswer:
      "Students can reduce exam stress by replacing marathon cramming with 45-minute focused study blocks, protecting 7–8 hours of sleep, limiting social media comparison, and talking openly with a supportive adult or student counselor before overwhelm turns into panic or burnout.",
    thumbnail:
      "/cms/blog/techniques-for-cultivating-creativity-and-innovation/thumbnail.jpg",
    thumbnailLg:
      "/cms/blog/techniques-for-cultivating-creativity-and-innovation/thumbnail-lg.jpg",
    paragraphs: [
      "Academic pressure—especially around O/L, A/L, and university examinations in Sri Lanka—places intense emotional strain on young people. Combined with constant comparison on social media and high family expectations, many students quietly struggle with self-doubt, panic, and sleepless nights.",
      "A healthy mind learns far better than an exhausted one. Studying in structured 45-minute blocks followed by a 10-minute movement or water break dramatically improves memory retention compared to exhausting late-night cramming sessions.",
      "Parents and caregivers play a powerful role during exam seasons. Replacing critical reminders with calm encouragement—reminding young people that their worth is far greater than a single grade—builds the emotional safety students need to perform at their best.",
      "Watch for warning signs that a student may need extra support: sudden withdrawal from friends, constant irritability, physical complaints before classes, loss of appetite, or expressing hopelessness about the future.",
      "With over 15 years of nursing and student counseling experience, Dinesh Pathirana offers a warm, confidential space at Nalvora where students and young adults can build exam resilience, confidence, and healthy coping habits.",
    ],
  },
  {
    slug: "healthy-communication-skills-for-couples-and-marriages",
    title: "Healthy Communication for Couples: How to Turn Conflict Into Connection",
    category: "Relationships",
    date: "November 26, 2026",
    readTime: "6 min read",
    author: "Dr. Samuel Bishop",
    excerpt:
      "Evidence-based habits from couple therapy that help partners stop defensive cycles, listen deeply, and rebuild emotional trust.",
    metaTitle: "Healthy Communication Skills for Couples | Therapy Guide",
    metaDescription:
      "Stop repeating the same arguments. Learn evidence-based couple therapy tools—soft start-ups, reflective listening, and calm repair habits.",
    focusKeyword: "couple therapy communication skills",
    quickAnswer:
      "Couples turn conflict into connection by using gentle 'I feel' statements instead of blame, practicing reflective listening to confirm understanding, taking a calm 20-minute break when emotions spike, and focusing on repair rather than winning the argument.",
    thumbnail:
      "/cms/blog/communication-skills-for-building-healthy-relationships/thumbnail.jpg",
    thumbnailLg:
      "/cms/blog/communication-skills-for-building-healthy-relationships/thumbnail-lg.jpg",
    paragraphs: [
      "Most couples do not drift apart because they stop caring—they drift apart because repetitive, exhausting arguments make neither partner feel emotionally safe or heard. Over time, small misunderstandings harden into resentment or silent withdrawal.",
      "One of the most effective shifts from couple therapy is replacing criticism with a gentle start-up. Instead of saying 'You never listen to me,' try: 'I felt overwhelmed today and really needed a few minutes of your attention.' Naming a feeling invites empathy rather than defensiveness.",
      "Practice reflective listening during important conversations: after your partner speaks, briefly summarize what you heard and ask, 'Did I get that right?' When people feel genuinely understood, emotional tension drops rapidly.",
      "When voices rise or hearts race, pause the discussion for 20 minutes to cool down—with a clear promise to return to the topic once calm. Taking a regulated break protects your relationship from hurtful words spoken in the heat of the moment.",
      "Couple therapy is not a last resort for broken relationships; it is a practical space to strengthen partnership skills before distance grows deeper. At Nalvora, confidential online couple and family sessions help both partners feel respected and heard.",
    ],
  },
  {
    slug: "recognizing-signs-of-depression-and-when-to-seek-help",
    title: "Signs of Depression You Shouldn't Ignore (and When to Seek Help)",
    category: "Depression Care",
    date: "November 18, 2026",
    readTime: "6 min read",
    author: "Dinesh Pathirana",
    excerpt:
      "Understanding hidden and high-functioning depression, practical daily anchors, and when compassionate professional support matters.",
    metaTitle: "Signs of Depression & When to Seek Counseling Help",
    metaDescription:
      "Learn the emotional and physical signs of depression, including high-functioning symptoms, safe first steps, and Sri Lanka crisis helpline numbers.",
    focusKeyword: "signs of depression when to seek help",
    quickAnswer:
      "Seek professional support if low mood, exhaustion, loss of interest in favorite activities, sleep or appetite changes, or feelings of hopelessness persist for two weeks or longer. If you are in immediate crisis in Sri Lanka, call 1926 (NIMH) or 1333 (CCCline) right away.",
    thumbnail:
      "/cms/blog/strategies-for-adapting-to-major-life-transitions/thumbnail.jpg",
    thumbnailLg:
      "/cms/blog/strategies-for-adapting-to-major-life-transitions/thumbnail-lg.jpg",
    paragraphs: [
      "Depression does not always look like staying in bed crying. Many people continue going to work, smiling in conversations, and meeting family obligations while privately carrying deep emptiness, exhaustion, and relentless self-criticism—often called high-functioning depression.",
      "Key signs to take seriously include losing interest in activities you once enjoyed, persistent fatigue even after rest, noticeable changes in sleep or appetite, difficulty concentrating, withdrawing from loved ones, and lingering feelings of guilt or hopelessness lasting more than two weeks.",
      "Start with gentle, low-pressure anchors while seeking support: open your curtains for morning sunlight, drink a glass of water, eat one nourishing meal, and send a short message to a trusted friend or family member. Small steps matter far more than forcing positivity.",
      "Talking openly with a trained counselor provides clinical perspective, compassionate listening, and structured tools to gently untangle negative thought patterns at your own pace—completely free from judgment or stigma.",
      "Please remember: scheduled online counseling is not an emergency service. If you or someone you love is experiencing thoughts of self-harm or immediate distress in Sri Lanka, call 1926 (National Mental Health Helpline – NIMH), 1333 (CCCline), 1990 (Suwa Seriya), or 119 immediately.",
    ],
  },
  {
    slug: "supporting-aging-parents-and-caregiver-mental-health",
    title: "Caring for Aging Parents Without Burning Out: A Caregiver's Guide",
    category: "Elder & Family Care",
    date: "November 08, 2026",
    readTime: "6 min read",
    author: "Dinesh Pathirana",
    excerpt:
      "Drawing on clinical nursing and international elder care experience: how families protect both their loved ones and their own well-being.",
    metaTitle: "Caring for Aging Parents & Caregiver Stress Guide",
    metaDescription:
      "Practical nursing and counseling advice for families caring for aging parents—managing caregiver guilt, emotional burnout, and healthy routines.",
    focusKeyword: "caregiver stress elder care mental health",
    quickAnswer:
      "Family caregivers avoid burnout by sharing responsibilities early, keeping predictable daily care routines for aging parents, prioritizing their own sleep and check-ups, releasing perfectionist guilt, and using counseling to process the emotional weight of long-term caregiving.",
    thumbnail:
      "/cms/blog/the-connection-between-nutrition-and-mental-health/thumbnail.jpg",
    thumbnailLg:
      "/cms/blog/the-connection-between-nutrition-and-mental-health/thumbnail-lg.jpg",
    contentImage:
      "/cms/blog/the-connection-between-nutrition-and-mental-health/content.jpg",
    paragraphs: [
      "Caring for an aging parent is one of the deepest expressions of love—yet it is also physically demanding and emotionally complex. Whether you live together in Sri Lanka or support parents from overseas, caregiver stress can quietly build into exhaustion and guilt.",
      "Having worked closely in both Sri Lankan clinical nursing and elder care in Malaysia, I have seen firsthand how much steadier families feel when daily care is structured around clear routines—consistent meal times, medication logs, gentle mobility, and regular hydration.",
      "One of the most common emotional traps is caregiver guilt: feeling you should never feel frustrated, tired, or need time for yourself. Feeling exhausted does not mean you love your parents less—it means you are human and carrying a heavy load.",
      "Hold an honest family conversation early to share tasks across siblings or trusted support rather than placing everything on one person's shoulders. Even two protected hours a week for rest, exercise, or social connection significantly lowers burnout risk.",
      "Family or individual counseling at Nalvora gives caregivers a confidential place to breathe, process grief and role changes, and design sustainable care routines that honor both your loved one's dignity and your own mental health.",
    ],
  },
  {
    slug: "emotional-support-for-children-with-down-syndrome-and-families",
    title: "Supporting Children With Down Syndrome: Guidance for Loving Families",
    category: "Special Needs Care",
    date: "October 29, 2026",
    readTime: "6 min read",
    author: "Dinesh Pathirana",
    excerpt:
      "Warm, practical insights from nursing and special-needs care in Italy to nurture emotional security, confidence, and family resilience.",
    metaTitle: "Supporting Children With Down Syndrome | Family Guide",
    metaDescription:
      "Compassionate guidance for parents raising children with Down syndrome—building confidence, calm routines, emotional connection, and caregiver support.",
    focusKeyword: "Down syndrome child emotional support family",
    quickAnswer:
      "Children with Down syndrome thrive emotionally in predictable, patient environments rich in positive reinforcement, visual routines, clear gentle communication, and inclusive play—while parents benefit deeply from sharing caregiving support and caring for their own emotional well-being.",
    thumbnail:
      "/cms/blog/enhancing-your-relationship-with-food-and-nutrition/thumbnail.jpg",
    thumbnailLg:
      "/cms/blog/enhancing-your-relationship-with-food-and-nutrition/thumbnail-lg.jpg",
    contentImage:
      "/cms/blog/enhancing-your-relationship-with-food-and-nutrition/content.jpg",
    paragraphs: [
      "Every child deserves to grow up feeling deeply valued, understood, and celebrated for their unique strengths. Raising a child with Down syndrome brings immense joy and warmth—alongside moments of uncertainty, social stigma, and navigating specialized care.",
      "From my hands-on experience in Down syndrome children care in Italy and clinical nursing in Sri Lanka, predictability and patience make a remarkable difference. Simple visual schedules, calm transitions, and breaking new tasks into small, celebrated steps nurture real independence and joy.",
      "Emotional communication goes far beyond spoken words. Taking extra time to listen, using warm eye contact, validating frustration calmly, and offering consistent encouragement help children feel safe to express their needs and connect socially.",
      "At the same time, parents and siblings need genuine emotional support too. Comparing milestones with other children or trying to carry every therapy task alone quickly drains a family's energy. Celebrating your child's own rhythm builds lasting peace at home.",
      "If your family is seeking empathetic, practical guidance—whether navigating schooling, sibling dynamics, or parental stress—Nalvora offers confidential online family and individual counseling rooted in real special-needs care experience.",
    ],
  },
];
