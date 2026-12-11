import "./LanguageSwitch.css";
import { useLanguage } from "../i18n/useLanguage";
import type { Language } from "../types";

type LanguageOption = {
  code: Language;
  label: string;
  name: string;
};

const options: LanguageOption[] = [
  { code: "en", label: "EN", name: "English" },
  { code: "id", label: "ID", name: "Bahasa Indonesia" },
];

function LanguageSwitch() {
  const { lang, setLang, content } = useLanguage();

  return (
    <div
      className="lang-switch"
      role="group"
      aria-label={content.nav.switchLabel}
    >
      {options.map((option) => (
        <button
          key={option.code}
          type="button"
          className="lang-switch__button"
          aria-pressed={lang === option.code}
          lang={option.code}
          title={option.name}
          onClick={() => setLang(option.code)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export default LanguageSwitch;
