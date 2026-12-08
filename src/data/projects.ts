import type { Project } from "../types";

export const projects: Project[] = [
  {
    title: "Shrine",
    kind: "Web app / E-commerce",
    description:
      "Dari codelab Material Components jadi toko online lengkap: login, keranjang, checkout, dan riwayat pesanan.",
    tags: ["Vite", "SCSS", "Material Components", "Netlify"],
    tone: "cream",
    // Isi dengan link aslimu, lalu hapus tanda // di depannya:
    // demoUrl: "https://....netlify.app",
    // repoUrl: "https://github.com/username/shrine",
  },
  {
    title: "This site",
    kind: "Personal portfolio",
    description:
      "Portofolio yang sedang kamu lihat. Dibangun dengan React dan TypeScript, desainnya dari Figma.",
    tags: ["React", "TypeScript", "Vite"],
    tone: "accent",
    // repoUrl: "https://github.com/username/alvin-portfolio",
  },
];
