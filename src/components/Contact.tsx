import { useEffect, useState } from "react";
import "./Contact.css";
import Reveal from "./Reveal";
import { socialIconFor } from "../icons";
import type { ContactContent } from "../types";

type ContactProps = ContactContent;

function Contact({
  heading,
  text,
  email,
  copyLabel,
  copiedLabel,
  links,
}: ContactProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      // Fallback tidak diperlukan karena tautan mailto tetap tersedia
    }
  }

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

        <div className="contact__email-row">
          <a href={`mailto:${email}`} className="contact__email">
            {email}
          </a>
          <button
            type="button"
            onClick={handleCopy}
            className="contact__copy"
            aria-live="polite"
          >
            {copied ? copiedLabel : copyLabel}
          </button>
        </div>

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
