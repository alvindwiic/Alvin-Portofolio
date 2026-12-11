import "./TechStrip.css";
import { techIconsFor } from "../icons";

type TechListProps = {
  items: string[];
  /** Salinan hiasan untuk efek berjalan: disembunyikan dari pembaca layar */
  decorative?: boolean;
};

function TechList({ items, decorative = false }: TechListProps) {
  return (
    <ul className="tech-strip__list" aria-hidden={decorative || undefined}>
      {items.map((item) => (
        <li key={item} className="tech-strip__item">
          {techIconsFor(item).map((Icon, index) => (
            <Icon key={index} className="tech-strip__icon" aria-hidden="true" />
          ))}
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

type TechStripProps = {
  items: string[];
  label: string;
};

function TechStrip({ items, label }: TechStripProps) {
  return (
    <section className="tech-strip" aria-label={label}>
      {/* Empat salinan daftar yang sama, digeser terus ke kiri tanpa putus */}
      <div className="tech-strip__track">
        <TechList items={items} />
        <TechList items={items} decorative />
        <TechList items={items} decorative />
        <TechList items={items} decorative />
      </div>
    </section>
  );
}

export default TechStrip;
