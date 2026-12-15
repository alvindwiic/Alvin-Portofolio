import type { IconType } from "react-icons";
import {
  FaCss3Alt,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaInstagram,
  FaJs,
  FaLinkedinIn,
  FaReact,
  FaSass,
  FaWhatsapp,
} from "react-icons/fa6";
import { SiNetlify, SiTypescript, SiVercel, SiVite } from "react-icons/si";

// Kunci memakai huruf kecil. Tambah logo baru cukup dengan menambah satu baris.
const techIcons: Record<string, IconType> = {
  typescript: SiTypescript,
  react: FaReact,
  javascript: FaJs,
  html: FaHtml5,
  css: FaCss3Alt,
  scss: FaSass,
  vite: SiVite,
  git: FaGitAlt,
  github: FaGithub,
  netlify: SiNetlify,
  vercel: SiVercel,
};

const socialIcons: Record<string, IconType> = {
  linkedin: FaLinkedinIn,
  github: FaGithub,
  whatsapp: FaWhatsapp,
  instagram: FaInstagram,
};

/**
 * Mencari logo dari sebuah label teknologi.
 * "HTML & CSS" menghasilkan dua logo (HTML dan CSS);
 * nama yang tidak dikenal diabaikan, jadi hanya teksnya yang tampil.
 */
export function techIconsFor(label: string): IconType[] {
  return label
    .split(/&|\//)
    .map((part) => techIcons[part.trim().toLowerCase()])
    .filter((icon): icon is IconType => Boolean(icon));
}

export function socialIconFor(label: string): IconType | undefined {
  return socialIcons[label.trim().toLowerCase()];
}
