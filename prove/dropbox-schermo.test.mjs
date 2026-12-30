// Prova a schermo di Dropbox (src/85-dropbox.js) con due dispositivi e un Dropbox finto, tenuto in memoria: niente rete vera.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { INDIRIZZO, giri, pubblica, finche, composta, senzaAvvio, vai, importa, finestraAperta, finestraChiusa, avvisoIntero } from './banco.mjs';

function dropboxFinto() {
  const file = new Map(); let n = 0;   // percorso minuscolo -> { id, path, rev, dati, quando }
  const f = { file, guasto: null, chiamate: [], metti(path, dati, vecchio = {}) {
    const v = { id: vecchio.id || 'id:' + (++n), path, rev: 'rev' + (++n), dati: Buffer.from(dati), quando: '2026-05-02T10:00:00Z' };
    file.set(path.toLowerCase(), v); return v;
  } };
  const come = v => ({ '.tag': 'file', id: v.id, name: v.path.split('/').pop(), path_display: v.path, path_lower: v.path.toLowerCase(), rev: v.rev, size: v.dati.length, client_modified: v.quando, content_hash: createHash('sha256').update(v.dati).digest('hex') });
  const libero = p => { let q = p; for (let i = 1; file.has(q.toLowerCase()); i++) q = p.replace(/(\.\w+)$/, ` (${i})$1`); return q; };
  f.rispondi = async rotta => {
    const r = rotta.request(), u = new URL(r.url()), cosa = u.pathname.replace('/2/', '');
    const testa = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*, authorization, content-type, dropbox-api-arg', 'Access-Control-Expose-Headers': 'dropbox-api-result, retry-after' };
    const di = (status, corpo, extra = {}) => rotta.fulfill({ status, headers: { ...testa, ...extra }, body: Buffer.isBuffer(corpo) ? corpo : JSON.stringify(corpo) });
    if (r.method() === 'OPTIONS') return di(200, {});
    f.chiamate.push(cosa);
    if (f.guasto) return di(f.guasto, { error_summary: f.motivo || 'guasto' });
    if (cosa === '/oauth2/token') return di(200, { access_token: 'gettone', refresh_token: 'rinnovo', expires_in: 14400 });
    const arg = r.headers()['dropbox-api-arg'] ? JSON.parse(r.headers()['dropbox-api-arg']) : r.postData() ? JSON.parse(r.postData()) : {};
    const trova = p => (p.startsWith('id:') ? [...file.values()].find(v => v.id === p) : file.get(p.toLowerCase()));
    if (cosa === 'files/download') { const v = trova(arg.path); return v ? di(200, v.dati, { 'dropbox-api-result': JSON.stringify(come(v)).replace(/[\u007f-\uffff]/g, '?') }) : di(409, { error_summary: 'path/not_found/' }); }
    if (cosa === 'files/list_folder') { const e = [...file.values()].filter(v => v.path.toLowerCase().startsWith(arg.path.toLowerCase() + '/')); return e.length ? di(200, { entries: e.map(come), has_more: false }) : di(409, { error_summary: 'path/not_found/' }); }
    if (cosa === 'files/upload') {
      const c = file.get(arg.path.toLowerCase()), aggiorna = arg.mode['.tag'] === 'update';
      if ((aggiorna && (!c || c.rev !== arg.mode.update)) || (arg.mode === 'add' && c && !arg.autorename)) return di(409, { error_summary: 'path/conflict/file/' });
      return di(200, come(f.metti(arg.mode === 'add' ? libero(arg.path) : arg.path, r.postDataBuffer() || '', arg.mode === 'add' ? {} : c)));
    }
    if (cosa === 'files/delete_v2') { file.delete(arg.path.toLowerCase()); return di(200, {}); }
    if (cosa === 'files/move_v2') { const v = file.get(arg.from_path.toLowerCase()); file.delete(arg.from_path.toLowerCase()); v.path = libero(arg.to_path); file.set(v.path.toLowerCase(), v); return di(200, { metadata: come(v) }); }
    return di(200, {});
  };
  return f;
}

