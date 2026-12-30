# faro - da fare

Situazione al 30/12/2026: la versione 2.0.0 è costruita. Le decisioni sono in `docs/riepilogo-scelte.md`, sezione 15; struttura e comandi in `README.md`.

## A. Da fare di persona

1. **Prova su telefono**: su Android e su iPhone, tocchi, tastiera, installazione, fotocamera, apertura e condivisione dei PDF. È la sola parte che le prove automatiche non coprono.
2. **Licenza**: `LICENSE.md` contiene solo la lettera "t": va scritta.
3. **App Dropbox**: registrarla sul sito degli sviluppatori di Dropbox, con accesso alla sola cartella dell'app, permessi di lettura e scrittura dei file, indirizzo di ritorno `https://faro.nautargo.com/` e client pubblici ammessi. La chiave dell'app va in `versione.json`, voce `dropbox`: la sincronizzazione si accende da sola con la build successiva.
4. **Cloudflare**: scegliere account e indirizzo del servizio, poi seguire `servizio/LEGGIMI.md`. Indirizzo e chiave pubblica vanno in `versione.json`, voci `servizio` e `chiaveNotifiche`. Se `nautargo.com` ha i DNS fuori da Cloudflare si usa un indirizzo `workers.dev`.
5. **Sostieni faro**: serve un indirizzo. Finché manca, la riga non compare nelle Impostazioni.

## B. Database: da decidere o ricontrollare

Il database 1.3 è verificato su estratti di ricerca, non sulle pagine aperte: ogni voce lo dichiara nel campo `verifica`.

6. **Aprire le 24 pagine citate** e portare le voci a `"verifica": "pagina"`.
7. **Mammografia**: lasciata a 50-69 anni con una nota. Da leggere il DPCM 7 agosto 2026 (Gazzetta n. 227 del 30/09/2026), che la porterebbe a 45-74.
8. **Epatite C (S01)**: la proroga al 31/12/2027 ha per ora solo una fonte di stampa. Da ricontrollare quando esce il decreto.
9. **Vista (A07)**: scegliere fra il documento pubblicato dall'Istituto Superiore di Sanità, usato ora, e il ritmo più stretto di IAPB.
10. **Pressione (A03)**: "ogni anno dai 40" è una sintesi di due fonti.
11. **Autoascolto**: il seno parte da 18 anni, mentre AIRC indica 20 o 25; quello della pelle è mensile per tutti.

## C. Da decidere sull'app

12. **Note mediche**: appunto del 22/12/2026, ancora da definire. Oggi c'è una nota per data segnata e una per documento.
13. **Fascicolo**: la prima pagina elenca tutti i controlli segnati, compresi quelli più riservati, come il test HIV. Da decidere se poterne togliere qualcuno.

## D. Dopo le chiavi

14. **Dropbox**: prova con due dispositivi veri. Finora è provato con un servizio finto.
15. **Notifiche**: prova con il servizio pubblicato e un telefono vero.

## E. Rimandato

16. **Widget** per aggiungere subito un documento: serve l'app nativa.
17. **App nativa Android**: dopo la versione web.
18. **Più profili**: rimandati, come da scelta 24.
