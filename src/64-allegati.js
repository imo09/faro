// ALLEGATI: scegliere una foto o un file, salvarlo insieme ai dati del documento, condividerlo.
// I file stanno in 35-file.js. Nulla esce dal dispositivo se non lo si condivide.

const PESO_MASSIMO = 25e6, LATO_MASSIMO = 2000;   // byte e pixel
const inMega = peso => numero(Math.max(peso / 1e6, 0.01)) + ' MB';

// spiegaAllegato('...'): perché un file non va bene. Dentro il foglio aperto, se c'è, altrimenti in una finestra sua. Senza testo toglie la spiegazione.
function spiegaAllegato(testo) {
  for (const vecchia of document.querySelectorAll('.errore.allegato')) vecchia.remove();
  if (!testo) return;
  const aperta = document.querySelector('dialog[open] > div'), nota = el('p.errore.allegato', { role: 'alert', testo });
  if (aperta) { aperta.firstElementChild.after(nota); nota.scrollIntoView({ block: 'nearest' }); return; }
  const f = foglio('File non aggiunto', nota, el('div.azioni', {}, el('button.btn', { type: 'button', testo: 'Chiudi', onclick: () => f.close() })));
}

// riduciFoto(blob) -> un JPEG dritto, con il lato lungo di 2000 pixel al massimo. Lancia un errore se il browser non legge l'immagine.
async function riduciFoto(blob) {
  const foto = await createImageBitmap(blob, { imageOrientation: 'from-image' }), scala = Math.min(1, LATO_MASSIMO / Math.max(foto.width, foto.height));
  const tela = el('canvas', { width: Math.max(1, Math.round(foto.width * scala)), height: Math.max(1, Math.round(foto.height * scala)) }), penna = tela.getContext('2d');
  penna.fillStyle = 'white';   // dietro le immagini trasparenti: il JPEG le farebbe nere
  penna.fillRect(0, 0, tela.width, tela.height);
  penna.imageSmoothingQuality = 'high';
  penna.drawImage(foto, 0, 0, tela.width, tela.height);
  foto.close();
  const pronta = await new Promise(bene => tela.toBlob(bene, 'image/jpeg', 0.85));
  if (!pronta) throw new Error('foto non leggibile');
  return pronta;
}

// scegliAllegato('foto' | 'file') -> { blob, nome }, o null se non si è scelto nulla o il file non va bene (e lo dice lei).
function scegliAllegato(come) {
  spiegaAllegato();
  for (const vecchio of document.querySelectorAll('#scelta-allegato')) vecchio.remove();
  return new Promise(bene => {
    const scelta = el('input', { type: 'file', id: 'scelta-allegato', hidden: true, accept: come === 'foto' ? 'image/*' : 'image/*,application/pdf,.pdf', capture: come === 'foto' && 'environment',
      oncancel: () => { scelta.remove(); bene(null); }, onchange: async () => { scelta.remove(); bene(scelta.files[0] ? await preparaAllegato(scelta.files[0]) : null); } });
    document.body.append(scelta);
    scelta.click();
  });
}
async function preparaAllegato(file) {
  const no = perche => { spiegaAllegato(perche); return null; };
  if (file.size > PESO_MASSIMO) return no(`Questo file pesa ${inMega(file.size)}: il limite è 25 MB.`);
  let dati;
  try { dati = await file.arrayBuffer(); } catch (e) { return no('Il telefono non lascia leggere questo file. Prova a scaricarlo prima sul dispositivo.'); }
  if (daByte(new Uint8Array(dati), 0, 4) === '%PDF') return { blob: new Blob([dati], { type: 'application/pdf' }), nome: file.name };
  try { return { blob: await riduciFoto(new Blob([dati], { type: file.type })), nome: file.name }; }
  catch (e) {
    return no(/hei[cf]/i.test(file.type + file.name) ? 'Le foto HEIC qui non si leggono: salvala come JPEG e riprova.'
      : /pdf/i.test(file.type + file.name) ? 'Questo file ha il nome di un PDF, ma dentro non lo è.' : 'Questo file non si legge: vanno bene foto e PDF.');
  }
}

// salvaDocumento({ titolo, tipo, data, cartella, voce, nota }, blob) -> il documento, o null se non è riuscito: l'ha già detto lei, e non è cambiato nulla.
// Prima il file, guardando l'esito, poi i dati. Con un "id" riscrive quel documento.
async function salvaDocumento(campi, blob) {
  const id = campi.id || nuovoId();
  if (await mettiFile(id, blob)) {
    const prima = D, eraSospeso = nonSalvato;
    D = { ...D };
    const documento = metti('documenti', { voce: null, nota: '', ...campi, id, file: { tipo: blob.type, peso: blob.size } });
    if (salva()) return documento;
    D = prima;   // nulla a metà: il documento non resta in memoria come se ci fosse
    if (eraSospeso) return null;
    nonSalvato = false;
  }
  striscia('Spazio finito: documento non salvato.', [{ testo: 'Chiudi', fai: togliStriscia }], info('spazio'));
  if (document.querySelector('dialog[open]')) spiegaAllegato('Lo spazio è finito: il documento non è stato salvato.');
  return null;
}

// condividi([file]) -> passa i file all'app che si sceglie; dove il telefono non lo permette, li scarica
async function condividi(file) {
  if (navigator.canShare && navigator.canShare({ files: file })) {
    try { await navigator.share({ files: file }); return; } catch (e) { if (e.name === 'AbortError') return; }
  }
  scaricaTutti(file);
}
function scaricaTutti(file) {
  for (const f of file) scarica(f.name, f, f.type);
  avviso(file.length === 1 ? 'File scaricato' : 'File scaricati: ' + file.length);
}
const comeFile = (documento, blob) => new File([blob], nomeFile({ ...documento, file: { tipo: blob.type } }), { type: blob.type });
