# faro - riepilogo delle scelte fino alla 1.0.0

App **nautargo** di prevenzione e archivio di documenti sanitari. Riepilogo al 29/12/2026, con le decisioni del 30/12/2026 per la versione 2 nella sezione 15.

Legenda: **[deciso]** scelta confermata. **[fatto]** presente nella 1.0.0. **[non fatto]** deciso ma assente nella 1.0.0. **[proposto]** realizzato o suggerito, mai confermato esplicitamente. **[aperto]** da decidere.

---

## 1. Ultima versione

1. **Versione**: 1.0.0 del 15/11/2026. È la v1 del 17/07/2026, con il codice dell'app invariato, più i file per GitHub.
2. **Repository**: `github.com/imo09/faro` esiste, ma contiene solo `CNAME` e `LICENSE.md`. Al 30/12/2026 il codice della 1.0.0 non è stato caricato.
3. **File della 1.0.0**: `faro-1.0.0-repository.zip` (sorgenti, build, prova automatica, README) e `faro-1.0.0-index.html` (anteprima in un file solo).
4. **Database prevenzione**: v1.2, fonti verificate l'11/07/2026.
5. **Specifica v1 e mock del 10/07/2026**: superati in più punti dalla revisione successiva, vedi sezione 3.

## 2. Identità e posizionamento

6. **Nome**: faro, sempre minuscolo [deciso]. Scartati Vedetta, Sentinella, Bussola.
7. **Firma**: "by nautargo" solo nello splash e nelle Impostazioni [deciso, fatto].
8. **Cosa fa**: ricorda i controlli adatti a età e sesso, tiene traccia di quelli fatti, archivia i documenti [deciso].
9. **Perché usarla**: un quadro unico e immediato, invece di servizi pubblici frammentati e lenti [deciso].
10. **Gancio**: si apre l'app per i documenti e, già che ci si è, si rivede la prevenzione [deciso].
11. **Mercato**: solo Italia, per adulti 18+ [deciso].
12. **Non è un'app medica**: nessuna domanda su patologie, fumo o familiarità [deciso, fatto]. Serve anche a evitare il trattamento riservato alle app mediche su Google Play.
13. **Tono**: "consiglio", mai "raccomandazione" o altri termini forti; a parlare con autorità è il link alla fonte [deciso, fatto].

## 3. Cosa è cambiato lungo il percorso

| N. | Tema | Idea iniziale | Scelta finale |
|---|---|---|---|
| 14 | Lettura automatica (OCR) | scansione di scontrini e ricevute | tolta: foto e dati a mano, da rivalutare in futuro |
| 15 | Fisco | riepilogo per il 730 | tolto: niente detraibilità né fiscalità |
| 16 | Condizioni personali | chieste all'inizio | tolte: solo età e sesso |
| 17 | Link esterni | prenotazioni e assicurazioni | fuori dalla prima versione, annotati per il futuro |
| 18 | Terza voce del menu | Fiscale | Consigli |
| 19 | Logo | torre a linea sottile | segno astratto, senza torre |
| 20 | Stato in ritardo | "da recuperare" | "da riprendere" |

## 4. Avvio e profilo

21. **Tre passi**: per chi è, anno di nascita, sesso alla nascita [deciso, fatto].
22. **Sesso**: femminile, maschile o "Entrambi", che mostra tutti e due i percorsi [deciso, fatto].
23. **Per un'altra persona**: si può usare per chi si assiste [deciso, fatto]. Oggi cambiano solo alcuni testi.
24. **Un solo profilo**: più profili (massimo 3 ipotizzati) rimandati; il bivio iniziale comparirà solo dal secondo profilo [deciso].
25. **Controlli già fatti**: si segnano dopo e con calma, non nell'avvio [deciso, fatto].

## 5. Schermate

