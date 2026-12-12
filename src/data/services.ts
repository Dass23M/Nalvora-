export interface ServiceItem {
  slug: string;
  title: string;
  shortDescription: string;
  thumbnail: string;
  icon: string;
  duration: string;
  approach: string;
  benefits: string[];
  overview: string;
}

export const services: ServiceItem[] = [
  {
    slug: "couple-therapy",
    title: "COUPLE THERAPY",
    shortDescription:
      "Helping couples navigate communication challenges, conflicts, and relationship issues.",
    thumbnail: "/cms/service/couple-therapy/thumbnail.jpg",
    icon: "/cms/service/couple-therapy/icon.svg",
    duration: "60 minutes",
    approach: "Emotionally Focused & Gottman-Informed Therapy",
    benefits: [
      "Rebuild trust and emotional intimacy",
      "Develop healthy conflict resolution skills",
      "Strengthen mutual understanding and empathy",
      "Navigate major life transitions together",
    ],
    overview:
      "Our Couple Therapy sessions provide a balanced, neutral, and supportive space where both partners feel heard. Together, we uncover recurring communication patterns and build practical tools for a lasting, resilient partnership.",
  },
  {
    slug: "family-therapy",
    title: "FAMILY THERAPY",
    shortDescription:
      "Working with families to resolve conflicts and promote healthier relationships.",
    thumbnail: "/cms/service/family-therapy/thumbnail.jpg",
    icon: "/cms/service/family-therapy/icon.svg",
    duration: "60 minutes",
    approach: "Systemic Family Therapy",
    benefits: [
      "Improve parent-child and sibling communication",
      "Resolve generational or household tensions",
      "Support families through grief, divorce, or change",
      "Foster a warm, supportive home environment",
    ],
    overview:
      "Family Therapy looks at the family unit as an interconnected system. We help each member express their perspective safely, bridge misunderstandings, and establish healthier boundaries and routines.",
  },
  {
    slug: "group-therapy",
    title: "GROUP THERAPY",
    shortDescription:
      "Participating in a small, supportive group setting led by a skilled therapist.",
    thumbnail: "/cms/service/group-therapy/thumbnail.jpg",
    icon: "/cms/service/group-therapy/icon.svg",
    duration: "75 minutes",
    approach: "Facilitated Peer Support & Interpersonal Process",
    benefits: [
      "Connect with peers facing similar life challenges",
      "Reduce feelings of isolation and stigma",
      "Practice social and emotional skills in real time",
      "Gain diverse perspectives in a confidential setting",
    ],
    overview:
      "Led by an experienced psychologist, our small-group sessions offer shared encouragement and structured guidance. Members learn from one another while building confidence and emotional resilience.",
  },
  {
    slug: "child-counselling",
    title: "CHILD COUNSELLING",
    shortDescription:
      "Supporting children with emotional, behavioral, and developmental challenges.",
    thumbnail: "/cms/service/child-counselling/thumbnail.jpg",
    icon: "/cms/service/child-counselling/icon.svg",
    duration: "45 minutes",
    approach: "Play Therapy & Expressive Child Psychology",
    benefits: [
      "Age-appropriate emotional regulation tools",
      "Support for school anxiety and social confidence",
      "Gentle trauma and behavioral guidance",
      "Collaborative check-ins with parents and caregivers",
    ],
    overview:
      "Children often express their feelings through play, art, and behavior rather than words. Our child specialists create a warm, welcoming space that helps young minds process emotions safely and thrive.",
  },
  {
    slug: "depression-counselling",
    title: "DEPRESSION COUNSELLING",
    shortDescription:
      "Evidence-based care to help overcome persistent sadness and rediscover purpose.",
    thumbnail: "/cms/service/depression-counselling/thumbnail.jpg",
    icon: "/cms/service/depression-counselling/icon.svg",
    duration: "50 minutes",
    approach: "Cognitive Behavioral & Mindfulness-Based Therapy",
    benefits: [
      "Identify and reframe negative thought loops",
      "Restore daily energy, sleep, and motivation",
      "Build sustainable self-care and coping habits",
      "Compassionate, judgment-free clinical support",
    ],
    overview:
      "Depression can make everyday tasks feel overwhelming. Through gentle, structured, evidence-based sessions, we walk alongside you to lift the weight of persistent low mood and reconnect with what matters most.",
  },
  {
    slug: "anxiety-stress-counselling",
    title: "ANXIETY & STRESS COUNSELLING",
    shortDescription:
      "Practical strategies to calm racing thoughts, overwhelm, and chronic stress.",
    thumbnail: "/cms/service/anxiety-stress-counselling/thumbnail.jpg",
    icon: "/cms/service/anxiety-stress-counselling/icon.svg",
    duration: "50 minutes",
    approach: "CBT, Somatic Grounding & ACT",
    benefits: [
      "Manage panic attacks and physical tension",
      "Quiet overthinking and worry cycles",
      "Establish healthy work-life boundaries",
      "Build lasting calm and nervous-system regulation",
    ],
    overview:
      "Whether you are dealing with generalized anxiety, burnout, or social stress, our tailored sessions equip you with grounded breathing, cognitive, and behavioral techniques you can use immediately.",
  },
];
