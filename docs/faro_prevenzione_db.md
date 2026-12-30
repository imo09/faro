# faro - database prevenzione v1.3

Verifica fonti: 30/12/2026. Versione leggibile di `faro_prevenzione_db.json`, che resta il riferimento.

Al 30/12/2026 sono state aperte 16 delle 24 pagine citate. Per 13 voci età, ritmo e offerta sono stati letti sulla pagina (verifica = pagina): A01, A02, A06, A10, B01, B02, B03, B04, B08, C01, C03, S03, S05. Per le altre 20 voci e per la sezione non_raccomandati_di_routine il confronto resta su estratti di ricerca (verifica = estratto): 9 voci hanno la pagina non raggiunta, le altre hanno una pagina che non riporta tutto quello che la voce dice. I testi descrittivi (durata, preparazione) non sono stati ricontrollati uno per uno.

faro non è un medico e non sostituisce il parere del medico. App rivolta ai maggiorenni. Le periodicità di livello III e le voci di autoconsapevolezza sono orientative e vanno personalizzate col medico.

## Livelli di offerta

- **I**: Organizzato / LEA: programma di popolazione attivo e gratuito, chiamata attiva SSN.
- **II**: Offerta attiva mirata: per coorti o condizioni specifiche.
- **III**: Opportunistico: buona pratica, non programma di popolazione; periodicità con il medico.
- **IV**: Emergente / in valutazione: non ancora offerta organizzata attiva in Italia.

## Indice

