// ARCHIVIO SUL DISPOSITIVO (Regola R10). Solo questo file legge e scrive i dati dell'app.
// Due promesse: ogni salvataggio dichiara il suo esito; dati salvati che non si leggono non vengono mai sovrascritti in silenzio.
// Qui stanno solo i dati di testo, in localStorage. Foto e PDF, che pesano, stanno a parte in IndexedDB: vedi 35-file.js.

const SCHEMA = 1;                                   // sale di uno ogni volta che cambia la forma dei dati
const CHIAVE_DATI = '{{NOME}}-dati';
const CHIAVE_DA_PARTE = '{{NOME}}-da-parte';        // qui finiscono, intatti, i dati che non si sono letti

// ---------- forma dei dati ----------
// Il resto dell'app (Impostazioni, importazione, schede aperte insieme) conosce i dati solo attraverso queste funzioni:
// PREFERENZE, controlla, datiNuovi, riassuntoDati, unisciDati, novitaUnione.
//
//   profilo    null, oppure { anno, sesso: 'F' | 'M' | 'E', perAltri, modificato }
//   fatti      le volte segnate: { id, voce, data, nota, modificato }
//   documenti  { id, titolo, tipo, data, cartella, voce, nota, file: { tipo, peso }, modificato }. Il file vero sta in 35-file.js, con lo stesso id
//   cartelle   quelle create da chi usa l'app: { id, nome, modificato }. Le aree non si scrivono qui: ci sono sempre
//   eliminati  { id, modificato }: serve perché un'unione non riporti ciò che si è eliminato
//   imp        le preferenze, che restano di questo dispositivo
const LISTE = ['fatti', 'documenti', 'cartelle'];
const TIPI = { referto: 'Referto', vaccino: 'Vaccino', ricevuta: 'Ricevuta', altro: 'Altro' };

// Preferenze: per ognuna i valori ammessi; il primo è il predefinito. Le prime tre sono della dotazione comune.
const PREFERENZE = {
  tema: ['auto', 'chiaro', 'scuro'],
  avvio: ['tempo', 'tocco', 'no'],
  aiuti: [true, false],
  testo: ['normale', 'grande', 'molto'],
  casa: ['quadro', 'rotta'],                    // la vista della casa
  consigli: ['gruppo', 'area'],                 // l'ordine dell'elenco dei consigli
  promemoria: [false, true],
  anticipo: ['mese', 'settimana', 'trimestre'], // quanto prima arriva il promemoria
  dopoVisita: [true, false],                    // ricorda di aggiungere il referto
  ricordaCopia: ['mese', 'mai', 'trimestre'],
  aggiornaConsigli: [true, false]
};

// controlla(dati) -> gli stessi dati, completi e in ordine. Lancia un errore se non sono dati che l'app può usare.
// Ciò che non conosce (un campo in più, scritto a mano o da una versione più nuova) lo conserva: non butta via nulla.
// Due elementi con lo stesso id diventano uno, il più recente.
function controlla(d) {
  if (!d || typeof d !== 'object' || !Array.isArray(d.fatti)) throw new Error('forma non riconosciuta');
  const valido = {
    fatti: v => typeof v.voce === 'string' && dataValida(v.data),
    documenti: v => typeof v.titolo === 'string' && dataValida(v.data) && typeof v.cartella === 'string',
    cartelle: v => typeof v.nome === 'string',
    eliminati: () => true
  };
  const liste = {};
  for (const nome of [...LISTE, 'eliminati']) {
    const elenco = d[nome] === undefined ? [] : d[nome];
    if (!Array.isArray(elenco)) throw new Error('forma non riconosciuta');
    liste[nome] = unisci([], elenco.map(v => {
      if (!v || typeof v.id !== 'string' || !valido[nome](v)) throw new Error('elemento non valido in ' + nome);
      return { ...v, modificato: Number(v.modificato) || 0 };
    }));
  }
  const p = d.profilo || null;
  if (p && (!Number.isInteger(p.anno) || !['F', 'M', 'E'].includes(p.sesso))) throw new Error('profilo non valido');
  const imp = { ...d.imp };
  for (const [nome, ammessi] of Object.entries(PREFERENZE)) if (!ammessi.includes(imp[nome])) imp[nome] = ammessi[0];
  return { ...d, schema: SCHEMA, profilo: p && { ...p, modificato: Number(p.modificato) || 0 }, ...liste, imp };
}

