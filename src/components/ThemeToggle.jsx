export default function ThemeToggle({ theme, setTheme }) {
  return (
    <div className="toggle-pill" onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
      <div className={`toggle-slider ${theme}`}></div>
      <span className="toggle-option">☀️</span>
      <span className="toggle-option">🌙</span>
    </div>
  );
}
