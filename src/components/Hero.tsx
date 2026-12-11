import "./Hero.css";
import ProfileCard from "./ProfileCard";
import type { HeroContent } from "../types";

type HeroProps = HeroContent;

function Hero({
  headline,
  role,
  status,
  note,
  photo,
  card,
  primaryCta,
  secondaryCta,
}: HeroProps) {
  return (
    <section className="hero">
      <div className="hero__content">
        <h1 className="hero__headline">
          {/* key memakai nomor baris (bukan teksnya) supaya saat bahasa berganti,
              elemennya tidak dibuat ulang dan animasi masuk tidak mengulang */}
          {headline.map((line, index) => (
            <span key={index} className="hero__line">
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
      </div>

      <div className="hero__card">
        <ProfileCard card={card} photo={photo} status={status} />
      </div>
    </section>
  );
}

export default Hero;
