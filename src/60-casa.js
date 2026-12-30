// CASA: due viste degli stessi dati, con l'interruttore in alto. "Quadro" conta i consigli per stato, "Rotta" li mette in fila nel tempo.

function vistaCasa() {
  return [segmenti('casa', 'Vista', [['quadro', 'Quadro'], ['rotta', 'Rotta']], D.imp.casa, v => imposta('casa', v)),
    ...(D.imp.casa === 'rotta' ? casaRotta() : casaQuadro())];
}

// ---------- quadro ----------
const RIQUADRI_VUOTI = { riprendere: 'nulla da riprendere', presto: 'nulla in arrivo', regola: 'ancora niente', segnare: 'tutto segnato' };

function casaQuadro() {
  const quadro = quadroDi(D.profilo, D.fatti), prossima = rottaDi(D.profilo, D.fatti).davanti[0];
  const acceso = ['riprendere', 'presto', 'segnare'].find(s => quadro[s].length);   // un riquadro solo ha il colore: il primo che propone qualcosa
  const documenti = [...D.documenti].sort((a, b) => b.data.localeCompare(a.data)), ultimo = documenti[0];
  return [
    !D.fatti.length && partiDaQui(),
    el('div.griglia', {}, Object.keys(quadro).map(s => riquadroStato(s, quadro[s], s === acceso))),
    prossima && rigaConAzioni({ prima: tessera(prossima.consiglio.area, 'grande'), sopra: 'La prossima tappa', nome: prossima.consiglio.nome_breve,
      sotto: meseBreve(prossima.data) + ' - ' + ritmoDi(prossima.consiglio, D.profilo), href: '#scheda/' + prossima.consiglio.id },
      el('button.btn', { type: 'button', id: 'segna-prossima', testo: 'Segna fatto', onclick: () => segnaFatto(prossima.consiglio.id) })),
    rigaReferto(),
    promemoriaCopia(),
    el('div.gruppo', {}, voce({ prima: icona('cartella'), nome: 'Documenti', sotto: ultimo ? `Ultimo: ${ultimo.titolo}, ${dataBreve(ultimo.data)}` : 'Aggiungi il primo con il +',
      dopo: el('span.mono', { testo: String(documenti.length) }), href: '#documenti', freccia: true, parole: true })),
    D.fatti.length > 0 && rigaAutoascolto()
  ];
}

// un riquadro: lo stato, quanti sono, i primi nomi. Toccandolo si apre l'elenco; se è vuoto non si tocca.
function riquadroStato(stato, voci, acceso) {
  const nomi = voci.map(v => v.consiglio.nome_breve);
  const sotto = !nomi.length ? RIQUADRI_VUOTI[stato] : nomi.length < 4 ? nomi.join(', ') : `${nomi[0]}, ${nomi[1]} e altri ${nomi.length - 2}`;
  const segno = segnoStato(stato);
  segno.lastChild.data = maiuscola(STATI[stato]);
  return el((nomi.length ? 'button' : 'div') + '.quadrato' + (acceso ? '.acceso' : ''), { type: nomi.length ? 'button' : null, id: 'quadro-' + stato,
    onclick: nomi.length ? () => foglioConsigli(maiuscola(STATI[stato]), voci.map(v => rigaConsiglio({ ...v, stato: null })),
      el('a.btn', { href: '#consigli', testo: 'Vedi tutti i consigli' })) : null },
    segno, el('span.cifra', { testo: nomi.length ? String(nomi.length) : '-' }), el('span.sotto', { testo: sotto }));
}

// prima apertura: niente è ancora segnato
function partiDaQui() {
  return el('div.scheda.parti', {}, el('p.occhiello', { testo: 'Parti da qui' }), el('h2', { testo: 'Segna quello che hai già fatto' }),
    el('p.tenue', { testo: 'Con calma: il quadro si riempie da solo.' }),
    el('a.btn.principale', { href: '#consigli', testo: `Vedi i consigli (${daSegnarePer(D.profilo).length})` }));
}

