export type ProjectCaseStudyMetric = {
  value: string;
  label: string;
};

export type ProjectCaseStudyCardPattern =
  | "tokens"
  | "form"
  | "dashboard"
  | "browser"
  | "mobile"
  | "social"
  | "photo";

export type ProjectCaseStudyCardTone = "warm" | "neutral" | "soft";

export type ProjectCaseStudyCard = {
  title: string;
  description: string;
  label?: string;
  pattern: ProjectCaseStudyCardPattern;
  tone?: ProjectCaseStudyCardTone;
};

export type ProjectCaseStudySectionLayout = "feature" | "grid" | "triptych";

export type ProjectCaseStudySection = {
  eyebrow: string;
  title: string;
  description: string;
  layout: ProjectCaseStudySectionLayout;
  cards: ProjectCaseStudyCard[];
};

export type ProjectCaseStudy = {
  slug: string;
  heroCategory: string;
  heroYear: string;
  roles: string[];
  intro: string[];
  metrics: ProjectCaseStudyMetric[];
  visualSystem: {
    label: string;
    description: string;
    cards: ProjectCaseStudyCard[];
  };
  responsive: {
    label: string;
    description: string;
    cards: ProjectCaseStudyCard[];
  };
  portalSections: ProjectCaseStudySection[];
  eventSection: ProjectCaseStudySection;
  closingGallery: ProjectCaseStudyCard[];
  outro: string;
};
