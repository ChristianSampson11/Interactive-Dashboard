const BASE = "https://statsapi.mlb.com/api/v1";

export async function getTeamStats(teamId, season) {
  const standingsRes = await fetch(
    `${BASE}/standings?leagueId=103&season=${season}`
  );
  const standingsData = await standingsRes.json();

  const records = standingsData?.records?.[0]?.teamRecords || [];
  const teamRecord = records.find((t) => t.team.id === teamId);

  return {
    wins: teamRecord?.wins ?? 0,
    losses: teamRecord?.losses ?? 0,
    runsScored: teamRecord?.runsScored ?? 0,
    runsAllowed: teamRecord?.runsAllowed ?? 0
  };
}


export async function getPlayerStats(playerId) {
  const res = await fetch(`${BASE}/people/${playerId}/stats?stats=yearByYear`);
  return res.json();
}

export async function getBlueJaysRoster() {
  const res = await fetch(`${BASE}/teams/141/roster`);
  const data = await res.json();

  return data.roster.map((p) => ({
    id: p.person.id,
    name: p.person.fullName,
    position: p.position.type
  }));
}
