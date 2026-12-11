import type { Language, Project } from "../types";

type ProjectId = "shrine" | "site";

type ProjectBase = {
  id: ProjectId;
  tags: string[];
  tone: Project["tone"];
  imageSrc?: string;
  demoUrl?: string;
  repoUrl?: string;
};

type ProjectText = {
  title: string;
  kind: string;
  description: string;
  imageAlt: string;
};

// Bagian yang sama di semua bahasa: tag, warna, file gambar, dan link
const baseProjects: ProjectBase[] = [
  {
    id: "shrine",
    tags: ["Vite", "SCSS", "Material Components", "Netlify"],
    tone: "cream",
    imageSrc: "/images/shrine.jpg",
    demoUrl: "https://radiant-buttercream-d60070.netlify.app/",
    repoUrl: "https://github.com/alvindwiic/E-comerce-L1-",
  },
  {
    id: "site",
    tags: ["React", "TypeScript", "Vite"],
    tone: "accent",
    repoUrl: "https://github.com/alvindwiic/Alvin-Portofolio",
  },
];

// Teks yang berbeda per bahasa
const texts: Record<Language, Record<ProjectId, ProjectText>> = {
  en: {
    shrine: {
      title: "Shrine",
      kind: "Web app / E-commerce",
      description:
        "A Material Components codelab turned into a full online store: login, cart, checkout, and order history.",
      imageAlt: "Shrine home page showing the product list",
    },
    site: {
      title: "This site",
      kind: "Personal portfolio",
      description:
        "The portfolio you're looking at. Built with React and TypeScript, designed in Figma.",
      imageAlt: "",
    },
  },
  id: {
    shrine: {
      title: "Shrine",
      kind: "Web app / E-commerce",
      description:
        "Dari codelab Material Components jadi toko online lengkap: login, keranjang, checkout, dan riwayat pesanan.",
      imageAlt: "Halaman utama Shrine yang menampilkan daftar produk",
    },
    site: {
      title: "Situs ini",
      kind: "Portofolio pribadi",
      description:
        "Portofolio yang sedang kamu lihat. Dibangun dengan React dan TypeScript, desainnya dari Figma.",
      imageAlt: "",
    },
  },
};

function buildProjects(lang: Language): Project[] {
  return baseProjects.map(({ imageSrc, ...base }) => {
    const text = texts[lang][base.id];

    return {
      ...base,
      title: text.title,
      kind: text.kind,
      description: text.description,
      image: imageSrc ? { src: imageSrc, alt: text.imageAlt } : undefined,
    };
  });
}

export const projects: Record<Language, Project[]> = {
  en: buildProjects("en"),
  id: buildProjects("id"),
};
