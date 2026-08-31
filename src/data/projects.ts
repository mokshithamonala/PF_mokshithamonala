export interface Project {
  id: string;
  title: string;
  category: "AI" | "Frontend" | "Full Stack" | "Algorithms" | "Other";
  description: string;
  problem: string;
  solution: string;
  technologies: string[];
  features: string[];
  githubUrl: string;
  liveUrl?: string;
  featured?: boolean;
  role?: string;
}

export const featuredProject: Project = {
  id: "arogya-mitra",
  title: "ArogyaMitra — AI-Assisted Healthcare Platform",
  category: "AI",
  featured: true,
  role: "Lead Frontend & Interface Developer",
  description: "An AI-assisted healthcare application designed to improve patient support, symptom guidance, and digital health accessibility through intelligent assistance.",
  problem: "Patients often struggle to access immediate, easy-to-understand preliminary healthcare information and guidance before consulting a medical professional.",
  solution: "Built a responsive health assistance platform integrating Python and interactive web interfaces to guide users, summarize health insights, and assist with query navigation.",
  technologies: ["Python", "Streamlit", "AI API", "HTML/CSS", "JavaScript"],
  features: [
    "Intelligent preliminary symptom assistance and guidance interface",
    "Clean, intuitive health parameter entry and visualization dashboard",
    "Fast query response processing for patient interaction",
    "Mobile-friendly responsive UI layout for multi-device access"
  ],
  githubUrl: "https://github.com/mokshithamonala/AROGYAMITRA-FINAL"
};

export const projects: Project[] = [
  featuredProject,
  {
    id: "smart-route",
    title: "Smart Route Optimization System",
    category: "Algorithms",
    description: "A smart route optimization system designed to identify efficient travel paths and resource allocations using algorithmic graph approaches.",
    problem: "Urban transit and delivery paths encounter delay bottlenecks without dynamic route analysis and pathfinding evaluation.",
    solution: "Implemented algorithmic path computation in C++/Python to evaluate optimal routes, distance calculations, and node navigation efficiently.",
    technologies: ["C++", "Python", "Data Structures", "Algorithms", "Graph Algorithms"],
    features: [
      "Shortest path calculation using graph traversal algorithms",
      "Dynamic route distance evaluation",
      "Modular data structure design for rapid lookup",
      "Interactive command/input evaluation"
    ],
    githubUrl: "https://github.com/mokshithamonala/SmartRoute"
  },
  {
    id: "campus-compass",
    title: "Campus Compass — Navigation Platform",
    category: "Frontend",
    description: "A campus information and navigation platform designed to help students discover campus resources, department locations, and events effortlessly.",
    problem: "New students and visitors frequently face confusion navigating large university grounds and identifying facility locations.",
    solution: "Designed an accessible web portal providing structured campus maps, category searches, and quick building resource lookup.",
    technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
    features: [
      "Interactive building and facility catalog",
      "Department and lab resource location directory",
      "Mobile-first responsive navigation UI",
      "Quick search filter for campus amenities"
    ],
    githubUrl: "https://github.com/mokshithamonala"
  },
  {
    id: "social-scraping",
    title: "Social Data Analytics & Web Scraping",
    category: "Other",
    description: "A Python-based project for automating web data extraction and performing analytics on collected social information.",
    problem: "Manual extraction of public web data for trend analysis is repetitive, slow, and error-prone.",
    solution: "Created Python scripts utilizing web scraping libraries to extract, clean, structure, and analyze public web metrics systematically.",
    technologies: ["Python", "Web Scraping", "Data Parsing", "BeautifulSoup / Requests"],
    features: [
      "Automated HTTP request handling and HTML parsing",
      "Clean structured data formatting and CSV output",
      "Filtering parameters for targeting specific content selectors",
      "Robust error handling for web query requests"
    ],
    githubUrl: "https://github.com/mokshithamonala/scrapping"
  },
  {
    id: "snappass-ai",
    title: "SnapPass-AI Open Source Contributions",
    category: "AI",
    description: "UI enhancements and responsive frontend contributions to AI-assisted open source tools within GSSoC 2026.",
    problem: "Open-source tools require seamless UI integration to make AI capabilities accessible to non-technical users.",
    solution: "Contributed responsive styling, layout fixes, and component improvements via GitHub pull requests.",
    technologies: ["JavaScript", "HTML/CSS", "Git", "GitHub Pull Requests"],
    features: [
      "Responsive navigation and layout polish",
      "Accessibility fix implementations",
      "Collaborative Git pull request workflow"
    ],
    githubUrl: "https://github.com/mokshithamonala"
  }
];
