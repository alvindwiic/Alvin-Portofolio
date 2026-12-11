import { createContext } from "react";
import type { Language, SiteContent } from "../types";

export type LanguageContextValue = {
  lang: Language;
  setLang: (lang: Language) => void;
  content: SiteContent;
};

export const LanguageContext = createContext<LanguageContextValue | null>(null);
