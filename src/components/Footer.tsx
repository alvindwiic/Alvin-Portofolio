import "./Footer.css";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <p className="footer__text">
        © {year} Alvin. Built with React + TypeScript.
      </p>
      <a href="#" className="footer__top">
        Back to top ↑
      </a>
    </footer>
  );
}

export default Footer;
