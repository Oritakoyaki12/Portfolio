// All site text, links, projects and experience live here.
// Edit this file to update the site. No component changes needed.
import profileImage from "./assets/profile.JPG";

export const settings = {
  name: "Racy Ledres", // TODO: confirm display name
  wordmark: "Racy",
  roleLine: "Aspiring Product Manager, Business & Systems Analyst",
  availabilityLine: "Open to internship roles starting January 2027", // TODO: confirm wording and OJT rules
  locationLine: "Manila, Philippines. Open to roles in the Philippines and the UAE.",
  showLocationLine: false, // TODO: decide
  email: "cyled.business@gmail.com", // TODO: real email
  linkedinUrl: "https://www.linkedin.com/in/racy-ledres/", // TODO
  instagramUrl: "https://www.instagram.com/cyy.creates/", // TODO
  mediumUrl: "https://medium.com/@cyled.business", // TODO
  showMedium: false, // set true after your first published article
  cvUrl: "https://docs.google.com/document/d/1Hk3kWGBi6cxrq5SVGsHik7TPtaeA385VN5Hzias5PEY/edit?usp=sharing", // put your CV PDF in /public/cv.pdf or use a shareable link
};

export const hero = {
  profileImage: profileImage,
  headlinePre: "I turn messy workflows into products people can",
  headlineHighlight: "actually",
  headlinePost: "use.",
  subtext:
    "Information Systems student at TUP Manila. I map the problem, define the requirements, and make sure what gets built actually fixes it.",
  sticker: "Currently shipping a capstone",
};

export const whatIDo = [
  { line: "Find the real problem.", support: "I map how the work actually happens, not how the process document says it does." },
  { line: "Define what to build, and what not to.", support: "Requirements, business rules, priorities. Saying no early beats rebuilding later." },
  { line: "Make sure it works for the people using it.", support: "I write test cases and check the build against what was agreed. I break it on purpose." },
];

// status: Concept | Prototype | In progress | Completed (or null to hide the tag)
// statusLabel (optional) overrides the text shown on the tag.
// link: URL or null. null renders the disabled "coming soon" state.
export const projects = [
  {
    id: "accentra", title: "Accentra",
    tagline: "A web-based practice management system for accounting firms.",
    category: "caseStudy", status: "In progress", statusLabel: "Capstone, in progress",
    roles: ["Project Lead", "Business Analyst", "Systems Analyst", "Manual QA"],
    skills: ["Business analysis", "Requirements", "QA"],
    coverImage: null, link: null, linkLabel: "Read the case study",
  },
  {
    id: "philtims", title: "PHILTIMS",
    tagline: "A web-based ID tracker for the Philippine National ID.",
    category: "caseStudy", status: null, statusLabel: "Academic project", // TODO: confirm status
    roles: ["Project Manager", "UI/UX Designer"],
    skills: ["Project management", "UX"],
    coverImage: null, link: null, linkLabel: "Read the case study",
  },
  {
    id: "side-project", title: "Side project (coming soon)",
    tagline: "A self-initiated product concept: discovery first, prototype second.",
    category: "caseStudy", status: "Concept", statusLabel: "Self-initiated concept",
    roles: ["Product"],
    skills: ["Product discovery", "Prototype"],
    coverImage: null, link: null, linkLabel: "Read the case study",
  },
  {
    id: "freshies", title: "Stories from Freshies",
    tagline: "A blog platform where college students share what school is really like.",
    category: "creative", status: null,
    roles: ["Project Management", "Frontend"], skills: [],
    coverImage: null, link: null, linkLabel: "View project",
  },
  {
    id: "gabriella", title: "Gabriella",
    tagline: "A healthtech web platform for HIV awareness and youth reproductive health.",
    category: "creative", status: null,
    roles: ["Project Management", "UI/UX", "Frontend"], skills: [],
    coverImage: null, link: null, linkLabel: "View project",
  },
];

export const skills = [
  { icon: "clipboard", skill: "Requirements and business analysis", line: "Turn how a business really runs into requirements a team can build from.", proof: [{ label: "Accentra", href: "#work" }] },
  { icon: "workflow", skill: "Workflow and process design", line: "Map the current flow, then design the better one.", proof: [{ label: "Accentra", href: "#work" }] },
  { icon: "pointer", skill: "Product and UX thinking", line: "Decide what the product does, then make it easy to use.", proof: [{ label: "Gabriella", href: "#creative" }, { label: "PHILTIMS", href: "#work" }] },
  { icon: "bug", skill: "Testing and validation", line: "Write test cases, run them, check the build against what was agreed.", proof: [{ label: "Accentra test cases", href: "#work" }, { label: "Glotech", href: "#experience" }] },
  { icon: "users", skill: "Project coordination", line: "Keep scope, people and deadlines pointed the same way.", proof: [{ label: "PHILTIMS", href: "#work" }, { label: "GDG on Campus", href: "#experience" }] },
  { icon: "table", skill: "Data and tracking", line: "Put scattered information in one place people can trust.", proof: [{ label: "GDG member tracker", href: "#experience" }] },
];

export const experience = [
  {
    role: "Chief HR Officer", org: "Google Developer Groups on Campus", dates: "August 2025 to August 2026",
    bullets: [
      "Built a centralized member information tracker in Google Sheets.",
      "Proposed community events and activities.",
      "Initiated a mini-hackathon during Google Study Jam at WhiteCloak Technologies.",
    ],
  },
  {
    role: "Drive Test Engineer", org: "Glotech", dates: "June to August 2025",
    bullets: [
      "Ran SSV and SSO drive tests across 3G, 4G and 5G for the Globe expansion project.",
      "Ran cluster drive tests across SMART, Globe and DITO for the CSP project.",
      "Completed a 5G site assignment in about one to two days and received positive feedback from senior support personnel.",
    ],
  },
  {
    role: "Virtual Assistant Intern", org: null, dates: "October to November 2024",
    bullets: [
      "Handled leads and inquiries through Meta Business Suite.",
      "Designed promotional materials.",
      "Handled data tasks in Excel and Google Sheets.",
    ],
  },
];

export const about = {
  paragraphs: [
    "I study Information Systems at TUP Manila, and the part I love is the space between people, process and product. I'm the one asking why it works that way and what it should do instead.",
    "I've run drive tests across three telecom networks, built a member tracker for a campus community, and I'm leading the analysis on a capstone.",
    "Outside the work: I'm a full time furm mom, a part time music lover, and a mercury retro-blamer. I play ukulele and keyboards. I write songs and poems. I read and watch movies and shows. I like to think about how things work, why it work like that, and how they could work better.",
  ],
  photo: null, // optional second photo path
};

export const contact = {
  title: "Say hello.",
  subtext: "Internships, entry-level roles, or just a good product argument.",
  signoff: "Thanks for scrolling. Most people stop at the hero.",
};
