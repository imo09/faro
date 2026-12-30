// DOCUMENTI: le cartelle, ogni documento, e il foglio per aggiungerne o cambiarne uno.

// ---------- pezzi comuni ----------
const ICONE_TIPO = { referto: 'referto', vaccino: 'vaccini', ricevuta: 'ricevuta' };
const perRecenti = (a, b) => b.data.localeCompare(a.data) || b.modificato - a.modificato;
const versoCartella = chiave => '#cartella/' + encodeURIComponent(chiave);
const senzaAccenti = testo => testo.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');   // "Età" e "eta" si trovano a vicenda

function rigaDocumento(d, sotto, quando) {
  return voce({ prima: icona(ICONE_TIPO[d.tipo] || 'altro'), nome: d.titolo, sotto, dopo: el('span.mono', { testo: quando }), href: '#documento/' + encodeURIComponent(d.id), parole: true });
}

// "Altri N": gli elenchi lunghi mostrano i primi (R8); quelli chiesti per intero si ricordano finché l'app è aperta
const elenchiInteri = new Set();
function accorcia(nome, elenco, primi) {
  if (elenco.length <= primi + 1) return [elenco, null];
  const aperto = elenchiInteri.has(nome);
  return [aperto ? elenco : elenco.slice(0, primi), el('button.btn.piatto.altri', { type: 'button', id: 'altri-' + nome, testo: aperto ? 'Mostra meno' : 'Altri ' + (elenco.length - primi),
    onclick: () => { aperto ? elenchiInteri.delete(nome) : elenchiInteri.add(nome); disegna(); } })];
}

// ---------- elenco delle cartelle e ricerca ----------

// cercaDocumenti('denti 2025') -> i documenti che contengono tutte le parole, in titolo, cartella, data, tipo o nota
function cercaDocumenti(testo) {
  const parole = senzaAccenti(testo).split(/\s+/).filter(Boolean);
  return D.documenti.filter(d => {
    const dentro = senzaAccenti([d.titolo, nomeCartella(d.cartella, D.cartelle), dataBreve(d.data), meseLungo(d.data), TIPI[d.tipo], d.nota].join(' '));
    return parole.every(p => dentro.includes(p));
  }).sort(perRecenti);
}

function vistaDocumenti() {
  const sincro = typeof statoSincronizzazione === 'function' && statoSincronizzazione();
  const testa = el('div.testa.testa-documenti', {}, el('h2', { testo: 'Documenti' }), el('span.conta', { testo: D.documenti.length }), el('span.cresce'), sincro);
  const quanti = new Map(D.cartelle.map(c => [c.id, 0]));
  for (const d of D.documenti) quanti.set(d.cartella, (quanti.get(d.cartella) || 0) + 1);
  if (!quanti.size) return [testa, el('p.testo-lungo', { testo: 'Qui stanno referti, vaccini e ricevute, ognuno nella sua cartella.' }),
    el('div.azioni', {}, el('button.btn', { type: 'button', id: 'primo-documento', onclick: () => nuovoDocumento() }, icona('piu'), 'Aggiungi un documento'))];

  const nome = chiave => nomeCartella(chiave, D.cartelle);
  const cartelle = [...quanti.keys()].sort((a, b) => !AREE[a] - !AREE[b] || nome(a).localeCompare(nome(b), 'it'));   // prima le aree, poi le proprie
  const tessere = () => [
    el('div.cartelle', {}, cartelle.map(chiave => el('a.cartella', { href: versoCartella(chiave) }, tessera(chiave),
      el('span.testi', {}, el('span.nome', { testo: nome(chiave) }), el('span.sotto', { testo: conta(quanti.get(chiave), 'documento', 'documenti') }))))),
    el('div.azioni.accanto-al-piu', {}, el('a.btn', { id: 'fascicolo', href: '#fascicolo' }, icona('fascicolo'), 'Fascicolo per il medico'),
      el('button.btn', { type: 'button', id: 'nuova-cartella', onclick: () => foglioCartella() }, icona('cartella'), 'Nuova cartella'), info('cartelle'))];
  const trovati = testo => {
    const [mostrati, altri] = accorcia('trovati', cercaDocumenti(testo), 12);
    return mostrati.length ? [el('div.gruppo', {}, mostrati.map(d => rigaDocumento(d, `${TIPI[d.tipo] || 'Altro'} - ${nome(d.cartella)}`, dataBreve(d.data)))), altri].filter(Boolean)
      : [el('p.testo-lungo', { role: 'status', testo: 'Nessun documento con queste parole.' })];
  };
  // mentre si scrive cambia solo ciò che sta sotto: la casella resta quella, con il suo fuoco
  const sotto = el('div.sotto-ricerca'), mostra = testo => sotto.replaceChildren(...(testo.trim() ? trovati(testo) : tessere()));
  mostra(bozze.cerca || '');
  return [testa, el('label.casella.cerca', {}, icona('cerca'), el('input', { type: 'search', id: 'cerca', 'aria-label': 'Cerca nei documenti', placeholder: 'Cerca per nome, area o anno', autocomplete: 'off',
    oninput: e => { elenchiInteri.delete('trovati'); bozze.cerca = e.target.value; mostra(e.target.value); } })), sotto];
}

