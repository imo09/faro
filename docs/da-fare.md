# faro - da fare

Situazione al 30/12/2026. La versione 2 riparte dal guscio di fabbrica con l'identità "quadro". Le decisioni sono in `docs/riepilogo-scelte.md`, sezione 15; i mock si rigenerano da `docs/mock/`.

## A. Prima di cominciare

1. **`CLAUDE.md` va aggiornato**: le voci 12 (dati solo sul dispositivo), 15 (app in un file), 16 (chiave `faro:v1`) e 17 (`test/smoke.mjs`) descrivono la 1.0.0. Per la versione 2 valgono le decisioni 77-99.
2. **La 1.0.0 non si tocca**: resta come archivio e come fonte di testi e database.
3. **Fabbrica**: si segue la versione 0.5, partendo da `guscio/` e spuntando le Regole da R1 a R11.

## B. Ancora da decidere

4. **Marchio**: (a) variante B, con A ad arco, oppure (b) variante "dal cerchio". Poi lo spessore: (a) medio, (b) sottile.
5. **Bordo quadrato del marchio**: (a) mai, (b) solo nell'avvio.
6. **Passaggio fra Quadro e Rotta**: (a) interruttore in alto, (b) quarta voce nel menu in basso.
7. **Cartelle proprie** nei Documenti: (a) solo quelle per area, (b) anche cartelle create da chi usa l'app.
8. **Consigli**: (a) elenco per gruppo, (b) elenco per area, (c) tutti e due con un interruttore, come nei mock.
9. **Note mediche**: appunto del 22/12/2026, ancora da definire. Nei mock c'è una nota per consiglio e una per documento.
10. **Dominio per Cloudflare**: dai documenti di romana risulta che `nautargo.com` ha i DNS fuori da Cloudflare; in alternativa si usa un indirizzo `workers.dev`.

## C. Blocchi di lavoro

| N. | Blocco | Cosa comprende | Chi |
|---|---|---|---|
| 11 | Database | rilettura delle 33 voci sulle fonti, date e link aggiornati, area per ogni voce, nuova versione del database | sessione, con accesso al web |
| 12 | Base | copia del guscio, nome e versione, palette, marchio, icone, prova dei contrasti | sessione |
| 13 | Motore | consigli per età e sesso, stati, prossima data, rotta, autoascolto, con le sue prove | sessione |
| 14 | Archivio | memoria adatta a foto e PDF, esito del salvataggio, dati illeggibili, copia di sicurezza, importazione con anteprima | sessione |
| 15 | Schermate | avvio e profilo, casa a due viste, consigli, scheda, segna fatto, situazioni, cosa non serve | sessione |
| 16 | Documenti | cartelle per area e anno, foto e file anche PDF, ricerca, sposta, fascicolo PDF | sessione |
| 17 | Dotazione | impostazioni, "i" e Guida, due temi, testo in tre grandezze, avviso di versione nuova, uso senza rete | sessione |
| 18 | Dropbox | collegamento, cartelle a specchio, unione, stati ed errori, prova su due dispositivi | sessione, dopo il punto 22 |
| 19 | Cloudflare | promemoria con notifiche, database aggiornabile, controllo dei link | sessione, dopo il punto 23 |
| 20 | Chiusura | revisione sulle 11 Regole, revisione d'uso e d'aspetto, prova su telefono, licenza, pubblicazione su `main` | insieme |

21. **Ordine**: 11 può partire subito. Da 12 a 17 in fila. Dropbox e Cloudflare per ultimi, quando l'app funziona da sola (buona prassi B25).

## D. Cosa deve fare di persona chi guida il progetto

22. **App Dropbox**: registrarla sul sito degli sviluppatori di Dropbox con accesso alla sola cartella dell'app, permessi di lettura e scrittura dei file, indirizzo di ritorno `https://faro.nautargo.com/` e client pubblici ammessi. Ne esce una chiave pubblica da mettere nell'app.
23. **Cloudflare**: scegliere account e indirizzo del servizio (punto 10).
24. **GitHub Pages**: in Settings, Pages, scegliere l'origine giusta quando la versione 2 è pronta.
25. **Prova su telefono**: tocchi, tastiera, installazione, fotocamera, su Android e su iPhone.
26. **Licenza**: `LICENSE.md` contiene solo la lettera "t": va scritta.

## E. Database: cosa si sa già

27. **Epatite C, S01**: dice "prorogato fino al 31 dicembre 2026". Verificare se c'è una nuova proroga.
28. **Piano vaccinale**: è citato il 2023-2025. Verificare se ne esiste uno nuovo.
29. **Fonti**: ferme all'11/07/2026. Ogni link va riaperto e la pagina riletta.
30. **Vista (A07) e denti (A08)**: fonte "orientamento clinico", senza link. Le voci restano: vanno cercate fonti autorevoli nuove.
31. **Salute dell'osso (S06)**: fonte generica, "raccomandazioni di società scientifiche". Da precisare.
32. **Conteggi**: il database ha 33 voci, l'app 1.0.0 ne mostrava 32 perché S02 rimanda a B07.
33. **Regola**: mai inventare dati o fonti; dove la fonte manca la voce lo dice.

## F. Difetti della 1.0.0 da non ripetere

| N. | Difetto | Dove si risolve |
|---|---|---|
| 34 | archivio pieno: l'app confermava senza salvare | blocco 14 |
| 35 | dati illeggibili: ripartiva da zero e sovrascriveva | blocco 14 |
| 36 | ripristino da backup senza conferma | blocco 14 |
| 37 | memoria svuotata da Safari dopo lunga inattività | blocchi 14 e 18 |
| 38 | titolo "Davanti a te" fuori posto nella Rotta | blocco 15 |
| 39 | avviso di backup che non tornava più | blocco 17 |
| 40 | caratteri presi da Google Fonts | blocco 12 |
| 41 | pulsante del sostegno senza collegamento | blocco 17 |
| 42 | allegati PDF non accettati | blocco 16 |
| 43 | promemoria senza notifiche | blocco 19 |

## G. Rimandato

44. **Widget** per aggiungere subito un documento: serve l'app nativa.
45. **App nativa Android**: dopo la versione web.
46. **Più profili**: rimandati, come da scelta 24.
