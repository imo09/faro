# faro - istruzioni di sessione

App di **nautargo**: prevenzione e archivio di documenti sanitari, per adulti 18+, mercato italiano.

## Prima leggi

1. `docs/riepilogo-scelte.md`: le scelte. Quelle [deciso] non si riaprono senza richiesta.
2. `docs/da-fare.md`: correzioni in ordine di gravità e confronto con fabbrica.
3. Linee guida comuni: https://github.com/imo09/fabbrica, file `linee-guida.md`, cartelle `guscio/` e `ricette/`.
4. `docs/storico/` è superato: non usarlo come riferimento.

## Come si lavora

5. **Prima si discute**: ogni richiesta è discussione e pianificazione, con opzioni e compromessi. Si scrive codice solo dopo un "procedi" esplicito.
6. **Ambito stretto**: si cambia solo quanto richiesto.
7. **Meno codice possibile** a parità di risultato.
8. **Spiegazioni semplici**: chi guida il progetto non è uno sviluppatore. Punti numerati, risposte brevi, passi chiari per ciò che deve fare di persona.
9. **Lingua**: italiano. Nei testi nuovi " - " al posto di lineetta lunga e punto mediano; decimali con la virgola.

## Regole dell'app

10. **Tono**: consiglio, mai obbligo. Vietati "raccomandazione", "prescritto", "dovresti". Niente allarmi, niente colpe, niente semafori.
11. **Non è un'app medica**: non chiedere patologie, fumo, familiarità o altre condizioni.
12. **I dati non escono dal dispositivo**, nemmeno nei link.
13. **Contenuti sanitari**: ogni voce ha una fonte autorevole con link. Mai inventare dati o fonti. Una modifica va fatta in `DB` dentro `src/faro.jsx` e in `docs/faro_prevenzione_db.json` e `.md`.
14. **Nome**: faro minuscolo; **nautargo** minuscolo e in grassetto.

## Tecnica

15. **App in un file**: `src/faro.jsx`. I componenti si definiscono a livello di modulo, mai dentro altri componenti.
16. **Dati**: chiave `faro:v1`. Se cambia la forma serve una migrazione, mai una cancellazione.
17. **Verifica**: `npm test` a ogni modifica; una funzione nuova porta con sé il suo controllo in `test/smoke.mjs`. Controllo a schermo a 360 x 640 e 390 x 844.
18. **Versione**: aggiornare `package.json` e `CHANGELOG.md`.
19. **Pubblicazione**: un push su `main` pubblica il sito. Lavorare su un ramo e unire solo dopo conferma.
