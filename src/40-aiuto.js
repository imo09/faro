// AIUTO: l'unica fonte di testo per le "i" e per la Guida (Regole R4 e R5, scheda S10).
// Il riquadro della "i" mostra titolo e breve; la Guida mostra la stessa voce per esteso. Scritti una volta sola, non possono divergere.
//
// Ogni voce:
//   titolo      poche parole
//   breve       una o due frasi: è ciò che si legge nel riquadro della "i"
//   serve, come, opzioni, esempio, attenzione     i paragrafi della Guida (B11); si mostrano solo quelli compilati
//
// Per aggiungere una "i" in una schermata si scrive, per esempio, info('tema'). La chiave deve esistere qui, e una prova lo controlla.

const PARAGRAFI = [['serve', 'A cosa serve'], ['come', 'Come funziona'], ['opzioni', 'Opzioni'], ['esempio', 'Esempio'], ['attenzione', 'Attenzione']];

const AIUTO = {
  // ----- casa e consigli -----
  profilo: {
    titolo: 'Prima di cominciare',
    breve: 'faro non è un medico e non prende il suo posto. Le risposte restano su questo dispositivo.',
    serve: 'Le tre domande scelgono quali consigli mostrare: contano solo l\'età e il sesso alla nascita. Non ne arrivano altre, né sulla salute né sulle abitudini.',
    come: 'Per un\'altra persona: per chi segue la prevenzione di chi assiste, per esempio un genitore. Le domande restano le stesse, con le risposte di quella persona.',
    attenzione: 'Il profilo si cambia quando si vuole dalle Impostazioni. Le date segnate e i documenti restano dove sono.'
  },
  anno: {
    titolo: 'Anno di nascita',
    breve: 'Serve a scegliere i consigli adatti all\'età. Basta l\'anno: giorno e mese non servono.',
    come: 'L\'età è quella che si compie nell\'anno. Quando passa una soglia, i consigli si aggiornano da soli.',
    attenzione: 'faro è pensato dai 18 anni in su, perché tutti i suoi consigli valgono per gli adulti.'
  },
  sesso: {
    titolo: 'Sesso alla nascita',
    breve: 'Alcuni consigli dipendono dal corpo, per esempio la mammografia. Con Entrambi si vedono tutti.',
    opzioni: 'Femminile e Maschile: i consigli dell\'uno o dell\'altro percorso, più quelli comuni. Entrambi: tutti e due i percorsi insieme.',
    esempio: 'Con Entrambi, l\'autoascolto del mese comprende seno, pelle e, fino a 40 anni, testicoli.'
  },
  casa: {
    titolo: 'Quadro e Rotta',
    breve: 'Due modi di vedere le stesse date: Quadro le conta per stato, Rotta le mette in fila nel tempo.',
    come: 'Ogni riquadro del Quadro apre l\'elenco dei suoi consigli. Nella Rotta, alle spalle c\'è l\'ultima volta di ogni consiglio segnato, davanti le prossime tappe.',
    opzioni: 'In regola: la prossima volta è lontana. Presto da rifare: mancano meno di tre mesi. Da riprendere: il tempo è passato, si riprende quando si può. Da segnare: non c\'è ancora una data.',
    attenzione: 'Le tappe sono calcolate sul ritmo della fonte. L\'autoascolto non è mai in ritardo: a ogni mese si ricomincia.'
  },
  consigli: {
    titolo: 'Come sono divisi i consigli',
    breve: 'Ritmi e tappe dell\'età sono i consigli che si segnano nel tempo, e il numero in alto conta questi. Gli altri si leggono quando si vuole.',
    opzioni: 'Ritmi: si ripetono per tutta la vita adulta. Tappe dell\'età: valgono in una certa fascia d\'età. Autoascolto: gesti da fare da soli, una volta al mese. Ti riguarda?: situazioni che interessano solo alcune persone. In valutazione in Europa: esami e vaccini non ancora offerti a tutti in Italia. Cosa non serve di routine: esami che, senza un motivo, danno più dubbi che risposte.',
    come: 'Per gruppo e Per area mostrano gli stessi consigli in due ordini diversi. Toccando un consiglio si apre la sua scheda, con la fonte.'
  },
  ritmo: {
    titolo: 'Ritmo ed età',
    breve: 'Sono quelli indicati dalla fonte in fondo alla scheda, per chi non ha disturbi. I tempi giusti per te li sa il tuo medico.',
    come: 'La prossima tappa è l\'ultima data segnata più il ritmo. Se la fonte dà un intervallo, per esempio ogni 1-2 anni, l\'app conta il tempo più lungo, così l\'avviso non arriva mai in anticipo.',
    esempio: 'Una mammografia segnata a marzo 2025, con ritmo di 2 anni, torna a marzo 2027.',
    attenzione: 'I consigli che si fanno una volta sola non hanno una prossima tappa. Quelli in valutazione non si segnano: la scheda dice a che punto siamo.'
  },
  situazioni: {
    titolo: 'Ti riguarda?',
    breve: 'Situazioni che interessano solo alcune persone. faro non chiede e non registra se ti riguardano.',
    come: 'Ogni voce dice a chi si rivolge e da dove arriva l\'indicazione. Se ti ci riconosci, è un buon argomento per la prossima visita.',
    attenzione: 'Nella scheda si può segnare la data solo per gli esami. Le altre voci sono solo da leggere.'
  },

  // ----- voci comuni a tutte le app: da tenere, adattando le parole -----
  tema: {
    titolo: 'Tema',
    breve: 'Colori chiari o scuri. Automatico segue la scelta del telefono o del computer.',
    opzioni: 'Automatico: cambia da solo quando il dispositivo passa da chiaro a scuro, anche ad app aperta. Chiaro e Scuro: restano fissi.',
    attenzione: 'La scelta vale solo su questo dispositivo.'
  },
  avvio: {
    titolo: 'Schermata di avvio',
    breve: 'La schermata con il marchio che compare aprendo faro. Puoi lasciarla breve, farla restare finché non entri, oppure spegnerla.',
    opzioni: 'A tempo: resta circa 1,6 secondi e un tocco la salta. A tocco: resta finché non tocchi lo schermo, in qualsiasi punto, o premi Invio, Spazio o Esc. Spenta: faro si apre direttamente.',
    come: 'Compare una sola volta per sessione: ricaricando la pagina non torna.',
    attenzione: 'Se sul dispositivo è attiva l\'opzione "riduci movimento", la schermata a tempo non compare e quella a tocco resta ferma, senza animazione.'
  },
  aiuti: {
    titolo: 'Spiegazioni',
    breve: 'Le piccole "i" accanto alle etichette aprono una spiegazione breve. Se non ti servono più puoi nasconderle.',
    come: 'Ogni "i" apre un riquadro con una o due frasi e il rimando Approfondisci, che porta al punto giusto della Guida. Il riquadro si chiude toccando fuori, con Esc o toccando di nuovo la "i".',
    attenzione: 'Con le icone nascoste la Guida resta qui, nelle Impostazioni.'
  },

  // ----- dotazione e guida -----
  testo: {
    titolo: 'Grandezza del testo',
    breve: 'Tre grandezze per tutte le scritte di faro. La vedi subito, appena la scegli.',
    opzioni: 'Normale: la misura di partenza. Grande: circa un ottavo in più. Molto grande: un quarto in più.',
    attenzione: 'Vale solo su questo dispositivo, e si somma allo zoom del browser.'
  },
  dati: {
    titolo: 'Dove stanno i dati',
    breve: 'Date, foto e PDF stanno solo su questo dispositivo, nella memoria del browser. Chi ha fatto faro non li riceve e non li vede.',
    serve: 'Sapere dove sono le tue cose, e che cosa le può cancellare.',
    come: 'Non c\'è un account e non c\'è un archivio in rete. Escono dal dispositivo solo quando lo decidi tu, per esempio con una copia di sicurezza. Se il browser cancella i dati dei siti, se ne vanno anche quelli di faro.',
    esempio: 'Safari su iPhone può svuotare la memoria dei siti che non sono sulla schermata Home, dopo alcuni giorni senza aprirli. Succede anche scegliendo di cancellare i dati del browser, o in una finestra anonima quando si chiude.',
    attenzione: 'Due abitudini aiutano: aggiungere faro alla schermata Home ed esportare una copia ogni tanto.'
  },
  installa: {
    titolo: 'faro sulla schermata Home',
    breve: 'faro si può aggiungere alla schermata Home e aprire come un\'app. Occupa poco e, dopo la prima volta, funziona anche senza rete.',
    serve: 'Aprirlo con un tocco, e rendere meno probabile che il browser ne cancelli i dati.',
    come: 'Android, con Chrome: apri il menu con i tre puntini, poi "Aggiungi a schermata Home" oppure "Installa app". iPhone, con Safari: tocca Condividi, il quadrato con la freccia in su, poi "Aggiungi alla schermata Home". Le parole possono cambiare un poco da una versione all\'altra.',
    attenzione: 'Su iPhone l\'app sulla schermata Home ha una memoria sua e di solito parte vuota. Se hai già segnato qualcosa in Safari, esporta lì una copia e importala nell\'app.'
  },
  copia: {
    titolo: 'Copia di sicurezza',
    breve: 'Esporta tutto scarica un solo file con date, documenti, foto e PDF. Conservalo dove preferisci, meglio se fuori da questo dispositivo.',
    serve: 'Tenere al sicuro i dati e portarli su un altro dispositivo. Senza una copia, se il browser cancella i dati si perdono.',
    come: 'Il file è un testo .json. Con foto e PDF può pesare parecchio, e prepararlo richiede qualche secondo. La data dell\'ultima copia si aggiorna quando il file parte.',
    attenzione: 'Il file non è protetto da una password: chi lo apre può leggere i tuoi dati. Se lo scaricamento viene interrotto faro non può saperlo: conviene controllare che il file ci sia.'
  },
  importa: {
    titolo: 'Importa una copia',
    breve: 'Riporta dentro una copia. Prima di cambiare qualcosa, faro mostra che cosa contiene e ti lascia scegliere.',
    come: 'Unisci aggiunge ciò che manca e, per ciò che c\'è da tutte e due le parti, tiene la modifica più recente; le preferenze restano le tue. Sostituisci tiene solo il contenuto del file, preferenze comprese.',
    esempio: 'Con il telefono nuovo: esporta dal vecchio, passa il file al nuovo, importalo e scegli Unisci.',
    attenzione: 'Prima di importare, faro esporta da solo una copia dei dati di adesso. L\'avviso in basso offre Annulla per 6 secondi, e solo finché non cambi altro: dopo, per tornare indietro si importa quella copia. Con Unisci torna anche ciò che qui avevi eliminato, se è nel file.'
  },
  ricordaCopia: {
    titolo: 'Ricordamelo',
    breve: 'Quando è passato il tempo scelto, nella schermata principale compare una riga che propone di fare una copia. Si può rimandare.',
    opzioni: 'Mai: nessun promemoria. Ogni mese e Ogni 3 mesi: il tempo si conta dall\'ultima copia.',
    come: 'La riga compare solo se c\'è qualcosa da salvare. Con Più tardi torna dopo 7 giorni. Se non hai mai fatto una copia, compare un mese dopo la prima cosa segnata.',
    attenzione: 'Si vede aprendo faro: non arriva nessuna notifica.'
  },
  fonti: {
    titolo: 'Le fonti dei consigli',
    breve: 'Ogni consiglio porta con sé la sua fonte, con il collegamento per leggerla. Qui le trovi tutte, ognuna una volta sola.',
    serve: 'Controllare di persona da dove viene ciò che leggi.',
    come: 'I consigli stanno in un elenco con un suo numero di versione e la data a cui è aggiornato. Toccando una fonte si esce da faro e si apre il suo sito: il collegamento non porta con sé nessun tuo dato.',
    attenzione: 'Le pagine delle fonti possono cambiare dopo quella data. Se trovi una differenza, vale ciò che dice la fonte.'
  },
  noMedico: {
    titolo: 'faro non è un medico',
    breve: 'faro ricorda e tiene in ordine: non fa diagnosi e non sostituisce il parere del medico. I tempi giusti per te li sa chi ti segue.',
    come: 'I consigli dipendono solo da età e sesso. Non tengono conto della tua storia, che faro non ti chiede.',
    esempio: 'Se il medico ti ha indicato un ritmo diverso da quello che leggi qui, vale il suo.',
    attenzione: 'Per un sintomo o un dubbio il riferimento è il tuo medico, non un elenco di consigli.'
  },
  protezione: {
    titolo: 'Archiviazione protetta',
    breve: 'L\'app chiede al browser di non cancellare i dati quando lo spazio scarseggia. È il browser a decidere se concederlo.',
    come: 'Di solito il browser lo concede alle app installate o usate spesso. La richiesta si ripete a ogni apertura e l\'app non ne mostra l\'esito.',
    attenzione: 'Anche con la protezione attiva conviene esportare una copia ogni tanto.'
  },
  salvataggio: {
    titolo: 'Salvataggio',
    breve: 'Ogni modifica si salva subito su questo dispositivo. Se un salvataggio non riesce, le ultime modifiche restano solo finché faro è aperto: con una copia non si perdono.',
    come: 'Quando il salvataggio non riesce compare una striscia sotto la barra, che resta finché il problema non è risolto: Esporta scarica una copia con tutte le modifiche, Riprova tenta di nuovo. L\'ora dell\'ultimo salvataggio riuscito si legge nelle Impostazioni, in Copia di sicurezza.',
    esempio: 'Succede se lo spazio del dispositivo è finito. In certe finestre anonime il browser nega del tutto l\'archivio: la striscia lo dice all\'apertura e nulla resta salvato.',
    attenzione: 'Se all\'apertura i dati salvati non si leggono, l\'app non li cancella: li mette da parte, se c\'è spazio, e ti chiede se scaricarli o ricominciare. Con due schede aperte vale l\'ultimo salvataggio; una scheda che non riesce a salvare tiene le sue modifiche e le unisce a quelle dell\'altra.'
  },
  aggiornamento: {
    titolo: 'Versione e aggiornamenti',
    breve: 'Il numero di versione è in fondo alle Impostazioni. Quando esce una versione nuova compare un avviso con il pulsante Aggiorna.',
    come: 'L\'app controlla all\'apertura e ogni volta che torna in primo piano. L\'avviso resta 10 secondi; dopo, il pulsante per aggiornare si trova in fondo alle Impostazioni. Aggiorna salva i dati, ricarica e conferma la versione; se lo ignori, la versione nuova entra alla prossima apertura.',
    attenzione: 'Dopo la prima apertura l\'app funziona anche senza rete.'
  },
  aggiornaConsigli: {
    titolo: 'Consigli aggiornati',
    breve: 'Una volta al giorno {{NOME}} guarda se c\'è un elenco di consigli più nuovo e lo scarica. Non invia nulla.',
    serve: 'Avere età, ritmi e fonti aggiornati anche senza una nuova versione dell\'app.',
    come: 'Chiede il file allo stesso sito da cui arriva l\'app e lo usa solo se è completo. Le tue date e i tuoi documenti non cambiano.'
  },

  // ----- Dropbox e promemoria -----
  dropbox: {
    titolo: 'Copia su Dropbox',
    breve: 'Tiene i documenti anche nel tuo Dropbox, nelle stesse cartelle che vedi qui. I file si aprono anche senza {{NOME}}.',
    serve: 'Ritrovare i documenti se cambi telefono o se il browser cancella la sua memoria, e averli uguali su più dispositivi.',
    come: 'Colleghi il tuo Dropbox una volta. {{NOME}} vede solo la sua cartella, e lì mette Documenti, divisi per cartella e per anno, e un file con le date e il profilo. Se sposti, rinomini o aggiungi un file a mano dentro Dropbox, {{NOME}} se ne accorge.',
    attenzione: 'Se elimini un documento qui, si elimina anche su Dropbox, che di solito lo tiene per un po\' fra i file eliminati. Se cancelli un file a mano su Dropbox, {{NOME}} lo rimette: per toglierlo davvero eliminalo da qui.'
  },
  chiVede: {
    titolo: 'Chi può vedere i file',
    breve: 'Su Dropbox i file non sono cifrati: li vede chi entra nel tuo Dropbox e chi ha la cartella condivisa.',
    serve: 'Decidere con calma se collegarlo.',
    come: 'I file stanno in chiaro perché così si aprono anche senza {{NOME}}. Li può leggere chi conosce la tua password di Dropbox, chi usa un computer dove Dropbox è già aperto e le persone con cui condividi quella cartella. Dropbox li conserva secondo le sue regole. Lo studio non li riceve e non li vede.',
    attenzione: 'Sono documenti sanitari: una password usata solo per Dropbox e la verifica in due passaggi aiutano a tenerli per te.'
  },
  riprendi: {
    titolo: 'Riprendere da Dropbox',
    breve: 'Se hai già usato {{NOME}} con Dropbox, basta collegarlo di nuovo. Date, profilo e documenti tornano qui.',
    come: 'Tocca Collega Dropbox ed entra con lo stesso account. Ciò che c\'è su Dropbox si unisce a ciò che c\'è qui: vince sempre la modifica più recente e non si perde nulla.'
  },
  dropboxAuto: {
    titolo: 'Sincronizza da sola',
    breve: 'Dopo ogni modifica e a ogni apertura {{NOME}} aggiorna Dropbox senza chiederlo.',
    come: 'Aspetta qualche secondo dopo l\'ultima modifica. Senza rete non succede nulla: ci pensa quando la rete torna. Se è spenta, si usa Sincronizza ora.'
  },
  soloWifi: {
    titolo: 'Solo con Wi-Fi',
    breve: 'La sincronizzazione automatica aspetta il Wi-Fi, per non consumare i dati del telefono.',
    come: 'Vale per quella automatica. Sincronizza ora funziona con qualsiasi rete.'
  },
  promemoria: {
    titolo: 'Promemoria sul telefono',
    breve: 'Una notifica quando si avvicina una tappa, anche se {{NOME}} è chiusa. Non dice mai di quale esame si tratta.',
    serve: 'Avere il tempo di prenotare con calma.',
    come: 'Escono dal telefono solo le date in cui avvisare e l\'indirizzo tecnico che il browser usa per le notifiche. Non escono il nome dell\'esame, il profilo o i documenti. Quale tappa è, lo vedi aprendo {{NOME}}. Se Dopo una visita è acceso, arriva una notifica anche per il referto.',
    attenzione: 'Le notifiche dipendono dal telefono: possono arrivare con qualche ora di ritardo. Spegnendole, le date si cancellano dal servizio.'
  },
  anticipo: {
    titolo: 'Quanto prima',
    breve: 'Quanto tempo prima della tappa arriva il promemoria.',
    opzioni: 'Una settimana, un mese o tre mesi. Per gli esami con lunghe attese può essere comodo un anticipo maggiore.'
  },
  dopoVisita: {
    titolo: 'Dopo una visita',
    breve: 'Una settimana dopo aver segnato una visita, {{NOME}} chiede se c\'è un referto da aggiungere.',
    come: 'Lo chiede nella schermata principale, quando apri {{NOME}}. Se hai già aggiunto il documento non chiede nulla, e dopo due mesi smette.'
  },

  // ----- documenti -----
  cartelle: {
    titolo: 'Cartelle',
    breve: 'Ogni documento sta nella cartella della sua area, divisa per anno. Se un\'area non basta puoi creare cartelle tue.',
    serve: 'Ritrovare un referto, un vaccino o una ricevuta senza cercare fra le foto del telefono.',
    come: 'Le cartelle delle aree compaiono da sole quando contengono qualcosa. La ricerca guarda titolo, cartella, data, tipo e nota di ogni documento. Le foto si salvano ridotte, con il lato lungo di 2.000 pixel; i PDF restano come sono, fino a 25 MB.',
    opzioni: 'Una cartella tua si può rinominare o eliminare. Se contiene documenti, prima scegli dove spostarli.',
    attenzione: 'Dopo aver eliminato un documento, l\'avviso in basso offre Annulla per 6 secondi.'
  },
  spazio: {
    titolo: 'Spazio per i documenti',
    breve: 'Foto e PDF occupano spazio su questo dispositivo. Quando finisce, un documento nuovo non si salva: quelli che c\'erano restano.',
    come: 'L\'app conferma un documento solo dopo aver scritto davvero il file. Se non ci riesce lo dice, e il foglio resta aperto con ciò che hai scritto.',
    attenzione: 'Di solito basta liberare un po\' di spazio sul telefono, per esempio togliendo app o video che non servono, e salvare di nuovo.'
  },
  fascicolo: {
    titolo: 'Fascicolo per il medico',
    breve: 'Un PDF solo: in prima pagina i controlli segnati e l\'elenco dei documenti, poi i documenti scelti.',
    serve: 'Arrivare a una visita con ciò che serve in ordine, da mostrare, stampare o condividere.',
    come: 'Spunta i documenti e tocca Crea il PDF. Le foto occupano una pagina ciascuna, i PDF si uniscono pagina per pagina. Prima di condividerlo vedi quante pagine ha e che cosa contiene.',
    attenzione: 'In prima pagina, se resta la spunta su Controlli segnati, compaiono tutti, con la data dell\'ultima volta; di te solo sesso ed età. Un PDF protetto da password non si può unire: viene condiviso o scaricato a parte. Il fascicolo si crea sul dispositivo ed esce solo se lo condividi.'
  }
};
