import { useEffect, useState } from "react";
import Form from "react-bootstrap/Form";
import { getBlueJaysRoster } from "../services/mlbApi";
import { METRIC_LOCALIZATION, POSITION_LOCALIZATION } from "../localization/Languages";

const hitterMetrics = [
  { key: "hits" },
  { key: "doubles" },
  { key: "strikeOuts" },
  { key: "homeRuns" },
  { key: "baseOnBalls" }
];

const pitcherMetrics = [
  { key: "inningsPitched" },
  { key: "strikeOuts" },
  { key: "baseOnBalls" },
  { key: "hits" },
  { key: "whip" }
];

export default function ChoosePlayer({
  player,
  setPlayer,
  metric,
  setMetric,
  setPlayerType,
  lang
}) {
  const [roster, setRoster] = useState([]);
  const [hitters, setHitters] = useState([]);
  const [pitchers, setPitchers] = useState([]);

  useEffect(() => {
    async function loadRoster() {
      const players = await getBlueJaysRoster();

      setRoster(players);
      setPitchers(players.filter((p) => p.position === "Pitcher"));
      setHitters(players.filter((p) => p.position !== "Pitcher"));
    }

    loadRoster();
  }, []);

  const handlePlayerChange = (e) => {
    const id = e.target.value;
    setPlayer(id);

    const selected = roster.find((p) => p.id.toString() === id);
    const type = selected?.position === "Pitcher" ? "pitcher" : "hitter";

    setPlayerType(type);
    setMetric([]);
  };

  const handleMetricToggle = (key) => {
    if (metric.includes(key)) {
      setMetric(metric.filter((m) => m !== key));
    } else {
      setMetric([...metric, key]);
    }
  };

  const selectedPlayer = roster.find((p) => p.id.toString() === player);

  const localizedLabel = (key) => METRIC_LOCALIZATION[lang][key].label;
  const localizedAbbr = (key) => METRIC_LOCALIZATION[lang][key].abbr;

  const localizePosition = (pos) =>
    POSITION_LOCALIZATION[lang][pos] || pos;

  return (
    <Form className="player-selector">
      <h4>
        {lang === "en"
          ? "Select Blue Jays Player"
          : "Sélectionner un Joueur des Blue Jays"}
      </h4>

      <Form.Group className="mb-3">
        <Form.Label>{lang === "en" ? "Player" : "Joueur"}</Form.Label>

        <Form.Select value={player} onChange={handlePlayerChange}>
          <option value="">
            {lang === "en" ? "Select a player" : "Sélectionner un Joueur"}
          </option>

          <optgroup
            label={
              lang === "en"
                ? "Position Players"
                : "Joueurs de position"
            }
          >
            {hitters.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({localizePosition(p.position)})
              </option>
            ))}
          </optgroup>

          <optgroup label={lang === "en" ? "Pitchers" : "Lanceurs"}>
            {pitchers.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({localizePosition(p.position)})
              </option>
            ))}
          </optgroup>
        </Form.Select>

        {player && (
          <div
            className="player-info-row"
            style={{
              display: "flex",
              gap: "20px",
              marginTop: "20px",
              alignItems: "flex-start"
            }}
          >

            <img
              src={`https://img.mlbstatic.com/mlb-photos/image/upload/w_213,d_people:generic:headshot:silo:current.png,q_auto:best,f_auto/v1/people/${player}/headshot/67/current`}
              alt="Player headshot"
              className="player-headshot"
              style={{
                borderRadius: "8px",
                width: "120px",
                height: "120px",
                objectFit: "cover",
                border: "1px solid #ddd"
              }}
            />

            <div style={{ flexGrow: 1 }}>
              <Form.Label>
                {lang === "en" ? "Player Statistics" : "Statistiques du Joueur"}
              </Form.Label>

              <div className="player-stats-box">
                {(selectedPlayer?.position === "Pitcher"
                  ? pitcherMetrics
                  : hitterMetrics
                ).map((m) => (
                  <label
                    key={m.key}
                    className="player-stat-row"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      cursor: "pointer",
                      fontSize: "1rem"
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={metric.includes(m.key)}
                      onChange={() => handleMetricToggle(m.key)}
                      className="player-stat-checkbox"
                      style={{
                        width: "18px",
                        height: "18px",
                        cursor: "pointer"
                      }}
                    />

                    {localizedLabel(m.key)} ({localizedAbbr(m.key)})
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}
      </Form.Group>
    </Form>
  );
}
