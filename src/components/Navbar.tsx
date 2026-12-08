import "./Navbar.css";

type NavLink = {
  label: string;
  href: string;
  highlight?: boolean;
};

const navLinks: NavLink[] = [
  { label: "01 / Work", href: "#work" },
  { label: "02 / About", href: "#about" },
  { label: "LET'S TALK ↗", href: "#contact", highlight: true },
];

function Navbar() {
  return (
    <header className="navbar">
      <a href="#" className="navbar__brand">
        ALVIN<sup>®</sup>
      </a>

      <nav className="navbar__links" aria-label="Main navigation">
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
    </header>
  );
}

export default Navbar;
