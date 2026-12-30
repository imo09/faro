// COPIA DI SICUREZZA (Buona prassi B22): un solo file con dati, foto e PDF; l'importazione con anteprima; il promemoria per rifarla (B23).

const RICORDA = [['mai', 'Mai'], ['mese', 'Ogni mese'], ['trimestre', 'Ogni 3 mesi']];
const TIPI_FILE = ['application/pdf', 'image/jpeg', 'image/png', 'image/webp'];   // i soli che un documento può avere: gli altri non entrano
let copiaInCorso = false;   // una alla volta: con molte foto servono alcuni secondi

// ---------- quando ricordarlo ----------
// copiaDovuta(dati, '2026-12-30') -> true se è ora di proporre una copia. Il tempo si conta dall'ultima copia (D.imp.ultimaCopia);
// chi non ne ha mai fatta una la vede proposta un mese dopo la prima cosa segnata. "Più tardi" la rimanda (D.imp.copiaRimandata) e poi torna.
function copiaDovuta(dati, oggi = giorno()) {
  const { ricordaCopia, ultimaCopia, copiaRimandata } = dati.imp, dentro = [...dati.fatti, ...dati.documenti];
  if (ricordaCopia === 'mai' || !dentro.length || copiaRimandata > oggi) return false;
  const da = ultimaCopia || giorno(Math.min(...dentro.map(v => v.modificato)));
  return oggi >= piuMesi(da, ultimaCopia && ricordaCopia === 'trimestre' ? 3 : 1);
}

// promemoriaCopia() -> la riga discreta da mettere in casa, oppure null quando non serve
function promemoriaCopia() {
  if (!copiaDovuta(D)) return null;
  return el('section.scheda.promemoria-copia', { 'aria-label': 'Promemoria della copia' },
    icona('condividi'),
    el('div.testi', {}, el('b', { testo: 'Una copia di sicurezza?' }), el('span.tenue', { testo: D.imp.ultimaCopia ? 'Ultima: ' + dataBreve(D.imp.ultimaCopia) : 'Ancora nessuna' })),
    el('div.azioni', {},
      el('button.btn', { type: 'button', id: 'copia-esporta', testo: 'Esporta', onclick: () => esporta() }),
      el('button.btn.piatto', { type: 'button', id: 'copia-tardi', testo: 'Più tardi', onclick: () => imposta('copiaRimandata', piuGiorni(giorno(), 7)) })));
}

// ---------- schermata ----------
function vistaCopia() {
  const daParte = datiDaParte();
  return [
    el('section.scheda.ultima-copia', {},
      el('div', {}, el('div.campo-testa', {}, el('span.occhiello', { testo: 'Ultima copia' }), info('copia')),
        el('div.data-grande', { id: 'ultima-copia', testo: D.imp.ultimaCopia ? dataBreve(D.imp.ultimaCopia) : 'nessuna' })),
      el('button.btn.principale', { type: 'button', id: 'esporta', onclick: () => esporta() }, icona('condividi'), 'Esporta tutto'),
      el('p.tenue', { id: 'dati', testo: riassuntoDati(D) + (salvatoAlle ? ', salvato ' + ora(salvatoAlle) : '') })),
    campo('Ricordamelo', info('ricordaCopia'), segmenti('ricorda', 'Ricordamelo', RICORDA, D.imp.ricordaCopia, v => imposta('ricordaCopia', v))),
    campo('Importa una copia', info('importa'), el('button.btn.a-misura', { type: 'button', id: 'importa', testo: 'Scegli il file', onclick: importa })),
    daParte !== null && el('div.riga', {}, el('span.etichetta.cresce', { testo: 'Dati messi da parte' }),
      el('button.btn', { type: 'button', id: 'scarica-da-parte', testo: 'Scarica i dati', onclick: () => scaricaDaParte(daParte) }))
  ];
}

// ---------- esporta ----------

