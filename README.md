# Mondiali 2026 Dashboard

Dashboard Next.js per seguire il Mondiale FIFA 2026 con calendario, gruppi, statistiche squadra/giocatore e previsioni over-under.

## Avvio locale

```bash
corepack yarn install
npm run dev
```

Poi aprire `http://127.0.0.1:3000`.

## Verifica

```bash
npm run build
```

La build e stata verificata con Next.js 16.2.9.

## Stato dati

Le rose giocatori vengono importate da Wikipedia, pagina `2026 FIFA World Cup squads`, con nomi, numeri, ruoli, club, presenze e gol in nazionale.

```bash
npm run update:squads
```

Tiri, tiri in porta, falli, ammonizioni e corner dei singoli giocatori sono statistiche evento partita: non vengono inventate e restano `N/D` finche non viene collegato un provider live autorizzato.

## GitHub

Il repository Git locale e stato inizializzato. Per pubblicarlo serve un repository GitHub remoto o GitHub CLI (`gh`) installata e autenticata.
