export interface ExperienceItem {
  title: string;
  role: string;
  organization: string;
  period: string;
  location?: string;
  type: string;
  description: string;
  highlights: string[];
  techStack: string[];
  link?: string;
}

export const experiences: ExperienceItem[] = [
  {
    title: "Infosys Springboard Virtual Internship 7.0",
    role: "Virtual Intern — Batch 1",
    organization: "Infosys Springboard",
    period: "2026",
    type: "Virtual Internship",
    description: "Completed industry-oriented software development training through practical learning modules, strengthening software engineering, programming and problem-solving skills.",
    highlights: [
      "Engaged in structured software development learning modules and practical assessments.",
      "Applied core software engineering principles and object-oriented programming to practical tasks.",
      "Collaborated on practical code exercises and technical problem-solving workflows."
    ],
    techStack: ["Java", "Python", "Software Engineering", "DBMS"]
  },
  {
    title: "GirlScript Summer of Code (GSSoC) 2026",
    role: "Open Source Contributor — AI/Agents Track",
    organization: "GirlScript Foundation",
    period: "2026",
    type: "Open Source Program",
    description: "Contributed to open-source development and implemented responsive UI improvements while collaborating through GitHub pull requests.",
    highlights: [
      "Submitted pull requests enhancing frontend responsiveness and user experience.",
      "Participated in the AI/Agents track, collaborating with mentors and maintainers.",
      "Contributed UI enhancements and bug fixes to SnapPass-AI and affiliated projects."
    ],
    techStack: ["Git", "GitHub", "HTML/CSS", "JavaScript", "AI/Agents Track"],
    link: "https://gssoc.girlscript.tech/"
  },
  {
    title: "Cognifyz Technologies",
    role: "Frontend Development Intern",
    organization: "Cognifyz Technologies",
    period: "2024",
    type: "Internship",
    description: "Built responsive web pages using HTML, CSS and JavaScript, focusing on responsive layouts, usability and improved user experience across devices.",
    highlights: [
      "Developed web page layouts ensuring seamless cross-device responsiveness.",
      "Implemented smooth user interface transitions and interactive components.",
      "Followed web standard accessibility guidelines and clean markup practices."
    ],
    techStack: ["HTML5", "CSS3", "JavaScript", "Responsive Design"]
  }
];
