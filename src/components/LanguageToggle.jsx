export default function LanguageToggle({ lang, setLang }) {
  return (
    <div className="toggle-pill" onClick={() => setLang(lang === "en" ? "fr" : "en")}>
      <div className={`toggle-slider ${lang}`}></div>
      <span className="toggle-option">EN</span>
      <span className="toggle-option">FR</span>
    </div>
  );
}