| ID | Nome | Area | Sesso | Età | Periodicità consigliata | Offerta | Evidenza |
|---|---|---|---|---|---|---|---|
| A01 | Richiamo difterite-tetano-pertosse (dTpa) | vaccini | tutti | 18+ | ogni 10 anni | I | forte |
| A02 | Vaccino antinfluenzale | vaccini | tutti | 60+ | annuale | I | forte |
| A03 | Misurazione pressione arteriosa | cuore | tutti | 18+ | ogni 2-3 anni; ogni anno dai 40 | III | moderata |
| A04 | Profilo lipidico (colesterolo) | sangue | tutti | 18+ | ogni 5 anni se nella norma; più spesso con fattori di rischio, secondo il medico | III | moderata |
| A05 | Glicemia a digiuno | sangue | tutti | 45+ | ogni 3 anni dai 45 se nella norma; più spesso con fattori di rischio, secondo il medico | III | moderata |
| A06 | Controllo cute e nei | pelle | tutti | 18+ | visita dermatologica ogni 1-2 anni; ogni anno o ogni 6 mesi con fattori di rischio, secondo il medico | III | limitata |
| A07 | Controllo oculistico | occhi | tutti | 18+ | ogni 2-3 anni tra i 18 e i 25; ogni 4-5 anni tra i 25 e i 40; ogni 2-3 anni tra i 40 e i 65; ogni 1-2 anni dai 65 | III | limitata |
| A08 | Controllo salute orale | denti | tutti | 18+ | una volta l'anno senza fattori di rischio; ogni 3-6 mesi con rischio di carie o parodontite, secondo il dentista | III | limitata |
| A09 | Vaccino COVID-19 (stagionale) | vaccini | tutti | 60+ | ogni anno, in autunno-inverno, dai 60 anni e per le categorie a rischio | I | forte |
| A10 | Morbillo-parotite-rosolia e varicella (MPR/varicella) se non immune | vaccini | tutti | 18+ | recupero con 2 dosi se non immune (nessuna malattia o vaccinazione documentata) | II | forte |
| A11 | Test HIV | sangue | tutti | 18+ | dopo un rapporto non protetto o un'altra esposizione a rischio; all'inizio di una gravidanza; ripetuto se il rischio continua | II | forte |
| B01 | Screening cervice uterina - Pap test | ginecologia | F | 25-29 | ogni 3 anni | I | forte |
| B02 | Screening cervice uterina - HPV-DNA test | ginecologia | F | 30-64 | ogni 5 anni | I | forte |
| B03 | Screening mammella - mammografia | seno | F | 50-69 | ogni 2 anni | I | forte |
| B04 | Screening colon-retto - sangue occulto fecale (FIT) | intestino | tutti | 50-69 | ogni 2 anni | I | forte |
| B05 | Vaccino Herpes Zoster (ricombinante) | vaccini | tutti | 65+ | una tantum (2 dosi) | I | forte |
| B06 | Vaccino pneumococco | vaccini | tutti | 65+ | una tantum, secondo lo schema del centro vaccinale | I | forte |
| B07 | Screening polmone - TC a bassa dose | polmoni | tutti | 55-75 | in valutazione (sperimentazione RISP) | IV | forte |
| B08 | Screening prostata - PSA + risonanza magnetica | urologia | M | fino a 70 | in valutazione | IV | moderata |
| B09 | Screening stomaco - Helicobacter pylori | stomaco | tutti | - | in valutazione | IV | moderata |
| B10 | Vaccino HPV (recupero giovani adulti) | vaccini | tutti | 18-26 | ciclo di recupero (3 dosi) se non vaccinato | I | forte |
| B11 | Vaccino VRS (virus respiratorio sinciziale) anziani | vaccini | tutti | 75+ | in valutazione: non ancora nel calendario nazionale per gli adulti | IV | moderata |
| C01 | Consapevolezza e autopalpazione del seno | autoascolto | F | 25+ | autopalpazione mensile | III | limitata |
| C02 | Autopalpazione dei testicoli | autoascolto | M | 18-40 | autopalpazione mensile (dall'adolescenza) | III | limitata |
| C03 | Autoesame della pelle (regola ABCDE) | autoascolto | tutti | 18+ | autoesame mensile | III | limitata |
| S01 | Screening epatite C (HCV) per coorte di nascita | sangue | - | - | una tantum | I | forte |
| S02 | Screening polmone per forti fumatori | polmoni | - | - | vedi B07 | IV | forte |
| S03 | Rischio eredo-familiare mammella e ovaio | seno | - | - | personalizzata | II | moderata |
| S04 | Diabete: vaccini e controlli dedicati | sangue | - | - | secondo il piano di cura | II | forte |
| S05 | Condizioni di rischio: offerta vaccinale ampliata | vaccini | - | - | secondo il calendario vaccinale | I | forte |
| S06 | Salute dell'osso (osteoporosi, MOC) | ossa | - | - | su indicazione del medico | III | moderata |
| S07 | Infezioni sessualmente trasmesse (IST) | sangue | - | - | ogni anno per la clamidia se sessualmente attivi, soprattutto da giovani, o quando cambia il partner; per le altre dopo una possibile esposizione | III | moderata |
| S08 | Epatite B (HBsAg) per categorie a rischio | sangue | - | - | su indicazione del medico, se si rientra in uno dei gruppi; in gravidanza nel terzo trimestre | II | moderata |

## Controlli continuativi

### A01 - Richiamo difterite-tetano-pertosse (dTpa)

Richiamo vaccinale che mantiene la protezione contro tetano, difterite e pertosse.

- **Periodicità**: consigliata ogni 10 anni; minima ogni 10 anni
- **In breve**: Richiamo dTpa, ogni 10 anni (area vaccini; prossima data: dai 18 anni ogni 120 mesi)
- **Specialista**: Medico di medicina generale o centro vaccinale (ASL).
- **A cosa serve**: Rinnovare un'immunità che l'organismo non mantiene a vita.
- **Come si svolge**: Iniezione intramuscolare, di norma nel braccio, in ambulatorio.
- **Durata**: Pochi minuti.
- **Cosa previene**: Tetano (grave, da ferite), difterite e pertosse.
- **Preparazione**: Nessuna; utile portare libretto/certificato per verificare l'ultima dose.
- **Focus**: Consigliato a ogni gravidanza, tra la 27a e la 36a settimana. Un richiamo saltato non fa ricominciare il ciclo da capo.
- **Fonte**: Calendario di vaccinazione e di immunizzazione passiva 2026-2030 (Ministero della Salute) - https://www.salute.gov.it/new/it/tema/vaccinazioni/calendario-di-vaccinazione-e-di-immunizzazione-passiva/ (revisione 2026-12-30, verifica: pagina)

### A02 - Vaccino antinfluenzale

Vaccino stagionale che riduce rischio e gravità dell'influenza.

- **Periodicità**: consigliata annuale; minima annuale
- **In breve**: Vaccino influenza, ogni anno (area vaccini; prossima data: dai 60 anni ogni 12 mesi)
- **Specialista**: Medico di famiglia, farmacia (dove previsto), centro vaccinale.
- **A cosa serve**: Proteggere dalle complicanze dell'influenza, soprattutto in anziani e fragili.
- **Come si svolge**: Iniezione intramuscolare; si ripete ogni anno perché il virus cambia.
- **Durata**: Pochi minuti.
- **Cosa previene**: Influenza e sue complicanze (polmonite, scompensi di patologie croniche).
- **Preparazione**: Nessuna; le campagne partono di solito a inizio ottobre.
- **Focus**: Gratuito dai 60 anni e per categorie a rischio a ogni età.
- **Nota regionale**: Alcune Regioni estendono l'offerta gratuita sotto i 60 anni.
- **Nota**: A qualsiasi età per categorie a rischio.
- **Fonte**: Circolare influenza 2026-2027 del 23 giugno 2026 - Calendario di vaccinazione e di immunizzazione passiva 2026-2030 (Ministero della Salute) - https://www.salute.gov.it/new/it/news-e-media/notizie/influenza-pubblicata-la-circolare-con-le-raccomandazioni-la-stagione-2026-2027/?tema=Influenza (revisione 2026-12-30, verifica: pagina)

### A03 - Misurazione pressione arteriosa

Misura la forza del sangue sulle arterie; individua l'ipertensione, spesso silenziosa.

- **Periodicità**: consigliata ogni 2-3 anni; ogni anno dai 40; minima ogni 3 anni in età adulta
- **In breve**: Pressione, ogni 1-3 anni (area cuore; prossima data: dai 18 anni ogni 36 mesi; dai 40 anni ogni 12 mesi)
- **Specialista**: Medico di famiglia; misurabile anche in farmacia o a casa con misuratore elettronico.
- **A cosa serve**: Individuare l'ipertensione, principale fattore di rischio per infarto e ictus.
- **Come si svolge**: Rilevazione con bracciale (sfigmomanometro), da seduti e a riposo.
- **Durata**: Pochi minuti.
- **Cosa previene**: Danni cardiovascolari, renali e cerebrali legati alla pressione alta.
- **Preparazione**: Evitare caffè, fumo e sforzi nei minuti precedenti; restare rilassati.
- **Focus**: Si parla di ipertensione sopra 140/90 mmHg. Con valori alti o in terapia i controlli sono più frequenti, secondo il medico.
- **Nota**: Opportunistico, non programma di popolazione. ISSalute indica ogni 2-3 anni, e ogni anno oltre i 40 anni con familiarità; il Progetto Cuore dell'ISS suggerisce una volta l'anno a tutti gli adulti.
- **Fonte**: ISSalute (Istituto Superiore di Sanità) - Progetto Cuore (ISS) - https://www.issalute.it/index.php/la-salute-dalla-a-alla-z-menu/i/ipertensione-arteriosa-o-pressione-alta (revisione 2026-12-30, verifica: estratto)

### A04 - Profilo lipidico (colesterolo)

Esame del sangue che misura colesterolo e trigliceridi.

- **Periodicità**: consigliata ogni 5 anni se nella norma; più spesso con fattori di rischio, secondo il medico; minima ogni 5 anni in età adulta se nella norma
- **In breve**: Colesterolo, ogni 5 anni (area sangue; prossima data: dai 18 anni ogni 60 mesi)
- **Specialista**: Medico di famiglia; prelievo in laboratorio.
- **A cosa serve**: Valutare il rischio cardiovascolare legato ai grassi nel sangue.
- **Come si svolge**: Prelievo di sangue venoso.
- **Durata**: Pochi minuti (prelievo).
- **Cosa previene**: Accumulo di placche nelle arterie, infarto, ictus.
- **Preparazione**: In genere digiuno di alcune ore (seguire l'indicazione del laboratorio).
- **Focus**: Si valuta soprattutto il colesterolo LDL rispetto al rischio complessivo; se un valore è alterato, il ritmo lo indica il medico.
- **Nota**: Opportunistico.
- **Fonte**: ISSalute (Istituto Superiore di Sanità) - sorveglianza PASSI (EpiCentro-ISS) - https://www.issalute.it/index.php/la-salute-dalla-a-alla-z-menu/c/colesterolo-analisi-cliniche (revisione 2026-12-30, verifica: estratto)

### A05 - Glicemia a digiuno

Esame del sangue che misura lo zucchero; individua diabete e pre-diabete.

- **Periodicità**: consigliata ogni 3 anni dai 45 se nella norma; più spesso con fattori di rischio, secondo il medico; minima ogni 3 anni dai 45
- **In breve**: Glicemia, ogni 3 anni (area sangue; prossima data: dai 45 anni ogni 36 mesi)
- **Specialista**: Medico di famiglia; prelievo in laboratorio.
- **A cosa serve**: Individuare precocemente alterazioni della glicemia.
- **Come si svolge**: Prelievo di sangue, di norma a digiuno.
- **Durata**: Pochi minuti.
- **Cosa previene**: Complicanze del diabete non diagnosticato (occhi, reni, vasi, nervi).
- **Preparazione**: Digiuno di almeno 8 ore per la glicemia a digiuno.
- **Focus**: Fattori di rischio: familiarità, sovrappeso, sedentarietà. In questi casi può avere senso parlarne col medico anche prima dei 45 anni.
- **Nota**: Opportunistico. Gli Standard italiani indicano l'inizio entro i 45 anni, prima in caso di sovrappeso con altri fattori di rischio.
- **Fonte**: Standard italiani per la cura del diabete mellito 2018 (AMD - SID) - https://aemmedi.it/wp-content/uploads/2009/06/AMD-Standard-unico1.pdf (revisione 2026-12-30, verifica: estratto)

### A06 - Controllo cute e nei

Controllo della pelle e dei nei per intercettare precocemente i tumori cutanei.

- **Periodicità**: consigliata visita dermatologica ogni 1-2 anni; ogni anno o ogni 6 mesi con fattori di rischio, secondo il medico; minima visita almeno ogni 2 anni
- **In breve**: Visita della pelle, ogni 1-2 anni (area pelle; prossima data: dai 18 anni ogni 24 mesi)
- **Specialista**: Dermatologo; autoesame a casa (vedi C03).
- **A cosa serve**: Riconoscere in anticipo melanoma e altri tumori della pelle.
- **Come si svolge**: Visita con osservazione di tutta la pelle, spesso con dermatoscopio; in casi selezionati mappatura digitale dei nei.
- **Durata**: Circa 15-30 minuti.
- **Cosa previene**: Diagnosi tardiva di melanoma e altri tumori cutanei.
- **Preparazione**: Presentarsi senza smalto e trucco; segnalare nei nuovi o cambiati.
- **Focus**: Pelle chiara, capelli biondi o rossi, più di 50 nei o familiarità: controlli più ravvicinati, ogni anno o ogni 6 mesi, su indicazione del medico.
- **Nota**: Opportunistico: AIRC ricorda che oggi uno screening della pelle per tutta la popolazione non è previsto. L'autoesame è nella voce C03.
- **Fonte**: AIRC - Tumori della pelle - https://www.airc.it/cancro/informazioni-tumori/guida-ai-tumori/tumori-della-pelle (revisione 2026-12-30, verifica: pagina)

### A07 - Controllo oculistico

Visita che valuta vista e salute degli occhi.

- **Periodicità**: consigliata ogni 2-3 anni tra i 18 e i 25; ogni 4-5 anni tra i 25 e i 40; ogni 2-3 anni tra i 40 e i 65; ogni 1-2 anni dai 65; minima secondo la fascia di età, al massimo ogni 5 anni
- **In breve**: Visita oculistica, ogni 1-5 anni per età (area occhi; prossima data: dai 18 anni ogni 36 mesi; dai 25 anni ogni 60 mesi; dai 40 anni ogni 36 mesi; dai 65 anni ogni 24 mesi)
- **Specialista**: Oculista (oftalmologo).
- **A cosa serve**: Correggere i difetti visivi e individuare patologie come glaucoma, cataratta, maculopatia.
- **Come si svolge**: Misura dell'acuità visiva, della pressione oculare, esame del fondo oculare (a volte con gocce dilatanti).
- **Durata**: Circa 20-40 minuti.
- **Cosa previene**: Perdita della vista da patologie silenziose, in particolare il glaucoma.
- **Preparazione**: Se previste gocce dilatanti, non guidare subito dopo; portare gli occhiali in uso.
- **Focus**: Ritmi pensati per chi non ha sintomi né fattori di rischio. Con diabete, pressione alta o familiarità per glaucoma la frequenza si decide caso per caso, spesso una volta l'anno.
- **Nota**: Opportunistico; indicazione nata dal consenso di un gruppo di esperti. IAPB Italia suggerisce un ritmo più stretto: ogni 2 anni dopo i 40, ogni anno dopo i 60.
- **Fonte**: Buona pratica clinico-assistenziale AIMO sull'accesso alla visita oculistica (RBPCA-00121), pubblicata dall'Istituto Superiore di Sanità, maggio 2026 - https://www.iss.it/-/rbpca-00121 (revisione 2026-12-30, verifica: estratto)

### A08 - Controllo salute orale

Controllo dei denti e delle gengive con igiene professionale.

- **Periodicità**: consigliata una volta l'anno senza fattori di rischio; ogni 3-6 mesi con rischio di carie o parodontite, secondo il dentista; minima al massimo ogni 24 mesi
- **In breve**: Visita dal dentista, ogni anno (area denti; prossima data: dai 18 anni ogni 12 mesi)
- **Specialista**: Odontoiatra e igienista dentale.
- **A cosa serve**: Prevenire carie e malattia parodontale, intercettare lesioni del cavo orale.
- **Come si svolge**: Visita di controllo ed eventuale igiene (ablazione del tartaro).
- **Durata**: Circa 30-45 minuti.
- **Cosa previene**: Carie, parodontite, perdita dei denti.
- **Preparazione**: Nessuna particolare.
- **Focus**: Dai 40 anni, o prima per chi fuma o beve alcolici ogni giorno, la visita annuale comprende un controllo accurato di tutta la bocca.
- **Nota**: Opportunistico, non programma di popolazione.
- **Fonte**: Linee guida nazionali per la promozione della salute orale e la prevenzione delle patologie orali in età adulta, aggiornamento 2015 (Ministero della Salute) - https://www.salute.gov.it/portale/documentazione/p6_2_2_1.jsp?id=2441&lingua=italiano (revisione 2026-12-30, verifica: estratto)

### A09 - Vaccino COVID-19 (stagionale)

Richiamo stagionale che protegge dalle forme gravi di COVID-19.

- **Periodicità**: consigliata ogni anno, in autunno-inverno, dai 60 anni e per le categorie a rischio; minima secondo circolare annuale
- **In breve**: Vaccino COVID-19, ogni anno (area vaccini; prossima data: dai 60 anni ogni 12 mesi)
- **Specialista**: Medico di famiglia, farmacia (dove previsto), centro vaccinale.
- **A cosa serve**: Ridurre ricoveri e forme gravi, soprattutto in anziani e fragili.
- **Come si svolge**: Iniezione, con formulazione aggiornata alle varianti circolanti; co-somministrabile con l'antinfluenzale.
- **Durata**: Pochi minuti.
- **Cosa previene**: COVID-19 grave e complicanze.
- **Preparazione**: Nessuna.
- **Focus**: Le indicazioni (fasce e dosi) sono aggiornate ogni anno per circolare ministeriale.
- **Nota**: Indicazioni aggiornate ogni anno: da ricontrollare a ogni stagione. Dal 2026 il vaccino è nel calendario nazionale.
- **Fonte**: Circolare COVID-19 2026/2027 del 1 ottobre 2026 - Calendario di vaccinazione e di immunizzazione passiva 2026-2030 (Ministero della Salute) - https://www.salute.gov.it/new/it/tema/vaccinazioni/calendario-di-vaccinazione-e-di-immunizzazione-passiva/ (revisione 2026-12-30, verifica: estratto)

### A10 - Morbillo-parotite-rosolia e varicella (MPR/varicella) se non immune

Recupero vaccinale per gli adulti non immuni a morbillo, parotite, rosolia e varicella.

- **Periodicità**: consigliata recupero con 2 dosi se non immune (nessuna malattia o vaccinazione documentata); minima una tantum (ciclo completo)
- **In breve**: Vaccini MPR e varicella, una volta, 2 dosi (area vaccini; prossima data: una volta sola)
- **Specialista**: Medico di famiglia / centro vaccinale.
- **A cosa serve**: Proteggere gli adulti non immuni e contribuire all'eliminazione di morbillo e rosolia.
- **Come si svolge**: Vaccino MPR (ed eventuale varicella), 2 dosi a distanza di almeno 4 settimane se mai vaccinati e non immuni.
- **Durata**: Pochi minuti a dose.
- **Cosa previene**: Morbillo, parotite, rosolia, varicella e loro complicanze.
- **Preparazione**: Cercare il libretto vaccinale; il ricordo di aver avuto la malattia non basta, per la rosolia serve un esame del sangue.
- **Focus**: Particolarmente importante per donne in età fertile non immuni (rosolia) e operatori sanitari. Controindicato in gravidanza (vaccino vivo).
- **Nota**: Per gli adulti è un recupero di chi non è immune.
- **Fonte**: EpiCentro-ISS, vaccinazioni per gruppi di popolazione - Calendario di vaccinazione e di immunizzazione passiva 2026-2030 (Ministero della Salute) - https://www.epicentro.iss.it/vaccini/gruppirischio (revisione 2026-12-30, verifica: pagina)

### A11 - Test HIV

Esame del sangue che accerta l'infezione da HIV, spesso a lungo silente.

- **Periodicità**: consigliata dopo un rapporto non protetto o un'altra esposizione a rischio; all'inizio di una gravidanza; ripetuto se il rischio continua; minima dopo una possibile esposizione
- **In breve**: Test HIV, dopo un rischio (area sangue; prossima data: nessuna data calcolata)
- **Specialista**: Servizi del SSN dedicati, consultori, associazioni; test di autodiagnosi in farmacia.
- **A cosa serve**: Diagnosticare precocemente l'HIV e avviare la terapia (che azzera la trasmissibilità).
- **Come si svolge**: Prelievo di sangue o test rapido. Il risultato è definitivo dopo 40 giorni dal rischio con i test combinati di IV generazione, dopo 90 con quelli che cercano solo gli anticorpi.
- **Durata**: Pochi minuti.
- **Cosa previene**: Progressione verso l'AIDS e trasmissione ad altri.
- **Preparazione**: Nessuna; consigliato anche in gravidanza e con un'altra infezione sessualmente trasmessa.
- **Focus**: Chi ha rischi ripetuti può concordare un ritmo col medico o con il centro.
- **Nota regionale**: In alcune Regioni può essere previsto un ticket.
- **Nota**: Nella maggior parte dei servizi è gratuito, anonimo e senza ricetta.
- **Fonte**: Ministero della Salute - Test diagnostico Hiv - https://www.salute.gov.it/new/it/tema/hiv-aids-e-infezioni-sessualmente-trasmesse/test-diagnostico-hiv/ (revisione 2026-12-30, verifica: estratto)

## Tappe per fascia d'età

### B01 - Screening cervice uterina - Pap test

Test che cerca alterazioni delle cellule del collo dell'utero.

- **Periodicità**: consigliata ogni 3 anni; minima ogni 3 anni
- **In breve**: Pap test, ogni 3 anni (area ginecologia; prossima data: dai 25 anni ogni 36 mesi (F))
- **Specialista**: Ginecologo/ostetrica nell'ambito dello screening organizzato.
- **A cosa serve**: Individuare lesioni pre-tumorali della cervice prima che diventino tumore.
- **Come si svolge**: Prelievo di cellule dal collo dell'utero con spatola e spazzolino, durante una visita.
- **Durata**: Pochi minuti.
- **Cosa previene**: Tumore della cervice uterina.
- **Preparazione**: Evitare rapporti, lavande e ovuli nei giorni precedenti; non durante le mestruazioni.
- **Focus**: Fascia 25-29 anni; dai 30 si passa all'HPV test. Chi ha fatto due dosi di vaccino HPV prima dei 15 anni può ricevere il primo invito a 30 anni.
- **Nota regionale**: L'inizio a 30 anni per chi è vaccinata non è uguale in tutte le Regioni.
- **Fonte**: Ministero della Salute - FAQ Screening tumori - https://www.salute.gov.it/new/it/faq/faq-screening-tumori/ (revisione 2026-12-30, verifica: pagina)

### B02 - Screening cervice uterina - HPV-DNA test

Test che cerca il papillomavirus (HPV) ad alto rischio nel collo dell'utero.

- **Periodicità**: consigliata ogni 5 anni; minima ogni 5 anni
- **In breve**: HPV test, ogni 5 anni (area ginecologia; prossima data: dai 30 anni ogni 60 mesi (F))
- **Specialista**: Screening organizzato (ginecologo/ostetrica).
- **A cosa serve**: Individuare l'infezione da HPV che può portare al tumore, con anticipo maggiore del Pap.
- **Come si svolge**: Prelievo di cellule dalla cervice, simile al Pap test.
- **Durata**: Pochi minuti.
- **Cosa previene**: Tumore della cervice uterina.
- **Preparazione**: Come per il Pap test.
- **Focus**: Dai 30 ai 64 anni, ogni 5 anni.
- **Nota regionale**: Dove l'HPV test non è ancora attivo resta il Pap test ogni 3 anni.
- **Fonte**: Ministero della Salute - FAQ Screening tumori - https://www.salute.gov.it/new/it/faq/faq-screening-tumori/ (revisione 2026-12-30, verifica: pagina)

### B03 - Screening mammella - mammografia

Radiografia del seno per individuare tumori molto piccoli.

- **Periodicità**: consigliata ogni 2 anni; minima ogni 2 anni
- **In breve**: Mammografia, ogni 2 anni (area seno; prossima data: dai 50 anni ogni 24 mesi (F))
- **Specialista**: Radiologo e tecnico di radiologia nei centri screening.
- **A cosa serve**: Diagnosi precoce del tumore della mammella.
- **Come si svolge**: Compressione del seno tra due piastre e radiografia bilaterale.
- **Durata**: Circa 10-15 minuti.
- **Cosa previene**: Diagnosi tardiva del tumore al seno.
- **Preparazione**: Niente deodorante, talco o creme sul seno il giorno dell'esame; portare esami precedenti.
- **Focus**: 50-69 ogni 2 anni; complementare alla consapevolezza del seno (C01).
- **Nota regionale**: L'invito si sta estendendo a 45-49 e 70-74 anni, con tempi diversi tra Regioni. Dove è attivo, di solito è ogni anno tra 45 e 49 e ogni 2 anni tra 70 e 74.
- **Nota**: La legge di bilancio 2026 finanzia l'estensione a 45-49 e 70-74 anni in tutte le Regioni; il Ministero la descrive come progressiva.
- **Fonte**: Ministero della Salute - FAQ Screening tumori - Legge di bilancio 2026 (legge 199/2025) - https://www.salute.gov.it/new/it/faq/faq-screening-tumori/ (revisione 2026-12-30, verifica: pagina)

### B04 - Screening colon-retto - sangue occulto fecale (FIT)

Test che cerca tracce di sangue nascoste nelle feci.

- **Periodicità**: consigliata ogni 2 anni; minima ogni 2 anni
- **In breve**: Sangue occulto, ogni 2 anni (area intestino; prossima data: dai 50 anni ogni 24 mesi)
- **Specialista**: Screening organizzato; colonscopia (gastroenterologo) come approfondimento se positivo.
- **A cosa serve**: Individuare precocemente tumori e polipi del colon-retto.
- **Come si svolge**: Raccolta di un piccolo campione di feci a casa, consegnato al punto di raccolta.
- **Durata**: Pochi minuti (raccolta).
- **Cosa previene**: Tumore del colon-retto.
- **Preparazione**: Nessuna dieta particolare per il FIT; seguire le istruzioni del kit.
- **Focus**: Se positivo, si esegue la colonscopia.
- **Nota regionale**: L'invito si sta estendendo a 70-74 anni, con tempi diversi tra Regioni.
- **Nota**: La legge di bilancio 2026 finanzia l'estensione a 70-74 anni in tutte le Regioni.
- **Fonte**: Ministero della Salute - FAQ Screening tumori - Legge di bilancio 2026 (legge 199/2025) - https://www.salute.gov.it/new/it/faq/faq-screening-tumori/ (revisione 2026-12-30, verifica: pagina)

### B05 - Vaccino Herpes Zoster (ricombinante)

Vaccino che protegge dal fuoco di Sant'Antonio e dalle sue complicanze.

- **Periodicità**: consigliata una tantum (2 dosi); minima una tantum
- **In breve**: Vaccino Herpes Zoster, una volta, 2 dosi (area vaccini; prossima data: una volta sola)
- **Specialista**: Medico di famiglia / centro vaccinale.
- **A cosa serve**: Prevenire l'herpes zoster e la nevralgia post-erpetica (dolore cronico).
- **Come si svolge**: Vaccino ricombinante, ciclo di 2 dosi.
- **Durata**: Pochi minuti a dose.
- **Cosa previene**: Herpes zoster e il dolore persistente che ne può derivare.
- **Preparazione**: Nessuna.
- **Focus**: Offerto gratuitamente a 65 anni; resta gratuito dopo per chi è nato dal 1952 in poi e non lo ha fatto. Previsto anche per alcune condizioni di rischio.
- **Nota regionale**: Le Regioni hanno tempo fino al 30 giugno 2027 per adeguarsi al nuovo calendario.
- **Nota**: Per le condizioni di rischio vedi S05.
- **Fonte**: Calendario di vaccinazione e di immunizzazione passiva 2026-2030 (Ministero della Salute) - https://www.salute.gov.it/new/it/tema/vaccinazioni/calendario-di-vaccinazione-e-di-immunizzazione-passiva/ (revisione 2026-12-30, verifica: estratto)

### B06 - Vaccino pneumococco

Vaccino che protegge da polmoniti e infezioni gravi da pneumococco.

- **Periodicità**: consigliata una tantum, secondo lo schema del centro vaccinale; minima una tantum
- **In breve**: Vaccino pneumococco, una volta (area vaccini; prossima data: una volta sola)
- **Specialista**: Medico di famiglia / centro vaccinale.
- **A cosa serve**: Ridurre polmonite, meningite e sepsi da pneumococco.
- **Come si svolge**: Iniezione; tipo di vaccino e numero di dosi li indica il centro vaccinale.
- **Durata**: Pochi minuti.
- **Cosa previene**: Infezioni pneumococciche gravi.
- **Preparazione**: Nessuna.
- **Focus**: Offerto gratuitamente a 65 anni; resta gratuito dopo per chi è nato dal 1952 in poi e non lo ha fatto. Previsto anche per alcune condizioni di rischio.
- **Nota regionale**: Le Regioni hanno tempo fino al 30 giugno 2027 per adeguarsi al nuovo calendario.
- **Nota**: Per le condizioni di rischio vedi S05.
- **Fonte**: Calendario di vaccinazione e di immunizzazione passiva 2026-2030 (Ministero della Salute) - https://www.salute.gov.it/new/it/tema/vaccinazioni/calendario-di-vaccinazione-e-di-immunizzazione-passiva/ (revisione 2026-12-30, verifica: estratto)

### B07 - Screening polmone - TC a bassa dose

TC a bassa dose per individuare precocemente il tumore del polmone nei forti fumatori.

- **A chi si rivolge**: forti fumatori ed ex (smesso da meno di 15 anni): in media 20 sigarette al giorno per 30 anni o 40 al giorno per 15 anni
- **Periodicità**: consigliata in valutazione (sperimentazione RISP); minima in valutazione
- **In breve**: TC polmone, in sperimentazione (area polmoni; prossima data: nessuna data calcolata)
- **Specialista**: Centri della Rete Italiana Screening Polmonare (RISP).
- **A cosa serve**: Diagnosi precoce del tumore del polmone in chi è ad alto rischio.
- **Come si svolge**: Tomografia computerizzata a bassa dose, senza mezzo di contrasto.
- **Durata**: Pochi minuti.
- **Cosa previene**: Diagnosi tardiva del tumore del polmone.
- **Preparazione**: Nessuna particolare.
- **Focus**: In Italia è sperimentazione (RISP), non ancora programma di popolazione.
- **Fase attuale**: Programma sperimentale nei centri RISP, finanziato fino al 2027; non screening organizzato di popolazione e non nei livelli essenziali di assistenza (LEA).
- **Nota**: Evidenza forte per gli alti rischi, ma organizzazione assente in Italia. Vedi anche S02.
- **Fonte**: Istituto Nazionale dei Tumori, Programma RISP - Ministero della Salute - https://www.istitutotumori.mi.it/rete-italiana-screening-polmonare-programma-risp (revisione 2026-12-30, verifica: estratto)

### B08 - Screening prostata - PSA + risonanza magnetica

Esame del sangue (PSA), eventualmente con risonanza, per il tumore della prostata.

- **Periodicità**: consigliata in valutazione; minima in valutazione
- **In breve**: PSA e prostata, in valutazione (area urologia; prossima data: nessuna data calcolata)
- **Specialista**: Urologo / medico di famiglia.
- **A cosa serve**: Valutare il rischio di tumore della prostata.
- **Come si svolge**: Prelievo di sangue per il PSA; risonanza magnetica (RM) come secondo livello.
- **Durata**: Pochi minuti (prelievo).
- **Cosa previene**: Diagnosi tardiva del tumore della prostata.
- **Preparazione**: Evitare sforzi intensi, rapporti e attività che possono alterare il PSA nei giorni prima.
- **Focus**: Il PSA fatto a tutti senza distinzione non è consigliato; la decisione è individuale, col medico.
- **Fase attuale**: Valutazione tramite progetti pilota; non programma organizzato. Oggi il PSA si fa su iniziativa della persona o del medico.
- **Nota**: Beneficio dibattuto: bilanciare diagnosi precoce e sovradiagnosi.
- **Fonte**: Ministero della Salute - Consiglio UE 2022 - https://www.salute.gov.it/new/it/tema/tumori-e-screening/nuovo-approccio-ue-ai-tumori-tumore-polmonare-e-prostata/ (revisione 2026-12-30, verifica: pagina)

### B09 - Screening stomaco - Helicobacter pylori

Ricerca del batterio Helicobacter pylori, legato al tumore dello stomaco.

- **A chi si rivolge**: popolazioni di aree ad alta incidenza di carcinoma gastrico
- **Periodicità**: consigliata in valutazione; minima in valutazione
- **In breve**: Helicobacter pylori, in valutazione (area stomaco; prossima data: nessuna data calcolata)
- **Specialista**: Gastroenterologo / medico di famiglia.
- **A cosa serve**: Individuare e trattare l'infezione da H. pylori dove il rischio di tumore gastrico è elevato.
- **Come si svolge**: Test (respiro, feci o sangue) e trattamento se positivo; sorveglianza delle lesioni precancerose.
- **Durata**: Variabile per tipo di test.
- **Cosa previene**: Alcune forme di tumore dello stomaco.
- **Preparazione**: Dipende dal test (es. sospensione di alcuni farmaci per il test del respiro).
- **Focus**: Non attivo in Italia come programma; previsto solo dove l'incidenza è alta.
- **Fase attuale**: Non attivo; previsto solo dove l'incidenza è elevata, in via di valutazione.
- **Fonte**: Consiglio UE 2022 (GU UE C 473 del 13 dicembre 2022) - https://eur-lex.europa.eu/legal-content/IT/TXT/?uri=CELEX%3A32022H1213%2801%29 (revisione 2026-12-30, verifica: estratto)

### B10 - Vaccino HPV (recupero giovani adulti)

Recupero della vaccinazione anti-HPV per i giovani adulti non vaccinati.

- **Periodicità**: consigliata ciclo di recupero (3 dosi) se non vaccinato; minima una tantum (ciclo completo)
- **In breve**: Vaccino HPV, una volta, 3 dosi (area vaccini; prossima data: una volta sola)
- **Specialista**: Medico di famiglia / centro vaccinale; per le donne, offerta attiva alla prima chiamata dello screening cervicale.
- **A cosa serve**: Prevenire i tumori HPV-correlati (cervice, altri genitali, cavo orale) e i condilomi.
- **Come si svolge**: Iniezione, ciclo di 3 dosi quando si inizia dai 15 anni in poi.
- **Durata**: Pochi minuti a dose.
- **Cosa previene**: Tumori e lesioni da papillomavirus.
- **Preparazione**: Nessuna.
- **Focus**: Recupero gratuito alle donne fino a 26 anni, anche in occasione della prima chiamata allo screening, e agli uomini fino a 18 compresi; oltre, valutazione individuale col medico.
- **Nota regionale**: Alcune Regioni estendono l'offerta gratuita a età maggiori, anche per gli uomini.
- **Nota**: Il momento ideale è a 11-12 anni; qui è il recupero da adulti.
- **Fonte**: Calendario di vaccinazione e di immunizzazione passiva 2026-2030 (Ministero della Salute) - https://www.salute.gov.it/new/it/tema/vaccinazioni/calendario-di-vaccinazione-e-di-immunizzazione-passiva/ (revisione 2026-12-30, verifica: estratto)

### B11 - Vaccino VRS (virus respiratorio sinciziale) anziani

Vaccino che protegge gli anziani dalle forme gravi da virus respiratorio sinciziale.

- **Periodicità**: consigliata in valutazione: non ancora nel calendario nazionale per gli adulti; minima in valutazione
- **In breve**: Vaccino VRS, in valutazione (area vaccini; prossima data: nessuna data calcolata)
- **Specialista**: Medico di famiglia / centro vaccinale.
- **A cosa serve**: Ridurre bronchiti e polmoniti gravi da VRS negli anziani e nei fragili.
- **Come si svolge**: Iniezione, in genere dose singola.
- **Durata**: Pochi minuti.
- **Cosa previene**: Infezioni respiratorie gravi da VRS.
- **Preparazione**: Nessuna.
- **Focus**: A luglio 2026 il Consiglio superiore di sanità ha indicato come gruppi prioritari chi ha 75 anni o più e chi ne ha più di 60 con condizioni di rischio. Per ora è una scelta da valutare col medico.
- **Fase attuale**: Per anziani e adulti fragili il vaccino non è entrato nel calendario 2026-2030; se ne riparla con il Piano vaccinale 2027-2031.
- **Nota regionale**: Offerta anziani/fragili variabile per Regione.
- **Nota**: Il calendario 2026-2030 prevede invece il vaccino in gravidanza, per proteggere il neonato.
- **Fonte**: Calendario di vaccinazione e di immunizzazione passiva 2026-2030 (Ministero della Salute) - parere del Consiglio superiore di sanità del 27 luglio 2026 - https://www.salute.gov.it/new/it/tema/vaccinazioni/calendario-di-vaccinazione-e-di-immunizzazione-passiva/ (revisione 2026-12-30, verifica: estratto)

## Autoconsapevolezza

### C01 - Consapevolezza e autopalpazione del seno

Conoscere il proprio seno per notare tempestivamente eventuali cambiamenti.

- **Periodicità**: consigliata autopalpazione mensile; minima autopalpazione mensile
- **In breve**: Autopalpazione del seno, ogni mese (area autoascolto; prossima data: dai 25 anni ogni 1 mese (F))
- **Specialista**: Autoesame a casa; in caso di dubbio, senologo o medico di famiglia.
- **A cosa serve**: Familiarizzare con l'aspetto normale del seno e cogliere cambiamenti da approfondire.
- **Come si svolge**: Osservazione allo specchio e palpazione con i polpastrelli, a rotazione, in piedi e distese.
- **Durata**: Pochi minuti.
- **Cosa previene**: Non è uno screening: aiuta la diagnosi precoce riconoscendo i cambiamenti.
- **Preparazione**: In età fertile tra il 7° e il 14° giorno dall'inizio delle mestruazioni; dopo la menopausa in qualunque giorno.
- **Focus**: Da sola non basta e non sostituisce visita ed esami strumentali; segnalare noduli, retrazioni, secrezioni o cambiamenti della pelle.
- **Nota**: È consapevolezza, non screening: da sola non ha dimostrato di ridurre la mortalità. AIRC indica l'inizio a 25 anni.
- **Fonte**: AIRC - Autopalpazione ed esami - https://www.airc.it/cancro/prevenzione-tumore/prevenzione-donna/seno-autopalpazione-visita-senologica (revisione 2026-12-30, verifica: pagina)

### C02 - Autopalpazione dei testicoli

Conoscere i propri testicoli per riconoscere noduli o cambiamenti.

- **Periodicità**: consigliata autopalpazione mensile (dall'adolescenza); minima autopalpazione mensile
- **In breve**: Autopalpazione dei testicoli, ogni mese (area autoascolto; prossima data: dai 18 anni ogni 1 mese (M))
- **Specialista**: Autoesame a casa; in caso di dubbio, urologo/andrologo.
- **A cosa serve**: Cogliere precocemente il tumore del testicolo, il più frequente nei giovani uomini (circa 15-40 anni).
- **Come si svolge**: Palpare ogni testicolo facendolo ruotare tra pollice e indice, meglio dopo una doccia calda.
- **Durata**: Pochi minuti.
- **Cosa previene**: Non è uno screening: facilita la diagnosi precoce.
- **Preparazione**: Nessuna.
- **Focus**: Attenzione a noduli indolori, aumenti o riduzioni di volume, senso di pesantezza; i marcatori tumorali non servono per la diagnosi precoce.
- **Nota**: Nessun programma di screening organizzato; AIRC lo consiglia già dall'adolescenza.
- **Fonte**: AIRC - Tumore dei testicoli - https://www.airc.it/cancro/informazioni-tumori/guida-ai-tumori/tumore-dei-testicoli (revisione 2026-12-30, verifica: estratto)

### C03 - Autoesame della pelle (regola ABCDE)

Osservare nei e macchie della pelle per notare cambiamenti sospetti.

- **Periodicità**: consigliata autoesame mensile; minima autoesame mensile
- **In breve**: Autoesame della pelle, ogni mese (area autoascolto; prossima data: dai 18 anni ogni 1 mese)
- **Specialista**: Autoesame a casa; in caso di dubbio, dermatologo (vedi A06).
- **A cosa serve**: Riconoscere precocemente melanoma e altri tumori cutanei.
- **Come si svolge**: Osservare tutta la pelle, anche zone nascoste (schiena, cuoio capelluto, tra le dita), con l'aiuto di uno specchio.
- **Durata**: Pochi minuti.
- **Cosa previene**: Non è uno screening: aiuta a cogliere i cambiamenti da far valutare.
- **Preparazione**: Buona illuminazione; eventuale aiuto per le zone non visibili.
- **Focus**: Regola ABCDE: Asimmetria, Bordi irregolari, Colore disomogeneo, Diametro oltre 6 mm, Evoluzione nel tempo. Il ritmo di ogni mese è pensato soprattutto per chi ha la pelle molto chiara o si è scottato spesso da piccolo; per gli altri basta un controllo ogni tanto.
- **Nota**: Complementare alla visita dermatologica (A06). AIRC indica il ritmo mensile soprattutto per chi ha pelle molto chiara o molte scottature da piccolo; per gli altri parla di controllo periodico.
- **Fonte**: AIRC - Anche la pelle va tenuta sott'occhio - https://www.airc.it/cancro/prevenzione-tumore/diagnosi-precoce/anche-la-pelle-va-tenuta-sottocchio (revisione 2026-12-30, verifica: pagina)

## In base alla tua situazione

### S01 - Screening epatite C (HCV) per coorte di nascita

Test gratuito una tantum per scoprire un'epatite C silente, per chi è nato tra il 1969 e il 1989.

- **Riguarda te se**: Nato tra il 1969 e il 1989 e mai testato/trattato per HCV; inoltre persone seguite dai servizi per le dipendenze (SerD) e persone detenute (qualsiasi anno).
- **Periodicità**: consigliata una tantum; minima una tantum
- **In breve**: Test epatite C, una volta (area sangue; prossima data: una volta sola)
- **Specialista**: SSN, punti prelievo.
- **A cosa serve**: Individuare l'infezione da HCV, spesso senza sintomi, e curarla (guarigione in oltre il 95% dei casi).
- **Come si svolge**: Prelievo di sangue per gli anticorpi anti-HCV; test di conferma se positivo.
- **Durata**: Pochi minuti.
- **Cosa previene**: Cirrosi e tumore del fegato.
- **Preparazione**: Nessuna in particolare; prenotazione e accesso cambiano da Regione a Regione.
- **Focus**: Gratuito, una sola volta. La proroga fino al 31 dicembre 2027 ha avuto il via libera delle Regioni; per il 2027 conviene sentire la propria ASL.
- **Fase attuale**: Programma nazionale gratuito fino al 31 dicembre 2026. Il 29 dicembre 2026 la Conferenza Stato-Regioni ha dato l'intesa alla proroga fino al 31 dicembre 2027; il decreto è atteso.
- **Nota regionale**: Modalità e proroghe possono variare per Regione.
- **Nota**: Notizia della proroga 2027: https://www.mondosanita.it/news/sanita/121634/epatite-c-intesa-per-i-test-gratuiti-fino-al-2027-chi-dovrebbe-farli-anche-se-si-sente-bene.html - da ricontrollare quando esce il decreto.
- **Fonte**: Ministero della Salute - Giornata mondiale dell'epatite (screening nazionale gratuito HCV) - https://www.salute.gov.it/new/it/news-e-media/notizie/28-luglio-2025-giornata-mondiale-dellepatite/ (revisione 2026-12-30, verifica: estratto)

### S02 - Screening polmone per forti fumatori

TC a bassa dose per i forti fumatori (vedi B07).

- **Riguarda te se**: Forte fumatore o ex forte fumatore (criteri in B07).
- **Periodicità**: consigliata vedi B07; minima vedi B07
- **In breve**: TC polmone, forti fumatori, in sperimentazione (area polmoni; prossima data: nessuna data calcolata)
- **Specialista**: Centri RISP.
- **A cosa serve**: Diagnosi precoce del tumore del polmone in chi è ad alto rischio.
- **Come si svolge**: TC a bassa dose.
- **Durata**: Pochi minuti.
- **Cosa previene**: Diagnosi tardiva del tumore del polmone.
- **Preparazione**: Nessuna particolare.
- **Focus**: In Italia è sperimentazione (RISP), non programma di popolazione.
- **Fonte**: Istituto Nazionale dei Tumori, Programma RISP - Ministero della Salute - https://www.istitutotumori.mi.it/rete-italiana-screening-polmonare-programma-risp (revisione 2026-12-30, verifica: estratto)

### S03 - Rischio eredo-familiare mammella e ovaio

Percorso dedicato a chi ha forte familiarità o mutazioni note (es. BRCA).

- **Riguarda te se**: Familiarità oncologica per tumore della mammella e/o dell'ovaio, o mutazioni note (es. BRCA).
- **Periodicità**: consigliata personalizzata; minima personalizzata
- **In breve**: Familiarità seno e ovaio, personalizzato (area seno; prossima data: nessuna data calcolata)
- **Specialista**: Centri di senologia / genetista / oncologo.
- **A cosa serve**: Sorveglianza personalizzata, che può iniziare prima dello screening standard.
- **Come si svolge**: Valutazione del rischio, test genetico se indicato, poi controlli su misura (visita, ecografia, mammografia, risonanza).
- **Durata**: Variabile.
- **Cosa previene**: Diagnosi tardiva nei soggetti ad alto rischio.
- **Preparazione**: Raccogliere la storia familiare oncologica.
- **Focus**: Dal 30 ottobre 2026 i livelli essenziali di assistenza (LEA) prevedono un programma per le familiari di persone con variante BRCA1 o BRCA2: prima il test, poi la sorveglianza se positivo.
- **Nota regionale**: L'avvio del programma dipende dalle Regioni.
- **Fonte**: AIRC - Nuovi LEA: cosa cambia per l'oncologia (DPCM 7 agosto 2026) - https://www.airc.it/news/nuovi-lea-cosa-cambia-oncologia (revisione 2026-12-30, verifica: pagina)

### S04 - Diabete: vaccini e controlli dedicati

Chi ha il diabete ha vaccinazioni e controlli dedicati.

- **Riguarda te se**: Diagnosi di diabete.
- **Periodicità**: consigliata secondo il piano di cura; minima secondo il piano di cura
- **In breve**: Diabete, secondo il piano (area sangue; prossima data: nessuna data calcolata)
- **Specialista**: Diabetologo / medico di famiglia.
- **A cosa serve**: Ridurre infezioni e complicanze.
- **Come si svolge**: Vaccinazioni consigliate e gratuite (tra cui influenza, pneumococco, Herpes Zoster, epatite B) e controlli metabolici e delle complicanze più ravvicinati.
- **Durata**: Variabile.
- **Cosa previene**: Complicanze infettive e d'organo del diabete.
- **Preparazione**: Seguire il piano di cura concordato.
- **Focus**: La frequenza dei controlli va concordata col medico.
- **Fonte**: Ministero della Salute - Persone a rischio per patologia - https://www.salute.gov.it/new/it/tema/vaccinazioni/persone-rischio-patologia/ (revisione 2026-12-30, verifica: estratto)

### S05 - Condizioni di rischio: offerta vaccinale ampliata

Alcune patologie danno diritto a vaccinazioni gratuite aggiuntive.

- **Riguarda te se**: Patologie croniche (cardiovascolari, respiratorie come BPCO, epatiche, renali), difese immunitarie basse, assenza della milza o altre condizioni previste dal calendario vaccinale.
- **Periodicità**: consigliata secondo il calendario vaccinale; minima secondo il calendario vaccinale
- **In breve**: Vaccini se a rischio, secondo il calendario (area vaccini; prossima data: nessuna data calcolata)
- **Specialista**: Medico di famiglia / specialista di riferimento.
- **A cosa serve**: Proteggere i soggetti più fragili dalle complicanze delle malattie infettive.
- **Come si svolge**: Offerta vaccinale ampliata e gratuita (es. epatite B, pneumococco, influenza, COVID-19, Herpes Zoster).
- **Durata**: Variabile.
- **Cosa previene**: Complicanze gravi di malattie infettive.
- **Preparazione**: Verificare la propria condizione col medico.
- **Focus**: L'elenco delle condizioni è sul sito del Ministero; l'offerta può variare per Regione.
- **Nota regionale**: Offerta variabile per Regione.
- **Fonte**: Ministero della Salute - Persone a rischio per patologia - https://www.salute.gov.it/new/it/tema/vaccinazioni/persone-rischio-patologia/ (revisione 2026-12-30, verifica: pagina)

### S06 - Salute dell'osso (osteoporosi, MOC)

Valutazione della salute dell'osso (MOC) su indicazione.

- **Riguarda te se**: Donne dai 65 anni e uomini dai 70; prima, con fattori di rischio (fratture da fragilità, menopausa prima dei 45 anni, familiarità, terapie croniche come il cortisone).
- **Periodicità**: consigliata su indicazione del medico; minima su indicazione del medico
- **In breve**: MOC, su indicazione (area ossa; prossima data: nessuna data calcolata)
- **Specialista**: Medico di famiglia / specialista; MOC eseguita in radiologia.
- **A cosa serve**: Individuare osteopenia e osteoporosi prima delle fratture.
- **Come si svolge**: Densitometria ossea (MOC), esame rapido e indolore.
- **Durata**: Circa 10-20 minuti.
- **Cosa previene**: Fratture da fragilità.
- **Preparazione**: Nessuna particolare.
- **Focus**: Riguarda anche gli uomini. Ripeterla prima di 2 anni è raramente utile; il ritmo lo indica il medico.
- **Nota**: Su indicazione, non screening di popolazione.
- **Fonte**: Documento condiviso SIOMMMS-SIRM 2025 sulla densitometria - linee guida SIOMMMS - https://www.siommms.it/wp-content/uploads/2025/07/Documento-condiviso-SIOMMMS-SIRM-OFF-3.pdf (revisione 2026-12-30, verifica: estratto)

### S07 - Infezioni sessualmente trasmesse (IST)

Test per clamidia, gonorrea, sifilide e altre infezioni sessualmente trasmesse.

- **Riguarda te se**: Sessualmente attivo, soprattutto sotto i 25 anni, con nuovi/più partner o rapporti non protetti; sempre in caso di sintomi o dopo un rapporto a rischio.
- **Periodicità**: consigliata ogni anno per la clamidia se sessualmente attivi, soprattutto da giovani, o quando cambia il partner; per le altre dopo una possibile esposizione; minima dopo una possibile esposizione
- **In breve**: Test IST, ogni anno, clamidia (area sangue; prossima data: dai 18 anni ogni 12 mesi)
- **Specialista**: Medico di famiglia, consultori, centri IST/malattie infettive.
- **A cosa serve**: Diagnosticare e trattare precocemente le IST, spesso asintomatiche, evitando complicanze (anche sulla fertilità).
- **Come si svolge**: Tampone e/o prelievo di sangue a seconda dell'infezione; rispettare i tempi di incubazione del test.
- **Durata**: Pochi minuti.
- **Cosa previene**: Complicanze da IST e ulteriore trasmissione.
- **Preparazione**: Nessuna particolare; in caso di IST diagnosticata si testa anche l'HIV.
- **Focus**: La fascia più a rischio è quella giovanile (circa 15-24 anni).
- **Nota**: Ritmo orientativo: in Italia non esiste un programma di screening per la clamidia.
- **Fonte**: ISSalute (Istituto Superiore di Sanità) - Clamidia - https://www.issalute.it/index.php/la-salute-dalla-a-alla-z-menu/c/clamidia (revisione 2026-12-30, verifica: estratto)

### S08 - Epatite B (HBsAg) per categorie a rischio

Test per l'epatite B nelle persone a maggior rischio di infezione.

- **Riguarda te se**: Contatti stretti o partner di persone con epatite B, uso di droghe iniettive, più partner sessuali, provenienza da aree ad alta endemia, gravidanza.
- **Periodicità**: consigliata su indicazione del medico, se si rientra in uno dei gruppi; in gravidanza nel terzo trimestre; minima su indicazione del medico
- **In breve**: Test epatite B, su indicazione (area sangue; prossima data: nessuna data calcolata)
- **Specialista**: Medico di famiglia, centri malattie infettive.
- **A cosa serve**: Individuare l'infezione da HBV (spesso silente) e proteggere partner/conviventi; chi non è immune può vaccinarsi.
- **Come si svolge**: Prelievo di sangue (HBsAg ed eventuali altri marcatori).
- **Durata**: Pochi minuti.
- **Cosa previene**: Epatite cronica, cirrosi e tumore del fegato.
- **Preparazione**: Nessuna.
- **Focus**: In gravidanza il test è previsto per tutte. Il vaccino è gratuito per chi convive con una persona con epatite B e per altri gruppi, compresi alcuni lavori a rischio.
- **Nota**: Non screening universale in Italia; mirato per categoria.
- **Fonte**: ISS - Linea guida sui controlli sanitari per le persone migranti (test per l'epatite B) - https://www.epicentro.iss.it/migranti/pdf/LG_Migranti-web.pdf (revisione 2026-12-30, verifica: estratto)

## Cosa non serve fare di routine

Oltre ai tre screening oncologici del Ministero (mammella, cervice, colon-retto) e alle voci di questo database, gli esami periodici di routine in chi non ha sintomi non sono appropriati senza una precisa ipotesi diagnostica o una logica di case-finding.

Fonte: Choosing Wisely Italia (Slow Medicine) - Fare di più non significa fare meglio - https://choosingwiselyitaly.org/raccomandazione-prof/non-prescrivere-esami-di-routine-senza-una-precisa-ipotesi-diagnostica/ (revisione 2026-12-30, verifica: estratto)

- **Marcatori tumorali nel sangue per cercare un tumore senza sintomi (come CA-125, alfafetoproteina o PSA fatto a tutti)**: In chi non ha sintomi né rischi particolari danno molti falsi allarmi e diagnosi di tumori che non avrebbero dato problemi; non anticipano in modo utile la diagnosi. Eccezione: Quando li chiede il medico per un motivo preciso, o nei controlli dopo una cura.
- **Esame della tiroide (TSH) di routine, senza sintomi**: Senza sintomi o fattori di rischio non ci sono prove sufficienti per consigliarlo a tutti. Eccezione: Sintomi, gravidanza, fattori di rischio specifici.
- **Esami per immagini di tutto il corpo ed ecografie 'di controllo', senza un motivo preciso**: È facile trovare piccole anomalie senza importanza, che portano ad altri esami e ansia senza beneficio. Eccezione: Quando c'è un dubbio preciso da chiarire.
- **Elettrocardiogramma ed ecocardiogramma di routine, senza sintomi e con rischio basso**: I controlli strumentali del cuore in chi non ha sintomi né fattori di rischio non hanno ridotto infarti e ictus e possono dare falsi allarmi. Eccezione: Idoneità sportiva agonistica, sintomi, rischio elevato.
- **Radiografia del torace per cercare il tumore del polmone**: Negli studi non ha ridotto la mortalità; per i forti fumatori lo strumento è la TAC a bassa dose (B07), non la radiografia. Eccezione: Quando la chiede il medico per un motivo preciso.
- **Pacchetti di 'check-up completo' periodici, non mirati**: Molti test insieme aumentano i falsi allarmi e gli esami a catena, senza un beneficio dimostrato. Eccezione: Percorsi personalizzati definiti col medico.
