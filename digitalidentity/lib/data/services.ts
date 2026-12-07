export type ServicePillar = {
  id: string;
  number: string;
  title: string;
  organisation?: string;
  description: string;
  areas: string[];
  cta: string;
  iconName: "Users" | "MonitorCog" | "Megaphone" | "GraduationCap" | "TrendingUp";
};

export const servicesData: ServicePillar[] = [
  {
    id: "youth-development",
    number: "01",
    title: "Youth Development, Innovation & Social Impact",
    organisation: "Youth Ignition Innovations Technologies",
    description: "Driving youth empowerment through innovation, opportunity creation, entrepreneurship and community-focused initiatives. Working to bridge opportunity gaps and equip young people with the knowledge, skills and platforms they need to create meaningful change.",
    areas: [
      "Youth empowerment and development initiatives",
      "Innovation and entrepreneurship programmes",
      "Digital literacy and technology awareness",
      "Youth mentorship and capacity building",
      "Training workshops and educational outreach",
      "Community engagement and volunteer programmes",
      "Advocacy and research initiatives",
      "Youth-focused partnerships and collaborations",
      "Digital inclusion and community technology projects"
    ],
    cta: "Explore Youth Ignition",
    iconName: "Users"
  },
  {
    id: "digital-technology",
    number: "02",
    title: "Digital Technology & Business Solutions",
    organisation: "SBI Investments Limited / SBI Technologies",
    description: "Helping organisations embrace technology, improve operations and transform ideas into practical digital solutions. Combining business understanding with technology to develop solutions that address real operational challenges.",
    areas: [
      "Website design and development",
      "Custom business software development",
      "Business process digitisation",
      "Digital transformation solutions",
      "Business systems and workflow automation",
      "Digital platforms and applications",
      "Technology consulting",
      "Digital product planning and development",
      "Event technology and digital engagement solutions"
    ],
    cta: "Discuss a Digital Project",
    iconName: "MonitorCog"
  },
  {
    id: "branding-marketing",
    number: "03",
    title: "Branding, Marketing & Sales",
    organisation: "BO'S Creative Condiments and independent engagements",
    description: "Helping businesses build stronger identities, communicate their value and connect with the right audiences through strategic branding, marketing and sales development.",
    areas: [
      "Brand identity development",
      "Brand positioning and strategy",
      "Marketing strategy and planning",
      "Digital marketing",
      "Social media marketing and management",
      "Campaign planning and execution",
      "Content and promotional strategy",
      "Business visibility and brand awareness",
      "Sales strategy and development",
      "Customer acquisition and engagement",
      "Product marketing and positioning",
      "Marketing consultation"
    ],
    cta: "Build Your Brand",
    iconName: "Megaphone"
  },
  {
    id: "training-workshops",
    number: "04",
    title: "Training, Workshops & Capacity Building",
    description: "Equipping individuals, entrepreneurs, students and organisations with practical knowledge and skills through engaging training sessions, workshops and knowledge-sharing programmes.",
    areas: [
      "Digital skills and digital literacy",
      "Introduction to technology and innovation",
      "Entrepreneurship and business development",
      "Business idea development and validation",
      "Digital marketing",
      "Branding and marketing fundamentals",
      "Website development and digital platforms",
      "Technology awareness and digital opportunities",
      "Youth leadership and empowerment",
      "Practical innovation and problem-solving"
    ],
    cta: "Request Training",
    iconName: "GraduationCap"
  },
  {
    id: "business-development",
    number: "05",
    title: "Business Development & Digital Ventures",
    description: "Working with entrepreneurs, startups and organisations to transform ideas into structured business opportunities, develop practical solutions and establish stronger digital foundations.",
    areas: [
      "Business idea development",
      "Business model development",
      "Business proposals",
      "Business planning and strategy",
      "Digital business concepts",
      "Product and service development",
      "Website planning and development",
      "Business systems and operational solutions",
      "Digital business transformation",
      "Project conceptualisation",
      "Startup development support",
      "Strategic business consultation"
    ],
    cta: "Let's Build Something",
    iconName: "TrendingUp"
  }
];