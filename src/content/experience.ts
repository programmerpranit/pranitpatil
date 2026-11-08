export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  start: string;
  end: string;
  impact: string;
  bullets: string[];
}

export const experience: ExperienceItem[] = [
  {
    role: "Forward Deployed Engineer",
    company: "Pure Billion Technologies",
    location: "Mumbai, India",
    start: "Jun 2024",
    end: "Present",
    impact:
      "Work directly with enterprise clients to scope business problems and ship production software. Led a team of 3 engineers to deliver the Tata Motors DMS in record time.",
    bullets: [
      "Led a team of 3 engineers to deliver the Tata Motors DMS project in record time.",
      "Worked with the client on requirement gathering and consulted on tech features, solving business problems with tech and AI.",
      "Build features for a traffic analysis platform used by 200,000+ people.",
      "Work with cross-functional remote teams to ship critical features on schedule.",
      "Render 2 lakh+ data points on the frontend without dropping performance.",
      "Raised the app's accessibility score by 60%.",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "WebX Studio Digital",
    location: "Remote",
    start: "Nov 2022",
    end: "Jul 2023",
    impact:
      "Improved app efficiency by 70% and cut server costs 3x through backend optimization.",
    bullets: [
      "Improved app efficiency by 70% by refining core algorithms.",
      "Built an access-based admin panel with clients and designers.",
      "Cut server costs 3x and response times by 50% through backend optimization.",
      "Managed a team of 4 interns and their feature deliveries.",
    ],
  },
];
