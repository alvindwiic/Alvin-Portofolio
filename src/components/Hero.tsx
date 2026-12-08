import "./Hero.css";
import type { HeroContent } from "../types";

type HeroProps = HeroContent;

function Hero({
  headline,
  role,
  status,
  note,
  primaryCta,
  secondaryCta,
}: HeroProps) {
  return (
    <section className="hero">
      <aside className="hero__status">
        <span className="hero__status-label">{status.label}</span>
        <span>{status.detail}</span>
      </aside>

      <h1 className="hero__headline">
        {headline.map((line) => (
          <span key={line} className="hero__line">
            {line}
          </span>
        ))}
      </h1>

      <p className="hero__role">{role}</p>

      <div className="hero__actions">
        <a
          href={primaryCta.href}
          className="hero__button hero__button--primary"
        >
          {primaryCta.label}
        </a>
        <a
          href={secondaryCta.href}
          download={secondaryCta.download}
          className="hero__button"
        >
          {secondaryCta.label}
        </a>
      </div>

      <p className="hero__note">{note}</p>
    </section>
  );
}

export default Hero;