// datiNuovi() -> i dati della prima apertura: vuoti, senza esempi
function datiNuovi() { return controlla({ fatti: [] }); }

// riassuntoDati(dati) -> poche parole che dicono quanto c'è dentro: "10 date, 7 documenti"
function riassuntoDati(dati) { return conta(dati.fatti.length, 'data', 'date') + ', ' + conta(dati.documenti.length, 'documento', 'documenti'); }

// unisciDati(miei, altri) -> i due insieme. Le preferenze restano le mie, gli elenchi si uniscono uno per uno, vince la modifica
// più recente: anche quando la modifica è un'eliminazione.
function unisciDati(miei, altri) {
  const eliminati = unisci(miei.eliminati, altri.eliminati), quando = new Map(eliminati.map(e => [e.id, e.modificato]));
  const insieme = { ...miei, eliminati };
  for (const nome of LISTE) insieme[nome] = unisci(miei[nome], altri[nome]).filter(v => !(quando.get(v.id) >= v.modificato));
  if (altri.profilo && (!miei.profilo || altri.profilo.modificato > miei.profilo.modificato)) insieme.profilo = altri.profilo;
  return insieme;
}

// daImportare(miei, altri) -> altri, pronti da unire quando è una persona a chiederlo: ciò che qui era stato eliminato e nel file c'è ancora
// torna, perché chi importa una copia lo fa anche per riaverlo.
function daImportare(miei, altri) {
  const via = new Set(miei.eliminati.map(e => e.id)), pronti = { ...altri };
  for (const nome of LISTE) pronti[nome] = altri[nome].map(v => (via.has(v.id) && !miei[nome].some(m => m.id === v.id) ? { ...v, modificato: Date.now() } : v));
  return pronti;
}

// novitaUnione(miei, altri) -> che cosa porterebbe l'unione, a parole: "2 documenti nuovi, 1 data nuova". Vuoto se non porta nulla.
function novitaUnione(miei, altri) {
  const insieme = unisciDati(miei, altri), parti = [];
  let aggiornati = 0, tolti = 0;
  const parole = { documenti: ['documento nuovo', 'documenti nuovi'], fatti: ['data nuova', 'date nuove'], cartelle: ['cartella nuova', 'cartelle nuove'] };
  for (const nome of ['documenti', 'fatti', 'cartelle']) {
    const prima = new Map(miei[nome].map(v => [v.id, v.modificato])), dopo = new Set(insieme[nome].map(v => v.id));
    const nuovi = insieme[nome].filter(v => !prima.has(v.id)).length;
    if (nuovi) parti.push(conta(nuovi, ...parole[nome]));
    aggiornati += insieme[nome].filter(v => prima.has(v.id) && v.modificato > prima.get(v.id)).length;
    tolti += miei[nome].filter(v => !dopo.has(v.id)).length;
  }
  if (aggiornati) parti.push(conta(aggiornati, 'aggiornamento', 'aggiornamenti'));
  if (tolti) parti.push(conta(tolti, 'eliminazione', 'eliminazioni'));
  if (insieme.profilo !== miei.profilo) parti.push('il profilo');
  return parti.join(', ');
}

// ---------- lettura e scrittura: DA TENERE ----------

let fermo = false;   // true quando i dati salvati non si leggono: finché resta true non si scrive nulla

