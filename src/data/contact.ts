import type { ContactContent, CtaLink, Language } from "../types";

// Sama untuk semua bahasa: email dan tautan sosial
const email = "alvindwiicahyo@gmail.com";

const links: CtaLink[] = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/alvin-dwicahyo/",
  },
  { label: "GitHub", href: "https://github.com/alvindwiic" },
  //{ label: "WhatsApp", href: "https://wa.me/6282258840582" },
  { label: "Instagram", href: "https://instagram.com/alvinndwiic_" },
];

export const contactContent: Record<Language, ContactContent> = {
  en: {
    heading: ["Got an opening?", "Let's talk."],
    text: "Open to internships and junior frontend roles. Send me a message and I'll reply as soon as I can.",
    email,
    copyLabel: "Copy email",
    copiedLabel: "Copied!",
    links,
  },
  id: {
    heading: ["Ada lowongan?", "Gas ngobrol."],
    text: "Terbuka untuk magang dan posisi junior frontend. Kirim pesan, saya balas secepatnya.",
    email,
    copyLabel: "Salin email",
    copiedLabel: "Tersalin!",
    links,
  },
};
