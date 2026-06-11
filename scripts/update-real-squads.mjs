import { writeFile } from "node:fs/promises";

const SOURCE_URL = "https://en.wikipedia.org/wiki/2026_FIFA_World_Cup_squads";

const teamNameMap = new Map([
  ["Czech Republic", "Czechia"],
  ["South Korea", "Korea Republic"],
  ["Turkey", "Turkiye"],
  ["Ivory Coast", "Cote d'Ivoire"],
  ["Cape Verde", "Cabo Verde"],
  ["Iran", "IR Iran"],
  ["United States", "USA"],
  ["DR Congo", "Congo DR"]
]);

function decodeHtml(value) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&#160;|&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .trim();
}

function stripTags(value) {
  return decodeHtml(value.replace(/<sup[\s\S]*?<\/sup>/g, "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " "));
}

function extractAnchorText(value) {
  const anchors = [...value.matchAll(/<a\b[^>]*>([\s\S]*?)<\/a>/g)].map((match) => stripTags(match[1]));
  return anchors.filter(Boolean).at(-1) ?? stripTags(value);
}

function extractFirstAnchorText(value) {
  const anchors = [...value.matchAll(/<a\b[^>]*>([\s\S]*?)<\/a>/g)].map((match) => stripTags(match[1]));
  return anchors.filter(Boolean).at(0) ?? stripTags(value);
}

function extractTableCells(rowHtml) {
  const cells = [];
  const cellPattern = /<(td|th)\b[^>]*>([\s\S]*?)<\/\1>/g;
  let match;

  while ((match = cellPattern.exec(rowHtml))) {
    cells.push(match[2]);
  }

  return cells;
}

function parsePlayers(tableHtml) {
  const rows = [...tableHtml.matchAll(/<tr class="nat-fs-player">([\s\S]*?)<\/tr>/g)];

  return rows.map((row) => {
    const cells = extractTableCells(row[1]);
    const number = Number(stripTags(cells[0] ?? "0"));
    const position = extractAnchorText(cells[1] ?? "");
    const name = extractFirstAnchorText(cells[2] ?? "");
    const caps = Number(stripTags(cells[4] ?? "0").replace(/[^0-9]/g, ""));
    const goals = Number(stripTags(cells[5] ?? "0").replace(/[^0-9]/g, ""));
    const club = extractAnchorText(cells[6] ?? "");

    return {
      number,
      name,
      position,
      role: position,
      club,
      caps,
      nationalGoals: goals,
      tournamentGoals: null,
      shots: null,
      shotsOnTarget: null,
      fouls: null,
      yellowCards: null,
      setPieces: null,
      corners: null
    };
  });
}

function parseSquads(html) {
  const headingPattern = /<div class="mw-heading mw-heading3"><h3 id="([^"]+)">([\s\S]*?)<\/h3><\/div>/g;
  const headings = [...html.matchAll(headingPattern)].map((match) => ({
    id: match[1],
    title: stripTags(match[2]),
    index: match.index ?? 0
  }));

  const squads = {};

  for (let index = 0; index < headings.length; index += 1) {
    const heading = headings[index];
    const nextHeading = headings[index + 1]?.index ?? html.length;
    const section = html.slice(heading.index, nextHeading);
    const table = section.match(/<table class="sortable wikitable plainrowheaders"[\s\S]*?<\/table>/);

    if (!table) {
      continue;
    }

    const canonicalName = teamNameMap.get(heading.title) ?? heading.title;
    const players = parsePlayers(table[0]);

    if (players.length > 0) {
      squads[canonicalName] = players;
    }
  }

  return squads;
}

const response = await fetch(SOURCE_URL, {
  headers: {
    "User-Agent": "Mondiali2026Dashboard/0.1 contact: local-development"
  }
});

if (!response.ok) {
  throw new Error(`Failed to fetch squads: ${response.status} ${response.statusText}`);
}

const html = await response.text();
const squads = parseSquads(html);
const totalPlayers = Object.values(squads).reduce((total, players) => total + players.length, 0);

const file = `export type RealPlayer = {
  number: number;
  name: string;
  position: string;
  role: string;
  club: string;
  caps: number;
  nationalGoals: number;
  tournamentGoals: number | null;
  shots: number | null;
  shotsOnTarget: number | null;
  fouls: number | null;
  yellowCards: number | null;
  setPieces: number | null;
  corners: number | null;
};

export const realSquadsSource = {
  name: "2026 FIFA World Cup squads - Wikipedia",
  url: "${SOURCE_URL}",
  fetchedAt: "${new Date().toISOString()}",
  note: "Rose, numeri, ruoli, club, presenze e gol in nazionale. Le statistiche evento partita come tiri, falli, ammonizioni e corner restano null finche non viene collegato un feed live."
};

export const realSquads: Record<string, RealPlayer[]> = ${JSON.stringify(squads, null, 2)};
`;

await writeFile(new URL("../data/real-squads.ts", import.meta.url), file);

console.log(`Imported ${Object.keys(squads).length} squads and ${totalPlayers} players from ${SOURCE_URL}`);
