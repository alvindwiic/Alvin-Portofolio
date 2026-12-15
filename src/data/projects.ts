import type { Language, Project } from "../types";

type ProjectId = "shrine" | "site" | "weatherApp";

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
  highlights: string[];
  imageAlt: string;
};

// Bagian yang sama di semua bahasa: tag, warna, file gambar, dan link
const baseProjects: ProjectBase[] = [
  {
    id: "shrine",
    tags: ["Vite", "SCSS", "Material Components", "Netlify"],
    tone: "cream",
    imageSrc: "/images/shrine.jpg",
    demoUrl: "https://shrineapp.netlify.app/",
    repoUrl: "https://github.com/alvindwiic/E-comerce-L1-",
  },
  {
    id: "weatherApp",
    tags: ["React", "TypeScript", "Vite", "CSS", "OpenWeather API", "Vercel"],
    tone: "accent",
    imageSrc: "/images/weatherApp.png",
    demoUrl: "https://weatherapp-alvin.vercel.app",
    repoUrl: "https://github.com/alvindwiic/WeatherApp",
  },
  {
    id: "site",
    tags: ["React", "TypeScript", "Vite", "CSS"],
    tone: "accent",
    imageSrc: "/images/og-image.png",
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
        "A Material Components codelab expanded into a complete online storefront with authentication and order tracking.",
      highlights: [
        "Built end-to-end e-commerce flows: login, cart state, checkout, and order history",
        "Styled responsive product views using Material Components and modular SCSS",
        "Configured production bundling with Vite and deployed to Netlify",
      ],
      imageAlt: "Shrine home page showing the product list",
    },
    weatherApp: {
      title: "Weather App",
      kind: "Web app / Weather",
      description:
        "A real-time weather forecast app built with React and TypeScript using the OpenWeather API.",
      highlights: [
        "Fetched and typed live weather responses from the OpenWeather REST API",
        "Handled loading, error, and city search states cleanly in React + TypeScript",
        "Built a responsive interface with custom CSS and deployed on Vercel",
      ],
      imageAlt: "Weather app showing current conditions",
    },
    site: {
      title: "This site",
      kind: "Personal portfolio",
      description:
        "The portfolio you're viewing, designed in Figma and engineered from scratch without UI frameworks.",
      highlights: [
        "Bilingual (EN/ID) architecture using React Context, custom hooks, and strict TypeScript types",
        "Interactive 3D tilt/flip ID card, IntersectionObserver reveals, and reduced-motion support",
        "Responsive layout using CSS Grid, Flexbox, clamp(), and container queries",
      ],
      imageAlt: "Alvin's personal portfolio preview",
    },
  },
  id: {
    shrine: {
      title: "Shrine",
      kind: "Web app / E-commerce",
      description:
        "Pengembangan codelab Material Components menjadi toko online lengkap dengan autentikasi dan riwayat pesanan.",
      highlights: [
        "Membangun alur e-commerce lengkap: login, state keranjang, checkout, dan riwayat pesanan",
        "Menata tampilan produk responsif dengan Material Components dan SCSS modular",
        "Mengonfigurasi build produksi dengan Vite dan deploy ke Netlify",
      ],
      imageAlt: "Halaman utama Shrine yang menampilkan daftar produk",
    },
    weatherApp: {
      title: "Weather App",
      kind: "Web app / Cuaca",
      description:
        "Aplikasi prakiraan cuaca real-time yang dibangun dengan React dan TypeScript menggunakan OpenWeather API.",
      highlights: [
        "Mengambil dan memetakan data cuaca langsung dari OpenWeather REST API",
        "Menangani state loading, error, dan pencarian kota secara rapi di React + TypeScript",
        "Antarmuka responsif dengan CSS kustom dan deployment di Vercel",
      ],
      imageAlt: "Tampilan Weather App yang menampilkan kondisi cuaca saat ini",
    },
    site: {
      title: "Situs ini",
      kind: "Portofolio pribadi",
      description:
        "Portofolio yang sedang kamu lihat, didesain di Figma dan dibangun dari nol tanpa framework UI.",
      highlights: [
        "Arsitektur dwibahasa (EN/ID) dengan React Context, custom hook, dan validasi TypeScript",
        "Kartu ID interaktif 3D tilt/flip, animasi scroll IntersectionObserver, dan dukungan reduce-motion",
        "Layout responsif dengan CSS Grid, Flexbox, clamp(), dan container queries",
      ],
      imageAlt: "Pratinjau situs portofolio Alvin",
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
      highlights: text.highlights,
      image: imageSrc ? { src: imageSrc, alt: text.imageAlt } : undefined,
    };
  });
}

export const projects: Record<Language, Project[]> = {
  en: buildProjects("en"),
  id: buildProjects("id"),
};
