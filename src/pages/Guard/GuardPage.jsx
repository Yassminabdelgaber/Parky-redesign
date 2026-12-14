import { useState } from "react";
import { useLang } from "../../i18n/LangContext.jsx";
import X from "../../i18n/extra.js";
import "../../components/JoinForm/JoinForm.css";

export default function GuardPage() {
  const { lang } = useLang();
  const g = X[lang].g;
  const [tried, setTried] = useState(false);
  const types = ["text", "tel", "email", "text"];
  return (
    <main className="guard">
      <form className="join__card" onSubmit={(e) => { e.preventDefault(); setTried(true); }} onChange={() => setTried(false)}>
        <h1>{g.title}</h1><p>{g.sub}</p>
        {types.map((type, i) => (
          <div className="field" key={i}>
            <label htmlFor={`g${i}`}>{g.f[i]}</label>
            <input id={`g${i}`} type={type} dir={i === 1 || i === 2 ? "ltr" : "auto"} required />
          </div>
        ))}
        <div className="field">
          <label htmlFor="g4">{g.f[4]}</label>
          <select id="g4" required defaultValue=""><option value="" disabled>—</option>{g.shifts.map((s) => <option key={s}>{s}</option>)}</select>
        </div>
        <button className="pcta pcta--solid">{g.btn}</button>
        {tried && <p role="alert">{g.no}</p>}
      </form>
    </main>
  );
}
