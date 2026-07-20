import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from "recharts";
import { getPlayerStats } from "../services/mlbApi";
import { METRIC_LOCALIZATION } from "../localization/Languages";

const CustomTooltip = ({ active, payload, label, lang, theme }) => {
  if (!active || !payload || payload.length === 0) return null;

  const isDark = theme === "dark";

  const normalizeKey = (name) => {
    if (!name) return null;

    const cleaned = name.split("(")[0].trim().toLowerCase();

    const map = {
      "hits": "hits",
      "doubles": "doubles",
      "strikeouts": "strikeOuts",
      "home runs": "homeRuns",
      "walks": "baseOnBalls",
      "innings pitched": "inningsPitched",
      "hits allowed": "hitsAllowed",
      "whip": "whip",

      "coups sûrs": "hits",
      "doubles": "doubles",
      "retraits au bâton": "strikeOuts",
      "circuits": "homeRuns",
      "but sur balles": "baseOnBalls",
      "manches lancées": "inningsPitched",
      "coups sûrs accordés": "hitsAllowed",
      "whip": "whip"
    };

    return map[cleaned] || null;
  };

  return (
    <div
      style={{
        fontFamily: "IBM Plex Sans, sans-serif",
        background: isDark ? "#1f2937" : "#ffffff",
        border: isDark ? "1px solid #4b5563" : "1px solid #ccc",
        color: isDark ? "#f3f4f6" : "#111827",
        padding: "10px 12px",
        borderRadius: "6px",
        boxShadow: "0 2px 6px rgba(0,0,0,0.15)"
      }}
    >
      <div style={{ marginBottom: "6px" }}>
        <strong>{lang === "en" ? "Season" : "Saison"}:</strong> {label}
      </div>

      {payload.map((entry, index) => {
        const key = normalizeKey(entry.name);
        if (!key) return null;

        const meta = METRIC_LOCALIZATION[lang][key];
        if (!meta) return null;

        return (
          <div
            key={index}
            style={{
              color: entry.color,
              fontWeight: 500
            }}
          >
            <strong style={{ color: isDark ? "#e5e7eb" : "#111827" }}>
              {meta.label} ({meta.abbr}):
            </strong>{" "}
            {entry.value}
          </div>
        );
      })}
    </div>
  );
};

export default function PlayerChart({ player, metric, playerType, lang, theme }) {
  const [data, setData] = useState([]);
  const [minSeason, setMinSeason] = useState(null);
  const [maxSeason, setMaxSeason] = useState(null);

  useEffect(() => {
    if (!player || metric.length === 0) return;

    async function loadStats() {
      const result = await getPlayerStats(player);
      const splits = result?.stats?.[0]?.splits || [];

      const mlbSeasons = splits.filter(
        (s) => s.league?.id === 103 || s.league?.id === 104
      );

      const seasonMap = new Map();

      mlbSeasons.forEach((s) => {
        const seasonYear = parseInt(s.season, 10);

        if (!seasonMap.has(seasonYear)) {
          seasonMap.set(seasonYear, { season: seasonYear });
        }

        metric.forEach((m) => {
          seasonMap.get(seasonYear)[m] = Number(s.stat?.[m] || 0);
        });
      });

      const formatted = Array.from(seasonMap.values()).sort(
        (a, b) => a.season - b.season
      );

      if (formatted.length > 0) {
        setMinSeason(formatted[0].season);
        setMaxSeason(formatted[formatted.length - 1].season);
      }

      setData(formatted);
    }

    loadStats();
  }, [player, metric]);

  const colors = ["#007bff", "#28a745", "#ff5733", "#ffc107", "#6f42c1"];

  return (
    <>
      <h4 className="mb-3">
        {playerType === "pitcher"
          ? lang === "en"
            ? "Pitcher Career Statistics Organized by Year"
            : "Statistiques de Carrière du Lanceur Organisées par Année"
          : lang === "en"
            ? "Hitter Career Statistics Organized by Year"
            : "Statistiques de Carrière du Frappeur Organisées par Année"}
      </h4>

      {data.length === 0 ? (
        <p>
          {lang === "en"
            ? "Select a player and statistic(s) to view data."
            : "Sélectionnez un joueur et des statistiques pour afficher les données."}
        </p>
      ) : (
        <LineChart width={600} height={300} data={data}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis
            dataKey="season"
            name={lang === "en" ? "Season" : "Saison"}
            type="number"
            domain={[minSeason, maxSeason]}
            tickCount={data.length}
          />

          <YAxis name={lang === "en" ? "Statistic" : "Statistique"} />

          <Tooltip
            content={(props) => <CustomTooltip {...props} lang={lang} theme={theme} />}
            cursor={{ stroke: "#8884d8", strokeWidth: 2 }}
          />

          <Legend />

          {metric.map((m, index) => {
            const meta = METRIC_LOCALIZATION[lang][m];
            return (
              <Line
                key={`line-${m}`}
                type="monotone"
                dataKey={m}
                stroke={colors[index % colors.length]}
                name={`${meta.label} (${meta.abbr})`}
                activeDot={{ r: 6 }}
              />
            );
          })}
        </LineChart>
      )}
    </>
  );
}
