# Servizio di faro

Un piccolo programma su Cloudflare per i promemoria con notifica e per il controllo settimanale dei link delle fonti. Finché non è pubblicato, l'app funziona lo stesso e la parte delle notifiche non compare.

1. **Che cosa conserva**: l'indirizzo tecnico che il browser assegna per le notifiche e le date in cui avvisare. Nient'altro: nessun nome, nessun esame.
2. **Memoria**: creare uno spazio KV e scrivere il suo id in `wrangler.jsonc`, al posto di `DA-SCRIVERE`.
3. **Chiavi**: `node servizio/chiavi.mjs` ne crea due. La pubblica va in `versione.json`, campo `chiaveNotifiche`; la privata si inserisce con `wrangler secret put CHIAVE_PRIVATA`.
4. **Pubblicazione**: dalla cartella `servizio`, `wrangler deploy`.
5. **Accensione**: scrivere l'indirizzo del servizio in `versione.json`, campo `servizio` (per esempio `https://faro.account.workers.dev`, senza barra finale), rifare la build e pubblicare l'app.
6. **Link delle fonti**: ogni lunedì il servizio li apre; quelli da guardare si leggono all'indirizzo `/link`. Alcuni siti rifiutano i controlli automatici: un link nell'elenco va aperto a mano prima di cambiarlo.
7. **Prove**: `prove/servizio.test.mjs`, senza rete.
