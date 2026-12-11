import "./Intro.css";
import { useEffect, useState } from "react";

const NAME = "PORTOFOLIO";
// Harus sama dengan total durasi animasi di Intro.css (jeda 1.6s + gerak keluar 0.7s)
const TOTAL_MS = 2300;

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

// Layar pembuka singkat: nama muncul huruf demi huruf, lalu layar naik ke atas.
function Intro() {
  const [visible, setVisible] = useState(() => !prefersReducedMotion());

  useEffect(() => {
    if (!visible) return undefined;
    const timer = window.setTimeout(() => setVisible(false), TOTAL_MS);
    return () => window.clearTimeout(timer);
  }, [visible]);

  if (!visible) return null;

  return (
    <div className="intro" aria-hidden="true">
      <p className="intro__name">
        {NAME.split("").map((letter, index) => (
          <span key={`${letter}-${index}`} className="intro__mask">
            <span
              className="intro__letter"
              style={{ animationDelay: `${index * 80}ms` }}
            >
              {letter}
            </span>
          </span>
        ))}
        <span className="intro__mask">
          <span
            className="intro__letter intro__dot"
            style={{ animationDelay: `${NAME.length * 80}ms` }}
          >
            .
          </span>
        </span>
      </p>
    </div>
  );
}

export default Intro;
