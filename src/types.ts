export type Language = "en" | "id";

export type CtaLink = {
  label: string;
  href: string;
  download?: boolean;
};

export type ImageSource = {
  src: string;
  alt: string;
};

// Teks untuk kartu ID di hero
export type CardContent = {
  header: string;
  name: string;
  role: string;
  details: { label: string; value: string }[];
  backTitle: string;
  flipLabel: string;
  flipBackLabel: string;
};

export type HeroContent = {
  headline: string[];
  role: string;
  status: {
    label: string;
    detail: string;
  };
  note: string;
  photo: ImageSource;
  card: CardContent;
  primaryCta: CtaLink;
  secondaryCta: CtaLink;
};

export type Project = {
  id: string;
  title: string;
  kind: string;
  description: string;
  highlights?: string[];
  tags: string[];
  tone: "cream" | "accent";
  image?: ImageSource;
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
  copyLabel: string;
  copiedLabel: string;
  links: CtaLink[];
};

// Teks antarmuka yang tidak masuk ke bagian lain (navbar, judul bagian, footer)
export type UiText = {
  nav: {
    ariaLabel: string;
    work: string;
    about: string;
    talk: string;
    switchLabel: string;
  };
  techLabel: string;
  projectsSection: {
    title: string;
    intro: string;
  };
  footer: {
    built: string;
    backToTop: string;
  };
};

// Semua teks situs untuk satu bahasa
export type SiteContent = UiText & {
  hero: HeroContent;
  projects: Project[];
  about: AboutContent;
  contact: ContactContent;
};
