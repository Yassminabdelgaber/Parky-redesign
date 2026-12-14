import { Link } from "react-router-dom";
import { useLang } from "../../i18n/LangContext.jsx";
import X from "../../i18n/extra.js";
import "./Partner.css";

export default function Partner() {
  const { t, lang } = useLang();
  const p = t.partner;
  return (
    <section className="pt" id="why">
      <img src="/parking-cars-realistic.jpg" alt="" loading="lazy" />
      <div className="container pt__box">
        <h2>{p.title} {p.titleB}</h2>
        <p>{p.perks.join(lang === "ar" ? "، " : ", ")}</p>
        <div className="pt__cta">
          <Link to="/partner" className="pcta">{X[lang].partner}</Link>
          <Link to="/guard" className="pcta">{X[lang].guard}</Link>
        </div>
      </div>
    </section>
  );
}
