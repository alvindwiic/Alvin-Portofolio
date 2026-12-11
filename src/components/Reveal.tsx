import "./Reveal.css";
import { useEffect, useRef, useState, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  /** Jeda sebelum muncul, dalam milidetik (untuk efek berurutan) */
  delay?: number;
  /**
   * true  = efek diulang tiap kali bagian ini masuk layar lagi (bawaan)
   * false = efek hanya sekali, saat pertama kali terlihat
   */
  repeat?: boolean;
  className?: string;
};

// Banyak titik pantau (0, 0.05, 0.1, ... 1) supaya perubahan terlihat
// selalu terdeteksi, termasuk untuk bagian yang tingginya melebihi layar.
const THRESHOLDS = Array.from({ length: 21 }, (_, index) => index / 20);

// Membungkus konten supaya muncul halus saat masuk layar.
function Reveal({
  children,
  delay = 0,
  repeat = true,
  className = "",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(
    () => typeof IntersectionObserver === "undefined",
  );

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === "undefined") {
      return undefined;
    }
    // Mode sekali: kalau sudah tampil, tidak perlu memantau lagi
    if (!repeat && visible) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // Cukup terlihat: 15% bagian ini, atau 40% tinggi layar (untuk bagian yang tinggi)
          const enoughVisible =
            entry.intersectionRatio >= 0.15 ||
            entry.intersectionRect.height >= window.innerHeight * 0.4;

          if (entry.isIntersecting && enoughVisible) {
            setVisible(true);
            if (!repeat) observer.disconnect();
          } else if (repeat && !entry.isIntersecting) {
            // Sudah sepenuhnya keluar layar: siapkan untuk muncul lagi nanti
            setVisible(false);
          }
        }
      },
      { threshold: THRESHOLDS, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [repeat, visible]);

  const classes = `reveal ${visible ? "reveal--visible" : ""} ${className}`;

  return (
    <div
      ref={ref}
      className={classes.trim()}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export default Reveal;
