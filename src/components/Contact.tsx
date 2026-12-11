import "./Contact.css";
import Reveal from "./Reveal";
import { socialIconFor } from "../icons";
import type { ContactContent } from "../types";

type ContactProps = ContactContent;

function Contact({ heading, text, email, links }: ContactProps) {
  return (
    <section className="contact" id="contact">
      <Reveal className="contact__inner">
        <h2 className="contact__heading">
          {heading.map((line) => (
            <span key={line} className="contact__line">
              {line}
            </span>
          ))}
        </h2>

        <p className="contact__text">{text}</p>

        <a href={`mailto:${email}`} className="contact__email">
          {email}
        </a>

        <ul className="contact__links">
          {links.map((link) => {
            // Logo dicari dari nama tautan: LinkedIn, GitHub, WhatsApp, Instagram
            const Icon = socialIconFor(link.label);

            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="contact__social"
                >
                  {Icon && (
                    <Icon className="contact__social-icon" aria-hidden="true" />
                  )}
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>
      </Reveal>
    </section>
  );
}

export default Contact;
