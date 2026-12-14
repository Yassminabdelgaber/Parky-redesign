import { useLang } from "../../i18n/LangContext.jsx";
import Reveal from "../Reveal/Reveal.jsx";
import "./Features.css";

const ICONS = ["M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11zm0-9v-4", "M3 11 21 3l-8 18-2-8z", "M5 5h14v15H5zM5 10h14M8 3v4m8-4v4m-7 8 2 2 4-4", "M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zm-3 9 2 2 4-4"];
const tilt = (e) => {
  if (e.pointerType !== "mouse") return;
  const r = e.currentTarget.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
  e.currentTarget.style.cssText = `--x:${x * 100}%;--y:${y * 100}%;transform:perspective(800px) rotateX(${(0.5 - y) * 5}deg) rotateY(${(x - 0.5) * 5}deg)`;
};

export default function Features() {
  const { t } = useLang();
  return (
    <section className="bento" id="features">
      <div className="container">
        <h2>{t.feat.title}</h2>
        <div className="bento__grid">
          {t.feat.cards.map((c, i) => (
            <Reveal key={i} delay={i * 90}>
              <article onPointerMove={tilt} onPointerLeave={(e) => (e.currentTarget.style.cssText = "")}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d={ICONS[i]} /></svg>
                <h3>{c.t}</h3><p>{c.s}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
