export interface TeamMember {
  slug: string;
  name: string;
  role: string;
  specialty: string;
  experience: string;
  image: string;
  imageClassName?: string;
  bio: string;
  credentials: string[];
}

export const teamMembers: TeamMember[] = [
  {
    slug: "dinesh-pathirana",
    name: "Dinesh Pathirana",
    role: "Nursing & Counseling Specialist",
    specialty: "Student, Youth & Adult Counseling",
    experience: "15+ Years",
    image: "/images/Warm Professional Office Portrait.png",
    imageClassName: "object-[50%_40%] scale-[1.15]",
    bio: "Dinesh Pathirana brings over 15 years of dedicated nursing and counseling experience across Sri Lanka, Malaysia, and Italy. Specializing in student, youth, and adult counseling, he combines clinical healthcare insight with compassionate guidance—drawing on extensive hands-on experience in elder care and Down syndrome children care.",
    credentials: [
      "Clinical Nursing Experience (Sri Lanka)",
      "Student, Youth & Adult Counseling",
      "Elder Care Experience (Malaysia)",
      "Down Syndrome Children Care (Italy)",
      "15+ Years Holistic Care & Counseling",
    ],
  },
  {
    slug: "dr-samuel-bishop",
    name: "Dr. Samuel Bishop",
    role: "Senior Couple & Family Therapist",
    specialty: "Couple & Family Therapy",
    experience: "10+ Years",
    image: "/cms/team/dr-samuel-bishop/image.jpg",
    bio: "Dr. Samuel Bishop helps couples and families navigate complex communication patterns and rebuild lasting emotional trust.",
    credentials: [
      "Psy.D. in Marriage & Family Therapy",
      "EFT Certified Therapist",
    ],
  },
];
