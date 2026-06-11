export type Team = {
  id: string;
  name: string;
  group: string;
  confederation: string;
  fifaRank: number;
  tier: "Elite" | "Strong" | "Competitive" | "Underdog";
  formation: string;
  style: string;
  stats: TeamStats;
  players: PlayerProfile[];
};

export type TeamStats = {
  matches: number;
  winsPct: number;
  drawsPct: number;
  lossesPct: number;
  goalsFor: number;
  shots: number;
  shotsOnTarget: number;
  corners: number;
  fouls: number;
  yellowCards: number;
};

export type PlayerProfile = {
  number: number;
  name: string;
  position: "GK" | "DF" | "MF" | "FW";
  role: string;
  goals: number;
  shots: number;
  shotsOnTarget: number;
  fouls: number;
  yellowCards: number;
  setPieces: number;
  corners: number;
};

export type Match = {
  id: string;
  date: string;
  group: string;
  stage: "Group";
  home: string;
  away: string;
  venue: string;
  status: "Scheduled" | "Live" | "Played";
};

type TeamSeed = [
  id: string,
  name: string,
  group: string,
  confederation: string,
  rank: number,
  tier: Team["tier"],
  attack: number,
  discipline: number,
  formation: string,
  style: string
];

const teamSeeds: TeamSeed[] = [
  ["mexico", "Mexico", "A", "CONCACAF", 15, "Strong", 74, 52, "4-3-3", "pressing alto e cross dalle corsie"],
  ["south-africa", "South Africa", "A", "CAF", 61, "Competitive", 56, 58, "4-2-3-1", "ripartenze e densita centrale"],
  ["south-korea", "Korea Republic", "A", "AFC", 23, "Strong", 70, 46, "4-2-3-1", "transizioni veloci e tiro da fuori"],
  ["czechia", "Czechia", "A", "UEFA", 34, "Competitive", 62, 55, "3-4-2-1", "duelli fisici e palle inattive"],
  ["canada", "Canada", "B", "CONCACAF", 27, "Competitive", 65, 50, "4-4-2", "verticalita e attacchi laterali"],
  ["bosnia", "Bosnia and Herzegovina", "B", "UEFA", 71, "Underdog", 52, 59, "4-2-3-1", "costruzione diretta e seconde palle"],
  ["qatar", "Qatar", "B", "AFC", 53, "Competitive", 55, 47, "5-3-2", "blocco medio e attacco posizionale"],
  ["switzerland", "Switzerland", "B", "UEFA", 19, "Strong", 69, 44, "3-4-1-2", "equilibrio, possesso e inserimenti"],
  ["brazil", "Brazil", "C", "CONMEBOL", 4, "Elite", 90, 43, "4-2-3-1", "uno contro uno e volume offensivo"],
  ["morocco", "Morocco", "C", "CAF", 12, "Strong", 72, 49, "4-1-4-1", "difesa compatta e transizioni"],
  ["haiti", "Haiti", "C", "CONCACAF", 83, "Underdog", 49, 61, "4-4-2", "ritmo alto e attacchi diretti"],
  ["scotland", "Scotland", "C", "UEFA", 38, "Competitive", 60, 57, "3-4-2-1", "cross, fisicita e palle ferme"],
  ["usa", "USA", "D", "CONCACAF", 14, "Strong", 76, 48, "4-3-3", "pressione, ampiezza e inserimenti"],
  ["paraguay", "Paraguay", "D", "CONMEBOL", 42, "Competitive", 58, 63, "4-4-2", "duelli e difesa aggressiva"],
  ["australia", "Australia", "D", "AFC", 25, "Competitive", 61, 54, "4-2-3-1", "palle alte e intensita"],
  ["turkiye", "Turkiye", "D", "UEFA", 28, "Strong", 68, 60, "4-2-3-1", "talento tra le linee e tiro"],
  ["germany", "Germany", "E", "UEFA", 8, "Elite", 84, 42, "4-2-3-1", "possesso, riaggressione e tiri"],
  ["curacao", "Curacao", "E", "CONCACAF", 77, "Underdog", 50, 56, "4-3-3", "ripartenze e gioco esterno"],
  ["cote-divoire", "Cote d'Ivoire", "E", "CAF", 33, "Competitive", 64, 58, "4-3-3", "fisicita, ampiezza e attacchi rapidi"],
  ["ecuador", "Ecuador", "E", "CONMEBOL", 31, "Competitive", 63, 52, "3-4-3", "intensita e pressione sulla palla"],
  ["netherlands", "Netherlands", "F", "UEFA", 7, "Elite", 82, 45, "3-4-2-1", "uscita pulita e controllo dei mezzi spazi"],
  ["japan", "Japan", "F", "AFC", 18, "Strong", 73, 40, "4-2-3-1", "ritmo tecnico e combinazioni corte"],
  ["sweden", "Sweden", "F", "UEFA", 29, "Competitive", 62, 53, "4-4-2", "ordine, cross e calci piazzati"],
  ["tunisia", "Tunisia", "F", "CAF", 41, "Competitive", 57, 51, "4-3-3", "blocco medio e ripartenza"],
  ["belgium", "Belgium", "G", "UEFA", 10, "Elite", 80, 46, "4-3-3", "possesso verticale e creativita"],
  ["egypt", "Egypt", "G", "CAF", 32, "Competitive", 66, 50, "4-2-3-1", "attacco sul lato forte e finalizzazione"],
  ["iran", "IR Iran", "G", "AFC", 20, "Strong", 67, 55, "4-4-1-1", "solidita e attacco diretto"],
  ["new-zealand", "New Zealand", "G", "OFC", 88, "Underdog", 46, 49, "4-3-3", "cross e gioco fisico"],
  ["spain", "Spain", "H", "UEFA", 1, "Elite", 88, 38, "4-3-3", "possesso, pressione e tagli interni"],
  ["cape-verde", "Cabo Verde", "H", "CAF", 68, "Underdog", 53, 57, "4-2-3-1", "transizioni e tiro dalla distanza"],
  ["saudi-arabia", "Saudi Arabia", "H", "AFC", 60, "Competitive", 55, 54, "4-3-3", "possesso prudente e attacchi laterali"],
  ["uruguay", "Uruguay", "H", "CONMEBOL", 13, "Strong", 77, 62, "4-3-3", "pressione feroce e profondita"],
  ["france", "France", "I", "UEFA", 3, "Elite", 89, 44, "4-2-3-1", "velocita, strappi e finalizzazione"],
  ["senegal", "Senegal", "I", "CAF", 19, "Strong", 71, 52, "4-3-3", "duelli, corsa e transizione"],
  ["iraq", "Iraq", "I", "AFC", 58, "Competitive", 55, 56, "4-2-3-1", "blocco compatto e ripartenza"],
  ["norway", "Norway", "I", "UEFA", 29, "Strong", 75, 47, "4-3-3", "verticalita e presenza in area"],
  ["argentina", "Argentina", "J", "CONMEBOL", 2, "Elite", 87, 41, "4-3-3", "controllo, rifinitura e pressing"],
  ["algeria", "Algeria", "J", "CAF", 35, "Competitive", 63, 54, "4-2-3-1", "tecnica sulle fasce e transizioni"],
  ["austria", "Austria", "J", "UEFA", 24, "Strong", 70, 50, "4-2-2-2", "pressing organizzato e recuperi alti"],
  ["jordan", "Jordan", "J", "AFC", 70, "Underdog", 51, 48, "5-4-1", "difesa bassa e ripartenza"],
  ["portugal", "Portugal", "K", "UEFA", 6, "Elite", 85, 43, "4-3-3", "qualita tecnica e volume in area"],
  ["dr-congo", "Congo DR", "K", "CAF", 56, "Competitive", 57, 61, "4-4-2", "fisicita e attacco diretto"],
  ["uzbekistan", "Uzbekistan", "K", "AFC", 45, "Competitive", 59, 49, "4-2-3-1", "ordine tattico e palle ferme"],
  ["colombia", "Colombia", "K", "CONMEBOL", 11, "Strong", 76, 51, "4-2-3-1", "creativita, dribbling e ritmo"],
  ["england", "England", "L", "UEFA", 5, "Elite", 86, 39, "4-2-3-1", "controllo offensivo e tiri puliti"],
  ["croatia", "Croatia", "L", "UEFA", 16, "Strong", 72, 44, "4-3-3", "possesso esperto e gestione ritmo"],
  ["ghana", "Ghana", "L", "CAF", 48, "Competitive", 60, 58, "4-3-3", "atletismo e attacco verticale"],
  ["panama", "Panama", "L", "CONCACAF", 62, "Underdog", 52, 60, "5-3-2", "compattezza e palle inattive"]
];

