// FASCICOLO PER IL MEDICO: si scelgono i documenti, 26-pdf.js ne fa un PDF solo, e prima di condividerlo si vede com'è venuto.
const sceltiPerMedico = new Set();   // la scelta resta finché l'app è aperta
let conControlli = true;             // la prima pagina con i controlli segnati si può togliere

function vistaFascicolo() {
  const documenti = [...D.documenti].sort(perRecenti), [mostrati, altri] = accorcia('fascicolo', documenti, 7);
  if (!documenti.length && !D.fatti.length) return [el('p.testo-lungo', { testo: 'Con almeno un documento, qui si prepara un PDF da portare al medico.' }),
    el('div.azioni', {}, el('button.btn', { type: 'button', onclick: () => nuovoDocumento() }, icona('piu'), 'Aggiungi un documento'))];
  for (const id of sceltiPerMedico) if (!documenti.some(d => d.id === id)) sceltiPerMedico.delete(id);
  const cifra = el('span.mono'), parole = el('span');
  const aggiorna = () => { cifra.textContent = sceltiPerMedico.size; parole.textContent = sceltiPerMedico.size === 1 ? ' documento scelto' : ' documenti scelti'; };
  aggiorna();
  const crea = el('button.btn.principale', { type: 'button', id: 'crea-pdf', onclick: async () => {
    if (!sceltiPerMedico.size && !(conControlli && D.fatti.length)) { avviso('Scegli almeno un documento'); return; }
    crea.disabled = true;   // con molti documenti ci vuole qualche secondo
    try { mostraFascicolo(await preparaFascicolo(documenti.filter(d => sceltiPerMedico.has(d.id)))); }
    catch (e) { avviso('Il PDF non è riuscito'); }
    crea.disabled = false;
  } }, icona('fascicolo'), 'Crea il PDF');
  return [
    el('div.testa', {}, el('p.cresce', { testo: documenti.length ? 'Scegli che cosa portare' : 'Senza documenti, il PDF contiene i controlli segnati.' }), info('fascicolo')),
    documenti.length > 0 && D.fatti.length > 0 && el('div.gruppo', {}, el('label.voce.parole.spunta', {},
      el('input', { type: 'checkbox', id: 'porta-controlli', checked: conControlli, onchange: e => { conControlli = e.target.checked; } }),
      el('span.testi', {}, el('span.nome', { testo: 'Controlli segnati' }), el('span.sotto', { testo: 'Tutti, in prima pagina, con la data' })))),
    documenti.length > 0 && el('div.gruppo', {}, mostrati.map(d => el('label.voce.parole.spunta', {},
      el('input', { type: 'checkbox', id: 'porta-' + d.id, checked: sceltiPerMedico.has(d.id), onchange: e => { e.target.checked ? sceltiPerMedico.add(d.id) : sceltiPerMedico.delete(d.id); aggiorna(); } }),
      el('span.testi', {}, el('span.nome', { testo: d.titolo }), el('span.sotto', { testo: tipoECartella(d) })), el('span.mono', { testo: dataBreve(d.data) })))),
    altri,
    el('div.fondo-fascicolo', {}, el('p.cresce', {}, cifra, parole), crea)
  ];
}
const tipoECartella = d => `${TIPI[d.tipo] || 'Altro'} - ${nomeCartella(d.cartella, D.cartelle)}`;

// preparaFascicolo(documenti) -> { file, pagine, controlli, uniti, aParte, senzaFile }: il PDF e ciò che è successo a ogni documento
async function preparaFascicolo(documenti) {
  const pronti = [], senzaFile = [];
  for (const d of documenti) {
    const blob = await prendiFile(d.id);
    if (!blob) { senzaFile.push(d); continue; }
    // le foto ripassano da riduciFoto: così entrano tutte dritte e in JPEG, da qualunque dispositivo arrivino
    const adatto = blob.type === 'application/pdf' ? blob : await riduciFoto(blob).catch(() => blob);
    pronti.push({ d, blob, byte: new Uint8Array(await adatto.arrayBuffer()) });
  }
  // dei controlli segnati l'ultima volta, dal più recente; del profilo solo sesso ed età
  const p = D.profilo, controlli = p && (conControlli || !D.documenti.length) ? rottaDi(p, D.fatti).spalle.reverse().map(({ consiglio, data }) => ({ nome: consiglio.nome_breve, ultima: dataBreve(data), ritmo: ritmoDi(consiglio, p) })) : [];
  const { parti, pagine, aParte } = await creaFascicolo({ creato: dataBreve(giorno()), profilo: p && [{ F: 'femminile', M: 'maschile' }[p.sesso], etaDi(p) + ' anni'].filter(Boolean).join(', '),
    controlli, documenti: pronti.map(({ d, byte }) => ({ titolo: d.titolo, tipo: tipoECartella(d), data: dataBreve(d.data), byte })) });
  return { file: new File(parti, giorno() + ' Fascicolo per il medico.pdf', { type: 'application/pdf' }), pagine, controlli: controlli.length,
    uniti: pronti.length - aParte.length, aParte: aParte.map(k => comeFile(pronti[k].d, pronti[k].blob)), senzaFile: senzaFile.map(d => d.titolo) };
}

// Com'è venuto: che cosa c'è dentro, che cosa resta a parte, e poi si condivide o si scarica.
function mostraFascicolo({ file, pagine, controlli, uniti, aParte, senzaFile }) {
  const tutti = [file, ...aParte], indirizzo = URL.createObjectURL(file);
  const riga = (etichetta, valore) => el('div.dato', {}, el('span', { testo: etichetta }), el('span.valore', { testo: valore }));
  const f = foglio('Fascicolo pronto',
    el('div.gruppo', {}, riga('Pagine', `${pagine} - ${inMega(file.size)}`), riga('Dentro', [controlli && conta(controlli, 'controllo segnato', 'controlli segnati'), conta(uniti, 'documento', 'documenti')].filter(Boolean).join(', ')),
      aParte.length > 0 && riga('A parte', aParte.map(a => a.name).join(', ')), senzaFile.length > 0 && riga('Senza file', senzaFile.join(', '))),
    aParte.length > 0 && el('p', { testo: aParte.length === 1 ? 'Un PDF è protetto o non si riesce a unire: viene condiviso o scaricato insieme al fascicolo.' : 'Alcuni PDF sono protetti o non si riescono a unire: vengono condivisi o scaricati insieme al fascicolo.' }),
    senzaFile.length > 0 && el('p', { testo: 'I documenti senza file non sono nel fascicolo: il file non è su questo dispositivo.' }),
    el('div.azioni', {}, navigator.pdfViewerEnabled && el('a.btn', { id: 'apri-fascicolo', href: indirizzo, target: '_blank', testo: 'Apri' }),
      el('button.btn', { type: 'button', id: 'scarica-fascicolo', testo: 'Scarica', onclick: () => { scaricaTutti(tutti); f.close(); } }),
      el('button.btn.principale', { type: 'button', id: 'condividi-fascicolo', onclick: () => { condividi(tutti); f.close(); } }, icona('condividi'), 'Condividi')));
  f.addEventListener('close', () => setTimeout(() => URL.revokeObjectURL(indirizzo), 10000));
}
