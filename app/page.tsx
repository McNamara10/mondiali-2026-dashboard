"use client";

import { useMemo, useState } from "react";
import { groups, matches, teams, tournamentFacts, type Team } from "../data/world-cup";
import { realSquadsSource } from "../data/real-squads";
import { formatDate, getPrediction } from "../lib/predictions";

type MetricKey = "nationalGoals" | "caps" | "tournamentGoals" | "shots" | "shotsOnTarget" | "fouls" | "yellowCards";

const metricLabels: Record<MetricKey, string> = {
  nationalGoals: "Gol naz.",
  caps: "Presenze",
  tournamentGoals: "Gol torneo",
  shots: "Tiri",
  shotsOnTarget: "Tiri in porta",
  fouls: "Falli",
  yellowCards: "Ammonizioni"
};

const metricMax: Record<MetricKey, number> = {
  nationalGoals: 60,
  caps: 120,
  tournamentGoals: 6,
  shots: 10,
  shotsOnTarget: 6,
  fouls: 6,
  yellowCards: 3
};

const groupOptions = ["Tutti", ...groups];

export default function Dashboard() {
  const [group, setGroup] = useState("Tutti");
  const [metric, setMetric] = useState<MetricKey>("nationalGoals");
  const [market, setMarket] = useState<"1X2" | "Gol" | "Tiri" | "Corner">("1X2");
  const [selectedTeamId, setSelectedTeamId] = useState(teams[0].id);

  const selectedTeams = useMemo(
    () => (group === "Tutti" ? teams : teams.filter((team) => team.group === group)),
    [group]
  );

  const selectedMatches = useMemo(
    () => (group === "Tutti" ? matches.slice(0, 16) : matches.filter((match) => match.group === group)),
    [group]
  );

  const selectedTeam = selectedTeams.find((team) => team.id === selectedTeamId) ?? selectedTeams[0] ?? teams[0];

  const topTeams = useMemo(
    () =>
      [...selectedTeams]
        .sort((a, b) => b.stats.shotsOnTarget + b.stats.goalsFor - (a.stats.shotsOnTarget + a.stats.goalsFor))
        .slice(0, 8),
    [selectedTeams]
  );

  const playerLeaders = useMemo(
    () =>
      selectedTeams
        .flatMap((team) =>
          team.players.map((player) => ({
            ...player,
            team: team.name,
            group: team.group
          }))
        )
        .sort((a, b) => metricValue(b, metric) - metricValue(a, metric))
        .slice(0, 9),
    [metric, selectedTeams]
  );

  const averageGoals = average(selectedTeams.map((team) => team.stats.goalsFor));
  const averageShots = average(selectedTeams.map((team) => team.stats.shots));
  const averageCorners = average(selectedTeams.map((team) => team.stats.corners));
  const averageCards = average(selectedTeams.map((team) => team.stats.yellowCards));
  const rosterGoals = sum(selectedTeam.players.map((player) => player.nationalGoals));
  const rosterCaps = sum(selectedTeam.players.map((player) => player.caps));
  const availableEventStats = selectedTeam.players.some((player) => player.shots !== null || player.yellowCards !== null);
  const keyPlayers = [...selectedTeam.players]
    .sort((a, b) => b.nationalGoals + b.caps * 0.08 - (a.nationalGoals + a.caps * 0.08))
    .slice(0, 4);

  return (
    <main>
      <section className="hero">
        <div className="heroOverlay">
          <div className="heroTopline">
            <span>FIFA World Cup 2026</span>
            <span>11 giugno - 19 luglio 2026</span>
          </div>
          <div className="heroContent">
            <div>
              <p className="eyebrow">Dashboard operativa</p>
              <h1>Mondiali 2026</h1>
              <p className="heroCopy">
                Calendario, squadre, profili statistici e previsioni over/under basate su baseline
                pre-torneo. Le statistiche live entreranno qui quando le partite saranno giocate.
              </p>
              <div className="heroPlayers" aria-label="Giocatori chiave squadra selezionata">
                {keyPlayers.slice(0, 3).map((player) => (
                  <span key={`${selectedTeam.id}-hero-${player.number}`}>
                    <b>{player.name}</b>
                    {player.position} - {player.nationalGoals} gol naz.
                  </span>
                ))}
              </div>
            </div>
            <div className="factGrid" aria-label="Riepilogo torneo">
              <Fact icon="T" label="Squadre" value={tournamentFacts.teams.toString()} />
              <Fact icon="M" label="Partite" value={tournamentFacts.matches.toString()} />
              <Fact icon="H" label="Paesi host" value={tournamentFacts.hostCountries.length.toString()} />
              <Fact icon="C" label="Citta" value={tournamentFacts.cities.toString()} />
            </div>
          </div>
        </div>
      </section>

      <section className="controls">
        <div className="controlBlock">
          <span className="controlLabel">Gruppo</span>
          <div className="segmented" role="group" aria-label="Filtro gruppo">
            {groupOptions.map((option) => (
              <button
                className={group === option ? "active" : ""}
                key={option}
                onClick={() => {
                  setGroup(option);
                  const nextTeam = option === "Tutti" ? teams[0] : teams.find((team) => team.group === option);
                  if (nextTeam) {
                    setSelectedTeamId(nextTeam.id);
                  }
                }}
                type="button"
              >
                {option}
              </button>
            ))}
          </div>
        </div>
        <div className="controlBlock">
          <span className="controlLabel">Mercato</span>
          <div className="segmented compact" role="group" aria-label="Filtro mercato">
            {(["1X2", "Gol", "Tiri", "Corner"] as const).map((option) => (
              <button
                className={market === option ? "active" : ""}
                key={option}
                onClick={() => setMarket(option)}
                type="button"
              >
                {option}
              </button>
            ))}
          </div>
        </div>
        <div className="controlBlock teamSelectBlock">
          <label className="controlLabel" htmlFor="team-select">Squadra</label>
          <select
            id="team-select"
            value={selectedTeam.id}
            onChange={(event) => setSelectedTeamId(event.target.value)}
          >
            {selectedTeams.map((team) => (
              <option key={team.id} value={team.id}>
                {team.name}
              </option>
            ))}
          </select>
        </div>
      </section>

      <section className="kpis" aria-label="Indicatori principali">
        <Kpi label="Gol medi squadra" value={averageGoals.toFixed(2)} hint="per partita" />
        <Kpi label="Tiri medi" value={averageShots.toFixed(1)} hint="per partita" />
        <Kpi label="Corner medi" value={averageCorners.toFixed(1)} hint="per partita" />
        <Kpi label="Gialli medi" value={averageCards.toFixed(1)} hint="per partita" />
      </section>

      <section className="dashboardGrid">
        <div className="panel wide">
          <PanelHeader
            icon="CAL"
            title="Calendario e previsioni"
            subtitle={group === "Tutti" ? "Prime 16 partite della fase a gironi" : `Gruppo ${group}`}
          />
          <div className="matchList">
            {selectedMatches.map((match) => {
              const prediction = getPrediction(match, teams);
              return (
                <article className="matchCard" key={match.id}>
                  <div className="matchDate">
                    <span>{formatDate(match.date)}</span>
                    <strong>Gruppo {match.group}</strong>
                  </div>
                  <div className="matchTeams">
                    <span>{match.home}</span>
                    <b>vs</b>
                    <span>{match.away}</span>
                  </div>
                  <div className="predictionStrip">
                    <PredictionValue label="Casa" value={`${prediction.homeWin}%`} />
                    <PredictionValue label="X" value={`${prediction.draw}%`} />
                    <PredictionValue label="Trasferta" value={`${prediction.awayWin}%`} />
                  </div>
                  <div className="betLine">
                    <span>{marketCopy(market, prediction)}</span>
                    <strong>Rischio {prediction.risk}</strong>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="panel">
          <PanelHeader
            icon="xG"
            title="Squadre piu pericolose"
            subtitle="Tiri in porta + gol attesi da baseline"
          />
          <div className="teamList">
            {topTeams.map((team) => (
              <TeamRow key={team.id} team={team} />
            ))}
          </div>
        </div>

        <div className="panel">
          <PanelHeader icon="PLY" title="Statistiche giocatori" subtitle="Rose reali, presenze e gol nazionali; eventi partita N/D finche non arriva un feed live" />
          <div className="keyPlayers">
            {keyPlayers.map((player) => (
              <article key={`${selectedTeam.id}-key-${player.number}`}>
                <span>{player.position} #{player.number}</span>
                <strong>{player.name}</strong>
                <small>{player.club} - {player.caps} presenze - {player.nationalGoals} gol</small>
              </article>
            ))}
          </div>
          <div className="metricButtons" role="group" aria-label="Metrica giocatore">
            {(Object.keys(metricLabels) as MetricKey[]).map((key) => (
              <button
                className={metric === key ? "active" : ""}
                key={key}
                onClick={() => setMetric(key)}
                type="button"
              >
                {metricLabels[key]}
              </button>
            ))}
          </div>
          <div className="leaderList">
            {playerLeaders.map((player) => (
              <div className="leaderRow" key={`${player.team}-${player.name}`}>
                <div>
                  <strong>{player.name}</strong>
                  <span>{player.team} - {player.role}</span>
                </div>
                <div className="barWrap">
                  <div className="bar" style={{ width: `${Math.min(100, (metricValue(player, metric) / metricMax[metric]) * 100)}%` }} />
                </div>
                <b>{formatPlayerValue(player[metric])}</b>
              </div>
            ))}
          </div>
        </div>

        <div className="panel wide fullSpan">
          <PanelHeader
            icon="ROS"
            title={`Rosa e statistiche - ${selectedTeam.name}`}
            subtitle={`Gruppo ${selectedTeam.group} - ${selectedTeam.formation} - dati baseline giocatore`}
          />
          <div className="rosterSummary" aria-label="Totali rosa">
            <SmallStat label="Giocatori" value={selectedTeam.players.length.toString()} />
            <SmallStat label="Presenze" value={rosterCaps.toString()} />
            <SmallStat label="Gol naz." value={rosterGoals.toString()} />
            <SmallStat label="Eventi live" value={availableEventStats ? "OK" : "N/D"} />
          </div>
          <div className="playerTableWrap">
            <table className="playerTable">
              <thead>
                <tr>
                  <th>N</th>
                  <th>Giocatore</th>
                  <th>Pos</th>
                  <th>Ruolo</th>
                  <th>Club</th>
                  <th>Presenze</th>
                  <th>Gol naz.</th>
                  <th>Gol torneo</th>
                  <th>Tiri</th>
                  <th>In porta</th>
                  <th>Gialli</th>
                  <th>Falli</th>
                </tr>
              </thead>
              <tbody>
                {selectedTeam.players.map((player) => (
                  <tr key={`${selectedTeam.id}-${player.number}`}>
                    <td>{player.number}</td>
                    <td>
                      <strong>{player.name}</strong>
                    </td>
                    <td>{player.position}</td>
                    <td>{player.role}</td>
                    <td>{player.club}</td>
                    <td>{player.caps}</td>
                    <td>{player.nationalGoals}</td>
                    <td>{formatPlayerValue(player.tournamentGoals)}</td>
                    <td>{formatPlayerValue(player.shots)}</td>
                    <td>{formatPlayerValue(player.shotsOnTarget)}</td>
                    <td>{formatPlayerValue(player.yellowCards)}</td>
                    <td>{formatPlayerValue(player.fouls)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="panel wide">
          <PanelHeader
            icon="WDL"
            title="Gironi e caratteristiche"
            subtitle="Modulo, stile, tiri, corner, falli e percentuali W-D-L"
          />
          <div className="groupBoard">
            {selectedTeams.map((team) => (
              <article className="teamCard" key={team.id}>
                <div className="teamCardHeader">
                  <div>
                    <span>Gruppo {team.group}</span>
                    <h3>{team.name}</h3>
                  </div>
                  <b>{team.formation}</b>
                </div>
                <p>{team.style}</p>
                <div className="statColumns">
                  <SmallStat label="Tiri" value={team.stats.shots.toFixed(1)} />
                  <SmallStat label="In porta" value={team.stats.shotsOnTarget.toFixed(1)} />
                  <SmallStat label="Gol" value={team.stats.goalsFor.toFixed(2)} />
                  <SmallStat label="Corner" value={team.stats.corners.toFixed(1)} />
                  <SmallStat label="Falli" value={team.stats.fouls.toFixed(1)} />
                  <SmallStat label="Gialli" value={team.stats.yellowCards.toFixed(1)} />
                </div>
                <div className="record">
                  <span>V {team.stats.winsPct}%</span>
                  <span>X {team.stats.drawsPct}%</span>
                  <span>P {team.stats.lossesPct}%</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sourceBand">
        <strong>Stato dati:</strong> {tournamentFacts.sourceStatus} Rose giocatori da{" "}
        <a href={realSquadsSource.url}>{realSquadsSource.name}</a>, aggiornate il{" "}
        {new Intl.DateTimeFormat("it-IT", {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit"
        }).format(new Date(realSquadsSource.fetchedAt))}
        . Tiri, falli, ammonizioni e corner dei singoli giocatori restano <strong>N/D</strong> finche
        non viene collegato un feed eventi live. La previsione scommesse e un output analitico,
        non una garanzia di risultato o consulenza finanziaria.
      </section>
    </main>
  );
}

function Fact({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <div className="fact">
      <i>{icon}</i>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function Kpi({ label, value, hint }: { label: string; value: string; hint: string }) {
  return (
    <article className="kpi">
      <span>{label}</span>
      <strong>{value}</strong>
      <small>{hint}</small>
    </article>
  );
}

function PanelHeader({
  icon,
  title,
  subtitle
}: {
  icon: string;
  title: string;
  subtitle: string;
}) {
  return (
    <header className="panelHeader">
      <div className="panelIcon">{icon}</div>
      <div>
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </div>
    </header>
  );
}

function PredictionValue({ label, value }: { label: string; value: string }) {
  return (
    <span>
      {label}
      <b>{value}</b>
    </span>
  );
}

function TeamRow({ team }: { team: Team }) {
  const score = Math.min(100, (team.stats.shotsOnTarget + team.stats.goalsFor) * 13);

  return (
    <div className="teamRow">
      <div>
        <strong>{team.name}</strong>
        <span>Gruppo {team.group} - {team.tier}</span>
      </div>
      <div className="barWrap">
        <div className="bar hot" style={{ width: `${score}%` }} />
      </div>
      <b>{team.stats.shotsOnTarget.toFixed(1)}</b>
    </div>
  );
}

function SmallStat({ label, value }: { label: string; value: string }) {
  return (
    <span>
      {label}
      <b>{value}</b>
    </span>
  );
}

function average(values: number[]) {
  if (values.length === 0) {
    return 0;
  }
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function sum(values: number[]) {
  return values.reduce((total, value) => total + value, 0);
}

function metricValue(player: { [key: string]: number | string | null }, metric: MetricKey) {
  const value = player[metric];

  return typeof value === "number" ? value : 0;
}

function formatPlayerValue(value: number | null | undefined) {
  if (value == null) {
    return "N/D";
  }

  return Number.isInteger(value) ? value.toString() : value.toFixed(1);
}

function marketCopy(market: "1X2" | "Gol" | "Tiri" | "Corner", prediction: ReturnType<typeof getPrediction>) {
  if (market === "Gol") {
    return `${prediction.goalsMarket} - ${prediction.expectedGoals} gol attesi`;
  }

  if (market === "Tiri") {
    return `${prediction.shotsMarket} - ${prediction.expectedShots} tiri attesi`;
  }

  if (market === "Corner") {
    return `${prediction.cornersMarket} - ${prediction.expectedCorners} corner attesi`;
  }

  return `Pick 1X2: ${prediction.pick}`;
}
