export interface Testimonial {
  name: string;
  avatar: string;
  quote: string;
  role?: string;
  tilt: string;
}

export const testimonials: Testimonial[] = [
  {
    name: "JUDY NGUYEN",
    avatar: "/images/testimonial-card-anddrmq0i.jpg",
    quote:
      "My therapist has been a constant source of support and validation, guiding me through some of the toughest challenges I've ever faced.",
    role: "Individual Therapy Client",
    tilt: "sm:-rotate-2",
  },
  {
    name: "AMANDA REED",
    avatar: "/images/testimonial-card-anddrmq0i-2.jpg",
    quote:
      "My therapist's compassionate listening and evidence-based interventions have helped me break free from the grip of depression and rediscover ❤️ joy in life.",
    role: "Depression Counselling Client",
    tilt: "sm:rotate-2",
  },
  {
    name: "BRYAN KNIGHT",
    avatar: "/images/testimonial-card-anddrmq0i-3.jpg",
    quote:
      "My therapist helped me healthily process my emotions and gradually rebuild my sense of self.",
    role: "Anxiety & Stress Client",
    tilt: "sm:-rotate-2",
  },
  {
    name: "LOUIS FERGUSON",
    avatar: "/images/testimonial-card-anddrmq0i-4.jpg",
    quote:
      "I came to therapy feeling lost and overwhelmed, but my therapist provided a safe space for me to explore my 😊 thoughts and emotions.",
    role: "Couple Therapy Client",
    tilt: "sm:rotate-2",
  },
];

export const extendedReviews = [
  ...testimonials,
  {
    name: "CLAIRE BENNETT",
    avatar: "/images/review-card-qzlgaunnb.jpg",
    quote:
      "Family therapy gave us a calm, respectful space to listen to one another again. Our home feels lighter and much more connected.",
    role: "Family Therapy Client",
    tilt: "rotate-0",
  },
  {
    name: "MARCUS CHEN",
    avatar: "/images/review-card-qzlgaunnb-2.jpg",
    quote:
      "Group therapy showed me I was never alone in what I was carrying. The weekly sessions became the anchor of my healing routine.",
    role: "Group Therapy Client",
    tilt: "rotate-0",
  },
];

export const reviewClientLogos = [
  "/images/client-card-emwo442eo-11.svg",
  "/images/client-card-emwo442eo-12.svg",
  "/images/client-card-emwo442eo-13.svg",
  "/images/client-card-emwo442eo-14.svg",
  "/images/client-card-emwo442eo-15.svg",
  "/images/client-card-emwo442eo-16.svg",
];