// ---------- una cartella ----------
function vistaCartella(chiave) {
  const documenti = D.documenti.filter(d => d.cartella === chiave).sort(perRecenti), propria = D.cartelle.find(c => c.id === chiave);
  const [mostrati, altri] = accorcia(chiave, documenti, 12), anni = [...new Set(mostrati.map(d => d.data.slice(0, 4)))];
  const consigli = D.profilo ? consigliPer(D.profilo).filter(c => c.area === chiave && ['ritmi', 'tappe', 'autoascolto'].includes(gruppoDi(c))) : [];
  return [
    el('nav.percorso', { 'aria-label': 'Percorso' }, el('a', { href: '#documenti', testo: 'Documenti' }), icona('avanti'), el('span.cresce', { testo: nomeCartella(chiave, D.cartelle) }), el('span.mono', { testo: documenti.length })),
    !documenti.length && el('p.testo-lungo', { testo: 'Questa cartella è vuota.' }),
    ...anni.map(anno => el('section.anno-documenti', {}, el('h2.mono', {}, icona('cartella'), anno),
      el('div.gruppo', {}, mostrati.filter(d => d.data.startsWith(anno)).map(d => rigaDocumento(d, TIPI[d.tipo] || 'Altro', dataBreve(d.data).slice(0, 5)))))),
    altri,
    consigli.length > 0 && el('section.anno-documenti', {}, el('h2.occhiello', { testo: consigli.length === 1 ? 'Consiglio di quest\'area' : 'Consigli di quest\'area' }),
      el('div.gruppo', {}, consigli.map(c => voce({ prima: tessera(c.area), nome: c.nome_breve, dopo: segnoStato(situazioneDi(c, D.profilo, D.fatti).stato), href: '#scheda/' + c.id })))),
    el('div.azioni', {}, el('button.btn', { type: 'button', id: 'aggiungi-qui', onclick: () => nuovoDocumento({ cartella: AREE[chiave] || propria ? chiave : undefined }) }, icona('piu'), 'Aggiungi un documento'),
      propria && el('button.btn', { type: 'button', id: 'rinomina', testo: 'Rinomina', onclick: () => foglioCartella(propria) }),
      propria && el('button.btn', { type: 'button', id: 'elimina-cartella', onclick: () => eliminaCartella(propria) }, icona('cestino'), 'Elimina'))
  ];
}

// Due cartelle non hanno mai lo stesso nome, nemmeno fra aree e proprie: su Dropbox diventerebbero una sola.
const cartellaConNome = nome => [...Object.keys(AREE), ...D.cartelle.map(c => c.id)].find(k => senzaAccenti(senzaSegni(nomeCartella(k, D.cartelle))) === senzaAccenti(senzaSegni(nome)));

