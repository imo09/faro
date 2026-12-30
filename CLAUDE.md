# faro - istruzioni di sessione

App di **nautargo**: prevenzione e archivio di documenti sanitari, per adulti 18+, mercato italiano. La versione 2 nasce dal guscio di fabbrica, con l'identità "quadro".

## Prima leggi

1. `docs/riepilogo-scelte.md`: le scelte. La sezione 15 riguarda la versione 2. Quelle [deciso] non si riaprono senza richiesta.
2. `docs/da-fare.md`: piano di lavoro, punti ancora aperti, cose da fare di persona.
3. `docs/mock/LEGGIMI.md`: i mock della versione 2 e come rigenerarli.
4. Linee guida comuni: https://github.com/imo09/fabbrica, versione 0.5, file `linee-guida.md`, cartelle `guscio/` e `ricette/`.
5. La 1.0.0 è archivio, sul ramo `claude/funny-franklin-jiirjr`: non si corregge e non si pubblica. `docs/storico/` è superato. Struttura e comandi della versione 2 sono in `README.md`.

## Come si lavora

6. **Prima si discute**: ogni richiesta è discussione e pianificazione, con opzioni e compromessi. Si scrive codice solo dopo un "procedi" esplicito. I mock si possono fare quando sono richiesti.
7. **Ambito stretto**: si cambia solo quanto richiesto.
8. **Meno codice possibile** a parità di risultato.
9. **Spiegazioni semplici**: chi guida il progetto non è uno sviluppatore. Punti numerati, risposte brevi, passi chiari per ciò che deve fare di persona.
10. **Lingua**: italiano. Nei testi nuovi " - " al posto di lineetta lunga e punto mediano; decimali con la virgola.

## Regole dell'app

11. **Tono**: consiglio, mai obbligo. Vietati "raccomandazione", "prescritto", "dovresti". Niente allarmi, niente colpe, niente semafori.
12. **Non è un'app medica**: non chiedere patologie, fumo, familiarità o altre condizioni.
13. **Dati**: restano sul dispositivo. Escono solo verso il Dropbox di chi usa l'app, se lo collega, e per i promemoria esce solo la data. Nessun dato nei link, nessun dato a **nautargo**.
14. **Contenuti sanitari**: ogni voce ha una fonte autorevole con link. Mai inventare dati o fonti. Il riferimento è `docs/faro_prevenzione_db.json`, con la sua copia da leggere `.md`.
15. **Nome**: faro minuscolo nei testi e in barra; le lettere grandi vivono solo nel marchio. **nautargo** minuscolo e in grassetto.

## Tecnica, versione 2

16. **Base**: il guscio di fabbrica, copiato una volta. Valgono le Regole da R1 a R11 e il "patto sui dati" di `guscio/LEGGIMI.md`.
17. **Dati salvati**: se cambia la forma serve una migrazione, mai una cancellazione. La 1.0.0 non è mai stata pubblicata: non ci sono dati da portare.
18. **Verifica**: le prove del guscio a ogni modifica; ogni funzione nuova porta con sé la sua prova. Controllo a schermo a 360 x 640 e 390 x 844, in chiaro e in scuro.
19. **Versione**: scritta in un solo punto, come nel guscio; ogni versione va annotata in `CHANGELOG.md`.
20. **Pubblicazione**: un push su `main` pubblica il sito. Si lavora su un ramo e si unisce solo dopo conferma. La 1.0.0 non va su `main`.
