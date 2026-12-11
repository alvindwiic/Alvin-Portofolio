import type { AboutContent, Language } from "../types";

export const aboutContent: Record<Language, AboutContent> = {
  en: {
    heading: "Nice to meet you.",
    bio: "Information Systems student at Universitas Terbuka, learning frontend with React and TypeScript. I took a Material Components codelab (Shrine) and grew it into a full shop app with cart, checkout, and deployment. Now I'm building this portfolio the same way. Looking for an internship or junior frontend role where I can ship real features and keep growing.",
    skillGroups: [
      { group: "Learning now", items: ["React", "TypeScript"] },
      {
        group: "Used in my projects",
        items: ["HTML & CSS", "JavaScript", "SCSS", "Vite", "Git"],
      },
    ],
  },
  id: {
    heading: "Kenalan dulu.",
    bio: "Mahasiswa Sistem Informasi di Universitas Terbuka yang sedang belajar frontend dengan React dan TypeScript. Saya mengembangkan codelab Material Components (Shrine) menjadi aplikasi toko lengkap dengan keranjang, checkout, dan deployment. Sekarang saya membangun portofolio ini dengan cara yang sama. Saya mencari magang atau posisi junior frontend di mana saya bisa mengerjakan fitur nyata dan terus berkembang.",
    skillGroups: [
      { group: "Sedang dipelajari", items: ["React", "TypeScript"] },
      {
        group: "Dipakai di proyek saya",
        items: ["HTML & CSS", "JavaScript", "SCSS", "Vite", "Git"],
      },
    ],
  },
};
