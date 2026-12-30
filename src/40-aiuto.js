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
  // ----- voci della schermata di esempio: DA SOSTITUIRE con quelle dell'app vera -----
  esempio: {
    titolo: 'Schermata di esempio',
    breve: 'Questa schermata mostra i componenti di partenza con dati finti. Va sostituita con le schermate dell\'app vera.',
    serve: 'Far vedere, in poco spazio, come sono fatti i pezzi comuni: la risposta in alto, le sezioni che si chiudono, gli elenchi corti, le scelte su una riga.',
    come: 'In alto c\'è la frase che risponde, sotto i numeri che la spiegano. Subito dopo viene l\'azione più comune, aggiungere una voce. Le sezioni si aprono e si chiudono con un tocco sulla testata, che riassume il contenuto anche da chiusa.',
    attenzione: 'Le voci che vedi alla prima apertura sono dati di esempio: puoi eliminarle o sostituirle importando una copia. Dopo un\'eliminazione l\'avviso in basso offre Annulla per 6 secondi; più eliminazioni di fila si annullano insieme.'
  },
  ordine: {
    titolo: 'Ordine delle voci',
    breve: 'Sceglie in che ordine compaiono le voci nell\'elenco. Il totale non cambia.',
    opzioni: 'Recenti: prima le ultime aggiunte. Nome: in ordine alfabetico. Importo: dalla più alta alla più bassa.',
    esempio: 'Con Importo, la voce da 650,00 € sale in cima all\'elenco.'
  },
  importo: {
    titolo: 'Importo',
    breve: 'Scrivi la cifra con la virgola o con il punto: 12,5 e 12.5 valgono 12,50.',
    come: 'L\'importo si salva sempre con due decimali. Il punto delle migliaia è facoltativo.',
    esempio: '1.234,5 diventa 1.234,50 €.'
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
  }
};
