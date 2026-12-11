import type { HeroContent, Language } from "../types";

export const heroContent: Record<Language, HeroContent> = {
  en: {
    headline: ["I'm Alvin Dwi Cahyo"],
    role: "Aspiring Frontend Developer | Information Systems Student",
    status: {
      label: "Open to work",
      detail: "Internship / Junior frontend",
    },
    note: "I build things, and keep learning",
    photo: {
      src: "/images/alvin.webp",
      alt: "Portrait of Alvin Dwi Cahyo",
    },
    card: {
      header: "Portfolio ID",
      name: "Alvin Dwi Cahyo",
      role: "Aspiring Frontend Developer",
      details: [
        { label: "School", value: "Universitas Terbuka" },
        { label: "Major", value: "Information Systems" },
        { label: "Focus", value: "React + TypeScript" },
      ],
      backTitle: "Get in touch",
      flipLabel: "Flip card",
      flipBackLabel: "Flip back",
    },
    primaryCta: { label: "View work", href: "#work" },
    secondaryCta: {
      label: "Download CV",
      href: "/CV Alvin Dwi Cahyo-New-EN.pdf",
      download: true,
    },
  },
  id: {
    headline: ["Saya Alvin Dwi Cahyo"],
    role: "Calon Frontend Developer | Mahasiswa Sistem Informasi",
    status: {
      label: "Terbuka untuk bekerja",
      detail: "Magang / Junior frontend",
    },
    note: "Saya membuat banyak hal, dan terus belajar",
    photo: {
      src: "/images/alvin.webp",
      alt: "Potret Alvin Dwi Cahyo",
    },
    card: {
      header: "ID Portofolio",
      name: "Alvin Dwi Cahyo",
      role: "Calon Frontend Developer",
      details: [
        { label: "Kampus", value: "Universitas Terbuka" },
        { label: "Jurusan", value: "Sistem Informasi" },
        { label: "Fokus", value: "React + TypeScript" },
      ],
      backTitle: "Hubungi saya",
      flipLabel: "Balik kartu",
      flipBackLabel: "Balik lagi",
    },
    primaryCta: { label: "Lihat karya", href: "#work" },
    // Kalau nanti punya CV berbahasa Indonesia, ganti href-nya, misalnya "/cv-alvin-id.pdf"
    secondaryCta: {
      label: "Unduh CV",
      href: "/CV Alvin Dwi Cahyo-New-ID.pdf",
      download: true,
    },
  },
};
