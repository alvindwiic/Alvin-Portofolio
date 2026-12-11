import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { LanguageContext } from "./LanguageContext";
import { translations } from "./translations";
import type { Language } from "../types";

const STORAGE_KEY = "alvin-portfolio-lang";

function isLanguage(value: string | null): value is Language {
  return value === "en" || value === "id";
}

// Bahasa awal selalu Inggris. Kalau pengunjung pernah memilih, pilihannya diingat.
function readSavedLanguage(): Language {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (isLanguage(saved)) return saved;
  } catch {
    // penyimpanan browser tidak tersedia: pakai bahasa bawaan
  }
  return "en";
}

type LanguageProviderProps = {
  children: ReactNode;
};

export function LanguageProvider({ children }: LanguageProviderProps) {
  const [lang, setLangState] = useState<Language>(readSavedLanguage);

  const setLang = useCallback((next: Language) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // abaikan: pilihan tidak tersimpan, tapi situs tetap berfungsi
    }
  }, []);

  // Beri tahu browser dan pembaca layar bahasa halaman yang sedang tampil
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo(
    () => ({ lang, setLang, content: translations[lang] }),
    [lang, setLang],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}