// creaCopia(nome) -> quanti documenti sono rimasti senza il loro file, perché non si legge: di solito 0. Lancia un errore se la copia non parte.
// Il testo è quello di pacchetto(), ma i file si aggiungono uno alla volta: così l'app resta viva anche con molte foto, e un avviso dice che sta lavorando.
async function creaCopia(nomeFile) {
  const dati = { ...D }, pezzi = [pacchetto(D, new Date(), {}).slice(0, -3)];   // finisce con la graffa aperta dei file. È la fotografia di adesso: ciò che si aggiunge mentre si prepara entra nella prossima
  let mancano = 0;
  const attesa = dati.documenti.length ? avviso('Preparo la copia...', { durata: 600 }) : null;
  try {
    for (const d of dati.documenti) {
      const testo = (await fileInTesto([d]).catch(() => ({})))[d.id];   // un file rovinato non ferma la copia degli altri
      if (testo) pezzi.push(new Blob([(pezzi.length > 1 ? ',\n' : '\n') + JSON.stringify(d.id) + ': ' + JSON.stringify(testo)]));
      else if (d.file) mancano++;
    }
    scarica(nomeFile, new Blob([...pezzi, '}\n}']));
  } catch (e) { throw new Error('La copia non è riuscita'); }
  finally { if (attesa) attesa.remove(); }
  return mancano;
}

async function esporta() {
  if (copiaInCorso) return;
  copiaInCorso = true;
  const nomeFile = '{{NOME}}-copia-' + giorno() + '.json';
  try {
    const mancano = await creaCopia(nomeFile);
    D.imp.ultimaCopia = giorno();   // solo adesso, che il file è partito davvero
    delete D.imp.copiaRimandata;
    salva();
    disegna();
    if (mancano) avviso(mancano === 1 ? 'Copia esportata, manca 1 file' : `Copia esportata, mancano ${mancano} file`, { durata: 6 });
    else avviso('Copia esportata: ' + nomeFile);
  } catch (errore) { avviso(errore.message, { durata: 6 }); }
  finally { copiaInCorso = false; }
}

function scaricaDaParte(grezzo) { scarica('{{NOME}}-dati-da-parte-' + giorno() + '.txt', grezzo, 'text/plain'); }

// ---------- importa ----------
// Si sceglie il file, l'app dice che cosa cambierebbe, poi si sceglie fra Unisci e Sostituisci (errore E11). In tutti e due i casi
// prima si esporta una copia dei dati di adesso: è da lì che si torna indietro quando "Annulla" non c'è più.
function importa() {
  if (document.getElementById('scelta-file')) document.getElementById('scelta-file').remove();
  const scelta = el('input', { type: 'file', id: 'scelta-file', hidden: true, accept: '.json,.txt,application/json', onchange: async () => {
    scelta.remove();
    const testo = await scelta.files[0].text().catch(() => '');
    let nuovi;
    try { nuovi = apriPacchetto(testo); }
    catch (errore) { avviso(errore.message, { durata: 6 }); return; }   // il messaggio dice che cosa non va nel file
    anteprima(scelta.files[0].name, nuovi, JSON.parse(testo).file || {});
  } });
  document.body.append(scelta);
  scelta.click();
}

async function anteprima(nome, nuovi, file) {
  // i file che qui mancano non possono entrare nella copia fatta prima di importare: si dice adesso, quando si può ancora scegliere
  const ci = new Set(await idDeiFile()), miei = D.documenti.filter(d => d.file), persi = miei.filter(d => !ci.has(d.id)).length;
  const novita = novitaUnione(D, daImportare(D, nuovi)), conFile = nuovi.documenti.filter(d => d.file), senza = conFile.filter(d => !file[d.id]).length;
  const soloQui = lista => D[lista].filter(v => !nuovi[lista].some(n => n.id === v.id));
  const riga = (titolo, valore) => el('div.dato', {}, el('span', { testo: titolo }), el('span.mono', { testo: valore }));
  const scegli = sostituisci => () => { f.close(); applicaImportazione(nuovi, file, sostituisci); };
  const f = foglio('Importa una copia',
    el('div.gruppo.confronto', {}, riga('File', nome), riga('Dentro', riassuntoDati(nuovi)), senza > 0 && riga('Foto e PDF', `${conFile.length - senza} di ${conFile.length}`),
      riga('Qui', riassuntoDati(D)), persi > 0 && riga('Foto e PDF qui', `${miei.length - persi} di ${miei.length}`), riga('Novità', novita || 'nulla'), riga('Solo qui', riassuntoDati({ fatti: soloQui('fatti'), documenti: soloQui('documenti') }))),
    el('div.campo-testa', {}, el('span.etichetta', { testo: novita ? 'Unisci o Sostituisci' : 'Sostituisci' }), info('importa')),
    el('div.azioni', {},
      el('button.btn', { type: 'button', testo: 'Annulla', onclick: () => f.close() }),
      el('button.btn', { type: 'button', id: 'sostituisci', testo: 'Sostituisci', onclick: scegli(true) }),
      novita !== '' && el('button.btn.principale', { type: 'button', id: 'unisci', testo: 'Unisci', onclick: scegli(false) })));
}

