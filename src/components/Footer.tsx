import "./Footer.css";

type FooterProps = {
  built: string;
  backToTop: string;
};

function Footer({ built, backToTop }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <p className="footer__text">
        © {year} Alvin. {built}
      </p>
      <a href="#" className="footer__top">
        {backToTop}
      </a>
    </footer>
  );
}

export default Footer;
