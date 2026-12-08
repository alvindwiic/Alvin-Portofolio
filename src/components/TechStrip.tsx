import "./TechStrip.css";

type TechStripProps = {
  items: string[];
};

function TechStrip({ items }: TechStripProps) {
  return (
    <div className="tech-strip">
      <ul className="tech-strip__list" aria-label="Technologies I use">
        {items.map((item) => (
          <li key={item} className="tech-strip__item">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TechStrip;
