// CONSIGLI: l'elenco per gruppo e per area, la scheda di ognuno, "Segna fatto", le situazioni e ciò che non serve.
// I testi arrivano tutti dal database (24-consigli.js): qui si decide solo dove metterli.

const UNO_DEL_GRUPPO = { ritmi: 'ritmo', tappe: 'tappa dell\'età', autoascolto: 'una volta al mese', situazioni: 'situazione', valutazione: 'in valutazione' };
// le sezioni della scheda, nell'ordine in cui compaiono: si mostrano solo quelle che hanno un testo
const PARTI_SCHEDA = [['riguarda_se', 'Ti riguarda?'], ['target_condizione', 'A chi è rivolto'], ['fase', 'A che punto siamo'], ['serve_a', 'A cosa serve'], ['previene', 'Che cosa previene'],
  ['svolgimento', 'Come si svolge'], ['preparazione', 'Come prepararsi'], ['durata', 'Quanto dura'], ['specialista', 'A chi rivolgersi'], ['focus', 'Da sapere'], ['nota_regionale', 'Da Regione a Regione']];
sezioniAperte.add('gruppo-ritmi');

// ---------- pezzi comuni a casa e consigli ----------
const maiuscola = t => t[0].toUpperCase() + t.slice(1);
// un rimando del database, come "vedi C03", si legge con il nome del consiglio
const leggibile = t => maiuscola(t.replace(/\b[ABCS]\d\d\b/g, id => (consiglioDi(id) || { nome_breve: id }).nome_breve));
const nomeReferto = c => (c.categoria === 'vaccino' ? 'certificato' : 'referto');
const testiDi = c => ({ ...c, ...c.descrizione_lunga, fase: c.fase_attuale || c.fase_attuale_italia });

// puntoDi(consiglio) -> { consiglio, stato, ultima, prossima }. Stato e prossima solo per ciò che vale per il profilo ed è offerto oggi:
// situazioni e voci in valutazione tengono la data segnata, ma nessuno stato.
function puntoDi(c, fatti = D.fatti) {
  const s = situazioneDi(c, D.profilo, fatti);
  return c.asse && gruppoDi(c) !== 'valutazione' && valePer(c, D.profilo) ? { consiglio: c, ...s } : { consiglio: c, stato: null, ultima: s.ultima, prossima: null };
}
const inOrdine = consigli => consigli.map(c => puntoDi(c)).sort((a, b) => (a.prossima || '9').localeCompare(b.prossima || '9'));

function rigaConsiglio({ consiglio: c, stato, prossima }) {
  return el('a.voce', { href: '#scheda/' + c.id }, tessera(c.area), el('span.nome-e-stato', {},
    el('span.testi', {}, el('span.nome', { testo: c.nome_breve }), el('span.sotto', { testo: (prossima ? meseBreve(prossima) + ' - ' : '') + c.ritmo_breve })), stato && segnoStato(stato)));
}

// foglio con un elenco di consigli. Un collegamento prende il posto del foglio nella cronologia: Indietro torna alla schermata, non a un passo vuoto.
function foglioConsigli(titolo, righe, ...altro) {
  const f = foglio(titolo, el('div.gruppo', {}, righe), ...altro);
  f.addEventListener('click', e => {
    const legame = e.target.closest('a[href^="#"]');
    if (!legame) return;
    e.preventDefault();
    location.replace(legame.getAttribute('href'));
    f.close();
  });
}

// elencoCorto('davanti', 'Altre', righe, i => i < 5) -> [righe da mostrare, pulsante "Altre N" oppure null]. Un elenco aperto resta aperto finché l'app è aperta.
const elenchiAperti = new Set();
function elencoCorto(nome, parola, righe, inVista) {
  const prime = righe.filter((r, i) => inVista(i)), aperto = elenchiAperti.has(nome);
  if (righe.length - prime.length < 2) return [righe, null];   // per una riga sola il pulsante occuperebbe lo stesso posto
  return [aperto ? righe : prime, el('button.btn.piatto.altre-righe', { type: 'button', id: 'altri-' + nome, testo: aperto ? 'Mostra meno' : `${parola} ${righe.length - prime.length}`,
    onclick: () => { aperto ? elenchiAperti.delete(nome) : elenchiAperti.add(nome); disegna(); } })];
}