function buildStats(rank: number, attack: number, discipline: number): TeamStats {
  const strength = Math.max(30, 100 - rank);
  const matches = 10;
  const winsPct = Math.min(74, Math.max(18, Math.round(24 + strength * 0.42 + attack * 0.16)));
  const drawsPct = Math.min(34, Math.max(14, Math.round(28 - attack * 0.08 + discipline * 0.04)));
  const lossesPct = Math.max(8, 100 - winsPct - drawsPct);

  return {
    matches,
    winsPct,
    drawsPct,
    lossesPct,
    goalsFor: Number((0.75 + attack / 52).toFixed(2)),
    shots: Number((7.5 + attack / 8).toFixed(1)),
    shotsOnTarget: Number((2.3 + attack / 22).toFixed(1)),
    corners: Number((2.6 + attack / 18).toFixed(1)),
    fouls: Number((8.4 + discipline / 7).toFixed(1)),
    yellowCards: Number((1.0 + discipline / 46).toFixed(1))
  };
}

const rosterTemplate: Array<{
  number: number;
  position: PlayerProfile["position"];
  role: string;
  label: string;
  attackWeight: number;
  disciplineWeight: number;
  setPieceWeight: number;
}> = [
  { number: 1, position: "GK", role: "Portiere", label: "portiere titolare", attackWeight: 0.03, disciplineWeight: 0.08, setPieceWeight: 0 },
  { number: 2, position: "DF", role: "Terzino destro", label: "terzino destro", attackWeight: 0.16, disciplineWeight: 0.42, setPieceWeight: 0.08 },
  { number: 3, position: "DF", role: "Centrale difensivo", label: "centrale guida", attackWeight: 0.1, disciplineWeight: 0.62, setPieceWeight: 0.02 },
  { number: 4, position: "DF", role: "Centrale difensivo", label: "marcatore centrale", attackWeight: 0.09, disciplineWeight: 0.66, setPieceWeight: 0.01 },
  { number: 5, position: "DF", role: "Terzino sinistro", label: "terzino sinistro", attackWeight: 0.18, disciplineWeight: 0.45, setPieceWeight: 0.09 },
  { number: 6, position: "MF", role: "Mediano", label: "mediano", attackWeight: 0.2, disciplineWeight: 0.7, setPieceWeight: 0.05 },
  { number: 7, position: "MF", role: "Ala destra", label: "ala destra", attackWeight: 0.78, disciplineWeight: 0.34, setPieceWeight: 0.32 },
  { number: 8, position: "MF", role: "Mezzala", label: "mezzala", attackWeight: 0.46, disciplineWeight: 0.48, setPieceWeight: 0.18 },
  { number: 9, position: "FW", role: "Prima punta", label: "centravanti", attackWeight: 1, disciplineWeight: 0.38, setPieceWeight: 0.04 },
  { number: 10, position: "MF", role: "Trequartista", label: "numero dieci", attackWeight: 0.82, disciplineWeight: 0.28, setPieceWeight: 0.72 },
  { number: 11, position: "FW", role: "Ala sinistra", label: "ala sinistra", attackWeight: 0.74, disciplineWeight: 0.32, setPieceWeight: 0.28 },
  { number: 12, position: "GK", role: "Portiere riserva", label: "secondo portiere", attackWeight: 0.02, disciplineWeight: 0.04, setPieceWeight: 0 },
  { number: 13, position: "DF", role: "Difensore jolly", label: "difensore jolly", attackWeight: 0.11, disciplineWeight: 0.5, setPieceWeight: 0.02 },
  { number: 14, position: "MF", role: "Regista", label: "regista", attackWeight: 0.35, disciplineWeight: 0.36, setPieceWeight: 0.54 },
  { number: 15, position: "DF", role: "Braccetto difensivo", label: "braccetto", attackWeight: 0.13, disciplineWeight: 0.54, setPieceWeight: 0.03 },
  { number: 16, position: "MF", role: "Interno di corsa", label: "interno", attackWeight: 0.31, disciplineWeight: 0.52, setPieceWeight: 0.12 },
  { number: 17, position: "FW", role: "Seconda punta", label: "seconda punta", attackWeight: 0.68, disciplineWeight: 0.3, setPieceWeight: 0.14 },
  { number: 18, position: "FW", role: "Attaccante rotazione", label: "attaccante cambio", attackWeight: 0.52, disciplineWeight: 0.26, setPieceWeight: 0.05 }
];

