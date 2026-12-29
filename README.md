# faro

**faro - una luce sulla tua prevenzione.** App di **nautargo**.

Consigli di prevenzione per età e sesso da fonti pubbliche italiane ed europee, archivio di documenti sanitari e fascicolo PDF per il medico. Nessun account, nessun server: tutto resta sul dispositivo.

Versione 1.0.0. Database prevenzione v1.2, fonti verificate l'11/07/2026. Indirizzo previsto: `faro.nautargo.com`.

## Struttura

| Percorso | Contenuto |
|---|---|
| `src/faro.jsx` | l'app intera: grafica, database, logica |
| `src/main.jsx` | avvio e salvataggio nella memoria del browser |
| `scripts/build.mjs` | crea `dist/`, con l'app in un solo file |
| `test/smoke.mjs` | prova automatica in un browser simulato |
| `public/` | icona e `CNAME`, copiati in `dist/` |
| `.github/workflows/pages.yml` | prova e pubblicazione a ogni modifica su `main` |
| `docs/riepilogo-scelte.md` | tutte le scelte, cosa è fatto e cosa manca |
| `docs/da-fare.md` | correzioni e confronto con le Regole di fabbrica |
| `docs/faro_prevenzione_db.json` | database completo, 33 voci: è il riferimento |
| `docs/faro_prevenzione_db.md` | lo stesso database, da leggere |
| `docs/storico/` | specifica e mock di luglio, superati: solo consultazione |

## Comandi

Serve Node.js 20 o successivo.

```
npm ci          installa le dipendenze
npm test        costruisce e prova
npm run dev     costruisce e apre un server locale
```

## Dati salvati

- **Dove**: localStorage del browser, chiave `faro:v1`.
- **Forma**: `{ profilo, stati, docs, sett }`
  - `profilo`: `{ anno, sesso: "F" | "M" | "E", perAltri, creato }`
  - `stati`: `{ [idConsiglio]: { ultima, note, anticipo } }`
  - `docs`: `[{ id, tipo, titolo, data, checkId, nota, img }]`, immagini JPEG in base64, lato lungo 820 px
  - `sett`: `{ scala, backupCad, lastBackup, bannerOff }`
- **Backup**: file `.json` in chiaro con `{ profilo, stati, docs, v: 1 }`.

## Pubblicazione

1. **DNS**: il record CNAME `faro` verso `imo09.github.io` è già attivo.
2. **Origine**: in Settings, Pages, Build and deployment, scegliere Source: **GitHub Actions**.
3. **Caricamento**: portare questi file su `main`. L'azione "Pubblica faro" prova e pubblica.
4. **HTTPS**: in Settings, Pages, controllare che il dominio sia `faro.nautargo.com` e attivare Enforce HTTPS quando diventa disponibile.

Cambiare indirizzo fa ripartire da zero i dati di chi usa l'app.

## Avvertenza

faro non è un medico e non lo sostituisce. Mostra consigli di prevenzione di enti pubblici con la loro fonte.
