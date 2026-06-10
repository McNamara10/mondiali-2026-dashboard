import { Match, Team } from "../data/world-cup";

export type Prediction = {
  homeWin: number;
  draw: number;
  awayWin: number;
  expectedGoals: number;
  expectedShots: number;
  expectedCorners: number;
  goalsMarket: string;
  shotsMarket: string;
  cornersMarket: string;
  pick: string;
  risk: "Basso" | "Medio" | "Alto";
};

function rating(team: Team) {
  const rankScore = 100 - team.fifaRank;
  return (
    rankScore * 0.34 +
    team.stats.winsPct * 0.18 +
    team.stats.goalsFor * 10 +
    team.stats.shotsOnTarget * 4 +
    team.stats.corners * 2 -
    team.stats.yellowCards * 2
  );
}

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

export function getPrediction(match: Match, teams: Team[]): Prediction {
  const home = teams.find((team) => team.name === match.home);
  const away = teams.find((team) => team.name === match.away);

  if (!home || !away) {
    return {
      homeWin: 33,
      draw: 34,
      awayWin: 33,
      expectedGoals: 2.2,
      expectedShots: 22,
      expectedCorners: 8,
      goalsMarket: "Under 2.5",
      shotsMarket: "Under 24.5",
      cornersMarket: "Under 9.5",
      pick: "No data",
      risk: "Alto"
    };
  }

  const diff = rating(home) - rating(away);
  const draw = clamp(27 - Math.abs(diff) * 0.08, 17, 31);
  const homeWin = clamp((100 - draw) / 2 + diff * 0.38 + 2.5, 12, 76);
  const awayWin = 100 - draw - homeWin;
  const expectedGoals = Number(((home.stats.goalsFor + away.stats.goalsFor) * 0.92).toFixed(2));
  const expectedShots = Number((home.stats.shots + away.stats.shots).toFixed(1));
  const expectedCorners = Number((home.stats.corners + away.stats.corners).toFixed(1));

  const leader =
    homeWin > awayWin + 6 ? home.name : awayWin > homeWin + 6 ? away.name : "Pareggio protetto";

  return {
    homeWin: Math.round(homeWin),
    draw: Math.round(draw),
    awayWin: Math.round(awayWin),
    expectedGoals,
    expectedShots,
    expectedCorners,
    goalsMarket: expectedGoals >= 2.55 ? "Over 2.5" : "Under 2.5",
    shotsMarket: expectedShots >= 25 ? "Over 24.5" : "Under 24.5",
    cornersMarket: expectedCorners >= 9.5 ? "Over 9.5" : "Under 9.5",
    pick: leader,
    risk: Math.abs(diff) > 28 ? "Basso" : Math.abs(diff) > 12 ? "Medio" : "Alto"
  };
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("it-IT", {
    weekday: "short",
    day: "2-digit",
    month: "short"
  }).format(new Date(`${date}T12:00:00Z`));
}