// piega('id', titolo, riassunto, contenuto...): una sezione chiudibile come riga di un gruppo, con testi da leggere dentro
function piega(id, titolo, riassunto, ...contenuto) {
  const s = sezione(id, titolo, riassunto, ...contenuto);
  s.classList.remove('scheda');
  s.lastChild.className = 'piega';
  return s;
}
const paragrafo = (titolo, testo) => testo && el('div', {}, el('h3.occhiello', { testo: titolo }), el('p', { testo: leggibile(testo) }));
const fonteDi = v => el('div.fonte', {}, el('h3.occhiello', { testo: 'Fonte' }), collegamento(v.fonte, v.url_fonte), el('p.tenue', { testo: `Ultimo controllo: ${dataBreve(v.data_revisione)}` }));

// conAnnulla('Data eliminata', () => ...): chiude una modifica. Salva, ridisegna e offre "Annulla"; se non si è salvato parla la striscia.
function conAnnulla(testo, annulla) {
  const riuscito = salva();
  disegna();
  if (riuscito) avviso(testo, { azione: { testo: 'Annulla', fai: () => { annulla(); salva(); disegna(); } } });
}

// ---------- elenco ----------
function vistaConsigli() {
  const { profilo } = D, situazioni = consigliPer(profilo, 'situazioni').length, quanti = t => el('span.tenue', { testo: String(t) });
  const gruppo = g => {
    const righe = inOrdine(consigliPer(profilo, g)).map(rigaConsiglio), [viste, altre] = elencoCorto(g, 'Altri', righe, i => i < 4);
    if (!righe.length) return null;
    const s = piega('gruppo-' + g, GRUPPI[g], String(righe.length), ...viste, altre);
    s.lastChild.className = 'elenco';
    return s;
  };
  const riguarda = voce({ nome: GRUPPI.situazioni, dopo: quanti(conta(situazioni, 'situazione', 'situazioni')), href: '#situazioni', freccia: true });
  const nonServe = voce({ nome: 'Cosa non serve di routine', dopo: quanti(DATABASE.non_raccomandati_di_routine.voci.length), href: '#non-serve', freccia: true });
  return [
    el('div.testa', {}, el('h2', { testo: 'Consigli' }), el('span.conta', { testo: daSegnarePer(profilo).length + (profilo.perAltri ? ' in tutto' : ' per te') }), el('span.cresce'), info('consigli')),
    segmenti('consigli', 'Ordine dei consigli', [['gruppo', 'Per gruppo'], ['area', 'Per area']], D.imp.consigli, v => imposta('consigli', v)),
    ...(D.imp.consigli === 'area' ? [el('div.griglia', {}, Object.keys(AREE).map(riquadroArea)), el('div.gruppo', {}, riguarda, nonServe)]
      : [el('div.gruppo', {}, gruppo('ritmi'), gruppo('tappe'), gruppo('autoascolto'), riguarda, gruppo('valutazione'), nonServe)])
  ];
}

// un'area: icona, quanti consigli, lo stato che viene prima. Toccandola si apre l'elenco.
function riquadroArea(area) {
  const voci = inOrdine(consigliPer(D.profilo).filter(c => c.asse && c.area === area));
  if (!voci.length) return null;
  const stato = ['riprendere', 'presto', 'segnare', 'regola'].find(s => voci.some(v => v.stato === s));
  return el('button.area', { type: 'button', id: 'area-' + area, onclick: () => foglioConsigli(AREE[area], voci.map(rigaConsiglio)) },
    el('span.capo', {}, tessera(area), el('span.mono', { testo: String(voci.length) })), el('span.nome', { testo: AREE[area] }),
    stato ? segnoStato(stato) : el('span.stato', { testo: voci[0].consiglio.ritmo_breve }));
}

