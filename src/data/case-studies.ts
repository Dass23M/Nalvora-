export interface CaseStudy {
  slug: string;
  category: string;
  title: string;
  summary: string;
  thumbnail: string;
  thumbnailLg: string;
  gallery?: string[];
  challenge: string;
  solution: string;
  outcome: string;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "transforming-education-one-student-at-a-time",
    category: "Child counselling",
    title: "TRANSFORMING EDUCATION, ONE STUDENT AT A TIME",
    summary:
      "Empowering students to excel through personalized learning experiences tailored to their unique needs and interests.",
    thumbnail:
      "/cms/case-studies/transforming-education-one-student-at-a-time/thumbnail.jpg",
    thumbnailLg:
      "/cms/case-studies/transforming-education-one-student-at-a-time/thumbnail-lg.jpg",
    gallery: [
      "/cms/case-studies/transforming-education-one-student-at-a-time/gallery-1.jpg",
      "/cms/case-studies/transforming-education-one-student-at-a-time/gallery-2.jpg",
      "/cms/case-studies/transforming-education-one-student-at-a-time/gallery-3.jpg",
      "/cms/case-studies/transforming-education-one-student-at-a-time/gallery-4.jpg",
    ],
    challenge:
      "Students experiencing academic anxiety and attention difficulties often disengage from classroom learning and lose confidence in their abilities.",
    solution:
      "Our child psychologists partnered with families and educators to introduce individualized emotional regulation routines, play-based confidence building, and supportive study habits.",
    outcome:
      "Over 12 weeks, participants demonstrated measurable improvements in classroom focus, emotional expression, and overall school enjoyment.",
  },
  {
    slug: "mindfulness-based-stress-reduction",
    category: "Personal growth",
    title: "MINDFULNESS-BASED STRESS REDUCTION",
    summary:
      "Guiding busy professionals toward calm, clarity, and sustainable emotional balance through structured mindfulness.",
    thumbnail:
      "/cms/case-studies/mindfulness-based-stress-reduction/thumbnail.jpg",
    thumbnailLg:
      "/cms/case-studies/mindfulness-based-stress-reduction/thumbnail-lg.jpg",
    challenge:
      "Chronic workplace burnout and sleep disruption were impacting daily focus, relationships, and physical well-being.",
    solution:
      "An 8-week guided mindfulness and somatic awareness program combining breathwork, body scans, and cognitive reframing.",
    outcome:
      "Clients reported significantly lower perceived stress, improved sleep quality, and calmer responses to high-pressure situations.",
  },
  {
    slug: "stories-of-growth-and-resilience",
    category: "Mental health",
    title: "STORIES OF GROWTH AND RESILIENCE",
    summary:
      "Supporting individuals recovering from major life setbacks to rebuild self-trust and emotional strength.",
    thumbnail:
      "/cms/case-studies/stories-of-growth-and-resilience/thumbnail.jpg",
    thumbnailLg:
      "/cms/case-studies/stories-of-growth-and-resilience/thumbnail-lg.jpg",
    challenge:
      "Following sudden life changes, clients struggled with grief, uncertainty, and loss of daily structure.",
    solution:
      "Compassionate one-on-one counselling focused on narrative processing, values-based goal setting, and community reconnection.",
    outcome:
      "Participants regained a grounded sense of agency, healthier daily routines, and renewed optimism for the future.",
  },
  {
    slug: "a-family-journey-to-healing",
    category: "Family therapy",
    title: "A FAMILY JOURNEY TO HEALING",
    summary:
      "Restoring warmth, open dialogue, and mutual trust across generations within a blended household.",
    thumbnail: "/cms/case-studies/a-family-journey-to-healing/thumbnail.jpg",
    thumbnailLg:
      "/cms/case-studies/a-family-journey-to-healing/thumbnail-lg.jpg",
    challenge:
      "Recurring misunderstandings between parents and adolescents had created emotional distance at home.",
    solution:
      "Weekly systemic family sessions established active-listening agreements, shared family rituals, and safe emotional check-ins.",
    outcome:
      "Within two months, the family reported warmer communication, fewer escalated conflicts, and stronger mutual respect.",
  },
  {
    slug: "cognitive-behavioral-therapy",
    category: "Anxiety care",
    title: "COGNITIVE BEHAVIORAL THERAPY BREAKTHROUGH",
    summary:
      "Helping clients break free from persistent worry cycles using structured, evidence-based CBT.",
    thumbnail: "/cms/case-studies/cognitive-behavioral-therapy/thumbnail.jpg",
    thumbnailLg:
      "/cms/case-studies/cognitive-behavioral-therapy/thumbnail-lg.jpg",
    challenge:
      "Intrusive anxious thoughts were limiting social participation and career confidence.",
    solution:
      "Targeted CBT thought-record exercises paired with gradual, supportive exposure steps tailored to the client's pace.",
    outcome:
      "Clients experienced dramatic reductions in avoidance behaviors and gained lifelong tools for managing uncertainty.",
  },
  {
    slug: "transforming-conflict-into-connection",
    category: "Couple therapy",
    title: "TRANSFORMING CONFLICT INTO CONNECTION",
    summary:
      "Helping partners turn defensive arguments into opportunities for deeper empathy and closeness.",
    thumbnail:
      "/cms/case-studies/transforming-conflict-into-connection/thumbnail.jpg",
    thumbnailLg:
      "/cms/case-studies/transforming-conflict-into-connection/thumbnail-lg.jpg",
    challenge:
      "A couple felt stuck in repetitive arguments that left both partners feeling unheard and exhausted.",
    solution:
      "Emotionally Focused Therapy sessions helped identify underlying attachment needs and build gentle repair rituals.",
    outcome:
      "Both partners developed greater emotional safety, clearer communication, and renewed warmth in their relationship.",
  },
];
