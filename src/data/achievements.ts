export interface AchievementItem {
  title: string;
  roleTag: string;
  organization: string;
  year: string;
  description: string;
  iconName: string;
}

export const achievementsList: AchievementItem[] = [
  {
    title: "GirlScript Summer of Code 2026",
    roleTag: "Open Source Contributor",
    organization: "GSSoC '26 — AI/Agents Track",
    year: "2026",
    description: "Selected as open-source contributor contributing frontend enhancements, UI responsiveness, and AI agent integration features.",
    iconName: "Code2"
  },
  {
    title: "Infosys Springboard Virtual Internship 7.0",
    roleTag: "Virtual Intern — Batch 1",
    organization: "Infosys Springboard",
    year: "2026",
    description: "Selected and completed structured software engineering internship learning modules across Batch 1 cohorts.",
    iconName: "Award"
  },
  {
    title: "OpenAI × NxtWave Buildathon",
    roleTag: "State-Level Qualifier",
    organization: "OpenAI & NxtWave",
    year: "2025",
    description: "Qualified at the state level by developing AI-driven application prototypes and demonstrating innovative problem solving.",
    iconName: "Zap"
  },
  {
    title: "24-Hour National Hackathon",
    roleTag: "Hackathon Participant",
    organization: "National Level Hackathon",
    year: "2025",
    description: "Collaborated under high time constraints to conceptualize, design, and prototype a software solution in a 24-hour sprint.",
    iconName: "Trophy"
  }
];
