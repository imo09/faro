# faro — Specifica v1
**by nautargo** · Documento consolidato delle decisioni approvate · 10 lug 2026

---

## 1. Identità e posizionamento

- **Nome:** `faro`, sempre con iniziale minuscola. Nome proprio e autonomo, non legato visibilmente a nautargo nel marketing del prodotto.
- **Attribuzione:** "by nautargo" compare solo nella schermata di caricamento iniziale (splash) e nelle Impostazioni.
- **Cos'è:** app di prevenzione medica personale. Ricorda i check corretti per età, sesso ed eventuali condizioni note; archivia la documentazione sanitaria (referti, vaccini, ecc.); raccoglie scontrini e ricevute mediche dell'anno per la dichiarazione dei redditi italiana.
- **Cosa non è:** non è un medico e non lo sostituisce. Disclaimer ben visibile nel Modulo Prevenzione.
- **Mercato:** solo Italia, per ora.
- **Filosofia (DNA nautargo):** strumenti semplici per problemi reali. Calma, onestà, minimalismo. Poche cose, dette con chiarezza. Niente rumore, niente bloat. A prova di "impedito digitale".
- **Metafora portante:** la rotta. La prevenzione è una navigazione con tappe (i check). Il faro guida e avverte senza mai suonare l'allarme: una luce calma che veglia.

---

## 2. Fonti delle raccomandazioni

### 2.1 Layer operativo (fasce d'età e periodicità = fonti italiane)
- **Ministero della Salute** — portale Prevenzione, screening oncologici organizzati (mammografico, cervicale, colon-retto).
- **Piano Nazionale della Prevenzione (PNP)** e **Piano Nazionale Prevenzione Vaccinale (PNPV)** — screening e calendario vaccinale per età (incl. "Calendario per la Vita").
- **ISS / EpiCentro / Osservatorio Nazionale Screening (ONS)** — raccomandazioni di sanità pubblica.
- **AIRC** — prevenzione oncologica e stili di vita.
- **Società scientifiche** (AIOM, SIC/ANMCO, SID, SItI) — soglie cliniche specifiche.
- **AIFA / Sistema TS** — rilevanti lato fiscale/documentale.

### 2.2 Layer di validazione (benchmark, non operativo)
- **Consiglio UE / Commissione UE** — raccomandazioni screening oncologici (agg. 2022: anche polmone, prostata, gastrico) ed "Europe's Beating Cancer Plan".
- **ECDC** — calendario vaccinale e alert stagionali (apporto di nicchia).
- **IARC / WHO Europe** — evidenza sugli screening.

### 2.3 Regola di citazione
Ogni piano/check mostra sempre la fonte attendibile (o le fonti) con link, es. "Fonte: Ministero della Salute". I campi `fonte` e `url_fonte` della CheckRule sono visibili in UI accanto a ogni raccomandazione.

---

## 3. Moduli funzionali

### 3.1 Onboarding / Profilo
- Raccolta minimale: età, sesso biologico, condizioni note (opzionali), familiarità, stili di vita (es. fumo).
- Pochi tap e si è dentro con la propria rotta già calcolata. Nessun muro all'ingresso.
- Semplice, minimal, solo le informazioni che servono.

### 3.2 Prevenzione (core)
- Motore a regole: dato il profilo, restituisce screening/vaccini raccomandati con periodicità e fascia d'età.
- **Timeline bidirezionale ("la rotta"):** scorre nel passato (cosa era dovuto) e nel futuro (cosa sarà dovuto). Il passato non fatto genera un'attenzione graduata ma mai ansiogena.
- **Stati testuali calmi, niente semafori:** "in regola", "presto da rifare", "da recuperare". L'urgenza si comunica con una parola gentile e un segno discreto, non con colori d'allarme.
- **Periodicità sempre visibile** su ogni check (es. "mammografia: ogni 2 anni, 50-69").
- **Doppia descrizione per ogni esame/prestazione:** `descrizione_breve` sempre visibile; `descrizione_lunga` collassabile (perché si fa, come si svolge, cosa previene/evita, eventuali preparazioni).
- **Fonte visibile** su ogni raccomandazione (v. 2.3).
- Disclaimer "non sostituisce il medico" ben visibile.

### 3.3 Documenti / Vault
- Archivio di referti, esami, vaccini, con tag e scadenze.
- Ogni documento collegabile a un check (es. referto mammografia → check "screening mammografico").
- **Collegamenti rapidi:** pulsanti "aggiungi referto / vaccino / ricevuta" in un tap dalla schermata principale.
- **Campo note libero** su ogni entità che lo necessita (documento, check, spesa).