// foglioCartella() crea, foglioCartella(cartella) rinomina
function foglioCartella(propria) {
  const nome = el('input.casella', { id: 'nome-cartella', maxlength: 40, autocomplete: 'off', placeholder: 'Per esempio: Ortopedia', value: propria && propria.nome }), errore = el('p.errore', { role: 'alert' });
  const f = foglio(propria ? 'Rinomina la cartella' : 'Nuova cartella', el('form.modulo', { novalidate: true, onsubmit: e => {
    e.preventDefault();
    const scritto = nome.value.trim(), uguale = scritto && cartellaConNome(scritto);
    errore.textContent = !scritto ? 'Manca il nome.' : uguale && uguale !== (propria && propria.id) ? 'C\'è già una cartella con questo nome.' : '';
    if (errore.textContent) { nome.focus(); return; }
    metti('cartelle', { ...propria, nome: scritto });
    const riuscito = salva();
    f.close();
    disegna();
    if (riuscito) avviso((propria ? 'Rinominata: ' : 'Creata: ') + scritto);
  } }, el('div', {}, el('label.etichetta', { for: 'nome-cartella', testo: 'Nome' }), nome, errore), el('button.btn.principale.largo', { type: 'submit', testo: propria ? 'Salva' : 'Crea' })));
  nome.focus();
}

// Una cartella con dei documenti si elimina dicendo prima dove vanno: i documenti non si perdono mai.
function eliminaCartella(propria) {
  const dentro = D.documenti.filter(d => d.cartella === propria.id);
  const elimina = altrove => {
    for (const d of dentro) metti('documenti', { ...d, cartella: altrove });
    togli('cartelle', propria.id);
    const riuscito = salva();
    vaiIndietro('#documenti');
    avviso(riuscito ? 'Cartella eliminata' : 'Eliminata, non salvata', { azione: { testo: 'Annulla', fai: () => {
      metti('cartelle', propria);
      for (const d of dentro) { const ora = D.documenti.find(x => x.id === d.id); if (ora && ora.cartella === altrove) metti('documenti', { ...ora, cartella: propria.id }); }
      salva();
      disegna();
    } } });
  };
  if (!dentro.length) { elimina(); return; }
  const scelta = sceltaCartella('', { senza: propria.id });
  const f = foglio('Elimina la cartella', el('p', { testo: dentro.length === 1 ? 'Contiene 1 documento: dove va?' : `Contiene ${dentro.length} documenti: dove vanno?` }),
    scelta.nodo(), el('button.btn.principale.largo', { type: 'button', testo: 'Sposta ed elimina', onclick: () => { const altrove = scelta.leggi(); if (altrove) dopoIlFoglio(f, () => elimina(altrove)); } }));
}
// Chiude il foglio e aspetta che abbia restituito il suo passo di cronologia, prima di cambiare schermata.
function dopoIlFoglio(f, fai) { addEventListener('popstate', () => setTimeout(fai), { once: true }); f.close(); }
// Quando ciò che si guardava non c'è più: alla schermata di prima, o a quella indicata se non ce n'è una.
function vaiIndietro(altrimenti) { if (passo > 0) history.back(); else location.replace(altrimenti); }

// ---------- scelte dentro i fogli ----------
// una riga con il nome a sinistra e il valore a destra; il menu è quello del telefono
function rigaScelta(id, etichetta, opzioni, attuale, alCambio) {
  const menu = el('select', { id, onchange: () => alCambio && alCambio(menu.value) }, opzioni.map(([valore, testo]) => el('option', { value: valore, testo, selected: valore === attuale })));
  return { menu, nodo: el('label.riga-scelta', {}, el('span.etichetta', { testo: etichetta }), menu, icona('freccia')) };
}
// sceltaCartella('seno', { anno, senza, alCambio }) -> { nodo(), leggi(), metti(chiave), anno(nuovo) }. Fra le scelte c'è anche una cartella nuova, a cui si dà il nome.
// leggi() dà la chiave, e crea la cartella nuova se serve; se manca qualcosa lo scrive accanto e dà null.
function sceltaCartella(attuale, { anno, senza, alCambio } = {}) {
  const nome = chiave => nomeCartella(chiave, D.cartelle) + (anno ? ' / ' + anno : '');
  const chiavi = [...Object.keys(AREE), ...D.cartelle.map(c => c.id)].filter(k => k !== senza).sort((a, b) => nome(a).localeCompare(nome(b), 'it'));
  const nuova = el('input.casella', { id: 'nome-nuova', 'aria-label': 'Nome della cartella nuova', placeholder: 'Nome della cartella', maxlength: 40, autocomplete: 'off', hidden: true }), errore = el('p.errore', { role: 'alert' });
  const { menu, nodo } = rigaScelta('scelta-cartella', 'Cartella', [['', 'Scegli'], ...chiavi.map(k => [k, nome(k)]), ['+', 'Nuova cartella']], chiavi.includes(attuale) ? attuale : '', valore => {
    nuova.hidden = valore !== '+';
    errore.textContent = '';
    if (!nuova.hidden) nuova.focus();
    if (alCambio) alCambio(valore);
  });
  return {
    nodo: sotto => el('div.scelta-cartella', {}, el('div.gruppo', {}, nodo, sotto), nuova, errore),   // "sotto" è un'altra riga dello stesso gruppo
    metti: chiave => { menu.value = chiave; nuova.hidden = true; errore.textContent = ''; },
    anno: nuovo => { anno = nuovo; for (const o of menu.options) if (o.value && o.value !== '+') o.textContent = nome(o.value); },
    leggi: () => {
      const scritto = nuova.value.trim();
      if (menu.value && menu.value !== '+') return menu.value;
      errore.textContent = menu.value ? 'Manca il nome della cartella.' : 'Scegli una cartella.';
      if (!menu.value || !scritto) { (menu.value ? nuova : menu).focus(); return null; }
      errore.textContent = '';
      return cartellaConNome(scritto) || metti('cartelle', { nome: scritto }).id;
    }
  };
}

