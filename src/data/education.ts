export type EducationItem = {
  id: string;
  degree: string;
  institution: string;
  period: string;
  location: string;
  cgpa: number;
  cgpaScale: number;
  coursework: string[];
};

export const education: EducationItem[] = [
  {
    id: "premier-university",
    degree: "Bachelor of Science in Computer Science and Engineering",
    institution: "Premier University",
    period: "Nov 2022 – Expected Feb 2027",
    location: "Chattogram, Bangladesh",
    cgpa: 3.8,
    cgpaScale: 4.0,
    coursework: [
      "Data Structures & Algorithms",
      "Database Systems",
      "Computer Networks",
      "Operating Systems",
      "Computer Architecture",
      "Cybersecurity",
      "Software Engineering",
      "Artificial Intelligence",
      "Machine Learning",
      "IoT",
      "Web Application Development",
      "Mobile Application Development",
    ],
  },
];