### 3.4 Fiscale (scontrini e ricevute)
- Scansione OCR di ricevute e scontrini sanitari, categorizzazione, distinzione detraibili/non detraibili.
- **Perimetro:** solo per l'utente stesso — check del 730 precompilato o pacchetto ordinato per il commercialista. Nessuna pre-compilazione automatica ufficiale.
- **Export:** a valle della procedura, fatte le dovute aggiunte o modifiche, generazione di un PDF con tabella di riepilogo (data, importo, esercente, categoria, detraibile sì/no) più tutte le scansioni dei documenti dell'anno fiscale scelto, in un unico file ordinato.

### 3.5 Reminder / Timeline
- Se l'utente segna "fatto" un esame, l'app calcola la prossima scadenza (data esecuzione + periodicità) e programma il promemoria.
- **Anticipo configurabile** dall'utente (es. 1 mese prima) e **canale a scelta** (notifica push, email, ecc.).
- Vista calendario/timeline unificata con il Modulo Prevenzione.

### 3.6 Modalità Riepilogo
- Vista di sintesi a **sezioni collassabili**: "esami fatti" ed "esami da fare", ognuno espandibile con dettaglio, documento collegato e note.

### 3.7 Connessioni (prenotazioni)
- Ogni check/esame ha un **link veloce e diretto** a una piattaforma di prenotazione esterna.
- Il **tipo di prestazione è già noto** (si arriva dal check): viene passato in automatico alla piattaforma. All'utente resta solo area geografica e scelta medico/clinica sul sito partner. Nessuna doppia immissione.
- **Multi-piattaforma con scelta utente** (es. MioDottore e altre), da definire in base a disponibilità di API/affiliazione.

### 3.8 Assicurazioni (layer monetizzazione)
- Per ogni prestazione, l'app può indicare la potenziale copertura da polizze integrative e linkare al percorso di attivazione/rimborso.
- **Multi-compagnia con selezione utente** (es. UniSalute e altre).
- **Disclaimer unico e obbligatorio:** "verifica condizioni e massimali della tua polizza".
- Il tema prescrizione del medico di base è rimandato all'eventuale versione premium con integrazione dei dati reali della polizza.

---

## 4. Architettura dati (entità)

| Entità | Campi principali |
|---|---|
| **Profilo** | età, sesso, condizioni note (opz.), familiarità, stili di vita |
| **CheckRule** | id, nome_check, sesso, età_min, età_max, periodicità, condizione_trigger, descrizione_breve, descrizione_lunga, fonte, url_fonte |
| **CheckStatus** | user, check_id, ultima_esecuzione, prossima_scadenza, documento_collegato, note |
| **Document** | id, tipo (referto/vaccino/ricevuta/…), data, tag, scadenza, file, categoria_fiscale, note |
| **Expense** | id, data, importo, esercente, categoria, detraibile_si_no, documento_id, note |

- Le **CheckRule** vivono server-side, versionate e aggiornabili centralmente senza rilasciare nuove versioni dell'app. Sono dato non personale.
- Dati sanitari e dati fiscali restano in due domini logici separati anche se collegabili (GDPR, dati sanitari = categoria particolare art. 9).

---

## 5. Flusso utente tipico

Onboarding → l'app calcola i check dovuti → l'utente riceve il reminder → esegue l'esame (eventualmente prenotato via link diretto) → carica referto/ricevuta nel vault → il documento aggiorna lo stato del check e alimenta il riepilogo fiscale → a fine anno, export PDF per 730/commercialista.

---

## 6. Privacy e architettura local-first

- **Tutti i dati personali risiedono in locale** sul dispositivo. Nessuno storage cloud lato server per dati personali. Da comunicare in modo chiaro e prominente in-app: la fiducia è leva di adozione.
- Uniche componenti server-side: le CheckRule (regole di prevenzione, non personali).
- **Uscite esterne puntuali e trasparenti:** le integrazioni (prenotazioni, assicurazioni, aggiornamento regole) sono chiamate visibili all'utente (cosa esce e verso dove), senza mai sincronizzare l'archivio personale.
- **Nessun account.** I dati vivono sul device, non serve autenticarsi per proteggerli. Login eventuali avvengono sulle piattaforme partner, non nell'app.
- **Premium senza account:** abilitazione via acquisto in-app dello store (Apple/Google), device-bound. *(Decisione 13a; annotata la possibilità 13b — identità opzionale leggerissima solo per premium/sync — se richiesta dai feedback.)*
- L'attivazione premium **non sposta mai i dati personali su server**: sblocca funzioni, non delocalizza i dati.