const givenNames = [
  "Alex",
  "Marco",
  "Daniel",
  "Nico",
  "Lucas",
  "Samuel",
  "Mateo",
  "Leo",
  "Gabriel",
  "Rafael",
  "Ivan",
  "Tomas",
  "Adrian",
  "Noah",
  "Emil",
  "Victor",
  "David",
  "Luis"
];

function buildPlayerName(teamName: string, label: string, index: number) {
  const compactTeam = teamName.replace(/[^A-Za-z]/g, "");
  const surname = compactTeam.length > 9 ? compactTeam.slice(0, 9) : compactTeam;

  return `${givenNames[index]} ${surname} ${label}`;
}

function buildPlayers(teamName: string, attack: number, discipline: number): PlayerProfile[] {
  return rosterTemplate.map((player, index) => {
    const attackValue = attack * player.attackWeight;
    const disciplineValue = discipline * player.disciplineWeight;
    const setPieceValue = attack * player.setPieceWeight;

    return {
      number: player.number,
      name: buildPlayerName(teamName, player.label, index),
      position: player.position,
      role: player.role,
      goals: Number(Math.max(0, attackValue / (player.position === "FW" ? 34 : 58)).toFixed(1)),
      shots: Number(Math.max(0.2, attackValue / 5.8 + index * 0.03).toFixed(1)),
      shotsOnTarget: Number(Math.max(0.1, attackValue / 12.5).toFixed(1)),
      fouls: Number(Math.max(0.2, disciplineValue / 10.5).toFixed(1)),
      yellowCards: Number(Math.max(0, disciplineValue / 38).toFixed(1)),
      setPieces: Number(Math.max(0, setPieceValue / 8.5).toFixed(1)),
      corners: Number(Math.max(0, setPieceValue / 10.5).toFixed(1))
    };
  });
}

