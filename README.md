# faro

**faro - una luce sulla tua prevenzione.** App di **nautargo**, per adulti, mercato italiano.

Consigli di prevenzione per età e sesso, ognuno con la sua fonte, e un archivio ordinato dei documenti sanitari, da portare al medico in un solo PDF. Nessun account: i dati restano sul dispositivo. faro non è un medico e non lo sostituisce.

## Struttura

| Percorso | Contenuto |
|---|---|
| `versione.json` | nome, versione e chiavi dei servizi facoltativi: l'unico punto in cui si scrivono |
| `src/` | l'app: file numerati, uniti dalla build |
| `build.mjs` | crea `index.html`, `sw.js`, `manifest.webmanifest`, `consigli.json` |
| `prove/` | prove automatiche, senza browser e a schermo |
| `docs/faro_prevenzione_db.json` | i consigli e le loro fonti: è il riferimento |
| `docs/riepilogo-scelte.md`, `docs/da-fare.md` | scelte prese e lavoro che resta |
| `docs/mock/` | i mock e come rigenerarli |
| `servizio/` | il piccolo servizio per promemoria e controllo dei link |

## Comandi

Serve solo Node.js 22, senza installare nulla. Le prove a schermo chiedono anche Playwright.

```
node build.mjs                   costruisce l'app
node prove/tutte.mjs             costruisce ed esegue tutte le prove
node prove/tutte.mjs --veloci    solo quelle senza browser
```

## Pubblicazione

GitHub Pages pubblica la radice di `main` su `faro.nautargo.com`: unire un ramo su `main` pubblica. Prima si rifà la build e si eseguono le prove.

- **Una nuova versione dell'app**: si cambia il numero in `versione.json` e si annota in `CHANGELOG.md`.
- **Solo i consigli**: si aggiorna `docs/faro_prevenzione_db.json`, si alza la sua versione e si rifà la build. Le app già installate li ricevono da `consigli.json`.
