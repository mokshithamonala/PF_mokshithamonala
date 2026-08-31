export interface SkillCategory {
  category: string;
  skills: {
    name: string;
    iconName?: string;
    badge?: string;
  }[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: "Programming",
    skills: [
      { name: "C", badge: "Core" },
      { name: "Python", badge: "Primary" },
      { name: "Java", badge: "OOP" },
      { name: "JavaScript", badge: "ES6+" }
    ]
  },
  {
    category: "Web Development",
    skills: [
      { name: "HTML5", badge: "Frontend" },
      { name: "CSS3 / Vanilla CSS", badge: "Styling" },
      { name: "JavaScript (DOM)", badge: "Interactive" },
      { name: "Streamlit", badge: "Python Web" },
      { name: "React / Vite Basics", badge: "Framework" }
    ]
  },
  {
    category: "Database & Backend",
    skills: [
      { name: "MySQL", badge: "Relational DB" },
      { name: "DBMS Concepts", badge: "Core" },
      { name: "SQL Queries & Views", badge: "Data" }
    ]
  },
  {
    category: "Core Computer Science",
    skills: [
      { name: "Data Structures & Algorithms", badge: "Fundamentals" },
      { name: "Object-Oriented Programming", badge: "Design" },
      { name: "Database Management Systems", badge: "Theory & Lab" },
      { name: "Operating Systems", badge: "Systems" }
    ]
  },
  {
    category: "Developer Tools",
    skills: [
      { name: "Git", badge: "Version Control" },
      { name: "GitHub", badge: "Collaboration" },
      { name: "VS Code", badge: "IDE" },
      { name: "Linux Environment", badge: "CLI" }
    ]
  },
  {
    category: "Currently Learning",
    skills: [
      { name: "Cryptography", badge: "Security" },
      { name: "Computer Networks", badge: "Networking" },
      { name: "AI Web Integration", badge: "AI/ML" }
    ]
  }
];
