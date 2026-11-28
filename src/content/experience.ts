export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  start: string;
  end: string;
  impact: string;
  bullets: string[];
}

// Every line here is backed by Pranit's current resume (Nov 2026).
export const experience: ExperienceItem[] = [
  {
    role: "Software Engineer (client-facing)",
    company: "Pure Billion Technologies",
    location: "Mumbai, India",
    start: "Jun 2024",
    end: "Present",
    impact:
      "Embedded with enterprise clients including Tata Motors. I gather requirements with stakeholders, design the solution end to end and lead the team that ships it. Delivered phase 1 of the Tata Motors DMS in 2.5 months against a 3-month plan.",
    bullets: [
      "Led 3 engineers on the Tata Motors Dismantling Management System (FastAPI, Flutter web and mobile) and shipped phase 1 in 2.5 months against a 3-month plan, using AI-assisted development.",
      "Gathered requirements with Tata Motors stakeholders and designed the system end to end.",
      "Work on Tata Motors' RE.WI.RE sourcing platform and lead-generation site.",
      "Built and presented 4 to 5 proofs of concept for clients with LLMs, agents, RAG and MCP.",
      "Rendered 200K+ data points smoothly with list virtualisation on a traffic analysis platform used by 200,000+ people, and resolved its axe accessibility issues.",
      "Mapped a client's requirements and delivered their e-commerce website and CMS end to end.",
      "Work with cross-functional remote teams to ship critical features on schedule.",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "WebX Studio Digital",
    location: "Remote",
    start: "Nov 2022",
    end: "Jul 2023",
    impact:
      "Replaced an inefficient polling strategy and redesigned client-side data flow, cutting server costs 3x and response times by 50%.",
    bullets: [
      "Replaced an inefficient polling strategy and redesigned client-side data fetching, cutting server costs 3x and response times by 50%, with a 70% gain in app efficiency.",
      "Built role-based access control for an admin panel, scoped directly with clients and designers.",
      "Mentored and managed 4 interns through code reviews and on-time delivery.",
    ],
  },
];