// ---------- scheda ----------
function vistaScheda(id) {
  if (!D.profilo) return vistaProfilo();
  const c = consiglioDi(id), gruppo = gruppoDi(c), testi = testiDi(c), { stato, ultima, prossima } = puntoDi(c);
  const perData = (a, b) => b.data.localeCompare(a.data), fatti = D.fatti.filter(f => f.voce === id).sort(perData), documenti = D.documenti.filter(d => d.voce === id).sort(perData);
  // Non si segna ciò che oggi non è offerto, né le situazioni che non sono un esame: segnarle direbbe qualcosa sulla salute di chi legge.
  const siSegna = gruppo === 'situazioni' ? ['screening', 'controllo'].includes(c.categoria) : gruppo !== 'valutazione';
  const eta = c.eta_min && c.eta_max ? `da ${c.eta_min} a ${c.eta_max} anni` : c.eta_min ? `da ${c.eta_min} anni` : c.eta_max ? `fino a ${c.eta_max} anni` : '';
  const data = (titolo, testo, viva) => el('div', {}, el('p.occhiello', { testo: titolo }), el('p.data-grande' + (viva ? '.viva' : ''), { testo }));
  return [
    el('div.testa.scheda-testa', {}, tessera(c.area, 'grande'), el('div.cresce', {}, el('p.tenue', { testo: AREE[c.area] + ' - ' + UNO_DEL_GRUPPO[gruppo] }), stato && segnoStato(stato)), info('ritmo')),
    el('div.scheda.date', {},
      (siSegna || ultima) && el('div.due', {}, data('Ultima volta', ultima ? dataBreve(ultima) : 'non segnata'),
        prossima && data(stato === 'riprendere' ? 'Da riprendere da' : 'Prossima', meseLungo(prossima), stato !== 'regola')),
      el('p.mono', { testo: [c.periodicita_consigliata, eta].filter(Boolean).join(' - ') })),
    el('p.testo-lungo', { testo: leggibile(c.descrizione_breve) }),
    el('div.azioni.pari', {},
      siSegna && el('button.btn.principale', { type: 'button', id: 'segna', testo: 'Segna fatto', onclick: () => segnaFatto(id) }),
      c.asse !== 'C' && el('button.btn', { type: 'button', id: 'aggiungi-referto', testo: 'Aggiungi ' + nomeReferto(c), onclick: () => nuovoDocumento({ voce: id, titolo: c.nome_breve, cartella: c.area }) })),
    documenti.length + fatti.length > 0 && el('div.gruppo', {},
      documenti.length > 0 && piega(id + '-documenti', 'Documenti collegati', String(documenti.length),
        ...documenti.map(d => voce({ nome: d.titolo, sotto: dataBreve(d.data) + ' - ' + TIPI[d.tipo], href: '#documento/' + d.id, freccia: true }))),
      fatti.length > 0 && piega(id + '-date', 'Date segnate', String(fatti.length), el('ul.date-segnate', {}, fatti.map(rigaData))),
      fatti.length > 0 && notaDi(fatti[0])),
    el('div.gruppo', {}, PARTI_SCHEDA.filter(([chiave]) => testi[chiave]).map(([chiave, titolo]) => piega(id + '-' + chiave, titolo, '', el('p', { testo: leggibile(testi[chiave]) })))),
    fonteDi(c),
    el('p.tenue', { testo: '{{NOME}} non è un medico: per i tuoi tempi senti il tuo.' })
  ];
}

function rigaData(f, i) {
  return el('li', {}, el('span.testi', {}, el('span.mono', { testo: dataBreve(f.data) }), i > 0 && f.nota && el('span', { testo: f.nota })),   // la nota dell'ultima volta ha la sua sezione
    el('button.bi', { type: 'button', 'aria-label': 'Elimina la data ' + dataBreve(f.data), onclick: () => { const tolta = togli('fatti', f.id); conAnnulla('Data eliminata', () => metti('fatti', tolta)); } }, icona('cestino')));
}

// La nota sta con l'ultima data segnata e si salva mentre si scrive: niente da confermare, niente da perdere.
function notaDi(fatto) {
  const riassunto = t => (t.trim() ? 'scritta' : 'nessuna');
  const casella = el('textarea.casella', { 'aria-label': 'Nota del ' + dataBreve(fatto.data), placeholder: 'Facoltativa', oninput: () => {
    fatto = metti('fatti', { ...fatto, nota: casella.value });
    salva();
    s.querySelector('.sezione-riassunto').textContent = riassunto(casella.value);
  } });
  casella.value = fatto.nota || '';
  const s = piega(fatto.voce + '-nota', 'Nota', riassunto(casella.value), casella);
  return s;
}

