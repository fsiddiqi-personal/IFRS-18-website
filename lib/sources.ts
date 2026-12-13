// The IFRS Foundation pages every fact on this site comes from.
// Each fact on a page points to one of these by its id ("S1", "S2"...).
// To add or fix a link, edit it here once.

export type Source = {
  id: string;
  title: string;
  url: string;
};

export const sources: Source[] = [
  {
    id: "S1",
    title: "IFRS Foundation — IFRS 18 Presentation and Disclosure in Financial Statements (standard page)",
    url: "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-18-presentation-and-disclosure-in-financial-statements/",
  },
  {
    id: "S2",
    title: "IFRS Foundation — IFRS 18 Project Summary, April 2024 (PDF, prepared by IFRS Foundation staff)",
    url: "https://www.ifrs.org/content/dam/ifrs/project/primary-financial-statements/ifrs-standard/projectsummary-ifrs18-april2024.pdf",
  },
  {
    id: "S3",
    title: "IFRS Foundation — IFRS 18 on one page, April 2024 (PDF)",
    url: "https://www.ifrs.org/content/dam/ifrs/project/primary-financial-statements/ifrs-standard/ifrs18-one-page-april2024.pdf",
  },
  {
    id: "S4",
    title: "IFRS Foundation — IFRS 18 supporting materials page",
    url: "https://www.ifrs.org/content/ifrs/home/supporting-implementation/supporting-materials-by-ifrs-standards/ifrs-18.html",
  },
];

// Finds a source by its id, e.g. getSource("S2").
export function getSource(id: string): Source {
  const found = sources.find((source) => source.id === id);
  if (!found) {
    throw new Error(`Unknown source id: ${id}`);
  }
  return found;
}
