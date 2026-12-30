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
    esempio: 'Con Entrambi, l\'autoascolto del mese comprende seno, testicoli e pelle.'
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
    breve: 'La schermata con marchio e nome che compare aprendo l\'app. Puoi lasciarla breve, farla restare finché non entri, oppure spegnerla.',
    opzioni: 'A tempo: resta circa 1,6 secondi e un tocco la salta. A tocco: resta finché non tocchi lo schermo, in qualsiasi punto, o premi Invio, Spazio o Esc. Spenta: l\'app si apre direttamente.',
    come: 'Compare una sola volta per sessione: ricaricando la pagina non torna.',
    attenzione: 'Se sul dispositivo è attiva l\'opzione "riduci movimento", la schermata a tempo non compare e quella a tocco resta ferma, senza animazione.'
  },
  aiuti: {
    titolo: 'Icone di aiuto',
    breve: 'Le piccole "i" accanto alle etichette aprono una spiegazione breve. Se non ti servono più puoi nasconderle.',
    come: 'Ogni "i" apre un riquadro con una o due frasi e il rimando Approfondisci, che porta al punto giusto della Guida. Il riquadro si chiude toccando fuori, con Esc o toccando di nuovo la "i".',
    attenzione: 'Con le icone nascoste la Guida resta qui, nelle Impostazioni.'
  },
  copia: {
    titolo: 'Copia di sicurezza',
    breve: 'Esporta scarica tutti i dati in un file. Importa li riporta dentro, unendoli a quelli presenti o sostituendoli.',
    serve: 'Tenere al sicuro i dati e portarli su un altro dispositivo. I dati stanno solo qui: senza una copia, cancellando i dati del browser si perdono.',
    come: 'Esporta crea un file di testo .json, leggibile anche fuori dall\'app, e lo conferma con un avviso. Importa mostra prima che cosa cambierebbe, poi chiede di scegliere.',
    opzioni: 'Unisci: aggiunge le voci nuove e, per quelle presenti da tutte e due le parti, tiene la modifica più recente; le preferenze restano le tue. Sostituisci: tiene solo il contenuto del file, preferenze comprese.',
    attenzione: 'Prima di importare, l\'app esporta da sola una copia dei dati di adesso. L\'avviso in basso offre Annulla per 6 secondi, e solo finché non cambi altro: dopo, per tornare indietro si importa quella copia. Unisci non conosce le eliminazioni: una voce eliminata qui torna, se è nel file.'
  },
  protezione: {
    titolo: 'Archiviazione protetta',
    breve: 'L\'app chiede al browser di non cancellare i dati quando lo spazio scarseggia. È il browser a decidere se concederlo.',
    come: 'Di solito il browser lo concede alle app installate o usate spesso. La richiesta si ripete a ogni apertura e l\'app non ne mostra l\'esito.',
    attenzione: 'Anche con la protezione attiva conviene esportare una copia ogni tanto.'
  },
  salvataggio: {
    titolo: 'Salvataggio',
    breve: 'Ogni modifica si salva subito su questo dispositivo. Se un salvataggio non riesce, le ultime modifiche restano solo finché l\'app è aperta: esporta una copia per non perderle.',
    come: 'Quando il salvataggio non riesce compare una striscia sotto la barra, che resta finché il problema non è risolto: Esporta scarica una copia con tutte le modifiche, Riprova tenta di nuovo. Dopo ogni modifica, nelle Impostazioni alla voce Dati compare l\'ora dell\'ultimo salvataggio riuscito.',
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
