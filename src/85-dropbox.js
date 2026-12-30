// DROPBOX (scelte da 90 a 93): facoltativo, sul Dropbox di chi usa l'app. I file vanno in chiaro, nelle stesse cartelle di Documenti,
// più faro-dati.json con date e profilo. L'app vede solo la sua cartella. Senza la chiave in versione.json tutto questo non compare.
// L'accesso (il gettone) resta su questo dispositivo: non entra nei dati, nelle copie né su Dropbox.
const DROPBOX = '{{DROPBOX}}', CHIAVE_DROPBOX = '{{NOME}}-dropbox', FILE_DATI = '/{{NOME}}-dati.json';

let sincro = { stato: 'fermo' };   // fermo | lavora | problema (con "testo")
let accesso = null;                // { gettone, scade }: vive solo in memoria
const legame = () => { try { return JSON.parse(localStorage.getItem(CHIAVE_DROPBOX)); } catch (e) { return null; } };
const tieni = cambi => localStorage.setItem(CHIAVE_DROPBOX, JSON.stringify({ ...legame(), ...cambi }));
const collegato = () => !!(DROPBOX && legame() && legame().rinnovo);

// ---------- collegamento: si va sul sito di Dropbox e si torna qui ----------
const base64url = byte => btoa(String.fromCharCode(...new Uint8Array(byte))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const ritorno = () => location.origin + location.pathname;
async function collega() {
  const segreto = base64url(crypto.getRandomValues(new Uint8Array(48))), stato = nuovoId();
  const sfida = base64url(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(segreto)));
  try { tieni({ segreto, stato }); } catch (e) { avviso('Manca lo spazio per collegare Dropbox', { durata: 6 }); return; }
  location.href = 'https://www.dropbox.com/oauth2/authorize?' + new URLSearchParams({ client_id: DROPBOX, response_type: 'code', code_challenge: sfida,
    code_challenge_method: 'S256', token_access_type: 'offline', redirect_uri: ritorno(), state: stato });
}
// Al ritorno l'indirizzo porta un codice che vale una volta: si cambia con il gettone e si toglie subito dalla barra.
async function completaCollegamento() {
  const q = new URLSearchParams(location.search), attesa = legame();
  if (!DROPBOX || !q.has('state')) return;
  history.replaceState(history.state, '', location.pathname + '#sincronizzazione');
  rotta();
  if (!attesa || q.get('state') !== attesa.stato) return;
  tieni({ segreto: undefined, stato: undefined });
  if (!q.has('code')) { avviso('Collegamento annullato'); return; }
  try {
    const r = await chiediGettone({ grant_type: 'authorization_code', code: q.get('code'), code_verifier: attesa.segreto, redirect_uri: ritorno() });
    tieni({ rinnovo: r.refresh_token, auto: true, soloWifi: false, legami: {} });
    await sincronizza();
  } catch (e) { avviso('Il collegamento non è riuscito', { durata: 6 }); }
  mostraSincro();
}
async function chiediGettone(dati) {
  const r = await fetch('https://api.dropboxapi.com/oauth2/token', { method: 'POST', body: new URLSearchParams({ ...dati, client_id: DROPBOX }) });
  if (!r.ok) throw Object.assign(new Error('accesso'), { scaduto: r.status === 400 || r.status === 401 });
  const g = await r.json();
  accesso = { gettone: g.access_token, scade: Date.now() + (g.expires_in - 60) * 1000 };
  return g;
}
async function scollega() {
  const gettone = accesso && accesso.gettone;
  localStorage.removeItem(CHIAVE_DROPBOX);
  accesso = null;
  sincro = { stato: 'fermo' };
  disegna();
  avviso('Scollegato: i file restano qui e su Dropbox', { durata: 6 });
  if (gettone) fetch('https://api.dropboxapi.com/2/auth/token/revoke', { method: 'POST', headers: { Authorization: 'Bearer ' + gettone } }).catch(() => {});
}

