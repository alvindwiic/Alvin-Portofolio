import "./Contact.css";
import type { ContactContent } from "../types";

type ContactProps = ContactContent;

function Contact({ heading, text, email, links }: ContactProps) {
  return (
    <section className="contact" id="contact">
      <h2 className="contact__heading">
        {heading.map((line) => (
          <span key={line} className="contact__line">
            {line}
          </span>
        ))}
      </h2>

      <p className="contact__text">{text}</p>

      <a href={`mailto:${email}`} className="contact__email">
        {email} ↗
      </a>

      <ul className="contact__links">
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href} target="_blank" rel="noreferrer">
              {link.label} ↗
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Contact;