### 6.1 Backup
- Con dati solo in locale, perdere il device senza backup = perdere tutto. Nessun recupero lato nostro: da rendere esplicito e spinto forte in onboarding.
- Funzione di backup con: (a) **promemoria a cadenza scelta** dall'utente; (b) **destinazione a scelta** (locale/altro device, cloud personale dell'utente, ecc.); (c) **backup cifrato**. Nessun backup verso server nostri.

---

## 7. Monetizzazione (modello ibrido)

1. **Commissioni/affiliazioni:** prenotazioni (multi-piattaforma) + assicurazioni (multi-compagnia).
2. **Freemium:** funzioni premium tipo OCR avanzato, integrazione informazioni polizza, export fiscale evoluto, storage esteso. Bilanciamento da definire in seguito.
3. **Mance:** voce "sostieni il progetto" nelle Impostazioni, discreta. Collegamento a Stripe (probabile Payment Link, come sul sito nautargo) da definire.

Pubblicità esclusa, incompatibile con l'identità nautargo.

---

## 8. Brand e design

### 8.1 Identità visiva "figlia" di nautargo
Base ripresa da Sero, con sviluppo leggermente diverso: faro ha una sua identità. Se Sero è il cielo di giorno, faro è **l'ora in cui il faro si accende**: carta calda leggermente più sabbiosa, inchiostro blu-ardesia "mare di sera", e un unico accento caldo — la luce del faro.

### 8.2 Palette
| Token | Hex | Uso |
|---|---|---|
| carta | `#F7F0E1` | fondo |
| superficie | `#FDF9EF` | card |
| inchiostro | `#24333B` | testo primario |
| inchiostro-2 | `#5C6B72` | testo secondario |
| **luce** | `#DFA23B` | accento unico: CTA, fascio del faro, stato "presto" |
| mare | `#4A737C` | stato "in regola", accenti quieti |
| terra | `#BE6B4C` | stato "da recuperare" (caldo, mai rosso allarme) |
| linea | `#E4D9C3` | bordi, rotte tratteggiate |

### 8.3 Tipografia
- **Poppins 600** — wordmark "faro".
- **Space Grotesk** — UI.
- **IBM Plex Mono** — date, etichette "cartografiche", periodicità, importi.
- Testo di default leggibile ma non forzatamente grande; **scala font immediata da Impostazioni** (Normale / Grande / Molto grande) che ridimensiona tutta la UI.

### 8.4 Logo
Faro minimale a linea sottile: torre rastremata + lanterna + fascio di luce. Lowercase "faro" in Poppins 600. Splash: logo con animazione del fascio + "by nautargo".

### 8.5 Elemento firma
**La rotta:** timeline verticale tratteggiata stile carta nautica, con tappe (waypoint) passate sopra e future sotto, e il marcatore "OGGI" illuminato dalla luce del faro. È la home dell'app.

### 8.6 Principi UX
- Home a colpo d'occhio: risponde a "cosa devo fare adesso?" con la prossima tappa in evidenza. Max 3 azioni primarie visibili.
- Una azione per schermata; tap target grandi; italiano semplice senza "medichese".
- **Navigazione a 3 voci in basso:** Rotta · Documenti · Fiscale. Impostazioni in un angolo secondario. Modalità Riepilogo accessibile dalla Rotta.
- Forme morbide, molto spazio, icone a linea sottile con accenno nautico discreto.

---

## 9. Piattaforma

- **Mobile nativo** (iOS/Android), coerente con local-first + OCR + notifiche. Stack presumibile: React/JSX + Capacitor (come Sero).
- In futuro: valutazione di una visualizzazione web (nota: richiederebbe identità minima per il premium, v. 13b).

---

## 10. Registro decisioni e punti rinviati

| # | Tema | Decisione |
|---|---|---|
| 13a | Identità premium | Store-bound, senza account. Annotata opzione 13b (mini-identità opzionale) se richiesta da feedback |
| 17c | Prenotazioni | Multi-piattaforma, scelta utente, da valutare API/affiliazioni |
| 18b | Assicurazioni | Multi-compagnia, selezione utente |
| 19a | Piattaforma | Mobile nativo ora, web in futuro |
| — | Stripe mance | Voce in Impostazioni; collegamento da definire |
| — | Partner concreti | Piattaforme prenotazione e compagnie da selezionare in fase successiva |
| — | Database CheckRule | Da popolare con ricerca su fonti del §2 (attività successiva) |
