// Prove a schermo dei documenti: aggiungere, cercare, cartelle, un documento, spazio finito, fascicolo.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { giri, CHIAVE, finche, apri, vai, finestraChiusa, finestraAperta, avvisoIntero, svuotaAvvisi, guasta, ripara, composta } from './banco.mjs';
import { carica } from './carica.mjs';

const pdf = carica(['26-pdf.js'], { Blob, Response, DecompressionStream });
const DATI = { schema: 1, profilo: { anno: 1974, sesso: 'F', modificato: 1 }, fatti: [], documenti: [], cartelle: [], eliminati: [], imp: { avvio: 'no' } };

giri('documenti', async ({ t, p, contesto, largo, tema, immagine }) => {
  await contesto.addInitScript(([chiave, dati]) => {
    if (!localStorage.getItem(chiave)) localStorage.setItem(chiave, JSON.stringify(dati));
    URL.liberati = [];   // gli indirizzi blob liberati, per controllare che non restino in giro
    const libera = URL.revokeObjectURL;
    URL.revokeObjectURL = u => { URL.liberati.push(u); libera.call(URL, u); };
  }, [CHIAVE, DATI]);
  await apri(p);

  // scegli('#prendi-file', { name, mimeType, buffer }): il file arriva dalla finestra di scelta del sistema
  const scegli = async (pulsante, file) => { const [scelta] = await Promise.all([p.waitForEvent('filechooser'), p.click(pulsante)]); await scelta.setFiles(file); };
  const foto = (l, a, tipo = 'image/jpeg') => p.evaluate(([l, a, tipo]) => { const c = document.createElement('canvas'); c.width = l; c.height = a; const x = c.getContext('2d'); x.fillStyle = 'teal'; x.fillRect(0, 0, l / 2, a); return c.toDataURL(tipo); }, [l, a, tipo]).then(u => Buffer.from(u.split(',')[1], 'base64'));
  const comeJpeg = buffer => ({ name: 'IMG_1.jpg', mimeType: 'image/jpeg', buffer });
  const documenti = () => p.evaluate(() => D.documenti.map(({ titolo, tipo, cartella, voce, data }) => ({ titolo, tipo, cartella, voce, data })));
  const scritti = () => p.evaluate(k => JSON.parse(localStorage.getItem(k)).documenti.length, CHIAVE);
  const testo = s => p.textContent(s);
  const azioneAvviso = () => p.click('.avviso.con-azione .btn');
  const oggi = await p.evaluate(() => giorno());
  const altra = await contesto.newPage();   // un PDF vero, fatto dal browser: due pagine con lettere accentate e un collegamento
  await altra.setContent('<h1>Referto perché sì</h1><a href="#x">x</a><p style="page-break-after: always">uno</p><p>due</p>');
  const VERO = await altra.pdf({ format: 'A5' });
  await altra.close();

  await t.test('vuoto: una frase e l\'azione; il foglio nuovo dice che cosa manca, un campo alla volta', async () => {
    await vai(p, 'documenti');
    assert.deepEqual(await p.evaluate(() => [document.querySelectorAll('#vista p').length, !!document.getElementById('cerca'), !!document.getElementById('fascicolo')]), [1, false, false]);
    await composta(p, 'documenti vuoti');
    await p.click('#primo-documento');
    await finestraAperta(p);
    await composta(p, 'nuovo documento');
    const salva = () => p.click('dialog button[type="submit"]');
    await salva();
    assert.equal(await testo('#errore-documento'), 'Scegli una foto o un file.');
    await scegli('#prendi-file', { name: 'esami_del sangue.pdf', mimeType: 'application/pdf', buffer: VERO });
    await finche(p, () => document.querySelector('.scelto').textContent.startsWith('esami_del sangue.pdf - 0,0'));
    assert.equal(await p.inputValue('#doc-titolo'), 'esami del sangue', 'il titolo proposto è il nome del file');
    await salva();
    assert.equal(await testo('.scelta-cartella .errore'), 'Scegli una cartella.');
    await composta(p, 'nuovo documento con un errore');
    await p.fill('#doc-titolo', ' ');
    await salva();
    assert.equal(await testo('#errore-documento'), 'Manca il titolo.');
    await p.selectOption('#scelta-consiglio', 'B03');   // il consiglio propone titolo e cartella
    assert.deepEqual(await p.evaluate(() => [document.getElementById('doc-titolo').value, document.getElementById('scelta-cartella').selectedOptions[0].textContent]), ['Mammografia', 'Seno / ' + oggi.slice(0, 4)]);
    await p.fill('#doc-data', '2025-03-14');
    assert.equal(await p.evaluate(() => document.getElementById('scelta-cartella').selectedOptions[0].textContent), 'Seno / 2025', 'l\'anno segue la data');
    await p.click('#tipo-ricevuta'); await p.click('#tipo-referto');
    await salva();
    await finestraChiusa(p);
    assert.deepEqual(await documenti(), [{ titolo: 'Mammografia', tipo: 'referto', cartella: 'seno', voce: 'B03', data: '2025-03-14' }]);
    assert.equal(await scritti(), 1);
  });

  await t.test('"Segna fatto" si propone e non si fa da solo; la seconda volta non si ripropone', async () => {
    assert.equal(await p.evaluate(() => D.fatti.length), 0);
    await avvisoIntero(p, 'Documento salvato');
    await azioneAvviso();
    assert.deepEqual(await p.evaluate(() => D.fatti.map(f => [f.voce, f.data])), [['B03', '2025-03-14']]);
    await svuotaAvvisi(p);
    await p.evaluate(() => nuovoDocumento({ voce: 'B03', data: '2025-03-14' }));
    await finestraAperta(p);
    assert.deepEqual(await p.evaluate(() => ['doc-titolo', 'doc-data', 'scelta-cartella', 'scelta-consiglio'].map(i => document.getElementById(i).value)), ['Mammografia', '2025-03-14', 'seno', 'B03']);
    await scegli('#prendi-foto', comeJpeg(await foto(3000, 1000)));
    await finche(p, () => document.querySelector('.scelto').textContent.startsWith('Foto pronta'));
    await p.fill('#doc-titolo', 'Lastre');
    await p.click('dialog button[type="submit"]');
    await finestraChiusa(p);
    await avvisoIntero(p, 'Documento salvato');
    assert.equal(await p.evaluate(() => document.querySelectorAll('.avviso.con-azione').length), 0);
  });

  await t.test('file: foto ridotta e dritta; HEIC, PDF finto, troppo peso e file sconosciuti detti con parole chiare', async () => {
    const misure = id => p.evaluate(async id => { const b = await prendiFile(id), i = await createImageBitmap(b); return [i.width, i.height, b.type]; }, id);
    const id = await p.evaluate(() => D.documenti.find(d => d.titolo === 'Lastre').id);
    assert.deepEqual(await misure(id), [2000, 667, 'image/jpeg']);
    // una foto scattata in piedi: i pixel sono distesi e il file dice di girarla (orientamento 6)
    const distesa = await foto(40, 20), exif = Buffer.from('ffe1002245786966000049492a00080000000100120103000100000006000000' + '00000000', 'hex');
    const girata = Buffer.concat([distesa.subarray(0, 2), exif, distesa.subarray(2)]);
    await p.evaluate(() => nuovoDocumento());
    await finestraAperta(p);
    const prendi = async file => { await scegli('#prendi-file', file); return finche(p, () => { const e = document.querySelector('.errore.allegato'), s = document.querySelector('.scelto'); return e ? e.textContent : !s.hidden && 'pronto'; }); };
    assert.match(await prendi({ name: 'a.heic', mimeType: 'image/heic', buffer: Buffer.from('xxxxftypheic') }), /HEIC/);
    await composta(p, 'file non adatto');
    assert.match(await prendi({ name: 'a.pdf', mimeType: 'application/pdf', buffer: Buffer.from('ciao') }), /nome di un PDF/);
    assert.match(await prendi({ name: 'a.zip', mimeType: 'application/zip', buffer: Buffer.from('ciao') }), /foto e PDF/);
    assert.match(await prendi({ name: 'a.pdf', mimeType: 'application/pdf', buffer: Buffer.alloc(25.5e6, '%PDF') }), /25,50 MB: il limite è 25 MB/);
    assert.equal(await prendi(comeJpeg(girata)), 'pronto');
    assert.equal(await p.evaluate(() => document.querySelectorAll('.errore.allegato').length), 0, 'la spiegazione vecchia va via');
    await p.fill('#doc-titolo', 'Ricetta');
    await p.selectOption('#scelta-cartella', '+');
    await p.fill('#nome-nuova', 'Ortopedia');
    await p.click('dialog button[type="submit"]');
    await finestraChiusa(p);
    assert.deepEqual(await misure(await p.evaluate(() => D.documenti.find(d => d.titolo === 'Ricetta').id)), [20, 40, 'image/jpeg']);
    assert.deepEqual(await p.evaluate(() => D.cartelle.map(c => c.nome)), ['Ortopedia']);
    await svuotaAvvisi(p);
  });

  await t.test('ricerca: filtra mentre si scrive e il fuoco resta; per titolo, cartella, anno, tipo e nota', async () => {
    await vai(p, 'documenti');
    await immagine('documenti');
    await composta(p, 'documenti');
    assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll('.cartella')].map(c => c.textContent)), ['Seno2 documenti', 'Ortopedia1 documento']);
    await p.evaluate(() => { metti('documenti', { ...D.documenti.find(d => d.titolo === 'Lastre'), nota: 'Portare al medico, età' }); salva(); disegna(); });
    const trova = async parole => { await p.fill('#cerca', ''); await p.type('#cerca', parole); return p.evaluate(() => [document.activeElement.id, [...document.querySelectorAll('.sotto-ricerca .nome')].map(n => n.textContent).sort().join()]); };
    for (const [parole, esito] of [['mammo', 'Mammografia'], ['ORTOPEDIA', 'Ricetta'], ['seno 2025', 'Lastre,Mammografia'], ['marzo', 'Lastre,Mammografia'], ['eta', 'Lastre'], ['referto', 'Lastre,Mammografia,Ricetta']]) assert.deepEqual(await trova(parole), ['cerca', esito], parole);
    await composta(p, 'documenti trovati');
    await trova('zzz');
    assert.match(await testo('.sotto-ricerca'), /Nessun documento/);
    await p.fill('#cerca', '');
    assert.equal(await p.evaluate(() => document.querySelectorAll('.cartella').length), 2);
    assert.equal(await p.evaluate(() => /mammo|lastre|ricetta/i.test(location.href)), false, 'nessun dato nell\'indirizzo');
  });

  await t.test('cartelle: per anno e dal più recente, con il consiglio e il suo stato; crea, rinomina, elimina senza perdere documenti', async () => {
    await p.evaluate(() => { metti('documenti', { titolo: 'Vecchia', tipo: 'altro', data: '2021-01-05', cartella: 'seno', voce: null, nota: '' }); salva(); });
    await vai(p, 'cartella/seno');
    await composta(p, 'cartella');
    await immagine('cartella');
    assert.deepEqual(await p.evaluate(() => [[...document.querySelectorAll('.anno-documenti h2.mono')].map(h => h.textContent), document.querySelector('.anno-documenti .stato').textContent, !!document.getElementById('rinomina')]), [['2025', '2021'], await p.evaluate(() => STATI[situazioneDi(consiglioDi('B03'), D.profilo, D.fatti).stato]), false]);
    await vai(p, 'documenti');
    await p.click('#nuova-cartella');
    await finestraAperta(p);
    await composta(p, 'cartella nuova');
    for (const [nome, errore] of [['', 'Manca il nome.'], ['sèno', 'C\'è già una cartella con questo nome.'], ['ortopedia', 'C\'è già una cartella con questo nome.']]) { await p.fill('#nome-cartella', nome); await p.click('dialog button[type="submit"]'); assert.equal(await testo('dialog .errore'), errore); }
    await p.fill('#nome-cartella', 'Fisioterapia');
    await p.click('dialog button[type="submit"]');
    await finestraChiusa(p);
    await avvisoIntero(p, 'Creata: Fisio');
    await svuotaAvvisi(p);
    const id = nome => p.evaluate(n => D.cartelle.find(c => c.nome === n).id, nome);
    await p.click(`a[href="#cartella/${await id('Fisioterapia')}"]`);   // vuota: si elimina subito, e si può annullare
    await finche(p, () => document.getElementById('elimina-cartella'));
    await composta(p, 'cartella vuota');
    await p.click('#rinomina'); await finestraAperta(p);
    await p.fill('#nome-cartella', 'Palestra'); await p.click('dialog button[type="submit"]'); await finestraChiusa(p);
    assert.equal(await testo('#titolo'), 'Palestra');
    await svuotaAvvisi(p);
    await p.click('#elimina-cartella');
    await finche(p, () => location.hash === '#documenti' && document.querySelectorAll('.cartella').length === 2);
    await azioneAvviso();
    assert.equal(await p.evaluate(() => document.querySelectorAll('.cartella').length), 3);
    await svuotaAvvisi(p);
    await p.click(`a[href="#cartella/${await id('Ortopedia')}"]`);   // con un documento: prima si dice dove va
    await finche(p, () => document.getElementById('elimina-cartella'));
    await p.click('#elimina-cartella');
    await finestraAperta(p);
    await composta(p, 'elimina la cartella');
    await p.click('dialog .principale');
    assert.equal(await testo('dialog .errore'), 'Scegli una cartella.');
    await p.selectOption('#scelta-cartella', 'ossa');
    await p.click('dialog .principale');
    await finche(p, () => location.hash === '#documenti' && !D.cartelle.some(c => c.nome === 'Ortopedia'));
    assert.equal((await documenti()).find(d => d.titolo === 'Ricetta').cartella, 'ossa');
    await azioneAvviso();
    assert.equal((await documenti()).find(d => d.titolo === 'Ricetta').cartella, await id('Ortopedia'));
    assert.equal(await scritti(), 4);
    await svuotaAvvisi(p);
  });

  await t.test('un documento: anteprima, modifica, sposta, condividi, elimina con Annulla; l\'indirizzo della foto si libera', async () => {
    const id = titolo => p.evaluate(n => D.documenti.find(d => d.titolo === n).id, titolo);
    const lastre = await id('Lastre');
    await vai(p, 'cartella/seno');
    await vai(p, 'documento/' + lastre);
    const indirizzo = await finche(p, () => { const i = document.querySelector('.anteprima img'); return i && i.complete && i.naturalWidth === 2000 && i.src; });
    assert.match(await testo('.nome-file'), /^2025-03-14 Lastre\.jpg - 0,\d\d MB$/);
    await composta(p, 'documento con una foto');
    await immagine('documento');
    await p.click('[data-campo="doc-nota"]'); await finestraAperta(p);
    assert.equal(await p.evaluate(() => document.activeElement.id), 'doc-nota');
    await composta(p, 'modifica documento');
    await p.fill('#doc-nota', 'Due righe'); await p.fill('#doc-titolo', 'Lastre nuove'); await p.fill('#doc-data', '2024-02-29'); await p.click('#tipo-altro');
    await p.click('dialog button[type="submit"]'); await finestraChiusa(p);
    assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll('button.dato > :nth-child(2)')].map(v => v.textContent)), ['Lastre nuove', '29/02/2024', 'Altro', 'Seno / 2024', 'Mammografia', 'Due righe']);
    assert.equal(await p.evaluate(() => document.querySelector('.anteprima img').src), indirizzo, 'la foto non si ricarica a ogni modifica');
    await p.click('#sposta'); await finestraAperta(p);
    await composta(p, 'sposta');
    await p.selectOption('#scelta-cartella', 'cuore'); await p.click('dialog .principale'); await finestraChiusa(p);
    await avvisoIntero(p, 'Documento spostato');
    await azioneAvviso();
    assert.equal((await documenti()).find(d => d.titolo === 'Lastre nuove').cartella, 'seno');
    // condividere: con il telefono che lo permette passa il file, altrimenti lo scarica
    await p.evaluate(() => { navigator.canShare = () => true; navigator.share = async d => { window.__passati = d.files.map(f => [f.name, f.type]); }; });
    await p.click('#condividi');
    assert.deepEqual(await finche(p, () => window.__passati), [['2024-02-29 Lastre nuove.jpg', 'image/jpeg']]);
    await p.evaluate(() => { navigator.canShare = () => false; });
    const [scaricato] = await Promise.all([p.waitForEvent('download'), p.click('#condividi')]);
    assert.equal(scaricato.suggestedFilename(), '2024-02-29 Lastre nuove.jpg');
    await svuotaAvvisi(p);
    await p.click('#elimina');
    await finche(p, () => location.hash === '#cartella/seno');
    assert.ok(await p.evaluate(i => URL.liberati.includes(i), indirizzo), 'indirizzo liberato');
    await avvisoIntero(p, 'Documento eliminato');
    assert.equal(await scritti(), 3);
    await azioneAvviso();
    assert.equal(await scritti(), 4);
    await vai(p, 'documento/' + lastre);
    await finche(p, () => document.querySelector('.anteprima img'));
    // un PDF si apre a parte
    await vai(p, 'documento/' + await id('Mammografia'));
    assert.equal(await finche(p, () => { const a = document.getElementById('apri'); return a && a.textContent; }), 'Apri');
    await composta(p, 'documento PDF');
    // senza file: lo dice con calma e lo riprende
    await svuotaAvvisi(p);
    await vai(p, 'documento/' + await id('Vecchia'));
    await finche(p, () => document.querySelector('.anteprima p'));
    await composta(p, 'documento senza file');
    await scegli('#rimetti-file', comeJpeg(await foto(30, 30)));
    await finche(p, () => document.querySelector('.anteprima img'));
    assert.deepEqual(await p.evaluate(() => D.documenti.find(d => d.titolo === 'Vecchia').file.tipo), 'image/jpeg');
    await svuotaAvvisi(p);
  });

  await t.test('spazio finito: nulla si conferma, il foglio resta aperto, e poi si riesce', async () => {
    await vai(p, 'documenti');
    const prima = await documenti();
    const riempi = async () => { await p.click('#aggiungi'); await finestraAperta(p); await scegli('#prendi-file', comeJpeg(await foto(30, 30))); await finche(p, () => !document.querySelector('.scelto').hidden); await p.fill('#doc-titolo', 'In più'); await p.selectOption('#scelta-cartella', 'pelle'); };
    const spiegato = () => finche(p, () => document.querySelector('dialog .errore.allegato') && document.querySelector('#striscia p').textContent);
    await riempi();
    await p.evaluate(() => { window.__put = IDBObjectStore.prototype.put; IDBObjectStore.prototype.put = () => { throw new DOMException('pieno', 'QuotaExceededError'); }; });
    await p.click('dialog button[type="submit"]');
    assert.equal(await spiegato(), 'Spazio finito: documento non salvato.');
    await composta(p, 'spazio finito');
    await p.evaluate(() => { IDBObjectStore.prototype.put = window.__put; document.querySelector('.errore.allegato').remove(); togliStriscia(); });
    await guasta(p);   // il file entra, i dati no
    await p.click('dialog button[type="submit"]');
    assert.equal(await spiegato(), 'Spazio finito: documento non salvato.');
    assert.deepEqual([await documenti(), await p.evaluate(() => document.querySelectorAll('.avviso').length)], [prima, 0]);
    await ripara(p);
    await p.click('dialog button[type="submit"]');
    await finestraChiusa(p);
    assert.deepEqual([await scritti(), await p.evaluate(() => document.getElementById('striscia').children.length)], [prima.length + 1, 0]);
    await svuotaAvvisi(p);
  });

  await t.test('fascicolo: si scelgono i documenti, il PDF li contiene, ciò che non si unisce esce a parte', async () => {
    // un PDF protetto (finto quanto basta) e un documento il cui file manca
    await p.evaluate(async () => {
      const protetto = metti('documenti', { titolo: 'Protetto', tipo: 'referto', data: '2020-01-01', cartella: 'cuore', voce: null, nota: '' });
      await mettiFile(protetto.id, new Blob(['%PDF-1.4\nxref\n0 1\n0000000000 65535 f \ntrailer\n<</Size 1 /Encrypt 1 0 R>>\nstartxref\n9\n%%EOF'], { type: 'application/pdf' }));
      metti('documenti', { titolo: 'Smarrito', tipo: 'referto', data: '2019-01-01', cartella: 'cuore', voce: null, nota: '' });
      for (let k = 0; k < 3; k++) metti('documenti', { titolo: 'Altro ' + k, tipo: 'altro', data: '2018-01-0' + (k + 1), cartella: 'cuore', voce: null, nota: '' });
      salva();
    });
    await vai(p, 'documenti');
    await p.click('#fascicolo');
    await finche(p, () => document.getElementById('crea-pdf'));
    assert.deepEqual(await p.evaluate(() => [document.querySelectorAll('.spunta:not(:has(#porta-controlli))').length, document.getElementById('altri-fascicolo').textContent]), [7, 'Altri 3']);
    for (const titolo of ['Mammografia', 'Vecchia', 'Protetto', 'Smarrito']) await p.locator('.spunta', { hasText: titolo }).click();
    assert.equal(await testo('.fondo-fascicolo p'), '4 documenti scelti');
    await composta(p, 'fascicolo');
    await immagine('fascicolo');
    await p.click('#altri-fascicolo');
    assert.deepEqual(await p.evaluate(() => [document.querySelectorAll('.spunta:not(:has(#porta-controlli))').length, document.querySelectorAll('.spunta input:not(#porta-controlli):checked').length]), [10, 4]);
    await p.click('#crea-pdf');
    await finestraAperta(p);
    await composta(p, 'fascicolo pronto');
    await immagine('fascicolo-pronto');
    const esito = await testo('dialog');
    for (const parola of ['1 controllo segnato, 2 documenti', '2020-01-01 Protetto.pdf', 'Smarrito']) assert.ok(esito.includes(parola), parola);
    const arrivati = [];
    p.on('download', d => arrivati.push(d));
    await p.click('#scarica-fascicolo');
    await finche(p, () => document.querySelector('.avviso'));
    for (let k = 0; k < 50 && arrivati.length < 2; k++) await new Promise(ok => setTimeout(ok, 60));
    assert.deepEqual(arrivati.map(d => d.suggestedFilename()).sort(), ['2020-01-01 Protetto.pdf', oggi + ' Fascicolo per il medico.pdf']);
    const file = new Uint8Array(fs.readFileSync(await arrivati.find(d => /Fascicolo/.test(d.suggestedFilename())).path()));
    if (process.env.IMMAGINI) fs.writeFileSync(`${process.env.IMMAGINI}/fascicolo-${largo}-${tema}.pdf`, file);
    const { pagine } = await pdf('apriPdf')(file), grezzo = Buffer.from(file).toString('latin1');
    assert.equal(pagine.length, 4, 'prima pagina, due del PDF, una foto');
    assert.deepEqual(JSON.parse(JSON.stringify(pagine.map(q => Math.round(q['/MediaBox'][2])))), [595, 420, 420, 595]);
    const parole = [...grezzo.matchAll(/<([0-9a-f]+)> Tj/g)].map(m => Buffer.from(m[1], 'hex').toString('latin1'));
    for (const parola of ['Documento informativo preparato da chi usa faro. Non è un referto medico.', 'Referto - Cuore e pressione', '(a\u00a0parte)', 'ogni 2 anni', '1 di 4']) assert.ok(parole.includes(parola), parola);
    assert.ok(parole.some(x => /^Creato il .* - profilo: femminile, \d+ anni$/.test(x)));
    await finestraChiusa(p);
    await svuotaAvvisi(p);
  });

  await t.test('fascicolo: i controlli segnati si possono lasciare fuori', async () => {
    await vai(p, 'fascicolo');
    await p.click('#porta-controlli');
    await p.click('#crea-pdf'); await finestraAperta(p);
    assert.ok(!(await testo('dialog')).includes('controll'));
    await p.goBack(); await finestraChiusa(p);
    await p.click('#porta-controlli');
  });

  await t.test('pulizia dei file: va via solo ciò che è stato eliminato da più di un giorno', async () => {
    const vecchio = '0aaaaaaa';   // un id di molti anni fa
    const restano = await p.evaluate(async v => {
      const file = new Blob(['x'], { type: 'image/png' }), ieri = Date.now() - 2 * 86400000;
      for (const id of [v + '-ignoto', v + '-oggi', v + '-via', v + '-ripreso']) await mettiFile(id, file);
      const prima = D;
      D = { ...D, documenti: [...D.documenti, { id: v + '-ripreso' }], eliminati: [{ id: v + '-oggi', modificato: Date.now() }, { id: v + '-via', modificato: ieri }, { id: v + '-ripreso', modificato: ieri }] };
      await pulisciFile();
      await new Promise(ok => setTimeout(ok, 100));
      D = prima;
      return (await idDeiFile()).filter(id => id.startsWith(v)).map(id => id.slice(v.length + 1)).sort();
    }, vecchio);
    assert.deepEqual(restano, ['ignoto', 'oggi', 'ripreso']);
    // se il browser chiude da solo l'archivio dei file, si riapre
    assert.equal(await p.evaluate(async v => { (await apriDeposito()).close(); return !!(await prendiFile(v + '-oggi')); }, vecchio), true);
  });

  await t.test('il nome del file non copre quello del consiglio; una situazione non si propone di segnarla; il titolo non va nella cronologia', async () => {
    await p.evaluate(() => nuovoDocumento({ voce: 'S04' })); await finestraAperta(p);
    const proposto = await p.inputValue('#doc-titolo');
    await scegli('#prendi-file', { name: 'DOC_00123.pdf', mimeType: 'application/pdf', buffer: VERO });
    await finche(p, () => document.querySelector('.scelto').textContent.startsWith('DOC_00123'));
    assert.equal(await p.inputValue('#doc-titolo'), proposto);
    await p.click('dialog button[type="submit"]'); await finestraChiusa(p);
    await avvisoIntero(p, 'Documento salvato');
    assert.equal(await p.locator('.avviso.con-azione').count(), 0);
    await vai(p, 'documento/' + await p.evaluate(() => D.documenti.at(-1).id));
    assert.deepEqual(await p.evaluate(() => [document.title, document.getElementById('titolo').textContent]), ['faro', proposto]);
    await svuotaAvvisi(p);
  });

  await t.test('con il testo molto grande e nomi lunghi le schermate restano composte', async () => {
    await p.evaluate(() => { D.imp.testo = 'molto'; metti('cartelle', { nome: 'Otorinolaringoiatria e altre visite' }); metti('documenti', { ...D.documenti[0], titolo: 'Elettroencefalogramma con una descrizione davvero lunga da leggere' }); salva(); applicaPreferenze(); });
    const id = await p.evaluate(() => D.documenti.at(-1).id);
    for (const dove of ['documenti', 'cartella/seno', 'documento/' + id, 'fascicolo']) { await vai(p, dove); await composta(p, dove + ' con testo grande'); }
    await vai(p, 'documenti');
    await p.click('#aggiungi'); await finestraAperta(p);
    await composta(p, 'nuovo documento con testo grande');
  });
});