// leggiArchivio() -> { esito, dati, ... }
//   'nuovo'        non c'era niente: dati di partenza
//   'ok'           dati letti
//   'illeggibile'  c'è qualcosa ma non si capisce. Resta dov'è; dati è null; in più:
//                    grezzo     il testo così com'è
//                    daParte    true solo se la copia messa da parte esiste davvero (se manca lo spazio non si può fare)
//                    piuNuovi   true se i dati sono stati scritti da una versione più nuova dell'app
//   'chiuso'       il browser non concede l'archivio (per esempio in certe finestre anonime)
function leggiArchivio() {
  let grezzo;
  try { grezzo = localStorage.getItem(CHIAVE_DATI); }
  catch (e) { return { esito: 'chiuso', dati: datiNuovi() }; }
  if (grezzo === null) return { esito: 'nuovo', dati: datiNuovi() };
  let piuNuovi = false, daParte = false;
  try {
    const letti = JSON.parse(grezzo);
    piuNuovi = !!letti && letti.schema > SCHEMA;   // scritti da una versione più nuova: non si provano nemmeno a usare
    if (!piuNuovi) return { esito: 'ok', dati: controlla(letti) };
  } catch (e) { /* il testo non si legge, oppure non ha la forma giusta */ }
  fermo = true;
  try {   // se ce n'è già una di un guasto precedente non si perde: si aggiunge in coda
    const prima = localStorage.getItem(CHIAVE_DA_PARTE) || '';
    if (!prima.includes(grezzo)) localStorage.setItem(CHIAVE_DA_PARTE, prima ? prima + '\n' + grezzo : grezzo);
    daParte = localStorage.getItem(CHIAVE_DA_PARTE).includes(grezzo);
  }
  catch (e) { /* manca lo spazio: l'originale resta comunque intatto, e chi chiama sa che la copia non c'è */ }
  return { esito: 'illeggibile', dati: null, grezzo, daParte, piuNuovi };
}

// salvaArchivio(dati) -> true se ha scritto, false se non ci è riuscito. Chi chiama deve guardare la risposta.
function salvaArchivio(dati) {
  if (fermo) return false;
  try { localStorage.setItem(CHIAVE_DATI, JSON.stringify(dati)); return true; }
  catch (e) { return false; }
}

// sbloccaArchivio(): solo dopo la scelta esplicita di ricominciare. La copia messa da parte resta.
function sbloccaArchivio() { fermo = false; }

function datiDaParte() { try { return localStorage.getItem(CHIAVE_DA_PARTE); } catch (e) { return null; } }

// ---------- copia di sicurezza e unione (Buona prassi B22, scheda S49) ----------

// pacchetto(dati) -> il testo del file .json da scaricare: si legge anche fuori dall'app
// "file" sono le foto e i PDF, { id: indirizzo data: }, come li prepara fileInTesto() di 35-file.js
function pacchetto(dati, quando = new Date(), file) {
  return JSON.stringify({ app: '{{NOME}}', versione: '{{VERSIONE}}', esportato: quando.toISOString(), dati, file }, null, 2);
}

// apriPacchetto(testo) -> i dati contenuti, controllati. Se il file non va bene lancia un errore il cui messaggio dice perché,
// con parole da mostrare a schermo. Accetta anche i dati senza involucro, come il file scaricato dalla schermata di recupero.
function apriPacchetto(testo) {
  let p;
  try { p = JSON.parse(testo); } catch (e) { throw new Error('Questo file non si legge'); }
  if (p && p.app && p.app !== '{{NOME}}') throw new Error('È la copia di un\'altra app');
  const dati = p && p.app ? p.dati : p;
  if (dati && dati.schema > SCHEMA) throw new Error('Copia più nuova: aggiorna l\'app');
  try { return controlla(dati); } catch (e) { throw new Error('Questo file non è una copia'); }
}

// unisci(miei, altri) -> un elenco solo: a parità di id vince la modifica più recente, il resto si somma.
// Vale per qualsiasi elenco di oggetti con "id" e "modificato". Non conosce le eliminazioni.
function unisci(miei, altri) {
  const tutti = new Map(miei.map(v => [v.id, v]));
  for (const v of altri) {
    const mio = tutti.get(v.id);
    if (!mio || v.modificato > mio.modificato) tutti.set(v.id, v);
  }
  return [...tutti.values()];
}