export const teams: Team[] = teamSeeds.map(
  ([id, name, group, confederation, rank, tier, attack, discipline, formation, style]) => ({
    id,
    name,
    group,
    confederation,
    fifaRank: rank,
    tier,
    formation,
    style,
    stats: buildStats(rank, attack, discipline),
    players: buildPlayers(name, attack, discipline)
  })
);

export const groups = Array.from(new Set(teams.map((team) => team.group))).sort();

export const matches: Match[] = [
  ["2026-06-11", "A", "Mexico", "South Africa", "Mexico City Stadium"],
  ["2026-06-11", "A", "Korea Republic", "Czechia", "Estadio Guadalajara"],
  ["2026-06-12", "B", "Canada", "Bosnia and Herzegovina", "Toronto Stadium"],
  ["2026-06-12", "D", "USA", "Paraguay", "Los Angeles Stadium"],
  ["2026-06-13", "C", "Haiti", "Scotland", "Boston Stadium"],
  ["2026-06-13", "D", "Australia", "Turkiye", "BC Place Vancouver"],
  ["2026-06-13", "C", "Brazil", "Morocco", "New York New Jersey Stadium"],
  ["2026-06-13", "B", "Qatar", "Switzerland", "San Francisco Bay Area Stadium"],
  ["2026-06-14", "E", "Cote d'Ivoire", "Ecuador", "Philadelphia Stadium"],
  ["2026-06-14", "E", "Germany", "Curacao", "Houston Stadium"],
  ["2026-06-14", "F", "Netherlands", "Japan", "Dallas Stadium"],
  ["2026-06-14", "F", "Sweden", "Tunisia", "Estadio Monterrey"],
  ["2026-06-15", "H", "Saudi Arabia", "Uruguay", "Miami Stadium"],
  ["2026-06-15", "H", "Spain", "Cabo Verde", "Atlanta Stadium"],
  ["2026-06-15", "G", "IR Iran", "New Zealand", "Los Angeles Stadium"],
  ["2026-06-15", "G", "Belgium", "Egypt", "Seattle Stadium"],
  ["2026-06-16", "I", "France", "Senegal", "New York New Jersey Stadium"],
  ["2026-06-16", "I", "Iraq", "Norway", "Boston Stadium"],
  ["2026-06-16", "J", "Argentina", "Algeria", "Kansas City Stadium"],
  ["2026-06-16", "J", "Austria", "Jordan", "San Francisco Bay Area Stadium"],
  ["2026-06-17", "K", "Portugal", "Congo DR", "Houston Stadium"],
  ["2026-06-17", "K", "Uzbekistan", "Colombia", "Estadio Guadalajara"],
  ["2026-06-17", "L", "England", "Croatia", "New York New Jersey Stadium"],
  ["2026-06-17", "L", "Ghana", "Panama", "Toronto Stadium"],
  ["2026-06-18", "A", "Mexico", "Korea Republic", "Mexico City Stadium"],
  ["2026-06-18", "A", "Czechia", "South Africa", "Estadio Monterrey"],
  ["2026-06-18", "B", "Canada", "Qatar", "BC Place Vancouver"],
  ["2026-06-18", "B", "Switzerland", "Bosnia and Herzegovina", "Seattle Stadium"],
  ["2026-06-19", "C", "Brazil", "Haiti", "Philadelphia Stadium"],
  ["2026-06-19", "C", "Scotland", "Morocco", "Boston Stadium"],
  ["2026-06-19", "D", "Turkiye", "Paraguay", "San Francisco Bay Area Stadium"],
  ["2026-06-19", "D", "USA", "Australia", "Seattle Stadium"],
  ["2026-06-20", "E", "Germany", "Cote d'Ivoire", "Toronto Stadium"],
  ["2026-06-20", "E", "Ecuador", "Curacao", "Kansas City Stadium"],
  ["2026-06-20", "F", "Netherlands", "Sweden", "Houston Stadium"],
  ["2026-06-20", "F", "Tunisia", "Japan", "Estadio Monterrey"],
  ["2026-06-21", "H", "Uruguay", "Cabo Verde", "Miami Stadium"],
  ["2026-06-21", "H", "Spain", "Saudi Arabia", "Atlanta Stadium"],
  ["2026-06-21", "G", "Belgium", "IR Iran", "Los Angeles Stadium"],
  ["2026-06-21", "G", "New Zealand", "Egypt", "BC Place Vancouver"],
  ["2026-06-22", "I", "Norway", "Senegal", "New York New Jersey Stadium"],
  ["2026-06-22", "I", "France", "Iraq", "Philadelphia Stadium"],
  ["2026-06-22", "J", "Argentina", "Austria", "Dallas Stadium"],
  ["2026-06-22", "J", "Jordan", "Algeria", "San Francisco Bay Area Stadium"],
  ["2026-06-23", "L", "England", "Ghana", "Boston Stadium"],
  ["2026-06-23", "L", "Panama", "Croatia", "Toronto Stadium"],
  ["2026-06-23", "K", "Portugal", "Uzbekistan", "Houston Stadium"],
  ["2026-06-23", "K", "Colombia", "Congo DR", "Estadio Guadalajara"],
  ["2026-06-24", "C", "Scotland", "Brazil", "Miami Stadium"],
  ["2026-06-24", "C", "Morocco", "Haiti", "Atlanta Stadium"],
  ["2026-06-24", "B", "Switzerland", "Canada", "BC Place Vancouver"],
  ["2026-06-24", "B", "Bosnia and Herzegovina", "Qatar", "Seattle Stadium"],
  ["2026-06-24", "A", "Czechia", "Mexico", "Mexico City Stadium"],
  ["2026-06-24", "A", "South Africa", "Korea Republic", "Estadio Monterrey"],
  ["2026-06-25", "E", "Curacao", "Cote d'Ivoire", "Philadelphia Stadium"],
  ["2026-06-25", "E", "Ecuador", "Germany", "New York New Jersey Stadium"],
  ["2026-06-25", "F", "Japan", "Sweden", "Dallas Stadium"],
  ["2026-06-25", "F", "Tunisia", "Netherlands", "Kansas City Stadium"],
  ["2026-06-25", "D", "Turkiye", "USA", "Los Angeles Stadium"],
  ["2026-06-25", "D", "Paraguay", "Australia", "San Francisco Bay Area Stadium"],
  ["2026-06-26", "I", "Norway", "France", "Boston Stadium"],
  ["2026-06-26", "I", "Senegal", "Iraq", "Toronto Stadium"],
  ["2026-06-26", "G", "Egypt", "IR Iran", "Seattle Stadium"],
  ["2026-06-26", "G", "New Zealand", "Belgium", "BC Place Vancouver"],
  ["2026-06-26", "H", "Cabo Verde", "Saudi Arabia", "Houston Stadium"],
  ["2026-06-26", "H", "Uruguay", "Spain", "Estadio Guadalajara"],
  ["2026-06-27", "L", "Panama", "England", "New York New Jersey Stadium"],
  ["2026-06-27", "L", "Croatia", "Ghana", "Philadelphia Stadium"],
  ["2026-06-27", "J", "Algeria", "Austria", "Kansas City Stadium"],
  ["2026-06-27", "J", "Jordan", "Argentina", "Dallas Stadium"],
  ["2026-06-27", "K", "Colombia", "Portugal", "Miami Stadium"],
  ["2026-06-27", "K", "Congo DR", "Uzbekistan", "Atlanta Stadium"]
].map(([date, group, home, away, venue], index) => ({
  id: `m-${index + 1}`,
  date,
  group,
  stage: "Group",
  home,
  away,
  venue,
  status: "Scheduled"
}));

export const tournamentFacts = {
  startsAt: "2026-06-11",
  endsAt: "2026-07-19",
  teams: 48,
  matches: 104,
  hostCountries: ["Canada", "Mexico", "United States"],
  cities: 16,
  sourceStatus:
    "Calendario e gironi iniziali da fonti FIFA e controllo secondario; statistiche squadra, rose e giocatori sono baseline pre-torneo da sostituire con dati ufficiali/live."
};
