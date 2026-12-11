import type { Language, UiText } from "../types";

export const uiText: Record<Language, UiText> = {
  en: {
    nav: {
      ariaLabel: "Main navigation",
      work: "Work",
      about: "About",
      talk: "Let's talk",
      switchLabel: "Language",
    },
    techLabel: "Technologies I use",
    projectsSection: {
      title: "Things I've built",
      intro: "Learning by building. Here's what I've made so far.",
    },
    footer: {
      built: "Built with React + TypeScript.",
      backToTop: "Back to top ↑",
    },
  },
  id: {
    nav: {
      ariaLabel: "Navigasi utama",
      work: "Karya",
      about: "Tentang",
      talk: "Ngobrol yuk",
      switchLabel: "Bahasa",
    },
    techLabel: "Teknologi yang saya pakai",
    projectsSection: {
      title: "Yang sudah saya buat",
      intro: "Belajar sambil bikin. Ini hasilnya sejauh ini.",
    },
    footer: {
      built: "Dibuat dengan React + TypeScript.",
      backToTop: "Kembali ke atas ↑",
    },
  },
};
