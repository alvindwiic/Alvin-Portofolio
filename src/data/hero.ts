import type { HeroContent } from "../types";

export const heroContent: HeroContent = {
  headline: ["Hey, I'm Alvin.", "I build things", "and keep learning."],
  role: "Aspiring Frontend Developer | Information Systems Student",
  status: {
    label: "Open to work",
    detail: "Internship / Junior frontend",
  },
  note: "Work in progress, tapi progress-nya nyata.",
  primaryCta: { label: "View work", href: "#work" },
  secondaryCta: { label: "Download CV", href: "/cv-alvin.pdf", download: true },
};