// ---------- richieste ----------
// chiama('files/move_v2', { ... }) -> la risposta. Con "corpo" o "contenuto" si parla di file. Gli errori hanno .stato e .motivo.
async function chiama(cosa, dati, { corpo, contenuto } = {}, ancora = true) {
  if (!accesso || accesso.scade < Date.now()) await chiediGettone({ grant_type: 'refresh_token', refresh_token: legame().rinnovo });
  const testa = { Authorization: 'Bearer ' + accesso.gettone }, conFile = corpo !== undefined || contenuto;
  if (conFile) testa['Dropbox-API-Arg'] = JSON.stringify(dati).replace(/[\u007f-\uffff]/g, c => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'));
  if (corpo !== undefined) testa['Content-Type'] = 'application/octet-stream'; else if (!contenuto) testa['Content-Type'] = 'application/json';
  const r = await fetch(`https://${conFile ? 'content' : 'api'}.dropboxapi.com/2/${cosa}`, { method: 'POST', headers: testa, body: conFile ? corpo : JSON.stringify(dati) });
  if (r.ok) return contenuto ? { blob: await r.blob(), dati: JSON.parse(r.headers.get('dropbox-api-result')) } : r.json();
  const testo = await r.text();
  if (ancora && r.status === 401) { accesso = null; return chiama(cosa, dati, { corpo, contenuto }, false); }
  if (ancora && r.status === 429) { await new Promise(ok => setTimeout(ok, (Number(r.headers.get('retry-after')) || 5) * 1000)); return chiama(cosa, dati, { corpo, contenuto }, false); }
  throw Object.assign(new Error('dropbox'), { stato: r.status, motivo: testo, scaduto: r.status === 401 });
}
const mancante = e => { if (e.stato === 409 && /not_found/.test(e.motivo)) return null; throw e; };
const comeRemoto = m => ({ id: m.id, path: m.path_display, hash: m.content_hash, size: m.size, quando: m.client_modified });

async function elencoRemoto() {
  let r = await chiama('files/list_folder', { path: '/Documenti', recursive: true, limit: 2000 }).catch(mancante);
  const tutti = [];
  while (r) { tutti.push(...r.entries); r = r.has_more ? await chiama('files/list_folder/continue', { cursor: r.cursor }) : null; }
  return tutti.filter(m => m['.tag'] === 'file').map(comeRemoto);
}

// ---------- sincronizzazione ----------
// Prima i dati, poi i file: così un altro dispositivo che guarda a metà lavoro sa già a quale documento appartiene ogni file.
async function sincronizza() {
  if (!collegato() || sincro.stato === 'lavora') return;
  clearTimeout(attesaSincro);
  sincro = { stato: 'lavora' };
  mostraSincro();
  try {
    const fatto = () => giroDropbox();
    // due schede aperte: ne lavora una sola
    if (navigator.locks) await navigator.locks.request('{{NOME}}-dropbox', fatto); else await fatto();
    if (collegato()) tieni({ ultima: Date.now() });
    sincro = { stato: 'fermo' };
  } catch (e) {
    if (!collegato()) return;   // scollegato mentre lavorava
    sincro = { stato: 'problema', testo: e.testo || (e.scaduto ? 'Dropbox chiede di collegarsi di nuovo.' : /insufficient_space/.test(e.motivo) ? 'Lo spazio su Dropbox è finito.' : 'Dropbox non risponde. I documenti restano qui.'), scaduto: !!e.scaduto };
    if (!e.scaduto) sincronizzaPresto(300000);   // ci riprova da solo fra cinque minuti
  }
  mostraSincro();
}

async function giroDropbox(prove = 3) {
  const remoto = await chiama('files/download', { path: FILE_DATI }, { contenuto: true }).catch(mancante);
  let legami = legame().legami || {}, testoRemoto = null;
  if (remoto) {
    testoRemoto = await remoto.blob.text();
    let altri;
    try { altri = apriPacchetto(testoRemoto); } catch (e) { throw Object.assign(new Error('dati'), { testo: 'Il file dei dati su Dropbox non si legge: ' + e.message + '.' }); }
    legami = { ...JSON.parse(testoRemoto).legami, ...legami };   // valgono i miei: dicono quale versione del file c'è davvero qui
    if (novitaUnione(D, altri) || altri.eliminati.length) { D = unisciDati(D, altri); salvaSincro(); }
  }
  // scrive i dati solo se sono cambiati, e solo sopra la versione appena letta: se nel frattempo ne è arrivata un'altra si ricomincia
  let rev = remoto && remoto.dati.rev;
  const scriviDati = async () => {
    const p = { ...JSON.parse(pacchetto({ ...D, imp: {} })), legami };
    const nudo = t => { const { esportato, versione, ...x } = JSON.parse(t); return JSON.stringify(x); };
    const testo = JSON.stringify(p, null, 2);
    if (testoRemoto && nudo(testoRemoto) === nudo(testo)) return;
    rev = (await chiama('files/upload', { path: FILE_DATI, mode: rev ? { '.tag': 'update', update: rev } : 'add', mute: true, strict_conflict: true }, { corpo: testo })).rev;
    testoRemoto = testo;
  };
  try {
    await scriviDati();
    const locali = new Map();
    for (const d of D.documenti) { const b = await prendiFile(d.id); if (b) locali.set(d.id, b.size); }
    const piano = pianoSpecchio({ documenti: D.documenti, eliminati: D.eliminati, cartelle: D.cartelle, legami, remoti: await elencoRemoto(), locali });
    for (const a of piano) await eseguiDropbox(a, legami);
    tieni({ legami });
    await scriviDati();
  } catch (e) {
    if (e.stato === 409 && /conflict/.test(e.motivo) && prove > 1) { tieni({ legami }); return giroDropbox(prove - 1); }
    throw e;
  }
}
function salvaSincro() { if (!salva()) throw Object.assign(new Error('spazio'), { testo: 'Qui manca lo spazio per salvare.' }); }

async function eseguiDropbox(a, legami) {
  const lega = r => { legami[a.documento] = { id: r.id, path: r.path, hash: r.hash }; };
  const documento = () => D.documenti.find(d => d.id === a.documento);
  if (a.fai === 'elimina') { await chiama('files/delete_v2', { path: a.path }).catch(mancante); delete legami[a.documento]; }
  if (a.fai === 'lega') lega(a.remoto);
  if (a.fai === 'carica') {
    const blob = await prendiFile(a.documento);
    if (blob) lega(comeRemoto(await chiama('files/upload', { path: a.path, mode: a.sopra ? 'overwrite' : 'add', autorename: !a.sopra, mute: true }, { corpo: blob })));
  }
  if (a.fai === 'sposta') lega(comeRemoto((await chiama('files/move_v2', { from_path: a.da, to_path: a.a, autorename: true })).metadata));
  if (a.fai === 'scarica') {
    await portaQui(a.documento, a.remoto);
    const d = documento();
    if (d && (!d.file || d.file.peso !== a.remoto.size)) { metti('documenti', { ...d, file: { ...d.file, tipo: daPercorso(a.remoto.path).tipo || d.file.tipo, peso: a.remoto.size } }); salvaSincro(); }
    lega(a.remoto);
  }
  if (a.fai === 'segui' || a.fai === 'adotta') {   // qualcuno ha spostato o aggiunto un file a mano, dentro Dropbox
    const n = daPercorso(a.remoto.path, a.remoto.quando), cartella = cartellaDalNome(n.cartella);
    if (a.fai === 'adotta') { a.documento = nuovoId(); await portaQui(a.documento, a.remoto); }
    metti('documenti', a.fai === 'segui' ? { ...documento(), cartella, titolo: n.titolo, data: n.data }
      : { id: a.documento, titolo: n.titolo, tipo: 'altro', data: n.data, cartella, voce: null, nota: '', file: { tipo: n.tipo, peso: a.remoto.size } });
    salvaSincro();
    lega(a.remoto);
  }
}
async function portaQui(id, remoto) {
  const { blob } = await chiama('files/download', { path: remoto.id }, { contenuto: true });
  if (!await mettiFile(id, blob.slice(0, blob.size, daPercorso(remoto.path).tipo || blob.type))) throw Object.assign(new Error('spazio'), { testo: 'Qui manca lo spazio per i file.' });
}
function cartellaDalNome(nome) {
  const uguale = n => senzaSegni(n).toLowerCase() === nome.toLowerCase();
  const area = Object.keys(AREE).find(a => uguale(AREE[a])), mia = D.cartelle.find(c => uguale(c.nome));
  return area || (mia || metti('cartelle', { nome })).id;
}

// ---------- da sola: all'apertura, dopo ogni modifica, quando torna la rete ----------
let attesaSincro = null;
function sincronizzaPresto(ms = 8000) {
  if (!collegato() || sincro.stato === 'lavora' || !legame().auto || sincro.scaduto) return;
  clearTimeout(attesaSincro);
  attesaSincro = setTimeout(() => { if (navigator.onLine && !(legame().soloWifi && navigator.connection && navigator.connection.type === 'cellular')) sincronizza(); }, ms);
}
addEventListener('online', () => sincronizzaPresto(1000));
document.addEventListener('visibilitychange', () => { if (D && document.visibilityState === 'visible') sincronizzaPresto(1000); });

// ---------- schermata ----------
const quandoSincro = () => { const u = legame().ultima; return !u ? 'mai' : (giorno(u) === giorno() ? 'oggi' : dataBreve(giorno(u))) + ' ' + ora(u); };
const pesoTotale = () => numero(D.documenti.reduce((s, d) => s + (d.file ? d.file.peso : 0), 0) / 1e6) + ' MB';
function mostraSincro() { if (D && ['', 'documenti', 'sincronizzazione', 'impostazioni'].includes(percorso()[0])) disegna(); }
// la parola in alto in Documenti; null se Dropbox non è collegato
function statoSincronizzazione() {
  if (!collegato()) return null;
  return el('a.stato', { href: '#sincronizzazione' }, icona('nuvola'), { lavora: 'Dropbox, al lavoro', problema: 'Dropbox, in attesa' }[sincro.stato] || 'Dropbox, ' + quandoSincro());
}

// le cartelle come si vedono su Dropbox: quelle vere, con il loro numero di documenti
function alberoDropbox() {
  const conti = {};
  for (const d of D.documenti) conti[d.cartella] = (conti[d.cartella] || 0) + 1;
  const riga = (livello, disegno, nome, quanti) => el('li.livello-' + livello, {}, icona(disegno), el('span.cresce', { testo: nome }), quanti && el('span', { testo: quanti }));
  return el('ul.gruppo.albero', {}, riga(1, 'cartella', '{{NOME}}'), riga(2, 'cartella', 'Documenti', D.documenti.length || null),
    Object.entries(conti).map(([c, n]) => riga(3, 'cartella', nomeCartella(c, D.cartelle), n)), riga(2, 'referto', FILE_DATI.slice(1)));
}

function vistaSincronizzazione() {
  if (!DROPBOX) return [el('p.testo-lungo', { testo: 'La copia su Dropbox non è ancora attiva in questa versione.' })];
  if (!collegato()) return [
    el('div.testa', {}, el('span.tessera.grande', {}, icona('nuvola')), el('h2.cresce', { testo: 'Una copia nel tuo Dropbox' }), info('dropbox')),
    alberoDropbox(),
    el('button.btn.principale.largo', { type: 'button', id: 'collega', testo: 'Collega Dropbox', onclick: collega }),
    el('div.gruppo', {}, voce({ id: 'chi-vede', nome: 'Chi può vedere i file', href: '#guida/chiVede', freccia: true }), voce({ id: 'riprendi', nome: 'Ho già i dati su Dropbox', href: '#guida/riprendi', freccia: true }))
  ];
  const l = legame(), problema = sincro.stato === 'problema', lavora = sincro.stato === 'lavora';
  const scelta = (nome, testo, aiuto) => el('div.riga', {}, el('span.etichetta', { testo }), aiuto, el('span.cresce'), interruttore('dropbox-' + nome, testo, !!l[nome], v => { tieni({ [nome]: v }); disegna(); sincronizzaPresto(1000); }));
  return [
    problema && el('section.scheda.blocco', { role: 'status' }, el('p', { testo: sincro.testo }),
      el('div.azioni', {}, el('button.btn', { type: 'button', id: 'riprova', testo: sincro.scaduto ? 'Collega di nuovo' : 'Riprova', onclick: sincro.scaduto ? collega : sincronizza }))),
    el('section.gruppo', {},
      el('div.dato', {}, el('span', { testo: 'Stato' }), el('b', { id: 'stato-dropbox', testo: lavora ? 'Al lavoro' : problema ? 'In attesa' : 'Sincronizzato' }), info('dropbox')),
      el('div.dato', {}, el('span', { testo: 'Ultima' }), el('span.mono', { testo: quandoSincro() })),
      el('div.dato', {}, el('span', { testo: 'Contenuto' }), el('span.mono', { testo: conta(D.documenti.length, 'documento', 'documenti') + ', ' + pesoTotale() }))),
    el('section.scheda.blocco', {}, scelta('auto', 'Sincronizza da sola', info('dropboxAuto')),
      navigator.connection && navigator.connection.type && scelta('soloWifi', 'Solo con Wi-Fi', info('soloWifi'))),
    el('h2.occhiello', { testo: 'Sul tuo Dropbox' }), alberoDropbox(),
    el('div.azioni', {}, el('button.btn.principale', { type: 'button', id: 'sincronizza', testo: 'Sincronizza ora', disabled: lavora, onclick: sincronizza }),
      el('button.btn', { type: 'button', id: 'scollega', testo: 'Scollega', onclick: scollega }))
  ];
}
