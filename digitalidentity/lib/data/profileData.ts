export type ServiceCategory = {
  id: string;
  number: string;
  title: string;
  organisation?: string;
  description: string;
  areas: string[];
  cta: string;
  iconName: string;
};

export const servicesData: ServiceCategory[] = [
  {
    id: "youth-development",
    number: "01",
    title: "Youth Development, Innovation & Social Impact",
    organisation: "Youth Ignition Innovations Technologies",
    description: "Driving youth empowerment through innovation, opportunity creation, entrepreneurship and community-focused initiatives. Working to bridge opportunity gaps and equip young people with the knowledge, skills and platforms they need to create meaningful change.",
    areas: ["Youth empowerment programmes", "Entrepreneurship and innovation programmes", "Digital literacy and digital inclusion", "Mentorship and capacity building", "Youth workshops and training", "Community outreach and engagement", "Advocacy and research initiatives", "Volunteer programmes", "Youth leadership development", "Community technology projects", "Strategic partnerships and collaborations"],
    cta: "Explore Youth Ignition",
    iconName: "Users"
  },
  {
    id: "digital-technology",
    number: "02",
    title: "Digital Technology & Business Solutions",
    organisation: "SBI Investments Limited / SBI Technologies",
    description: "Helping organisations embrace technology, improve operations and transform ideas into practical digital solutions. Combining business understanding with technology to develop solutions that address real operational challenges.",
    areas: ["Professional website design and development", "Custom business software development", "Web applications and digital platforms", "Business process digitisation", "Workflow automation", "Digital transformation consulting", "Business management systems", "Digital product conceptualisation", "Technology consulting", "Event technology and digital engagement solutions"],
    cta: "Discuss a Digital Project",
    iconName: "MonitorCog"
  },
  {
    id: "branding-marketing",
    number: "03",
    title: "Branding, Marketing & Sales",
    organisation: "BO'S Creative Condiments and independent engagements",
    description: "Helping businesses build stronger identities, communicate their value and connect with the right audiences through strategic branding, marketing and sales development.",
    areas: ["Brand development and positioning", "Visual identity and brand strategy", "Marketing strategy", "Digital marketing", "Social media management and strategy", "Marketing campaigns", "Content strategy and storytelling", "Product marketing", "Sales strategy", "Customer acquisition and retention", "Business visibility and market positioning"],
    cta: "Build Your Brand",
    iconName: "Megaphone"
  },
  {
    id: "training-workshops",
    number: "04",
    title: "Training, Workshops & Capacity Building",
    description: "Equipping individuals, entrepreneurs, students and organisations with practical knowledge and skills through engaging training sessions, workshops and knowledge-sharing programmes.",
    areas: ["Digital literacy and digital skills", "Introduction to technology and innovation", "Entrepreneurship and business development", "Business idea development and validation", "Branding and marketing fundamentals", "Digital marketing", "Website development and digital platforms", "Youth leadership and personal development", "Practical innovation workshops", "Organisational capacity building"],
    cta: "Request Training",
    iconName: "GraduationCap"
  },
  {
    id: "business-development",
    number: "05",
    title: "Business Development & Strategy",
    description: "Working with entrepreneurs, startups and organisations to transform ideas into structured business opportunities, develop practical solutions and establish stronger foundations.",
    areas: ["Business model development", "Business planning", "Business proposals and pitch development", "Startup development support", "Business feasibility and concept development", "Strategic planning", "Product and service development", "Commercialisation of ideas", "Business process improvement", "Project conceptualisation", "Strategic consultancy"],
    cta: "Discuss a Business Idea",
    iconName: "TrendingUp"
  },
  {
    id: "event-technology",
    number: "06",
    title: "Event Technology & Digital Experiences",
    organisation: "SBI Investments Limited",
    description: "Delivering seamless digital and audio-visual solutions for events, conferences and hybrid experiences.",
    areas: ["LED display solutions", "Digital signage", "Hybrid event technology", "Live streaming", "Video conferencing", "Event technology planning", "Digital audience engagement", "Conference technology integration", "Audio-visual technology solutions"],
    cta: "Plan an Event Solution",
    iconName: "MonitorPlay"
  },
  {
    id: "public-speaking",
    number: "07",
    title: "Public Speaking, Facilitation & Moderation",
    description: "Engaging audiences and facilitating meaningful conversations across entrepreneurship, technology and social impact.",
    areas: ["Conference and panel moderation", "Workshop facilitation", "Guest speaking", "Entrepreneurship discussions", "Youth development discussions", "Technology and innovation presentations", "Corporate and institutional presentations"],
    cta: "Invite Me to Speak",
    iconName: "Mic"
  },
  {
    id: "digital-comms",
    number: "08",
    title: "Digital Communications & Content Strategy",
    description: "Crafting compelling narratives and strategies that build brand authority and engage target audiences online.",
    areas: ["Social media strategy", "Digital communications", "Content planning", "Brand storytelling", "Campaign development", "Online brand positioning", "Digital engagement strategy", "Marketing communications"],
    cta: "Discuss a Campaign",
    iconName: "Share2"
  },
  {
    id: "partnerships",
    number: "09",
    title: "Partnerships, Project Development & Mobilisation",
    description: "Connecting stakeholders, building proposals and mobilising resources to bring impactful projects to life.",
    areas: ["Partnership development", "Stakeholder engagement", "Project conceptualisation", "Sponsorship proposals", "Collaboration development", "Community mobilisation", "Youth programme coordination", "Institutional engagement"],
    cta: "Explore a Partnership",
    iconName: "Handshake"
  }
];

export const ideaToImpactData = [
  { step: "01", title: "UNDERSTAND", desc: "Identify the challenge, opportunity, business need or idea." },
  { step: "02", title: "STRATEGISE", desc: "Develop a practical concept, strategy and implementation plan." },
  { step: "03", title: "BUILD", desc: "Create the brand, website, digital system, programme or solution." },
  { step: "04", title: "LAUNCH", desc: "Support implementation, marketing, stakeholder engagement and execution." },
  { step: "05", title: "GROW", desc: "Improve, optimise, scale and measure progress." },
];

export const audiencesData = [
  "Startups and entrepreneurs",
  "Small and medium-sized businesses",
  "Corporates and established organisations",
  "NGOs and development organisations",
  "Schools, colleges and universities",
  "Youth organisations",
  "Community initiatives",
  "Event organisers",
  "Government and institutional partners"
];

export const portfolioCategories = [
  "Technology & Websites",
  "Business Development",
  "Branding & Marketing",
  "Youth Development & Social Impact",
  "Training & Events"
];

export const enquiryCategories = [
  "Business Development & Consultancy",
  "Website & Software Development",
  "Branding, Marketing & Sales",
  "Training & Workshops",
  "Event Technology",
  "Speaking & Moderation",
  "Youth Development & Social Impact",
  "Partnerships & Collaborations",
  "Other Enquiries"
];

export const organisationsData = [
  {
    name: "Youth Ignition Innovations Technologies",
    role: "Founder & CEO",
    description: "Driving youth empowerment, innovation, entrepreneurship and meaningful community impact."
  },
  {
    name: "SBI Investments Limited",
    role: "Director, Digital Technology & Marketing",
    description: "Delivering business and technology solutions that help organisations connect, operate and grow."
  },
  {
    name: "BO'S Creative Condiments",
    role: "Director of Branding, Sales & Marketing",
    description: "Building product visibility, customer engagement and commercial growth through branding, marketing and sales."
  }
];