// PROFILO: tre domande, una per volta. Alla prima apertura occupano tutto lo schermo; da Impostazioni cambiano il profilo che c'è.
// Date e documenti non si toccano mai. Ogni passo sta nella cronologia, così anche il tasto Indietro del telefono torna alla domanda prima.

let risposte = null;   // ciò che si sta rispondendo: { perAltri, anno, sesso }. Resta passando da una domanda all'altra; si salva solo alla fine
const ETA_MASSIMA = 120;

function vistaProfilo() {
  const inizio = !D.profilo, stato = history.state || {}, n = stato.domanda || 1;
  risposte = risposte || stato.risposte || { perAltri: false, ...D.profilo };
  const errore = el('p.errore', { id: 'profilo-errore', role: 'alert' });
  const zitto = () => { errore.textContent = ''; };   // appena si cambia qualcosa l'avviso va via
  const [domanda, aiuto, corpo, controlla] = [domandaPersona, domandaAnno, domandaSesso][n - 1]();
  return [el('form.profilo' + (inizio ? '.inizio' : ''), { novalidate: true, onclick: zitto, oninput: zitto, onsubmit: e => {
    e.preventDefault();
    errore.textContent = controlla();
    if (errore.textContent) return;
    if (n === 3) { salvaProfilo(inizio); return; }
    history.pushState({ ...history.state, domanda: n + 1, risposte }, '');
    mostraDomanda();
  } },
    el('div.passo-testa', {}, inizio ? marchio(40) : el('span'),
      el('span.quadretti', {}, [1, 2, 3].map(i => el('i' + (i <= n ? '.pieno' : ''))), el('span.mono', { testo: n + ' di 3' }))),
    el('div.domanda', {}, el('h2', { tabindex: '-1', testo: domanda }), aiuto),
    corpo, errore,
    el('div.avanti', {}, n > 1 && el('button.btn', { type: 'button', id: 'domanda-prima', testo: 'Indietro', onclick: () => history.back() }),
      el('button.btn.principale', { id: 'avanti', testo: n < 3 ? 'Avanti' : inizio ? 'Accendi il {{NOME}}' : 'Salva' })),
    inizio && n === 1 && el('div.gia-dati', {}, DROPBOX && el('a.rimando', { href: '#sincronizzazione', testo: 'Ho già i dati su Dropbox' }), el('a.rimando', { href: '#copia', testo: 'Ho già una copia' })))];
}

// ogni domanda: testo, "i", controllo, e una verifica che dà le parole da mostrare quando manca qualcosa (vuote se va bene)
function domandaPersona() {
  return ['Per chi accendiamo la luce?', info('profilo'), scelteProfilo('perAltri', [[false, 'Per me', 'persona'], [true, 'Per un\'altra persona', 'persona']]), () => ''];
}
function domandaSesso() {
  return ['Sesso alla nascita', info('sesso'), scelteProfilo('sesso', [['F', 'Femminile'], ['M', 'Maschile'], ['E', 'Entrambi']]),
    () => (risposte.sesso ? '' : 'Scegli una delle tre: con "Entrambi" vedi i consigli di tutti e due.')];
}
function domandaAnno() {
  const questo = new Date().getFullYear();
  const casella = el('input.casella', { inputmode: 'numeric', maxlength: 4, autocomplete: 'off', placeholder: 'anno', 'aria-label': 'Anno di nascita', 'aria-describedby': 'profilo-errore',
    value: risposte.anno || null, oninput: () => { risposte.anno = +casella.value; } });
  const sposta = di => { risposte.anno = (risposte.anno || questo - 40) + di; casella.value = risposte.anno; };
  return ['Anno di nascita', info('anno'), el('div.anno', {},
    el('button.btn', { type: 'button', 'aria-label': 'Un anno prima', onclick: () => sposta(-1) }, icona('meno')), casella,
    el('button.btn', { type: 'button', 'aria-label': 'Un anno dopo', onclick: () => sposta(1) }, icona('piu'))), () => {
    const eta = questo - risposte.anno;
    return eta >= DATABASE.meta.eta_minima_app && eta <= ETA_MASSIMA ? ''
      : eta >= 0 && eta < DATABASE.meta.eta_minima_app ? `{{NOME}} è pensato dai ${DATABASE.meta.eta_minima_app} anni in su: i suoi consigli valgono per gli adulti.`
      : 'Scrivi l\'anno con quattro cifre, per esempio 1974.';
  }];
}
function scelteProfilo(campo, scelte) {
  return el('div.scelte', {}, scelte.map(([valore, testo, disegno]) => el('button.scelta', { type: 'button', id: `${campo}-${valore}`, 'aria-pressed': String(risposte[campo] === valore),
    onclick: () => { risposte[campo] = valore; disegna(); } }, disegno && icona(disegno), el('span', { testo }))));
}

function mostraDomanda() {
  disegna();
  scrollTo(0, 0);
  const domanda = document.querySelector('.domanda h2');
  if (domanda) domanda.focus();   // chi usa la voce o la tastiera riparte dalla domanda
}
addEventListener('popstate', () => { if (document.querySelector('.profilo')) mostraDomanda(); });
addEventListener('hashchange', () => { if (D && D.profilo) risposte = null; });   // uscire senza finire non cambia nulla

function salvaProfilo(inizio) {
  const { anno, sesso, perAltri } = risposte;
  D.profilo = { ...D.profilo, anno, sesso, perAltri, modificato: Date.now() };
  risposte = null;
  const riuscito = salva();
  if (!inizio && riuscito) avviso('Profilo salvato');
  // si restituiscono i passi delle domande, più quello che porta alla schermata di prima quando c'è
  if (inizio) history.go(-2); else if (passo > 0) history.go(-3); else location.replace('#');
}