// scriviFile(documenti, file) -> i file che c'erano prima, per poter tornare indietro. Se uno non entra rimette tutto com'era e lancia un errore.
async function scriviFile(documenti, file) {
  const prima = new Map();
  for (const d of documenti) {
    if (!file[d.id]) continue;
    const vecchio = await prendiFile(d.id), mio = D.documenti.find(v => v.id === d.id);
    if (vecchio && mio && mio.modificato === d.modificato) continue;   // è lo stesso documento, e il suo file c'è già
    let blob = null, motivo = 'File rovinato: nulla è cambiato';
    try { blob = daTesto(file[d.id]); } catch (e) { /* non è un file */ }
    if (blob && TIPI_FILE.includes(blob.type)) { prima.set(d.id, vecchio); motivo = 'Manca spazio: nulla è cambiato'; if (await mettiFile(d.id, blob)) continue; }
    await rimettiFile(prima);
    throw new Error(motivo);
  }
  return prima;
}
async function rimettiFile(prima) { for (const [id, blob] of prima) if (blob) await mettiFile(id, blob); }

async function applicaImportazione(nuovi, file, sostituisci) {
  if (copiaInCorso) return;
  copiaInCorso = true;
  // quando ho fatto la mia ultima copia lo so io, non il file
  const insieme = () => {
    if (!sostituisci) return unisciDati(D, daImportare(D, nuovi));
    const imp = { ...nuovi.imp, ultimaCopia: D.imp.ultimaCopia, copiaRimandata: D.imp.copiaRimandata };
    for (const nome of ['ultimaCopia', 'copiaRimandata']) if (!imp[nome]) delete imp[nome];
    // con Dropbox collegato la scelta deve valere anche là: ciò che resta fuori risulta eliminato, ciò che entra è la modifica più recente
    const adesso = Date.now(), pronti = { ...nuovi, imp };
    for (const nome of LISTE) {
      if (collegato()) pronti[nome] = nuovi[nome].map(v => ({ ...v, modificato: adesso }));
      const fuori = D[nome].filter(v => !nuovi[nome].some(n => n.id === v.id)).map(v => ({ id: v.id, modificato: adesso }));
      pronti.eliminati = unisci(pronti.eliminati, fuori);   // così fra un giorno si liberano anche i loro file
    }
    return pronti;
  };
  let vecchi, attesa;
  try {
    await creaCopia('{{NOME}}-prima-di-importare-' + giorno() + '.json');   // la copia di sicurezza, sempre (B22)
    if (Object.keys(file).length) attesa = avviso('Importo i file...', { durata: 600 });
    vecchi = await scriviFile(insieme().documenti, file);                   // prima i file, poi i dati
  } catch (errore) { avviso(errore.message, { durata: 6 }); return; }
  finally { copiaInCorso = false; if (attesa) attesa.remove(); }

  const prima = D;
  D = insieme();
  const rifai = () => { const riuscito = salva(); applicaPreferenze(); disegna(); return riuscito; };
  const esito = rifai() ? (sostituisci ? 'Dati sostituiti' : 'Dati uniti') : (sostituisci ? 'Sostituiti, non salvati' : 'Uniti, non salvati');   // non dice "fatto" se il salvataggio non è riuscito
  const segno = modifiche;
  // "Annulla" rimette i dati di prima, ma solo finché non sono cambiati ancora (qui o in un'altra scheda):
  // dopo, tornare alla fotografia cancellerebbe quelle modifiche. Resta la copia esportata.
  avviso(esito, { azione: { testo: 'Annulla', fai: () => {
    if (modifiche !== segno) { avviso('Non più annullabile: c\'è la copia', { durata: 6 }); return; }
    D = prima;
    rimettiFile(vecchi);
    rifai();
  } } });
}
