export type CtaLink = {
  label: string;
  href: string;
  download?: boolean;
};

export type HeroContent = {
  headline: string[];
  role: string;
  status: {
    label: string;
    detail: string;
  };
  note: string;
  primaryCta: CtaLink;
  secondaryCta: CtaLink;
};

export type Project = {
  title: string;
  kind: string;
  description: string;
  tags: string[];
  tone: "cream" | "accent";
  demoUrl?: string;
  repoUrl?: string;
};

export type SkillGroup = {
  group: string;
  items: string[];
};

export type AboutContent = {
  heading: string;
  bio: string;
  skillGroups: SkillGroup[];
};

export type ContactContent = {
  heading: string[];
  text: string;
  email: string;
  links: CtaLink[];
};