// ---------- foglio di un documento: nuovo, o da cambiare ----------

// nuovoDocumento({ voce, data, titolo, cartella }): ciò che si sa già è pronto, il resto si sceglie
function nuovoDocumento({ voce, data, titolo, cartella } = {}) {
  const c = voce && consiglioDi(voce);
  foglioDocumento({ titolo: titolo || (c ? c.nome_breve : ''), tipo: c && c.area === 'vaccini' ? 'vaccino' : 'referto', data: data || giorno(), cartella: cartella || (c && c.area), voce: c ? voce : null }, true);
}

function foglioDocumento(documento, nuovo, fuoco) {
  let allegato = null, tipo = documento.tipo in TIPI ? documento.tipo : 'altro', proposto = { testo: nuovo ? documento.titolo : null, daFile: false };
  const titolo = el('input.casella', { id: 'doc-titolo', maxlength: 80, autocomplete: 'off', placeholder: 'Per esempio: Mammografia', value: documento.titolo });
  const data = el('input.casella.mono', { id: 'doc-data', type: 'date', value: documento.data, onchange: () => { if (dataValida(data.value)) cartella.anno(data.value.slice(0, 4)); } });
  const nota = el('textarea.casella', { id: 'doc-nota', maxlength: 1000, rows: 3 });
  nota.value = documento.nota || '';
  // ciò che si è scritto a mano non si tocca, e il nome di un file non prende il posto di quello di un consiglio
  const proponi = (nome, daFile) => {
    if (titolo.value.trim() && (titolo.value !== proposto.testo || (daFile && !proposto.daFile))) return;
    proposto = { testo: nome.slice(0, 80), daFile };
    titolo.value = proposto.testo;
  };

  const errore = el('p.errore', { id: 'errore-documento', role: 'alert' }), scelto = el('p.mono.scelto', { role: 'status', hidden: true });
  const prendi = async come => {
    const preso = await scegliAllegato(come);
    if (!preso) return;
    allegato = preso;
    errore.textContent = '';
    scelto.hidden = false;
    scelto.textContent = `${come === 'foto' ? 'Foto pronta' : preso.nome} - ${inMega(preso.blob.size)}`;
    for (const b of fonti.children) b.setAttribute('aria-pressed', String(b.id === 'prendi-' + come));
    if (come === 'file') proponi(preso.nome.replace(/\.[^.]*$/, '').replace(/_+/g, ' ').trim(), true);   // una foto appena fatta ha un nome che non dice nulla
  };
  const fonti = el('div.fonti', {}, [['foto', 'Foto', 'foto'], ['file', 'File', 'referto']].map(([come, testo, disegno]) =>
    el('button.btn', { type: 'button', id: 'prendi-' + come, 'aria-pressed': 'false', onclick: () => prendi(come) }, icona(disegno), testo)));

  const tipi = segmenti('tipo', 'Tipo', Object.entries(TIPI), tipo, scelta => { tipo = scelta; for (const b of tipi.children) b.setAttribute('aria-pressed', String(b.id === 'tipo-' + tipo)); });
  const cartella = sceltaCartella(documento.cartella, { anno: documento.data.slice(0, 4) });
  const adatti = tuttiIConsigli().filter(c => c.id === documento.voce || !D.profilo || valePer(c, D.profilo)).sort((a, b) => a.nome_breve.localeCompare(b.nome_breve, 'it'));
  const consiglio = rigaScelta('scelta-consiglio', 'Consiglio', [['', 'Nessuno'], ...adatti.map(c => [c.id, c.nome_breve])], documento.voce || '', id => {
    const c = consiglioDi(id);
    if (!c) return;
    cartella.metti(c.area);
    if (nuovo) proponi(c.nome_breve, false);
  });

  const manda = el('button.btn.principale.largo', { type: 'submit', testo: 'Salva' });
  const f = foglio(nuovo ? 'Nuovo documento' : 'Modifica documento', nuovo && fonti, nuovo && scelto,
    el('form.modulo', { novalidate: true, onsubmit: async e => {
      e.preventDefault();
      const manca = nuovo && !allegato ? ['Scegli una foto o un file.', fonti.firstChild] : !titolo.value.trim() ? ['Manca il titolo.', titolo] : !dataValida(data.value) ? ['Manca la data.', data] : null;
      errore.textContent = manca ? manca[0] : '';
      if (manca) { manca[1].focus(); return; }
      const dove = cartella.leggi();
      if (!dove) return;
      const campi = { ...documento, titolo: titolo.value.trim(), tipo, data: data.value, cartella: dove, voce: consiglio.menu.value || null, nota: nota.value.trim() };
      manda.disabled = true;   // un secondo tocco non salva due volte
      const salvato = nuovo ? await salvaDocumento(campi, allegato.blob) : metti('documenti', campi) && salva();
      manda.disabled = false;
      if (nuovo && !salvato) return;   // il foglio resta aperto con tutto ciò che si è scritto
      f.close();
      disegna();
      if (nuovo) dopoIlDocumento(salvato); else if (salvato) avviso('Salvato');
    } },
      el('div', {}, el('label.etichetta', { for: 'doc-titolo', testo: 'Titolo' }), titolo),
      el('div', {}, el('label.etichetta', { for: 'doc-data', testo: 'Data' }), data),
      el('div', {}, el('span.etichetta', { testo: 'Tipo' }), tipi),
      cartella.nodo(consiglio.nodo),
      !nuovo && el('div', {}, el('label.etichetta', { for: 'doc-nota', testo: 'Nota' }), nota),
      errore, manda));
  const primo = fuoco && f.querySelector('#' + fuoco);
  if (primo) primo.focus();
}

