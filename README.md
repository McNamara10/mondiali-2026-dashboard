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

Il 10 giugno 2026 il torneo non ha ancora statistiche live: la partita inaugurale e l'11 giugno 2026. Il dataset locale contiene gironi, calendario fase a gironi e baseline pre-torneo per alimentare la dashboard. Le metriche live di tiri, gol, corner, falli, ammonizioni e giocatori vanno collegate a un provider sportivo appena disponibili.

## GitHub

Il repository Git locale e stato inizializzato. Per pubblicarlo serve un repository GitHub remoto o GitHub CLI (`gh`) installata e autenticata.
