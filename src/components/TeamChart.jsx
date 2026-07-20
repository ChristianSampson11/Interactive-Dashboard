import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell
} from "recharts";
import { getTeamStats } from "../services/mlbApi";
import { TEAM_METRIC_LOCALIZATION, TEAM_UI_LOCALIZATION } from "../localization/Languages";

const divisionTeams = [
  { id: 141, name: "Blue Jays" },
  { id: 147, name: "Yankees" },
  { id: 111, name: "Red Sox" },
  { id: 110, name: "Orioles" },
  { id: 139, name: "Rays" }
];

const teamColors = {
  "Blue Jays": "#4CC3FF",
  "Yankees": "#000000",
  "Red Sox": "#BD3039",
  "Orioles": "#FC4C02",
  "Rays": "#00285D"
};

export default function TeamChart({ metric, year, yMin, yMax, yStep, lang }) {
  const [data, setData] = useState([]);
  const t = TEAM_UI_LOCALIZATION[lang];

  useEffect(() => {
    if (!metric || !year) return;

    async function loadTeamStats() {
      const results = [];

      for (const team of divisionTeams) {
        const stats = await getTeamStats(team.id, year);

        results.push({
          team: team.name,
          value: stats[metric]
        });
      }

      setData(results);
    }

    loadTeamStats();
  }, [metric, year]);

  const ticks =
    yStep > 0
      ? Array.from(
        { length: Math.floor((yMax - yMin) / yStep) + 1 },
        (_, i) => yMin + i * yStep
      )
      : undefined;

  return (
    <>
      <h4 className="mb-3">
        {t.chartTitle} ({year})
      </h4>

      {data.length === 0 ? (
        <p>{t.empty}</p>
      ) : (
        <>
          <BarChart width={600} height={300} data={data}>
            <CartesianGrid />
            <XAxis dataKey="team" tick={false} />

            <YAxis domain={[yMin, yMax]} ticks={ticks} />

            <Tooltip
              formatter={(value) =>
                `${value} ${TEAM_METRIC_LOCALIZATION[lang][metric]}`
              }
            />

            <Bar dataKey="value">
              {data.map((entry, index) => (
                <Cell
                  key={index}
                  fill={teamColors[entry.team] || "#28a745"}
                />
              ))}
            </Bar>
          </BarChart>

          <div className="mt-3">
            {divisionTeams.map((team) => (
              <div
                key={team.id}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  marginRight: "1rem"
                }}
              >
                <span
                  style={{
                    display: "inline-block",
                    width: 14,
                    height: 14,
                    backgroundColor: teamColors[team.name],
                    marginRight: 6
                  }}
                />
                <span>{team.name}</span>
              </div>
            ))}
          </div>
        </>
      )}
    </>
  );
}
