import "./ProfileCard.css";
import { useRef, useState, type PointerEvent } from "react";
import { FaEnvelope } from "react-icons/fa6";
import { socialIconFor, techIconsFor } from "../icons";
import { techStack } from "../data/tech";
import { useLanguage } from "../i18n/useLanguage";
import type { CardContent, HeroContent, ImageSource } from "../types";

// Kemiringan maksimum kartu saat kursor di tepi, dalam derajat
const MAX_TILT = 10;

type ProfileCardProps = {
  card: CardContent;
  photo: ImageSource;
  status: HeroContent["status"];
};

function ProfileCard({ card, photo, status }: ProfileCardProps) {
  const { content } = useLanguage();
  const { email, links } = content.contact;

  const cardRef = useRef<HTMLDivElement>(null);
  const [flipped, setFlipped] = useState(false);
  const [reduceMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  const year = new Date().getFullYear();
  const stackIcons = techStack.flatMap((item) => techIconsFor(item));

  // Kartu miring mengikuti kursor. Nilainya ditulis langsung ke variabel CSS
  // (bukan lewat state React) supaya tetap mulus dan tidak membuat render ulang.
  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const element = cardRef.current;
    if (!element || reduceMotion || event.pointerType === "touch") return;

    const rect = element.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    element.style.setProperty("--ry", `${(x - 0.5) * 2 * MAX_TILT}deg`);
    element.style.setProperty("--rx", `${(0.5 - y) * 2 * MAX_TILT}deg`);
    element.style.setProperty("--mx", `${x * 100}%`);
    element.style.setProperty("--my", `${y * 100}%`);
    element.dataset.tilting = "true";
  }

  function handlePointerLeave() {
    const element = cardRef.current;
    if (!element) return;

    element.style.setProperty("--rx", "0deg");
    element.style.setProperty("--ry", "0deg");
    delete element.dataset.tilting;
  }

  return (
    <div className="id-card-wrap">
      <div
        ref={cardRef}
        className="id-card"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <span className="id-card__strap" aria-hidden="true" />

        <div className="id-card__float">
          <div className="id-card__tilt">
            <div
              className={
                flipped
                  ? "id-card__inner id-card__inner--flipped"
                  : "id-card__inner"
              }
            >
              {/* Sisi depan */}
              <div
                className="id-card__face id-card__front"
                aria-hidden={flipped}
              >
                <div className="id-card__band">
                  <span className="id-card__slot" />
                  <span>{card.header}</span>
                  <span>{year}</span>
                </div>

                <div className="id-card__photo">
                  <img src={photo.src} alt={photo.alt} decoding="async" />
                  <div className="id-card__status">
                    <span className="id-card__status-dot" aria-hidden="true" />
                    <span>
                      <strong className="id-card__status-label">
                        {status.label}
                      </strong>
                      <span className="id-card__status-detail">
                        {status.detail}
                      </span>
                    </span>
                  </div>
                </div>

                <div className="id-card__identity">
                  <p className="id-card__name">{card.name}</p>
                  <p className="id-card__role">{card.role}</p>
                </div>

                <dl className="id-card__details">
                  {card.details.map((detail) => (
                    <div key={detail.label} className="id-card__detail">
                      <dt>{detail.label}</dt>
                      <dd>{detail.value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="id-card__footer">
                  <div className="id-card__stack" aria-hidden="true">
                    {stackIcons.map((Icon, index) => (
                      <Icon key={index} />
                    ))}
                  </div>
                  <span className="id-card__barcode" aria-hidden="true" />
                </div>

                <span className="id-card__glare" aria-hidden="true" />
              </div>

              {/* Sisi belakang */}
              <div
                className="id-card__face id-card__back"
                aria-hidden={!flipped}
              >
                <div className="id-card__band">
                  <span className="id-card__slot" />
                  <span>{card.header}</span>
                  <span>{year}</span>
                </div>

                <div className="id-card__back-body">
                  <h3 className="id-card__back-title">{card.backTitle}</h3>

                  <ul className="id-card__links">
                    <li>
                      <a
                        className="id-card__link"
                        href={`mailto:${email}`}
                        tabIndex={flipped ? 0 : -1}
                      >
                        <FaEnvelope aria-hidden="true" />
                        <span className="id-card__link-text">{email}</span>
                      </a>
                    </li>
                    {links.map((link) => {
                      const Icon = socialIconFor(link.label);

                      return (
                        <li key={link.href}>
                          <a
                            className="id-card__link"
                            href={link.href}
                            target="_blank"
                            rel="noreferrer"
                            tabIndex={flipped ? 0 : -1}
                          >
                            {Icon && <Icon aria-hidden="true" />}
                            <span className="id-card__link-text">
                              {link.label}
                            </span>
                            <span aria-hidden="true">↗</span>
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="id-card__footer">
                  <span className="id-card__back-name">{card.name}</span>
                  <span className="id-card__barcode" aria-hidden="true" />
                </div>

                <span className="id-card__glare" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        className="id-card__flip"
        aria-pressed={flipped}
        onClick={() => setFlipped((value) => !value)}
      >
        ↻ {flipped ? card.flipBackLabel : card.flipLabel}
      </button>
    </div>
  );
}

export default ProfileCard;