// ---------- segna fatto ----------
function segnaFatto(id) {
  const c = consiglioDi(id), oggi = giorno(), nascita = D.profilo.anno + '-01-01';
  let allegato = null;
  const quando = el('input.casella', { type: 'date', id: 'segna-quando', 'aria-label': 'Quando', value: oggi, min: nascita, max: oggi, oninput: () => aggiorna() });
  const nota = el('input.casella', { id: 'segna-nota', 'aria-label': 'Nota', placeholder: 'Facoltativa', autocomplete: 'off' });
  const errore = el('p.errore', { role: 'alert' }), prossima = el('output.mono'), quandoProssima = el('p.prossima', {}, el('span.tenue', { testo: 'Prossima' }), prossima);
  const allegati = el('div.azioni.pari'), segna = el('button.btn.principale.largo', { id: 'segna-conferma', testo: 'Segna' });
  // aggiorna() -> true se la data va bene; intanto riscrive la prossima
  const aggiorna = () => {
    const bene = dataValida(quando.value) && quando.value >= nascita && quando.value <= oggi, s = bene && puntoDi(c, [...D.fatti, { voce: id, data: quando.value }]);
    quandoProssima.hidden = !(s && s.prossima);
    prossima.textContent = s && s.prossima ? meseLungo(s.prossima) : '';
    errore.textContent = '';
    return bene;
  };
  const mostraAllegato = () => allegati.replaceChildren(...(allegato
    ? [el('button.btn', { type: 'button', id: 'togli-allegato', 'aria-label': 'Togli ' + allegato.nome, onclick: () => { allegato = null; mostraAllegato(); } }, el('span.nome-allegato', { testo: allegato.nome }), icona('chiudi'))]
    : [['foto', 'Foto', 'foto'], ['file', 'File', 'referto']].map(([tipo, testo, disegno]) =>
      el('button.btn', { type: 'button', id: 'allega-' + tipo, onclick: async () => { allegato = await scegliAllegato(tipo); if (allegato) mostraAllegato(); } }, icona(disegno), testo))));
  const conferma = async e => {
    e.preventDefault();
    if (!aggiorna()) { errore.textContent = 'Scegli un giorno fino a oggi.'; quando.focus(); return; }
    const data = quando.value;
    let documento = null;
    if (allegato) {   // prima il documento: se non si salva il foglio resta aperto, con tutto ciò che si è scritto
      segna.disabled = true;
      documento = await salvaDocumento({ titolo: c.nome_breve, tipo: c.categoria === 'vaccino' ? 'vaccino' : 'referto', data, cartella: c.area, voce: id, nota: '' }, allegato.blob);
      segna.disabled = false;
      if (!documento) { errore.textContent = 'Il documento non si è salvato: riprova, oppure toglilo e segna solo la data.'; return; }
    }
    const fatto = metti('fatti', { voce: id, data, nota: nota.value.trim() });
    f.close();
    conAnnulla('Segnato: ' + c.nome_breve, () => { togli('fatti', fatto.id); if (documento) togli('documenti', documento.id); });
  };
  mostraAllegato();
  aggiorna();
  const f = foglio('Segna fatto', el('div.testa', {}, tessera(c.area), el('b', { testo: c.nome_breve })), el('form.segna', { novalidate: true, onsubmit: conferma },
    campo('Quando', null, quando), c.asse !== 'C' && campo(maiuscola(nomeReferto(c)), null, allegati), campo('Nota', null, nota), errore, quandoProssima, segna));
}

// ---------- situazioni e cosa non serve ----------
// Nessuna domanda: chi legge sa se lo riguardano. Con una chiave (#situazioni/S01) quella voce è già aperta.
function vistaSituazioni(aperta) {
  if (!D.profilo) return vistaProfilo();
  if (aperta) sezioniAperte.add('situazione-' + aperta);
  return [
    el('div.testa', {}, el('p.tenue.cresce', { testo: 'Sai tu se ti riguardano: apri e leggi con calma.' }), info('situazioni')),
    el('div.gruppo', {}, consigliPer(D.profilo, 'situazioni').map(c => {
      const s = piega('situazione-' + c.id, c.nome_breve, '', el('p', { testo: leggibile(c.descrizione_breve) }), paragrafo('Ti riguarda?', c.riguarda_se),
        paragrafo('A che punto siamo', c.fase_attuale), fonteDi(c), el('a.btn', { href: '#scheda/' + c.id, testo: 'Apri la scheda' }));
      s.firstChild.prepend(tessera(c.area));
      return s;
    }))
  ];
}

function vistaNonServe() {
  const elenco = DATABASE.non_raccomandati_di_routine;
  return [
    el('p', { testo: 'Senza sintomi e senza un motivo preciso, questi esami fatti di routine non sono consigliati.' }),
    el('div.gruppo', {}, elenco.voci.map((v, i) => piega('non-serve-' + i, v.nome, '', paragrafo('Perché', v.perche), paragrafo('Quando invece serve', v.eccezione)))),
    fonteDi(elenco)
  ];
}
