import "./Navbar.css";
import LanguageSwitch from "./LanguageSwitch";
import { useLanguage } from "../i18n/useLanguage";

type NavLink = {
  label: string;
  href: string;
  highlight?: boolean;
};

function Navbar() {
  const { content } = useLanguage();
  const { nav } = content;

  const navLinks: NavLink[] = [
    { label: nav.work, href: "#work" },
    { label: nav.about, href: "#about" },
    { label: nav.talk, href: "#contact", highlight: true },
  ];

  return (
    <header className="navbar">
      <a href="#" className="navbar__brand">
        ALVIN<sup>®</sup>
      </a>

      <div className="navbar__right">
        <nav className="navbar__links" aria-label={nav.ariaLabel}>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={
                link.highlight
                  ? "navbar__link navbar__link--highlight"
                  : "navbar__link"
              }
            >
              {link.label}
            </a>
          ))}
        </nav>

        <LanguageSwitch />
      </div>
    </header>
  );
}

export default Navbar;