// rigaConAzioni({ prima, sopra, nome, sotto, href | fai }, pulsanti...): a sinistra di che si tratta (si tocca per saperne di più), a destra che cosa si può fare
function rigaConAzioni({ prima, sopra, nome, sotto, href, fai }, ...pulsanti) {
  return el('div.scheda.con-azioni', {},
    el(href ? 'a.chi' : 'button.chi', { href, type: href ? null : 'button', onclick: fai || null }, prima,
      el('span.testi', {}, sopra && el('span.occhiello', { testo: sopra }), el('span.nome', { testo: nome }), sotto)),
    el('div.azioni', {}, pulsanti));
}

// "Hai il referto?": uno alla volta, il più recente. "No, grazie" vale per quella volta soltanto.
function rigaReferto() {
  const fatto = refertiAttesi(D.fatti, D.documenti).sort((a, b) => b.data.localeCompare(a.data))[0];
  if (!fatto) return null;
  const c = consiglioDi(fatto.voce);
  return rigaConAzioni({ prima: tessera(c.area), nome: `${c.nome_breve}: hai il ${nomeReferto(c)}?`, sotto: el('span.mono', { testo: dataBreve(fatto.data) }), href: '#scheda/' + c.id },
    el('button.btn', { type: 'button', id: 'referto-no', testo: 'No, grazie', onclick: () => {
      metti('fatti', { ...fatto, senzaReferto: true });
      conAnnulla('Va bene così', () => metti('fatti', fatto));
    } }),
    el('button.btn', { type: 'button', id: 'referto-si', testo: 'Aggiungi', onclick: () => nuovoDocumento({ voce: c.id, data: fatto.data, titolo: c.nome_breve, cartella: c.area }) }));
}

// l'autoascolto del mese: "Fatto" segna insieme i gesti che mancano
function rigaAutoascolto() {
  const gesti = consigliPer(D.profilo, 'autoascolto').map(c => puntoDi(c)), mancano = gesti.filter(g => g.stato !== 'fatto');
  if (!gesti.length) return null;
  const parti = gesti.map(g => g.consiglio.nome_breve.replace(/^Auto\S+ (del |della |dei )?/, '')).join(', ');   // "Autopalpazione del seno" -> "seno"
  return rigaConAzioni({ prima: tessera('autoascolto'), nome: 'Autoascolto di ' + MESI[new Date().getMonth()], sotto: el('span.sotto', { testo: maiuscola(parti) }),
    fai: () => foglioConsigli('Autoascolto', gesti.map(rigaConsiglio)) },
    !mancano.length ? segnoStato('fatto') : el('button.btn', { type: 'button', id: 'autoascolto-fatto', testo: 'Fatto', onclick: () => {
      const nuovi = mancano.map(g => metti('fatti', { voce: g.consiglio.id, data: giorno(), nota: '' }));
      conAnnulla('Autoascolto segnato', () => nuovi.forEach(f => togli('fatti', f.id)));
    } }));
}

// ---------- rotta: alle spalle, oggi, davanti a te ----------
function casaRotta() {
  const { spalle, davanti } = rottaDi(D.profilo, D.fatti), oggi = giorno();
  if (!spalle.length) return [partiDaQui()];
  const tappa = (t, vuota) => el('a.tappa', { href: '#scheda/' + t.consiglio.id }, tessera(t.consiglio.area, vuota ? 'piccola.vuota' : 'piccola'),
    el('span.mono', { testo: meseBreve(t.data) }), el('span.nome-e-stato', {}, el('span.nome', { testo: t.consiglio.nome_breve }), t.stato && t.stato !== 'regola' && segnoStato(t.stato)));
  // delle passate si vedono le ultime quattro e quelle da riprendere, delle prossime le prime cinque
  const [passate, altrePassate] = elencoCorto('spalle', 'Altre', spalle.map(t => tappa(t, t.stato)), i => spalle[i].stato || i >= spalle.length - 4);
  const [prossime, altreProssime] = elencoCorto('davanti', 'Altre', davanti.map(t => tappa(t, true)), i => i < 5);
  return [el('div.rotta', {},
    el('h2.occhiello', { testo: 'Alle spalle' }), altrePassate, passate,
    el('p.oggi', {}, el('span.mono', { testo: `Oggi - ${+oggi.slice(8)} ${meseBreve(oggi)}` })),
    davanti.length > 0 && el('h2.occhiello', { testo: 'Davanti a te' }), prossime, altreProssime)];
}
