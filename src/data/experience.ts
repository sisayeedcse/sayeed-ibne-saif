export type ExperienceItem = {
  id: string;
  title: string;
  organization: string;
  type: "professional" | "leadership";
  period: string;
  location: string;
  description: string;
  highlights: string[];
  tech?: string[];
};

export const experience: ExperienceItem[] = [
  {
    id: "freelance-web-dev",
    title: "Freelance Web Developer",
    organization: "Independent / International Clients",
    type: "professional",
    period: "Feb 2023 – May 2026",
    location: "Remote",
    description:
      "Developed and maintained client websites independently, managing the full project lifecycle from requirement gathering through delivery.",
    highlights: [
      "Analyzed client requirements and delivered website solutions end-to-end",
      "Developed and maintained WordPress and WooCommerce e-commerce sites",
      "Built custom PHP, HTML, CSS and JavaScript solutions for client needs",
      "Configured servers, domains, hosting environments and SSL certificates",
      "Diagnosed and resolved performance, compatibility and configuration issues",
      "Managed client communication, revisions and project timelines independently",
    ],
    tech: ["WordPress", "WooCommerce", "PHP", "MySQL", "HTML", "CSS", "JavaScript"],
  },
  {
    id: "glowbee-dev",
    title: "Website Developer & Manager",
    organization: "Glowbee Skincare",
    type: "professional",
    period: "Feb 2023 – May 2026",
    location: "Chattogram, Bangladesh",
    description:
      "Owned the complete web presence of a skincare brand — from development through ongoing performance improvement and digital operations.",
    highlights: [
      "Built and maintained the WooCommerce-based e-commerce website",
      "Implemented SEO strategies and tracked performance via Google Analytics",
      "Managed content, product listings, promotions and site configuration",
      "Continuously improved page speed, UX and conversion performance",
    ],
    tech: ["WordPress", "WooCommerce", "PHP", "SEO", "Google Analytics"],
  },
  {
    id: "ieee-chairperson",
    title: "Chairperson (2026) & General Secretary (2025)",
    organization: "IEEE Computer Society · Premier University Student Branch Chapter",
    type: "leadership",
    period: "2025 – 2026",
    location: "Chattogram, Bangladesh",
    description:
      "Lead chapter strategy, funded community technology programs, technical education initiatives and regional IEEE collaboration across Premier University and the IEEE CS Bangladesh Section.",
    highlights: [
      "Chairperson (2026) — lead chapter strategy, volunteer operations and IEEE-sanctioned technical programming",
      "General Secretary (2025) — coordinated chapter governance, events, announcements and technical reporting",
      "Additional Webmaster (2025) — designed, built and maintained the official branch website (ieeepusb.org)",
      "IEEE CS Bangladesh Section SAC Graphics Coordinator (2026) — national visual communications and outreach",
      "Co-organized and completed the 8-session IEEE AI/ML Bootcamp from foundations through applied workshops",
      "IEEE Computer Society BPC 2026 Funded Project (USD 5,400) — Empowering Khagrachari Youth through Technology and Digital Skills",
    ],
    tech: ["IEEE CS BPC 2026", "ieeepusb.org", "AI/ML Bootcamp", "SAC Bangladesh"],
  },
];
