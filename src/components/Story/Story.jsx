import { useEffect, useRef, useState } from "react";
import { useLang } from "../../i18n/LangContext.jsx";
import X from "../../i18n/extra.js";
import "./Story.css";

export default function Story() {
  const { lang } = useLang();
  const ref = useRef(null);
  const [i, setI] = useState(0);
  const images = ["/parking-cars-realistic.jpg", `/hero-design-${lang}.webp`, "/hero-cars.jpg"];
  useEffect(() => {
    const on = () => {
      const r = ref.current.getBoundingClientRect();
      const k = -r.top / (r.height - window.innerHeight);
      setI(Math.max(0, Math.min(2, Math.floor(k * 3))));
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <section className="story" ref={ref}>
      <span id="about" /><span id="how" />
      <div className="story__stick">
        {images.map((src, n) => <img key={n} src={src} alt="" loading="lazy" className={n === i ? "on" : ""} />)}
        <div className="story__cards">
          {X[lang].scenes.map(([t, s], n) => (
            <article key={n} className={n === i ? "on" : ""}><h2>{t}</h2><p>{s}</p></article>
          ))}
        </div>
      </div>
    </section>
  );
}
