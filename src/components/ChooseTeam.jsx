import Form from "react-bootstrap/Form";
import { TEAM_METRIC_LOCALIZATION, TEAM_UI_LOCALIZATION } from "../localization/Languages";

const teamMetrics = [
  { key: "wins" },
  { key: "losses" },
  { key: "runsScored" },
  { key: "runsAllowed" }
];

const years = [2021, 2022, 2023, 2024, 2025];

export default function ChooseTeam({
  metric,
  setMetric,
  year,
  setYear,
  yMin,
  setYMin,
  yMax,
  setYMax,
  yStep,
  setYStep,
  lang
}) {
  const t = TEAM_UI_LOCALIZATION[lang];

  return (
    <Form>
      <h4>{t.selectTeamStat}</h4>

      <Form.Group className="mb-3">
        <Form.Label>{t.year}</Form.Label>
        <Form.Select value={year} onChange={(e) => setYear(e.target.value)}>
          <option value="">{t.selectYear}</option>
          {years.map((y) => (
            <option key={y} value={y}>{y}</option>
          ))}
        </Form.Select>
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>{t.statistic}</Form.Label>
        <Form.Select
          value={metric}
          onChange={(e) => setMetric(e.target.value)}
          disabled={!year}
        >
          <option value="">{t.selectStatistic}</option>
          {teamMetrics.map((m) => (
            <option key={m.key} value={m.key}>
              {TEAM_METRIC_LOCALIZATION[lang][m.key]}
            </option>
          ))}
        </Form.Select>
      </Form.Group>

      <h5 className="mt-4">{t.yAxisControls}</h5>

      <Form.Group className="mb-3">
        <Form.Label>{t.yMin}</Form.Label>
        <Form.Control
          type="text"
          inputMode="numeric"
          value={String(yMin)}
          onChange={(e) => {
            const cleaned = e.target.value.replace(/^0+(?=\d)/, "");
            setYMin(cleaned === "" ? 0 : Number(cleaned));
          }}
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>{t.yMax}</Form.Label>
        <Form.Control
          type="text"
          inputMode="numeric"
          value={String(yMax)}
          onChange={(e) => {
            const cleaned = e.target.value.replace(/^0+(?=\d)/, "");
            setYMax(cleaned === "" ? 0 : Number(cleaned));
          }}
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>{t.yStep}</Form.Label>
        <Form.Control
          type="text"
          inputMode="numeric"
          value={String(yStep)}
          onChange={(e) => {
            const cleaned = e.target.value.replace(/^0+(?=\d)/, "");
            setYStep(cleaned === "" ? 0 : Number(cleaned));
          }}
        />
      </Form.Group>
    </Form>
  );
}
