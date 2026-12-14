interface Profile {
  name: string;
  siteTitle: string;
  siteDescription: string;
  edition: string;
  editionYear: number;
  roles: readonly string[];
  statement: string;
  introduction: string;
  writingDescription: string;
  email?: string;
}

export const profile: Profile = {
  name: "Teslim",
  siteTitle: "Teslim - Digital Portfolio",
  siteDescription:
    "The portfolio of Teslim Yussuph: Prompt Engineer, Digital/E-commerce Manager, and Front-End Engineer.",
  edition: "Vol. 01",
  editionYear: 2026,
  roles: [
    "Prompt Engineer.",
    "Digital/E-commerce Manager.",
    "Front-End Engineer.",
  ],
  statement: "I turn ideas into digital systems people can actually use.",
  introduction:
    "Working at the intersection of business thinking, technology, design, and digital execution.",
  writingDescription:
    "Writing on technology, business, design, digital systems, and things learned while building.",
};