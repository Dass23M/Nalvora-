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
  paragraphs: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "tips-for-finding-calm-in-everyday-life-through-mindfulness",
    title: "Tips for Finding Calm in Everyday Life Through Mindfulness",
    category: "Mindfulness",
    date: "November 18, 2026",
    readTime: "5 min read",
    author: "Dr. Bryan Knight",
    excerpt:
      "Simple, grounded mindfulness habits you can weave into busy mornings and stressful afternoons to restore emotional balance.",
    thumbnail:
      "/cms/blog/tips-for-finding-calm-in-everyday-life-through-mindfulness/thumbnail.jpg",
    thumbnailLg:
      "/cms/blog/tips-for-finding-calm-in-everyday-life-through-mindfulness/thumbnail-lg.jpg",
    paragraphs: [
      "Mindfulness does not require an hour of silent meditation on a cushion. At its core, it is the gentle practice of noticing the present moment without judgment.",
      "Start with a two-minute sensory reset between tasks: notice three sounds in the room, feel your feet grounded on the floor, and take three slow exhales longer than your inhales.",
      "Over time, these micro-pauses train your nervous system to shift out of chronic urgency and respond to daily challenges with steadiness and clarity.",
    ],
  },
  {
    slug: "the-connection-between-nutrition-and-mental-health",
    title: "The Connection Between Nutrition and Mental Health",
    category: "Wellness",
    date: "November 10, 2026",
    readTime: "6 min read",
    author: "Dr. Amanda Reed",
    excerpt:
      "How everyday nourishment, gut-brain signaling, and steady blood sugar influence mood, focus, and emotional resilience.",
    thumbnail:
      "/cms/blog/the-connection-between-nutrition-and-mental-health/thumbnail.jpg",
    thumbnailLg:
      "/cms/blog/the-connection-between-nutrition-and-mental-health/thumbnail-lg.jpg",
    contentImage:
      "/cms/blog/the-connection-between-nutrition-and-mental-health/content.jpg",
    paragraphs: [
      "Research in nutritional psychiatry highlights a strong two-way communication pathway between the digestive system and the brain.",
      "Balanced meals rich in omega-3 fatty acids, leafy greens, whole grains, and fermented foods help support neurotransmitter production and reduce inflammatory stress.",
      "Small, sustainable adjustments—like staying hydrated and pairing complex carbohydrates with protein—can noticeably stabilize afternoon energy and mood.",
    ],
  },
  {
    slug: "communication-skills-for-building-healthy-relationships",
    title: "Communication Skills for Building Healthy Relationships",
    category: "Relationships",
    date: "October 29, 2026",
    readTime: "5 min read",
    author: "Dr. Samuel Bishop",
    excerpt:
      "Practical listening and expression habits that help couples and families feel truly understood during difficult conversations.",
    thumbnail:
      "/cms/blog/communication-skills-for-building-healthy-relationships/thumbnail.jpg",
    thumbnailLg:
      "/cms/blog/communication-skills-for-building-healthy-relationships/thumbnail-lg.jpg",
    paragraphs: [
      "Healthy communication is less about having the perfect words and more about creating safety for honest dialogue.",
      "Using 'I feel' statements instead of blame keeps the conversation focused on needs rather than defensiveness, while reflective listening confirms your partner feels heard.",
      "When emotions run high, agreeing to take a calm 15-minute break before returning to the topic can transform conflict into connection.",
    ],
  },
  {
    slug: "practices-for-nurturing-your-mind-body-and-spirit",
    title: "Practices for Nurturing Your Mind, Body, and Spirit",
    category: "Self-Care",
    date: "October 15, 2026",
    readTime: "4 min read",
    author: "Dr. Joan Wallace",
    excerpt:
      "Holistic daily rituals that align physical rest, emotional awareness, and purposeful living.",
    thumbnail:
      "/cms/blog/practices-for-nurturing-your-mind-body-and-spirit/thumbnail.jpg",
    thumbnailLg:
      "/cms/blog/practices-for-nurturing-your-mind-body-and-spirit/thumbnail-lg.jpg",
    contentImage:
      "/cms/blog/practices-for-nurturing-your-mind-body-and-spirit/content.jpg",
    paragraphs: [
      "True well-being happens when we care for our mental, physical, and spiritual needs together rather than in isolation.",
      "Gentle movement outdoors, journaling before bed, and protecting quiet screen-free evenings help replenish depleted emotional reserves.",
      "Choose one restorative ritual you genuinely look forward to—consistency matters far more than intensity.",
    ],
  },
  {
    slug: "strategies-for-adapting-to-major-life-transitions",
    title: "Strategies for Adapting to Major Life Transitions",
    category: "Resilience",
    date: "October 04, 2026",
    readTime: "6 min read",
    author: "Dr. Judy Nguyen",
    excerpt:
      "Navigating career shifts, relocation, or personal milestones with self-compassion and grounded structure.",
    thumbnail:
      "/cms/blog/strategies-for-adapting-to-major-life-transitions/thumbnail.jpg",
    thumbnailLg:
      "/cms/blog/strategies-for-adapting-to-major-life-transitions/thumbnail-lg.jpg",
    paragraphs: [
      "Even positive life transitions bring uncertainty and grief for what is changing. Acknowledging mixed emotions is a healthy first step.",
      "Anchor your week with familiar routines—regular sleep, movement, and check-ins with trusted friends—while giving yourself permission to adapt gradually.",
    ],
  },
  {
    slug: "enhancing-your-relationship-with-food-and-nutrition",
    title: "Enhancing Your Relationship with Food and Nutrition",
    category: "Wellness",
    date: "September 22, 2026",
    readTime: "5 min read",
    author: "Dr. Amanda Reed",
    excerpt:
      "Moving away from guilt and rigid rules toward mindful nourishment and body trust.",
    thumbnail:
      "/cms/blog/enhancing-your-relationship-with-food-and-nutrition/thumbnail.jpg",
    thumbnailLg:
      "/cms/blog/enhancing-your-relationship-with-food-and-nutrition/thumbnail-lg.jpg",
    contentImage:
      "/cms/blog/enhancing-your-relationship-with-food-and-nutrition/content.jpg",
    paragraphs: [
      "A peaceful relationship with food begins with curiosity rather than criticism. Mindful eating invites you to slow down and notice hunger, fullness, and satisfaction cues.",
      "By removing moral labels from meals and focusing on how foods help you feel energized and cared for, nourishment becomes an act of self-kindness.",
    ],
  },
  {
    slug: "techniques-for-cultivating-creativity-and-innovation",
    title: "Techniques for Cultivating Creativity and Innovation",
    category: "Personal Growth",
    date: "September 09, 2026",
    readTime: "5 min read",
    author: "Dr. Dennis Barrett",
    excerpt:
      "How psychological safety, rest, and playful curiosity unlock fresh thinking in work and life.",
    thumbnail:
      "/cms/blog/techniques-for-cultivating-creativity-and-innovation/thumbnail.jpg",
    thumbnailLg:
      "/cms/blog/techniques-for-cultivating-creativity-and-innovation/thumbnail-lg.jpg",
    paragraphs: [
      "Creativity thrives when our minds have room to wander without immediate pressure to perform.",
      "Taking unscheduled walks, sketching ideas without editing, and welcoming imperfect drafts reduce perfectionism and invite genuine discovery.",
    ],
  },
  {
    slug: "tips-and-strategies-for-boosting-productivity",
    title: "Tips and Strategies for Boosting Productivity",
    category: "Mental Clarity",
    date: "August 28, 2026",
    readTime: "4 min read",
    author: "Dr. Billy Vasquez",
    excerpt:
      "Sustainable focus habits that respect your energy rhythms and prevent burnout.",
    thumbnail:
      "/cms/blog/tips-and-strategies-for-boosting-productivity/thumbnail.jpg",
    thumbnailLg:
      "/cms/blog/tips-and-strategies-for-boosting-productivity/thumbnail-lg.jpg",
    contentImage:
      "/cms/blog/tips-and-strategies-for-boosting-productivity/content.jpg",
    paragraphs: [
      "Healthy productivity is about doing what matters with calm focus—not filling every minute of your calendar.",
      "Try time-blocking your most important task during peak morning energy, followed by deliberate breaks away from screens to keep your mind fresh.",
    ],
  },
];