26. **Menu in basso**: Rotta, Consigli, Documenti, più il pulsante "+" per aggiungere subito un documento [fatto]. Il "+" è [deciso].
27. **Rotta**: linea del tempo con il passato, OGGI e il futuro; in alto la prossima tappa [deciso, fatto].
28. **Consigli**: cinque gruppi (ritmi, tappe dell'età, autoascolto, in base alla tua situazione, in valutazione in Europa) più "Cosa non serve fare di routine" [fatto].
29. **Scheda del consiglio**: testo breve, dettagli richiudibili, fonte con link, ultima volta, prossima scadenza, nota, documenti collegati [deciso, fatto].
30. **Riepilogo**: vista con sezioni richiudibili, fatti e da fare [deciso, fatto].
31. **Stati calmi**: solo parole ("in regola", "presto da rifare", "da riprendere", "da segnare"), niente semafori [deciso, fatto]. I gesti di autoascolto non risultano mai in ritardo [fatto].

## 6. Documenti

32. **Tipi**: referto, vaccino, ricevuta, altro; raggruppati per anno e collegabili a un consiglio [fatto].
33. **Acquisizione**: foto o file dal dispositivo [deciso]. La 1.0.0 accetta solo immagini, ridotte a 820 px; i PDF ricevuti per mail sono [non fatto].
34. **Fascicolo per il medico**: si spuntano i documenti e si genera un PDF da stampare o condividere [deciso, fatto con la stampa di sistema].
35. **Scorciatoia sul telefono**: widget per aggiungere subito un documento [non fatto; era un'idea da preferire, richiede l'app nativa].
36. **Promemoria dopo una visita**: se è segnata la data, ricorda di caricare il referto [deciso, non fatto].

## 7. Database prevenzione

37. **Gestione**: database a parte, aggiornato periodicamente [deciso].
38. **Fonti**: italiane per età e periodicità (Ministero della Salute, ISS/EpiCentro, PNPV, AIRC, società scientifiche); europee come riscontro [deciso].
39. **Fonte sempre visibile** su ogni voce, con link [deciso, fatto].
40. **Voci nell'app**: 32, contate nel codice:

| Gruppo | Voci | Contenuto |
|---|---|---|
| A - ritmi | 11 | vaccini periodici, pressione, colesterolo, glicemia, pelle, vista, denti, test HIV |
| B - tappe dell'età | 8 | screening cervice, mammella e colon-retto; vaccini zoster, pneumococco, HPV, VRS |
| C - autoascolto | 3 | seno, testicoli, pelle |
| E - in valutazione in Europa | 3 | polmone, prostata, stomaco |
| S - in base alla situazione | 7 | epatite C e B, rischio ereditario, diabete, condizioni di rischio, osso, infezioni sessuali |

41. **Differenza nei conteggi**: il documento del database ne ha 33. Quella in meno è S02 (polmone per forti fumatori), che rimandava a B07, già presente. Il numero 30 citato alla consegna della v1 non è corretto.
42. **Situazioni personali**: mostrate a parte con "Ti riguarda?"; è l'utente a sapere se lo riguardano [deciso, fatto].
43. **Screening europei**: inclusi indicando la fase attuale, perché non sono programmi attivi in Italia [deciso, fatto].
44. **Cosa non serve**: 6 voci da Choosing Wisely Italia [deciso, fatto].

## 8. Dati, privacy, backup

45. **Tutto sul dispositivo**: nessun account, nessun server, nessun dato verso l'esterno, nemmeno nei link [deciso, fatto].
46. **Backup**: responsabilità dell'utente, con promemoria a cadenza scelta che ne spiega il motivo; file piccolo, inviabile anche per mail [deciso, fatto].
47. **Backup cifrato**: previsto nella specifica [non fatto]. Oggi il file `.json` è leggibile da chiunque lo apra, foto dei referti comprese.
48. **Archivio**: memoria del browser, chiave `faro:v1` [fatto].

## 9. Grafica

49. **Identità**: "figlia" di nautargo, parte da sero ma con un carattere suo [deciso].
50. **Colori** [proposto, fatto]: carta #F7F0E1, superficie #FDF9EF, inchiostro #24333B, luce #DFA23B, mare #4A737C, terra #BE6B4C.
51. **Caratteri** [proposto, fatto]: Poppins 600 per il nome, Space Grotesk per l'interfaccia, IBM Plex Mono per date ed etichette.
52. **Logo**: il faro visto dall'alto, cioè un anello aperto, un fascio di luce e un punto centrale [proposto, fatto]. Il requisito era: astratto, con la luce che si muove, senza forme equivoche [deciso].
53. **Splash**: il fascio gira e si ferma sul logo, poi "una luce sulla tua prevenzione"; si salta con un tocco [fatto].
54. **Testo**: tre grandezze nelle Impostazioni [deciso, fatto]; nell'app Android seguirà anche quella del telefono [deciso, non fatto].

## 10. Piattaforma e guadagno

55. **Piattaforma**: app nativa Android, iOS non prioritaria [deciso a luglio]. A novembre è stata preparata la versione web per GitHub Pages, come base per le modifiche.
56. **Tecnica**: React in un file solo, poi Capacitor per Android come per sero [proposto].
57. **Prima versione**: nessun guadagno, priorità alla diffusione [deciso].
58. **Sostegno**: voce discreta nelle Impostazioni, collegamento a Stripe da definire [deciso]. Il pulsante c'è, il link no.
59. **Pubblicità**: esclusa nella specifica, poi riammessa come ipotesi da valutare [aperto].
60. **Premium futuro**: legato all'acquisto nello store, senza account; un'identità con sola email solo se richiesta dagli utenti [deciso].

## 11. Limiti della 1.0.0

61. **Non installabile e non funziona senza rete**: mancano manifest e service worker.
62. **Promemoria senza notifiche**: l'anticipo si imposta, ma non arriva nessun avviso.
63. **Caratteri da Google Fonts**: la pagina contatta un servizio esterno all'apertura.
64. **Backup senza impostazioni**: grandezza del testo e cadenza non vengono salvate.
65. **Titolo fuori posto nella Rotta**: "Davanti a te" compare dopo le tappe future, non prima.
66. **Avviso di backup**: se si chiude con la x non torna più fino al backup successivo. Altri difetti, due dei quali gravi sul salvataggio: vedi sezione 14.
67. **Contenuti da riverificare**: le fonti sono ferme a luglio 2026. Nel database lo screening dell'epatite C risulta prorogato fino al 31/12/2026 e il piano vaccinale citato è il 2023-2025.

## 12. Dopo la 1.0.0

68. **Appunto del 22/12/2026**: inserire note mediche? Aggiungere sincronizzazione cloud per documenti e foto, esportazione del backup e dati sincronizzati [aperto]. La sincronizzazione modificherebbe la scelta 45.
69. **Linee guida nautargo 0.5 (24/12/2026)**: successive alla 1.0.0, che quindi non è stata verificata rispetto a esse.

## 13. Punti aperti

70. **Logo e splash**: chiuso il 30/12/2026, vedi 80-82.
71. **Indirizzo**: `faro.nautargo.com` è già collegato lato DNS e GitHub, ma il sito non risponde ancora. Cambiarlo dopo l'uso reale farebbe ripartire i dati da zero.
72. **Prossimo passo**: chiuso il 30/12/2026, vedi 77 e 99.
73. **Sincronizzazione**: chiuso il 30/12/2026, vedi 90-93.

## 14. Verifiche del 30/12/2026

74. **Archivio pieno**: se il salvataggio non riesce, la 1.0.0 conferma comunque e il dato va perso. Provato.
75. **Dati illeggibili**: la 1.0.0 riparte dall'avvio e poi sovrascrive i dati precedenti. Provato.
76. **Strada tecnica**: chiuso il 30/12/2026, vedi 77.

## 15. Decisioni del 30/12/2026: verso la versione 2

I mock che le mostrano si rigenerano da `docs/mock/` (vedi `docs/mock/LEGGIMI.md`). Il piano di lavoro è in `docs/da-fare.md`.

### Strada

77. **Si riparte dal guscio di fabbrica** [deciso]: la versione 2 nasce dal guscio, con database e schermate rifatti. La 1.0.0 non si corregge.
78. **La 1.0.0 resta in archivio** [deciso]: è sul ramo di lavoro con le prove superate; non va su `main` e non si pubblica, per i due difetti del punto 74 e 75.
79. **Prima i mock, poi l'app** [deciso]: i mock si chiudono qui; l'app si realizza per intero in una sessione nuova.

### Identità

80. **Identità "quadro"** [deciso]: scelta fra sei proposte. Il nome sta in un quadrato di quattro lettere, due sopra e due sotto; il quadrato è anche la forma dei riquadri, delle tessere e del pulsante "+".
81. **Marchio** [deciso]: ogni lettera occupa una cella quadrata uguale ed è allineata alle altre sui quattro lati. La "O" piena e accesa è l'elemento più evidente; le altre lettere sono a tratto più leggero.
82. **Variante del marchio** [deciso il 30/12/2026]: A7, minuscola "dal cerchio". "f" ad angolo tondo con la stanghetta che si ferma al centro del cerchio iscritto; "r" ad angolo tondo con in più l'asta dritta su tutto il lato sinistro; "a" ad anello con l'asta a destra; "O" piena; tratto 14 su cella 100. B1 e le revisioni da A3 ad A6 restano nei mock, se servisse ripensarci.
83. **Nome scritto** [deciso, invariato]: in barra e nei testi resta "faro" minuscolo; le lettere grandi vivono solo nel marchio.
84. **Colori** [proposto, nei mock]: un solo colore che si tocca, il giallo della "O".

| Ruolo | Tema chiaro | Tema scuro |
|---|---|---|
| fondo | #F2F2EE | #101114 |
| carta | #FAFAF7 | #17181C |
| rialzo | #FFFFFF | #1F2126 |
| testo | #17181C | #F1F0EA |
| testo secondario | #51545C | #B4B6BC |
| linea | #DADAD3 | #2C2E35 |
| contorno | #73767D | #8A8D95 |
| accento | #F0BB3A | #F5C443 |
| testo sull'accento | #17181C | #17181C |
| accento per scrivere | #765300 | #F5C443 |

85. **Contrasti misurati**: testi da 6,22 nel chiaro e da 7,94 nello scuro (soglia 4,50); contorni da 4,05 e da 4,85 (soglia 3,00).
86. **Icone** [deciso]: a tratto, una per area medica, dentro una tessera quadrata. Ogni area ha una tinta tenue e distintiva, al massimo due colori per icona. La stessa icona vale per i consigli e per le cartelle dei documenti. È una deroga dichiarata alla buona prassi B15 di fabbrica.
87. **Aree** [deciso]: Cuore e pressione, Sangue, Pelle, Occhi, Denti, Vaccini, Seno, Ginecologia, Intestino, Polmoni, Urologia, Stomaco, Ossa, Autoascolto. Seno è un nastro; Ginecologia e Urologia sono i simboli femminile e maschile.

### Schermate

88. **Casa a due viste** [deciso]: "Quadro", con quattro riquadri per stato, e "Rotta", con alle spalle, oggi e davanti a te. Si passa dall'una all'altra con un interruttore in alto, come nei mock.
89. **Documenti a cartelle** [deciso]: una cartella per area e, dentro, una per anno. Chi usa l'app può anche creare cartelle proprie; valgono anche su Dropbox (scelta 91).

### Dati fuori dal dispositivo

90. **Dropbox** [deciso]: sincronizzazione facoltativa sul Dropbox di chi usa l'app. Modifica la scelta 45.
91. **Stesse cartelle** [deciso]: su Dropbox i documenti stanno nelle stesse cartelle e sottocartelle della sezione Documenti, e si aprono anche senza faro.
92. **Niente cifratura** [deciso]: i file vanno in chiaro, perché file cifrati non sarebbero leggibili nelle cartelle. Modifica la scelta 47 per la parte Dropbox; l'app dice chiaramente chi può vedere i file.
93. **Nomi dei file** [proposto]: `AAAA-MM-GG Titolo.pdf`, più un file di dati dell'app accanto alla cartella Documenti.
94. **Cloudflare** [deciso]: sì per tre usi: promemoria veri con notifiche, database prevenzione aggiornabile senza nuova versione, controllo periodico dei link delle fonti.
95. **Promemoria** [deciso]: il testo non nomina l'esame ("C'è una tappa in arrivo"); dal dispositivo esce solo la data. Resta il promemoria di caricare il referto dopo una visita (scelta 36).

### Database

96. **Rilettura completa** [deciso]: tutte le voci vanno rilette sulle fonti prima della versione 2.
97. **Vista e denti restano** [deciso]: oggi hanno come fonte "orientamento clinico", senza link; vanno cercate fonti autorevoli nuove.
98. **Area per ogni voce** [proposto]: ogni voce porta la sua area, da cui vengono icona, tinta e cartella.

### Dopo i mock

99. **Sessione di realizzazione**: parte da `docs/da-fare.md`. `CLAUDE.md` è stato aggiornato alla versione 2 il 30/12/2026.

### Scelte successive, stesso giorno

100. **Bordo quadrato del marchio** [deciso]: solo nella schermata di avvio; altrove il marchio è senza bordo.
101. **Consigli** [deciso]: due elenchi, per gruppo e per area, con un interruttore in alto come nei mock.
102. **Dati e dispositivo** [deciso]: la scelta 45 diventa "i dati restano sul dispositivo; escono solo verso il Dropbox di chi usa l'app, se lo collega, e per i promemoria esce solo la data".

### Scelte di realizzazione, versione 2.0.0

103. **Dove sta la 1.0.0** [fatto]: non è su `main`; resta intera sul ramo `claude/funny-franklin-jiirjr`.
104. **Archivio** [fatto]: i dati di testo stanno in localStorage, come nel guscio; foto e PDF in IndexedDB. Prima si scrive il file, poi il documento.
105. **Copia di sicurezza** [fatto]: un solo file `.json` con dati, foto e PDF.
106. **Consigli aggiornabili** [fatto, varia la scelta 94]: l'app li chiede al suo stesso sito, nel file `consigli.json`, e non a Cloudflare. Funziona da subito, senza account in più e senza un altro indirizzo a cui parlare. A Cloudflare restano promemoria e controllo dei link.
107. **Parti spente** [fatto]: Dropbox e notifiche sono scritte e provate con servizi finti; si accendono scrivendo le chiavi in `versione.json`.
108. **Pubblicazione** [fatto]: GitHub Pages pubblica la radice di `main`, quindi basta unire; non serve un'azione automatica.
109. **Con "entrambi"** [fatto]: si vedono i consigli dei due e, se i ritmi sono diversi, vale il più largo.
110. **Cambio di fascia d'età** [fatto]: un compleanno non rende scaduto un controllo; vale la data più vicina fra quella mostrata prima e il ritmo nuovo contato dall'inizio della fascia.
111. **Fascicolo** [fatto]: la casella "Controlli segnati" decide se l'elenco dei controlli entra nel PDF; di partenza c'è.
112. **Fonti** [fatto]: sotto ogni fonte si legge la data dell'ultimo controllo e, se la pagina non è stata letta per intero, "su estratti della pagina".
113. **Autopalpazione del seno** [fatto]: parte da 25 anni, come la pagina AIRC citata; prima partiva da 18.
