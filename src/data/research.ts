export type ResearchPublication = {
  slug: string;
  shortTitle: string;
  title: string;
  venue: string;
  publicationType: string;
  date: string;
  authors: string[];
  highlightAuthor: string;
  dataset: string;
  baselineFeatures: number;
  selectedFeatures: number;
  reductionPercent: number;
  selectors: string[];
  metrics: string[];
  summary: string;
  caseStudyHref: string;
};

export const researchPublications: ResearchPublication[] = [
  {
    slug: "effinids",
    shortTitle: "EffiNIDS",
    title:
      "EffiNIDS: A Computation-Aware Feature Selection Approach for High-Performance Network Intrusion Detection Systems",
    venue: "IEEE Computer Society Bangladesh Chapter Symposium 2026",
    publicationType: "Accepted & Presented Extended Abstract",
    date: "Dec 4–5, 2026",
    authors: ["Md. Azmayen", "Nusrath Saqi", "Sayeed Ibne Saif"],
    highlightAuthor: "Sayeed Ibne Saif",
    dataset: "UNSW-NB15",
    baselineFeatures: 194,
    selectedFeatures: 97,
    reductionPercent: 50,
    selectors: ["Mutual Information", "Random Forest"],
    metrics: ["Accuracy", "F1-score", "Macro F1-score", "False-Positive Rate"],
    summary:
      "Investigates computation-aware feature selection on the UNSW-NB15 dataset, comparing a 194-feature baseline against Mutual Information and Random Forest selectors reduced to 97 features (50% dimensionality reduction) across accuracy, F1-score, macro F1-score, and false-positive rate.",
    caseStudyHref: "/projects/effinids",
  },
];
