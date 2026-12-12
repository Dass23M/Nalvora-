export interface TeamMember {
  slug: string;
  name: string;
  role: string;
  specialty: string;
  experience: string;
  image: string;
  bio: string;
  credentials: string[];
}

export const teamMembers: TeamMember[] = [
  {
    slug: "dr-joan-wallace",
    name: "Dr. Joan Wallace",
    role: "Lead Clinical Psychologist",
    specialty: "Individual & Depression Counselling",
    experience: "12+ Years",
    image: "/cms/team/dr-joan-wallace/image.jpg",
    bio: "Dr. Joan Wallace specializes in evidence-based care for depression, life transitions, and emotional resilience, creating a deeply empathetic space for every client.",
    credentials: ["Ph.D. in Clinical Psychology", "Licensed Psychologist", "CBT Certified"],
  },
  {
    slug: "dr-samuel-bishop",
    name: "Dr. Samuel Bishop",
    role: "Senior Couple & Family Therapist",
    specialty: "Couple & Family Therapy",
    experience: "10+ Years",
    image: "/cms/team/dr-samuel-bishop/image.jpg",
    bio: "Dr. Samuel Bishop helps couples and families navigate complex communication patterns and rebuild lasting emotional trust.",
    credentials: ["Psy.D. in Marriage & Family Therapy", "EFT Certified Therapist"],
  },
  {
    slug: "dr-bryan-knight",
    name: "Dr. Bryan Knight",
    role: "Anxiety & Stress Specialist",
    specialty: "Anxiety & Stress Counselling",
    experience: "9+ Years",
    image: "/cms/team/dr-bryan-knight/image.jpg",
    bio: "Dr. Bryan Knight integrates Cognitive Behavioral Therapy with mindfulness and somatic grounding to help clients overcome chronic stress and panic.",
    credentials: ["Ph.D. in Counseling Psychology", "ACT & Mindfulness Practitioner"],
  },
  {
    slug: "dr-lori-stevens",
    name: "Dr. Lori Stevens",
    role: "Child & Adolescent Psychologist",
    specialty: "Child Counselling",
    experience: "11+ Years",
    image: "/cms/team/dr-lori-stevens/image.jpg",
    bio: "Dr. Lori Stevens works closely with children, teens, and parents using play therapy and developmental psychology to nurture confident young minds.",
    credentials: ["Ph.D. in Developmental Psychology", "Registered Play Therapist"],
  },
  {
    slug: "dr-dennis-barrett",
    name: "Dr. Dennis Barrett",
    role: "Group Therapy Facilitator",
    specialty: "Group Therapy & Peer Support",
    experience: "8+ Years",
    image: "/cms/team/dr-dennis-barrett/image.jpg",
    bio: "Dr. Dennis Barrett leads supportive small-group therapy programs focused on interpersonal growth, grief recovery, and community connection.",
    credentials: ["Psy.D. in Clinical Psychology", "Certified Group Psychotherapist"],
  },
  {
    slug: "dr-judy-nguyen",
    name: "Dr. Judy Nguyen",
    role: "Mindfulness & Trauma Specialist",
    specialty: "Trauma-Informed Care",
    experience: "9+ Years",
    image: "/cms/team/dr-judy-nguyen/image.jpg",
    bio: "Dr. Judy Nguyen brings a warm, trauma-informed lens to healing, helping clients restore nervous-system safety and self-compassion.",
    credentials: ["Ph.D. in Clinical Psychology", "EMDR Trained Clinician"],
  },
  {
    slug: "dr-billy-vasquez",
    name: "Dr. Billy Vasquez",
    role: "Behavioral Health Counselor",
    specialty: "Stress & Habit Change",
    experience: "7+ Years",
    image: "/cms/team/dr-billy-vasquez/image.jpg",
    bio: "Dr. Billy Vasquez partners with adults seeking practical behavioral strategies for burnout recovery, sleep health, and personal growth.",
    credentials: ["M.S. in Clinical Mental Health", "Licensed Professional Counselor"],
  },
  {
    slug: "dr-amanda-reed",
    name: "Dr. Amanda Reed",
    role: "Holistic Wellness Psychologist",
    specialty: "Mind-Body Wellness",
    experience: "10+ Years",
    image: "/cms/team/dr-amanda-reed/image.jpg",
    bio: "Dr. Amanda Reed explores the connection between lifestyle, nutrition, mindfulness, and emotional well-being for whole-person care.",
    credentials: ["Ph.D. in Health Psychology", "Integrative Mental Health Specialist"],
  },
];