giri('Dropbox', async ({ p, contesto, ascolta, tema, largo, immagine }) => {
  if (largo !== 360 && largo !== 390) return;   // la logica non dipende dalla misura: bastano due giri per tema
  pubblica({ conf: { dropbox: 'prova' } });
  const finto = dropboxFinto(), secondo = await contesto.browser().newContext({ viewport: { width: largo, height: 640 }, colorScheme: tema === 'scuro' ? 'dark' : 'light' });
  const nomi = () => [...finto.file.values()].map(v => v.path).sort();
  async function prepara(pagina, dati) {
    await pagina.context().route(/dropboxapi\.com|www\.dropbox\.com/, rotta => (rotta.request().url().includes('oauth2/authorize') ? rotta.fulfill({ status: 200, contentType: 'text/html', body: 'dropbox' }) : finto.rispondi(rotta)));
    await pagina.context().addInitScript(d => { if (!localStorage.getItem('faro-dati')) localStorage.setItem('faro-dati', JSON.stringify(d)); }, dati);
    await pagina.goto(INDIRIZZO, { waitUntil: 'domcontentloaded' });
    await pagina.mouse.click(5, 5);
    await senzaAvvio(pagina);
  }
  const fermo = pagina => finche(pagina, () => sincro.stato === 'fermo' && !!legame().ultima);
  const giro = async pagina => { await pagina.evaluate(() => sincronizza()); await fermo(pagina); };
  async function collegaDa(pagina) {
    await vai(pagina, 'sincronizzazione');
    await composta(pagina, 'Dropbox da collegare');
    await Promise.all([pagina.waitForURL(/dropbox\.com/), pagina.click('#collega')]);
    const u = new URL(pagina.url());
    assert.deepEqual([u.searchParams.get('client_id'), u.searchParams.get('code_challenge_method'), u.searchParams.get('redirect_uri')], ['prova', 'S256', INDIRIZZO]);
    await pagina.goto(INDIRIZZO + '?code=abc&state=' + u.searchParams.get('state'), { waitUntil: 'domcontentloaded' });
    await senzaAvvio(pagina);
    await fermo(pagina);
    assert.equal(new URL(pagina.url()).search, '', 'il codice non resta nell\'indirizzo');
  }

  // primo dispositivo: un documento, si collega, il file arriva nella sua cartella
  await prepara(p, { profilo: { anno: 1974, sesso: 'F', modificato: 1 }, fatti: [{ id: 'f1', voce: 'B03', data: '2025-03-14', modificato: 1 }] });
  await p.evaluate(async () => {
    await mettiFile('d1', new Blob(['%PDF-uno'], { type: 'application/pdf' }));
    metti('documenti', { id: 'd1', titolo: 'Mammografia è', tipo: 'referto', data: '2025-03-14', cartella: 'seno', voce: 'B03', nota: '', file: { tipo: 'application/pdf', peso: 8 } });
    salva();
  });
  await collegaDa(p);
  assert.deepEqual(nomi(), ['/Documenti/Seno/2025/2025-03-14 Mammografia è.pdf', '/faro-dati.json']);
  assert.equal(await p.textContent('#stato-dropbox'), 'Sincronizzato');
  await composta(p, 'Dropbox collegato');
  await immagine('dropbox');
  const scritto = finto.file.get('/faro-dati.json').dati.toString();
  assert.ok(!/rinnovo|gettone/.test(scritto), 'l\'accesso non finisce su Dropbox');

  // un secondo giro senza novità non riscrive nulla
  finto.chiamate.length = 0;
  await giro(p);
  assert.ok(!finto.chiamate.some(c => /upload|move|delete/.test(c)), finto.chiamate.join(' '));

  // secondo dispositivo, vuoto: riceve profilo, date e file
  const q = ascolta(await secondo.newPage());
  await prepara(q, { fatti: [] });
  await collegaDa(q);
  assert.deepEqual(await q.evaluate(async () => [D.profilo.anno, D.fatti.length, D.documenti[0].titolo, await (await prendiFile('d1')).text()]), [1974, 1, 'Mammografia è', '%PDF-uno']);

  // il secondo cambia cartella; qualcuno a mano aggiunge un file; il primo segue tutto
  await q.evaluate(() => { metti('documenti', { ...D.documenti[0], cartella: 'pelle' }); salva(); });
  await giro(q);
  finto.metti('/Documenti/Fisioterapia/2024/ginocchio.pdf', '%PDF-due');
  await giro(p);
  assert.deepEqual(await p.evaluate(() => D.documenti.map(d => [d.titolo, nomeCartella(d.cartella, D.cartelle)]).sort()), [['Mammografia è', 'Pelle'], ['ginocchio', 'Fisioterapia']]);
  assert.ok(nomi().includes('/Documenti/Pelle/2025/2025-03-14 Mammografia è.pdf'));

  // spostato a mano su Dropbox: l'app lo segue
  const v = finto.file.get('/documenti/pelle/2025/2025-03-14 mammografia è.pdf');
  finto.file.delete(v.path.toLowerCase()); v.path = v.path.replace('Pelle', 'Occhi'); finto.file.set(v.path.toLowerCase(), v);
  await giro(p);
  assert.equal(await p.evaluate(() => D.documenti.find(d => d.id === 'd1').cartella), 'occhi');

  // eliminato sul primo: sparisce da Dropbox e dal secondo, che non lo rimette
  await p.evaluate(() => { togli('documenti', 'd1'); salva(); });
  await giro(p);
  await giro(q);
  assert.ok(!nomi().some(x => x.includes('Mammografia')));
  assert.deepEqual(await q.evaluate(() => D.documenti.map(d => d.titolo)), ['ginocchio']);

  // "Sostituisci" con una copia vale anche su Dropbox: ciò che nella copia non c'è non ritorna, da nessuna parte
  await p.evaluate(() => { metti('fatti', { id: 'f9', voce: 'A03', data: '2026-01-10', nota: '' }); salva(); });
  await giro(p); await giro(q);
  const copia = await p.evaluate(() => { const c = JSON.parse(pacchetto(D, new Date(), {})); c.dati.fatti = c.dati.fatti.filter(f => f.id !== 'f9'); return JSON.stringify(c); });
  await vai(p, 'copia');
  await importa(p, copia); await finestraAperta(p);
  await p.click('#sostituisci'); await finestraChiusa(p); await avvisoIntero(p, 'Dati sostituiti');
  await giro(p); await giro(q); await giro(p);
  for (const pagina of [p, q]) assert.deepEqual(await pagina.evaluate(() => [D.fatti.map(f => f.id), D.documenti.map(d => d.titolo)]), [['f1'], ['ginocchio']]);

  // con la chiave la riga è nelle Impostazioni, e la Guida ne parla
  await vai(p, 'impostazioni');
  assert.notEqual(await p.textContent('#apri-sincronizzazione .riassunto'), 'spenta');
  await composta(p, 'impostazioni con Dropbox');
  await vai(p, 'guida');
  assert.equal(await p.locator('#guida-dropbox, #guida-chiVede, #guida-riprendi, #guida-dropboxAuto, #guida-soloWifi').count(), 5);

  // Dropbox non risponde, poi lo spazio finisce: si dice, e qui non si perde nulla
  finto.guasto = 500;
  await p.evaluate(() => sincronizza());
  await finche(p, () => sincro.stato === 'problema');
  await vai(p, 'sincronizzazione');
  assert.equal(await p.textContent('#stato-dropbox'), 'In attesa');
  assert.ok((await p.textContent('#vista')).includes('Dropbox non risponde. I documenti restano qui.'));
  await composta(p, 'Dropbox in attesa');
  finto.guasto = null;
  await p.click('#riprova');
  await fermo(p);

  // un file dei dati rovinato non viene sovrascritto
  const buono = finto.file.get('/faro-dati.json').dati;
  finto.file.get('/faro-dati.json').dati = Buffer.from('{"rotto');
  await p.evaluate(() => sincronizza());
  await finche(p, () => sincro.stato === 'problema');
  assert.equal(finto.file.get('/faro-dati.json').dati.toString(), '{"rotto');
  finto.file.get('/faro-dati.json').dati = buono;

  await vai(p, 'sincronizzazione');
  await p.click('#scollega');
  await finche(p, () => !!document.getElementById('collega'));
  assert.equal(await p.evaluate(() => localStorage.getItem('faro-dropbox')), null);
  assert.equal(await p.evaluate(() => D.documenti.length), 1, 'scollegare non toglie nulla');
  await secondo.close();
  await p.waitForTimeout(50);
});
