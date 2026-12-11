// All site content lives here. Edit this file to update the site.
export const profile = {
  name: "Tsion Bekalu",
  role: "Software Engineering Student",
  github: "https://github.com/tsion-bekalu",
  linkedin: "https://www.linkedin.com/in/tsion-bekalu-68198435a/",
  email: "tbekalu80@gmail.com",
  location: "Addis Ababa, Ethiopia",
  cv: "/Tsion-Bekalu-CV.pdf", // file in public/
};

export type Project = {
  title: string;
  type: string;
  category: "Web" | "Mobile" | "Design";
  collaboration: "team" | "individual" | "unspecified";
  tech: string[];
  description: string;
  github?: string;
  figma?: string; // figma = public prototype link
  image?: string; // card image (file in public/projects/)
  gallery?: string[]; // extra screens shown in the details popup
  frame?: "browser" | "phone" | "wide";
};

export const projects: Project[] = [
  {
    title: "Community Service Management System",
    type: "Academic team project",
    category: "Web",
    collaboration: "team",
    tech: ["Node.js", "Express.js", "PostgreSQL"],
    description:
      "A web-based system designed to help manage and report community issues.",
    github: "https://github.com/tsion-bekalu/CSRMS_section1_group1",
    image: "/projects/csrms.webp",
  },
  {
    title: "Pet Adoption Website",
    type: "Web development project",
    category: "Web",
    collaboration: "team",
    tech: ["React", "Node.js", "PostgreSQL"],
    description:
      "A website that allows users to browse pets and explore adoption information.",
    github: "https://github.com/tsion-bekalu/Pet-Adoption-Website",
    image: "/projects/pet-adoption.webp",
  },
  {
    title: "Study Planner App",
    type: "Mobile application",
    category: "Mobile",
    collaboration: "individual",
    tech: ["Flutter", "Dart", "Provider", "HTTP", "DummyJSON API"],
    description:
      "A Flutter app for managing study activities and tasks with CRUD operations, API integration over HTTP, and Provider for state management.",
    github: "https://github.com/tsion-bekalu/Study-Planner",
    image: "/projects/study-planner-2.webp",
    gallery: [
      "/projects/study-planner-1.webp",
      "/projects/study-planner-2.webp",
    ],
  },
];

export const designWork: Project[] = [
  {
    title: "Kiray+",
    type: "UI/UX design · Skillbridge internship",
    category: "Design",
    collaboration: "unspecified",
    frame: "browser",
    tech: ["Figma", "UI/UX", "Web design"],
    description:
      "A property rental website that connects tenants directly with property owners and agencies, with role-based interfaces for tenants, owners, agencies, and administrators.",
    image: "/projects/kiray.webp",
  },
  {
    title: "Bookora",
    type: "UI/UX design · Mobile app",
    category: "Design",
    collaboration: "unspecified",
    frame: "wide",
    tech: ["Figma", "UI/UX", "Mobile design"],
    description:
      "A mobile app for discovering and tracking books, with recommendations, reading shelves, a reading dashboard, and book clubs.",
    image: "/projects/bookora.webp",
  },
  {
    title: "Food Delivery App",
    type: "UI/UX design · Skillbridge internship",
    category: "Design",
    collaboration: "unspecified",
    frame: "phone",
    tech: ["Figma", "UI/UX", "Mobile design"],
    description:
      "A delivery mobile app designed for users in a specific region, with offers, food categories, nearby foods, and popular restaurants.",
    image: "/projects/food-delivery.webp",
  },
];

export const experience: {
  role: string;
  org: string;
  period?: string;
  points: string[];
}[] = [
  {
    role: "UI/UX Designer (Intern)",
    org: "SkillBridge Institute of Technology · Remote",
    period: "June 2026 – August 2026",
    points: [
      "Designed a property rental website that connects tenants directly with property owners and agencies, making it easier to search for homes and post listings.",
      "Created role-based interfaces for tenants, property owners, real estate agencies, and administrators.",
      "Designed a delivery mobile app tailored to the needs of users in a specific region.",
    ],
  },
  {
    role: "UI/UX Designer (Intern)",
    org: "Octovate Technologies · Remote",
    period: "March 2026 – April 2026",
    points: [
      "Designed a mobile app, TEF TEF, for a service-matching platform that connects customers with qualified professionals.",
      "Created user-friendly interfaces and prototypes to help users find and hire professionals based on their needs.",
    ],
  },
];

export const skills: Record<string, string[]> = {
  Languages: ["Python", "Java", "C++", "JavaScript", "Dart"],
  "Web, Mobile & Data": [
    "HTML",
    "CSS",
    "React",
    "Node.js",
    "Express.js",
    "Flutter",
    "PostgreSQL",
  ],
  "Design & Tools": [
    "Figma",
    "Wireframing",
    "Prototyping",
    "UI/UX Design",
    "Git",
    "GitHub",
    "VS Code",
    "IntelliJ IDEA",
  ],
};

export const interests = [
  "Software development",
  "Website development",
  "Web and mobile development",
  "Databases",
  "Problem-solving",
  "UI/UX design",
  "Cybersecurity",
];

// image: file in public/certificates/. link: verification URL.
export const certifications: {
  title: string;
  issuer: string;
  year?: string;
  link?: string;
  image?: string;
}[] = [
  {
    title: "Programming Fundamentals",
    issuer: "Ethio Coders · Udacity",
    year: "2025",
    image: "/certificates/programming-fundamentals.webp",
    link: "https://www.udacity.com/certificate/e/3c30a9b0-b41a-11f0-af89-0f602ee3674a",
  },
  {
    title: "UX/UI Design Mastery Bootcamp",
    issuer: "SkillBridge Institute of Technology",
    year: "2025",
    image: "/certificates/skillbridge.webp",
  },
  {
    title: "VMware Data Center Virtualization: Core Technical Skills",
    issuer: "Broadcom",
    year: "2026",
    image: "/certificates/vmware.webp",
  },
  {
    title: "Getting Started with Linux Fundamentals (RH104)",
    issuer: "Red Hat",
    year: "2026",
    image: "/certificates/redhat.webp",
    link: "https://www.credly.com/badges/1b96536b-221c-481e-a72f-c47ac7f1435a",
  },
];

// "How I work": generic and editable; change or delete freely.
export const process = [
  {
    title: "Understand",
    text: "Start with the problem and the people it's for.",
  },
  { title: "Design", text: "Sketch wireframes and prototypes in Figma." },
  { title: "Build", text: "Write clean, readable code." },
  { title: "Test", text: "Check that it works and is easy to use." },
  { title: "Improve", text: "Keep learning and refine from feedback." },
];
