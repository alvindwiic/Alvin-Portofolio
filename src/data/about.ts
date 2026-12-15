import type { AboutContent, Language } from "../types";

export const aboutContent: Record<Language, AboutContent> = {
  en: {
    heading: "Nice to meet you.",
    bio: "Information Systems student at Universitas Terbuka focused on frontend development with React and TypeScript. Before transitioning into tech, I worked as a machine operator—an environment that trained me in precision, reliability, and troubleshooting under tight standards. I apply that same discipline when building web apps: from turning a Material Components codelab into a full storefront (Shrine), integrating live APIs (Weather App), to engineering this bilingual portfolio from scratch. I'm looking for an internship or junior frontend role where I can contribute to real products, learn from experienced engineers, and grow fast.",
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
    bio: "Mahasiswa Sistem Informasi di Universitas Terbuka yang berfokus pada pengembangan frontend dengan React dan TypeScript. Sebelum beralih ke bidang teknologi, saya bekerja sebagai operator mesin—pengalaman yang membentuk ketelitian, disiplin, dan kemampuan problem-solving di bawah standar kerja yang ketat. Sikap kerja yang sama saya bawa saat membangun aplikasi web: mulai dari mengembangkan codelab Material Components menjadi toko online lengkap (Shrine), mengintegrasikan REST API (Weather App), hingga membangun portofolio dwibahasa ini dari nol. Saya terbuka untuk kesempatan magang atau posisi junior frontend agar bisa berkontribusi pada produk nyata dan terus berkembang bersama tim.",
    skillGroups: [
      { group: "Sedang dipelajari", items: ["React", "TypeScript"] },
      {
        group: "Dipakai di proyek saya",
        items: ["HTML & CSS", "JavaScript", "SCSS", "Vite", "Git"],
      },
    ],
  },
};
