# Mondiali 2026 Dashboard

## Obiettivo

Costruire una dashboard Next.js per seguire il Mondiale FIFA 2026 con una vista unica su calendario, gironi, squadre, profili statistici e previsioni di scommessa ragionate.

La dashboard deve aiutare a confrontare le squadre prima e durante la competizione, mostrando:

- calendario del torneo, con fase a gironi, fasi a eliminazione e stato delle partite;
- squadre divise per gruppo;
- statistiche di squadra: tiri totali, tiri in porta, gol totali, corner, falli, ammonizioni, percentuali di vittoria, pareggio e sconfitta;
- rose giocatori reali, con fonte tracciabile, numeri, ruoli, club, presenze e gol in nazionale;
- caratteristiche offensive e disciplinari dei giocatori solo quando disponibili da feed evento reale: marcatori nel torneo, falli, ammonizioni, tiri in porta, calci piazzati e calci d'angolo;
- mercati di scommessa derivati: esito 1X2, over/under gol, over/under tiri e over/under calci d'angolo;
- previsione sintetica per ogni partita basata su attacco, difesa, volume di tiro, disciplina e forma recente.

## Chiarimento temporale

L'ambiente di lavoro indica il 10 giugno 2026. Il Mondiale 2026 inizia l'11 giugno 2026 e termina il 19 luglio 2026. Le partite non ancora giocate non hanno statistiche reali di evento; fino al calcio d'inizio la dashboard usa baseline pre-torneo e deve distinguere chiaramente dati stimati e dati osservati.

## Stack

- Framework unico: Next.js con App Router.
- Linguaggio: TypeScript.
- Styling: CSS globale, senza dipendenze UI pesanti.
- Dati iniziali: dataset locale in `data/world-cup.ts` e rose reali importate in `data/real-squads.ts`.
- Evoluzione prevista: sostituire o integrare il dataset locale con API sportive per risultati live, eventi partita e statistiche giocatore.

## Fonti iniziali

- FIFA torneo: https://www.fifa.com/en/tournaments/mens/worldcup/canadamexicousa2026
- FIFA calendario: https://www.fifa.com/en/tournaments/mens/worldcup/canadamexicousa2026/match-schedule
- Controllo secondario formato, date e gruppi: https://en.wikipedia.org/wiki/2026_FIFA_World_Cup
- Rose giocatori: https://en.wikipedia.org/wiki/2026_FIFA_World_Cup_squads
- Pagine gruppo usate come controllo incrociato: Group A, Group F, Group I, Group K, Group L su Wikipedia.

## Regole di prodotto

- Non presentare mai una previsione come certezza.
- Mostrare sempre se una metrica e stimata, storica o live.
- Non generare o mostrare nomi giocatore inventati. Se una rosa ufficiale non e disponibile, mostrare `N/D` o una nota fonte mancante.
- Le scommesse sono insight analitici, non consulenza finanziaria.
- Separare statistiche di squadra, statistiche giocatore e mercati di betting.
- Consentire filtri per gruppo, squadra e tipo di mercato.

## Modello predittivo iniziale

La prima versione usa un punteggio euristico:

- forza offensiva: gol, tiri, tiri in porta;
- controllo territoriale: corner e volume di tiro;
- rischio difensivo: falli e ammonizioni;
- forma: percentuali vittoria, pareggio e sconfitta;
- mismatch tra squadre: differenziale tra rating complessivi.

Output attesi:

- probabilita 1X2;
- linea suggerita over/under gol;
- linea suggerita over/under tiri;
- linea suggerita over/under corner;
- nota di rischio.

## Prossimi passi dati

1. Collegare un provider dati sportivo con copertura FIFA World Cup 2026.
2. Salvare snapshot giornalieri di risultati e statistiche.
3. Aggiornare automatico delle previsioni dopo ogni partita.
4. Aggiungere storico quote bookmaker per confrontare previsione e mercato.
5. Aggiungere pagine dettaglio squadra e dettaglio partita.
