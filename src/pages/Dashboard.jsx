import { useState } from "react";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

import PlayerSelector from "../components/ChoosePlayer";
import PlayerChart from "../components/PlayerChart";

import TeamSelector from "../components/ChooseTeam";
import TeamChart from "../components/TeamChart";
import LanguageToggle from "../components/LanguageToggle";
import ThemeToggle from "../components/ThemeToggle";
import "./Dashboard.css";


export default function Dashboard() {
  const [player, setPlayer] = useState("");
  const [metric, setMetric] = useState([]);
  const [playerType, setPlayerType] = useState("");

  const [metricTeam, setMetricTeam] = useState("");
  const [yearTeam, setYearTeam] = useState("");

  const [yMin, setYMin] = useState(0);
  const [yMax, setYMax] = useState(200);
  const [yStep, setYStep] = useState(25);

  const [lang, setLang] = useState("en");
  const [theme, setTheme] = useState("light");



  return (
    <div className={`dashboard-container ${theme}`}>
      {/* Header */}
      <header className="dashboard-header">
        <ThemeToggle theme={theme} setTheme={setTheme} />

        <h1 className="dashboard-title">
          {lang === "en"
            ? "Blue Jays Analytical Dashboard"
            : "Tableau Analytique des Blue Jays"}
        </h1>

        <LanguageToggle lang={lang} setLang={setLang} />
      </header>

      <section className="chart-section">
        <h2>{lang === "en" ? "Player Analytics" : "Analyse des Joueurs"}</h2>

        <div className="chart-block">
          <PlayerChart
            player={player}
            metric={metric}
            playerType={playerType}
            lang={lang}
            theme={theme}
          />

          <div className="chart-legend">
          </div>
        </div>

        <div className="chart-controls">
          <PlayerSelector
            player={player}
            setPlayer={setPlayer}
            metric={metric}
            setMetric={setMetric}
            setPlayerType={setPlayerType}
            lang={lang}
          />
        </div>
      </section>

      <section className="chart-section">
        <h2>{lang === "en" ? "Team Analytics" : "Analyse des Équipes"}</h2>

        <div className="chart-block">
          <TeamChart
            metric={metricTeam}
            year={yearTeam}
            yMin={yMin}
            yMax={yMax}
            yStep={yStep}
            lang={lang}
          />
        </div>

        <div className="chart-controls">
          <TeamSelector
            metric={metricTeam}
            setMetric={setMetricTeam}
            year={yearTeam}
            setYear={setYearTeam}
            yMin={yMin}
            setYMin={setYMin}
            yMax={yMax}
            setYMax={setYMax}
            yStep={yStep}
            setYStep={setYStep}
            lang={lang}
          />
        </div>
      </section>

    </div>
  );
}
