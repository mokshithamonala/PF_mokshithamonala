export interface EducationItem {
  degree: string;
  field?: string;
  institution: string;
  period: string;
  score: string;
  scoreLabel: string;
  details: string;
}

export const educationList: EducationItem[] = [
  {
    degree: "B.Tech in Computer Science & Engineering",
    institution: "Amrita Vishwa Vidyapeetham",
    period: "2024 – 2028",
    score: "8.7",
    scoreLabel: "CGPA",
    details: "Currently in 3rd year. Coursework includes Data Structures & Algorithms, Object-Oriented Programming, Database Management Systems, Operating Systems, Computer Networks, and Cryptography."
  },
  {
    degree: "Intermediate — MPC (Maths, Physics, Chemistry)",
    institution: "Narayana Junior College",
    period: "2022 – 2024",
    score: "93%",
    scoreLabel: "Percentage",
    details: "Strong foundational grounding in Higher Mathematics, Physics, and Logical Problem Solving."
  },
  {
    degree: "SSC (Secondary School Certificate)",
    institution: "Narayana Group of Schools",
    period: "2021 – 2022",
    score: "97%",
    scoreLabel: "Percentage",
    details: "Completed secondary education with top honors across science and mathematics disciplines."
  }
];
