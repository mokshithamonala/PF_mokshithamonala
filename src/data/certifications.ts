export interface CertificationItem {
  name: string;
  issuer: string;
  year: string;
  badge: string;
}

export const certificationsList: CertificationItem[] = [
  {
    name: "Microsoft AI Skills Fest 2026",
    issuer: "Microsoft",
    year: "2026",
    badge: "AI & Cloud"
  },
  {
    name: "NPTEL Technical Certification",
    issuer: "NPTEL / IIT",
    year: "2025",
    badge: "Computer Science"
  },
  {
    name: "MongoDB Atlas Certification",
    issuer: "MongoDB",
    year: "2025",
    badge: "Database"
  },
  {
    name: "HackerRank Python (Basic)",
    issuer: "HackerRank",
    year: "2024",
    badge: "Programming"
  },
  {
    name: "HackerRank MySQL (Basic)",
    issuer: "HackerRank",
    year: "2024",
    badge: "Database SQL"
  },
  {
    name: "NxtWave Generative AI Workshop",
    issuer: "NxtWave",
    year: "2025",
    badge: "GenAI"
  }
];