// Un documento con un consiglio di solito dice che il controllo è stato fatto: si propone di segnarlo, senza farlo da soli.
function dopoIlDocumento({ voce, data }) {
  if (!voce || !siSegna(consiglioDi(voce)) || data > giorno() || D.fatti.some(f => f.voce === voce && f.data === data)) { avviso('Documento salvato'); return; }
  avviso('Documento salvato', { azione: { testo: 'Segna fatto', fai: () => {
    metti('fatti', { voce, data, nota: '' });
    const riuscito = salva();
    disegna();
    if (riuscito) avviso('Segnato: ' + consiglioDi(voce).nome_breve);
  } } });
}

// ---------- un documento ----------

// Il file del documento a schermo e il suo indirizzo, valido finché si resta qui: poi si libera, perché tiene occupata la memoria.
let fileAperto = null;   // { id, blob, indirizzo }
function chiudiAperto() { if (fileAperto) URL.revokeObjectURL(fileAperto.indirizzo); fileAperto = null; }
addEventListener('hashchange', chiudiAperto);

function vistaDocumento(id) {
  const d = D.documenti.find(d => d.id === id), consiglio = consiglioDi(d.voce);
  const anteprima = el('div.anteprima'), nome = el('p.mono.nome-file');
  const mostra = () => {
    const { blob, indirizzo } = fileAperto;
    nome.textContent = `${nomeFile({ ...d, file: { tipo: blob.type } })} - ${inMega(blob.size)}`;
    if (blob.type !== 'application/pdf') { anteprima.replaceChildren(el('a', { id: 'apri', href: indirizzo, target: '_blank', 'aria-label': 'Apri la foto intera' }, el('img', { src: indirizzo, alt: '' }))); return; }
    // dentro la pagina un PDF su Android non si vede: si apre a parte, o si scarica dove il browser non lo sa mostrare
    anteprima.replaceChildren(icona('referto'), navigator.pdfViewerEnabled ? el('a.btn', { id: 'apri', href: indirizzo, target: '_blank', testo: 'Apri' })
      : el('button.btn', { type: 'button', id: 'apri', testo: 'Apri', onclick: () => scaricaTutti([comeFile(d, blob)]) }));
  };
  const cerca = async () => {
    const blob = await prendiFile(id);
    if (!anteprima.isConnected) return;   // intanto si è cambiata schermata
    if (blob) { chiudiAperto(); fileAperto = { id, blob, indirizzo: URL.createObjectURL(blob) }; mostra(); return; }
    const rimetti = async come => { const preso = await scegliAllegato(come); if (preso && await salvaDocumento(d, preso.blob)) { disegna(); avviso('File aggiunto'); } };
    anteprima.replaceChildren(el('p', { testo: 'Il file non è su questo dispositivo. Se hai la foto o il PDF, puoi aggiungerlo di nuovo.' }),
      el('div.fonti', {}, el('button.btn', { type: 'button', id: 'rimetti-foto', onclick: () => rimetti('foto') }, icona('foto'), 'Foto'), el('button.btn', { type: 'button', id: 'rimetti-file', onclick: () => rimetti('file') }, icona('referto'), 'File')));
  };
  if (fileAperto && fileAperto.id === id && d.file && fileAperto.blob.size === d.file.peso) mostra(); else cerca();

  const dato = (etichetta, valore, fuoco, mono) => el('button.dato', { type: 'button', 'data-campo': fuoco, onclick: () => foglioDocumento(d, false, fuoco) }, el('span', { testo: etichetta }), el('span' + (mono ? '.mono' : '.valore'), { testo: valore }), icona('avanti'));
  return [
    anteprima, nome,
    el('div.gruppo', {}, dato('Titolo', d.titolo, 'doc-titolo'), dato('Data', dataBreve(d.data), 'doc-data', true), dato('Tipo', TIPI[d.tipo] || 'Altro', 'tipo-' + d.tipo),
      dato('Cartella', `${nomeCartella(d.cartella, D.cartelle)} / ${d.data.slice(0, 4)}`, 'scelta-cartella'), dato('Consiglio', consiglio ? consiglio.nome_breve : 'nessuno', 'scelta-consiglio'), dato('Nota', d.nota || 'nessuna', 'doc-nota')),
    el('div.azioni.tre', {},
      el('button.btn', { type: 'button', id: 'condividi', onclick: () => (fileAperto ? condividi([comeFile(d, fileAperto.blob)]) : avviso('Il file non è qui')) }, icona('condividi'), 'Condividi'),
      el('button.btn', { type: 'button', id: 'sposta', onclick: () => spostaDocumento(d) }, icona('sposta'), 'Sposta'),
      el('button.btn', { type: 'button', id: 'elimina', onclick: () => eliminaDocumento(d) }, icona('cestino'), 'Elimina'))
  ];
}

function spostaDocumento(d) {
  const scelta = sceltaCartella('', { anno: d.data.slice(0, 4), senza: d.cartella });
  const f = foglio('Sposta', scelta.nodo(), el('button.btn.principale.largo', { type: 'button', testo: 'Sposta', onclick: () => {
    const dove = scelta.leggi();
    if (!dove) return;
    metti('documenti', { ...d, cartella: dove });
    const riuscito = salva();
    f.close();
    disegna();
    avviso(riuscito ? 'Documento spostato' : 'Spostato, non salvato', { azione: { testo: 'Annulla', fai: () => {
      const ora = D.documenti.find(x => x.id === d.id);
      if (ora) { metti('documenti', { ...ora, cartella: d.cartella }); salva(); disegna(); }
    } } });
  } }));
}

// Il file resta al suo posto ancora un giorno (35-file.js), così "Annulla" riporta tutto.
function eliminaDocumento(d) {
  togli('documenti', d.id);
  const riuscito = salva();
  vaiIndietro(versoCartella(d.cartella));
  avviso(riuscito ? 'Documento eliminato' : 'Eliminato, non salvato', { azione: { testo: 'Annulla', fai: () => { metti('documenti', d); salva(); disegna(); } } });
}
