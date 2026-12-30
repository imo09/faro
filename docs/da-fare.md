# faro - da fare

Situazione al 30/12/2026: la versione 2.0.0 è costruita. Le decisioni sono in `docs/riepilogo-scelte.md`, sezione 15; struttura e comandi in `README.md`.

## A. Da fare di persona

1. **Prova su telefono**: su Android e su iPhone, tocchi, tastiera, installazione, fotocamera, apertura e condivisione dei PDF. È la sola parte che le prove automatiche non coprono.
2. **Licenza**: `LICENSE.md` contiene solo la lettera "t": va scritta.
3. **App Dropbox**: registrarla sul sito degli sviluppatori di Dropbox, con accesso alla sola cartella dell'app, permessi di lettura e scrittura dei file, indirizzo di ritorno `https://faro.nautargo.com/` e client pubblici ammessi. La chiave dell'app va in `versione.json`, voce `dropbox`: la sincronizzazione si accende da sola con la build successiva.
4. **Cloudflare**: scegliere account e indirizzo del servizio, poi seguire `servizio/LEGGIMI.md`. Indirizzo e chiave pubblica vanno in `versione.json`, voci `servizio` e `chiaveNotifiche`. Se `nautargo.com` ha i DNS fuori da Cloudflare si usa un indirizzo `workers.dev`.
5. **Sostieni faro**: serve un indirizzo. Finché manca, la riga non compare nelle Impostazioni.

## B. Database: da decidere o ricontrollare

13 voci su 33 sono state lette sulla pagina della fonte. Le altre 20 sono confrontate con estratti di ricerca: lo dice il campo `verifica` e si legge nell'app, sotto la fonte.

6. **Pagine da aprire a mano**: 8 siti non raggiunti, per le voci A03, A04, A05, A07, B07, B09, S02, S06, S07.
7. **Voci aperte ma confermate solo in parte**: A08, A09, A11, B05, B06, B10, B11, C02, S01, S04, S08 e la sezione "Cosa non serve". Serve una pagina che riporti tutto: per i vaccini il testo del calendario 2026-2030, per i denti il PDF delle linee guida.
8. **Mammografia**: a 50-69 anni, come la pagina del Ministero letta il 30/12/2026. Da leggere il DPCM 7 agosto 2026 (Gazzetta n. 227 del 30/09/2026), che la porterebbe a 45-74.
9. **Epatite C (S01)**: la proroga al 31/12/2027 ha per ora solo una fonte di stampa. Da ricontrollare quando esce il decreto.
10. **Vista (A07)**: scegliere fra il documento pubblicato dall'Istituto Superiore di Sanità, usato ora, e il ritmo più stretto di IAPB.
11. **Pressione (A03)**: "ogni anno dai 40" è una sintesi di due fonti.
12. **Autoesame della pelle (C03)**: resta mensile per tutti, con una frase che dice per chi vale di più. Da decidere se allargare il ritmo.

## C. Da decidere sull'app

13. **Note mediche**: appunto del 22/12/2026, ancora da definire. Oggi c'è una nota per data segnata e una per documento.
14. **Fascicolo**: i controlli segnati si possono togliere tutti insieme. Da decidere se poterne togliere uno solo, come il test HIV.
15. **Test HIV e vaccini MPR e varicella**: restano "da segnare" per tutti, anche per chi non ne ha bisogno.
16. **PSA**: la voce non ha un'età minima.
17. **Ritocchi**: "Che cosa previene" suona male con alcuni testi; "Aggiungi certificato" va su due righe a 360 pixel; con una "i" aperta, Indietro cambia schermata; ricollegando Dropbox si perdono le scelte su Wi-Fi e copia automatica.
18. **Copie molto grandi**: oltre circa 500 MB la copia di sicurezza potrebbe non rileggersi. Non è provato.

## D. Dopo le chiavi

19. **Dropbox**: prova con due dispositivi veri. Finora è provato con un servizio finto.
20. **Notifiche**: prova con il servizio pubblicato e un telefono vero.

## E. Rimandato

21. **Widget** per aggiungere subito un documento: serve l'app nativa.
22. **App nativa Android**: dopo la versione web.
23. **Più profili**: rimandati, come da scelta 24.
