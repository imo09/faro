// Prove a schermo della dotazione di faro: Impostazioni, testo in tre grandezze, copia di sicurezza con foto e PDF, promemoria della copia, fonti, Guida.
// Le regole comuni del guscio (avvio, tema, "i", avvisi, salvataggio) stanno in schermo.test.mjs.
import assert from 'node:assert/strict';
import { giri, CHIAVE, AIUTO, finche, apri, vai, scarico, importa, finestraAperta, finestraChiusa, avvisoIntero, svuotaAvvisi, guasta, ripara, composta } from './banco.mjs';

const adesso = Date.now(), id = n => (adesso + n).toString(36) + 'prova';
const [FOTO, PDF, MANCA] = [id(1), id(2), id(3)];
const documento = (id, titolo, tipo) => ({ id, titolo, tipo: 'referto', data: '2025-03-14', cartella: 'seno', voce: 'B03', nota: '', file: { tipo, peso: 9 }, modificato: adesso });
const DATI = { schema: 1, profilo: { anno: 1974, sesso: 'F', perAltri: false, modificato: adesso }, fatti: [{ id: id(0), voce: 'A03', data: '2026-02-09', nota: '', modificato: adesso }],
  documenti: [documento(FOTO, 'Mammografia', 'image/jpeg'), documento(PDF, 'Esami del sangue', 'application/pdf')], cartelle: [], eliminati: [], imp: {} };

giri('dotazione di faro', async ({ t, p, contesto, largo, tema, immagine }) => {
  await contesto.addInitScript(([k, d]) => { if (localStorage.getItem(k) === null) localStorage.setItem(k, d); }, [CHIAVE, JSON.stringify(DATI)]);
  await apri(p);
  const scrivi = (id, testo, tipo) => p.evaluate(([id, testo, tipo]) => mettiFile(id, new Blob([testo], { type: tipo })), [id, testo, tipo]);
  const legge = id => p.evaluate(async id => { const b = await prendiFile(id); return b && [b.type, await b.text()]; }, id);
  const dati = () => p.evaluate(() => JSON.stringify(D));
  const oggi = await p.evaluate(() => giorno()), italiana = oggi.split('-').reverse().join('/');
  const scegli = async pulsante => { await finestraAperta(p); const copia = await scarico(p, () => p.click(pulsante)); await finestraChiusa(p); return copia; };
  assert.deepEqual([await scrivi(FOTO, 'una foto', 'image/jpeg'), await scrivi(PDF, 'un pdf', 'application/pdf')], [true, true]);
  let copia;

  await t.test('Impostazioni: ogni riga ha il suo riassunto e porta alla sua schermata; nessuna riga senza meta', async () => {
    await vai(p, 'impostazioni');
    const righe = await p.evaluate(() => [...document.querySelectorAll('#vista .voce')].map(v => [v.getAttribute('href'), v.querySelector('.nome').textContent, v.querySelector('.riassunto') ? v.querySelector('.riassunto').textContent : '']));
    const { versione, data_verifica } = await p.evaluate(() => DATABASE.meta);
    assert.deepEqual(righe, [['#profilo', 'Profilo', 'Donna, 1974'], ['#promemoria', 'Promemoria', ''], ['#copia', 'Copia di sicurezza', 'nessuna'],
      ['#fonti', 'Consigli e fonti', versione + ' - ' + data_verifica.split('-').reverse().join('/')], ['#guida', 'Guida', '']]);
    // finché le loro chiavi sono vuote, di Dropbox e delle notifiche non si parla: con le chiavi lo prova dropbox-schermo.test.mjs
    assert.deepEqual(await p.evaluate(() => [DROPBOX, SERVIZIO]), ['', '']);
    for (const [href, nome] of righe) {
      await vai(p, 'impostazioni');
      await p.click(`#vista .voce[href="${href}"]`);
      await finche(p, h => location.hash === h && document.getElementById('titolo').textContent !== 'Impostazioni', href);
      assert.equal(await p.textContent('#titolo'), nome);
    }
    // senza un indirizzo per il sostegno la riga non c'è, e la schermata lo dice senza pulsanti
    await vai(p, 'sostieni');
    assert.deepEqual([await p.locator('#vista a, #vista button').count(), (await p.textContent('#vista')).startsWith('Per ora non c\'è un modo')], [0, true]);
    await composta(p, 'sostieni');
  });

  await t.test('testo in tre grandezze: si applica subito, resta, e le schermate reggono anche la più grande', async () => {
    const normale = await p.evaluate(() => parseFloat(getComputedStyle(document.body).fontSize));
    for (const [valore, volte] of [['grande', 1.125], ['molto', 1.25]]) {
      await vai(p, 'impostazioni');
      await p.click('#testo-' + valore);
      assert.equal(await p.evaluate(() => parseFloat(getComputedStyle(document.body).fontSize)), normale * volte);
      for (const schermata of ['impostazioni', 'copia', 'fonti', 'guida']) { await vai(p, schermata); await composta(p, `${schermata}, testo ${valore}`); }
      await vai(p, 'copia');
      await importa(p, JSON.stringify(DATI)); await finestraAperta(p);
      await composta(p, 'anteprima, testo ' + valore);
      await p.keyboard.press('Escape'); await finestraChiusa(p);
    }
    await p.reload({ waitUntil: 'domcontentloaded' });
    await finche(p, () => document.querySelector('#vista > *'));
    assert.equal(await p.evaluate(() => document.documentElement.dataset.testo), 'molto');
    await vai(p, 'impostazioni');
    await p.click('#testo-normale');
  });

  await t.test('esporta: un solo file con dati, foto e PDF; il giorno si segna solo se la copia è partita', async () => {
    await vai(p, 'copia');
    assert.equal(await p.textContent('#ultima-copia'), 'nessuna');
    await composta(p, 'copia di sicurezza');
    // la copia non parte: lo dice, e il giorno non si segna
    await p.evaluate(() => { window.__crea = URL.createObjectURL; URL.createObjectURL = () => { throw new Error('memoria'); }; });
    await p.click('#esporta');
    await avvisoIntero(p, 'La copia non è riuscita');
    assert.deepEqual([await p.textContent('#ultima-copia'), await p.evaluate(() => D.imp.ultimaCopia === undefined), await p.locator('.avviso').count()], ['nessuna', true, 1]);
    await p.evaluate(() => { URL.createObjectURL = window.__crea; });
    await svuotaAvvisi(p);
    // mentre prepara lo dice, e un secondo tocco non ne fa partire un'altra
    await p.evaluate(() => { window.__leggi = fileInTesto; fileInTesto = async d => { await new Promise(ok => { window.__via = ok; }); fileInTesto = window.__leggi; return window.__leggi(d); }; });
    copia = await scarico(p, async () => { await p.click('#esporta'); await avvisoIntero(p, 'Preparo la copia...'); await p.click('#esporta'); await p.evaluate(() => window.__via()); });
    const pacco = JSON.parse(copia.testo);
    assert.deepEqual(pacco.file, { [FOTO]: 'data:image/jpeg;base64,' + Buffer.from('una foto').toString('base64'), [PDF]: 'data:application/pdf;base64,' + Buffer.from('un pdf').toString('base64') });
    await finche(p, () => [...document.querySelectorAll('.avviso')].some(a => a.textContent.startsWith('Copia esportata: ')));
    assert.deepEqual([await p.textContent('#ultima-copia'), await p.evaluate(k => JSON.parse(localStorage.getItem(k)).imp.ultimaCopia, CHIAVE), await p.locator('.avviso').count()], [italiana, oggi, 1]);
    await vai(p, 'impostazioni');
    assert.equal(await p.textContent('#apri-copia .riassunto'), italiana);
    await svuotaAvvisi(p);
    // un documento senza il suo file: la copia si fa, ma lo dice
    await p.evaluate(d => { D.documenti = [...D.documenti, d]; }, documento(MANCA, 'Senza file', 'application/pdf'));
    await vai(p, 'copia');
    await scarico(p, () => p.click('#esporta'));
    await avvisoIntero(p, 'Copia esportata, manca 1 file');
    await p.evaluate(id => { D.documenti = D.documenti.filter(d => d.id !== id); salva(); }, MANCA);
    await svuotaAvvisi(p);
  });

  await t.test('importa, Unisci: tornano dati e file; il giorno della mia copia resta il mio; Annulla rimette anche i file', async () => {
    await vai(p, 'copia');
    const nelFile = JSON.parse(copia.testo);
    nelFile.dati.imp.ultimaCopia = '2020-01-01';
    // qui: la foto è stata eliminata, il PDF è stato cambiato prima della versione nel file
    await p.evaluate(([foto, pdf]) => { togli('documenti', foto); D.documenti = D.documenti.map(d => (d.id === pdf ? { ...d, titolo: 'Vecchio', modificato: d.modificato - 5 } : d)); salva(); disegna(); }, [FOTO, PDF]);
    await p.evaluate(id => conDeposito('readwrite', d => d.delete(id)), FOTO);
    await scrivi(PDF, 'pdf di prima', 'application/pdf');
    const prima = await dati();
    await importa(p, JSON.stringify(nelFile)); await finestraAperta(p);
    assert.deepEqual(await p.evaluate(() => Object.fromEntries([...document.querySelectorAll('dialog .dato')].map(e => [...e.children].map(c => c.textContent)))),
      { File: 'copia.json', Dentro: '1 data, 2 documenti', Qui: '1 data, 1 documento', 'Porta di nuovo': '1 documento nuovo, 1 aggiornamento', 'Solo qui': '0 date, 0 documenti' });
    await composta(p, 'anteprima dell\'importazione');
    await p.click('dialog [data-i="importa"]');
    assert.equal(await p.textContent('.riquadro h3'), AIUTO.importa.titolo);
    await composta(p, 'anteprima con il riquadro');
    await p.click('dialog [data-i="importa"]');
    if (largo === 390) await immagine('importa');
    const sicurezza = JSON.parse((await scegli('#unisci')).testo);
    await avvisoIntero(p, 'Dati uniti');
    assert.equal(sicurezza.file[PDF], 'data:application/pdf;base64,' + Buffer.from('pdf di prima').toString('base64'), 'la copia automatica ha anche i file');
    assert.deepEqual([await legge(FOTO), await legge(PDF), await p.evaluate(() => [D.documenti.map(d => d.titolo).sort(), D.imp.ultimaCopia])],
      [['image/jpeg', 'una foto'], ['application/pdf', 'un pdf'], [['Esami del sangue', 'Mammografia'], oggi]]);
    await p.click('.avviso.con-azione button');
    await finche(p, async id => (await (await prendiFile(id)).text()) === 'pdf di prima', PDF);
    assert.equal(await dati(), prima);
    await svuotaAvvisi(p);
    // un documento più recente qui non prende il file vecchio della copia
    await p.evaluate(id => { D.documenti = D.documenti.map(d => (d.id === id ? { ...d, titolo: 'Rifatto', modificato: Date.now() } : d)); salva(); }, PDF);
    await importa(p, JSON.stringify(nelFile)); await scegli('#unisci');
    await avvisoIntero(p, 'Dati uniti');
    assert.deepEqual([await legge(PDF), await p.evaluate(id => D.documenti.find(d => d.id === id).titolo, PDF)], [['application/pdf', 'pdf di prima'], 'Rifatto']);
    await svuotaAvvisi(p);
  });

  await t.test('importa: se un file non entra, o non è una foto o un PDF, si dice e nulla cambia; una copia senza file resta valida', async () => {
    const nelFile = JSON.parse(copia.testo), prima = await dati();
    nelFile.dati.documenti = nelFile.dati.documenti.map(d => ({ ...d, modificato: Date.now() + 1000 }));
    await p.evaluate(id => { window.__metti2 = mettiFile; mettiFile = async (chi, blob) => (chi === id && (await blob.text()) === 'un pdf' ? false : window.__metti2(chi, blob)); }, PDF);
    await scrivi(FOTO, 'foto di prima', 'image/jpeg');
    await importa(p, JSON.stringify(nelFile)); await scegli('#sostituisci');
    await avvisoIntero(p, 'Manca spazio: nulla è cambiato');
    assert.deepEqual([await dati(), await legge(FOTO), await legge(PDF)], [prima, ['image/jpeg', 'foto di prima'], ['application/pdf', 'pdf di prima']], 'anche il file già scritto torna quello di prima');
    await p.evaluate(() => { mettiFile = window.__metti2; });
    await svuotaAvvisi(p);
    for (const rovinato of ['non è un file', 'data:text/html;base64,PGI+', 5]) {
      await importa(p, JSON.stringify({ ...nelFile, file: { ...nelFile.file, [PDF]: rovinato } })); await scegli('#sostituisci');
      await avvisoIntero(p, 'File rovinato: nulla è cambiato');
      assert.deepEqual([await dati(), await legge(FOTO), await legge(PDF)], [prima, ['image/jpeg', 'foto di prima'], ['application/pdf', 'pdf di prima']]);
      await svuotaAvvisi(p);
    }
    const { file, ...senza } = nelFile;
    await importa(p, JSON.stringify(senza)); await finestraAperta(p);
    assert.ok((await p.textContent('dialog .anteprima')).includes('Foto e PDF0 di 2'));
    await scegli('#sostituisci');
    await avvisoIntero(p, 'Dati sostituiti');
    assert.deepEqual(await legge(FOTO), ['image/jpeg', 'foto di prima'], 'il file che c\'era resta');
    await svuotaAvvisi(p);
  });

  await t.test('promemoria della copia: compare quando è ora, "Più tardi" lo rimanda di 7 giorni e poi torna, Esporta lo chiude', async () => {
    // la riga si guarda dentro la pagina, dove la metterà la casa
    const mostra = () => p.evaluate(() => { document.querySelectorAll('.promemoria-copia').forEach(e => e.remove()); const r = promemoriaCopia(); if (r) document.getElementById('vista').prepend(r); return r && r.querySelector('.testi').textContent; });
    await vai(p, 'copia');
    assert.equal(await mostra(), null, 'copia appena fatta');
    await p.evaluate(() => { D.imp.ultimaCopia = piuMesi(giorno(), -2); });
    const due = await p.evaluate(() => dataBreve(D.imp.ultimaCopia));
    assert.equal(await mostra(), 'Una copia di sicurezza?Ultima: ' + due);
    await composta(p, 'promemoria della copia');
    if (largo === 390) await immagine('promemoria-copia');
    await p.click('#copia-tardi');
    assert.equal(await mostra(), null, 'rimandato');
    await p.evaluate(() => { window.__giorno = giorno; giorno = q => (q ? window.__giorno(q) : piuGiorni(window.__giorno(), 7)); });
    assert.equal(await mostra(), 'Una copia di sicurezza?Ultima: ' + due, 'dopo 7 giorni torna');
    await p.evaluate(() => { giorno = window.__giorno; delete D.imp.copiaRimandata; });
    await p.click('#ricorda-mai');
    assert.equal(await mostra(), null, 'spento');
    await p.click('#ricorda-trimestre');
    assert.equal(await mostra(), null, 'ogni 3 mesi: non ancora');
    await p.click('#ricorda-mese');
    await mostra();
    await scarico(p, () => p.click('#copia-esporta'));
    await finche(p, () => D.imp.ultimaCopia === giorno());
    assert.equal(await mostra(), null, 'copia fatta');
    // se il salvataggio non riesce, la striscia lo dice
    await guasta(p);
    await p.click('#ricorda-mai');
    await finche(p, () => document.querySelector('#striscia p'));
    await ripara(p);
    await p.click('#ricorda-mese');
    assert.equal(await p.locator('#striscia p').count(), 0);
  });

  await t.test('consigli e fonti: versione, data, voci, fonti senza doppioni che si aprono fuori dall\'app', async () => {
    await vai(p, 'fonti');
    const attesi = await p.evaluate(() => [DATABASE.meta.versione, dataBreve(DATABASE.meta.data_verifica), String(DATABASE.checks.length + DATABASE.situazionali.length)]);
    assert.deepEqual(await p.locator('.data-grande').allTextContents(), attesi);
    assert.equal(await p.locator('#aggiorna-consigli').count(), await p.evaluate(() => (typeof controllaConsigli === 'function' ? 1 : 0)));
    assert.ok((await p.textContent('#vista')).endsWith('faro non è un medico e non sostituisce il parere del medico.'));
    await composta(p, 'fonti');
    assert.equal(await p.locator('#elenco-fonti a').count(), 7);
    await p.click('#altre-fonti');
    const fonti = await p.evaluate(() => [...document.querySelectorAll('#elenco-fonti a')].map(a => [a.href, a.target, a.rel]));
    assert.deepEqual([new Set(fonti.map(f => f[0])).size, fonti.every(([, dove, rel]) => dove === '_blank' && rel === 'noopener noreferrer'), await p.locator('#altre-fonti').count()], [await p.evaluate(() => fontiPrincipali().length), true, 0]);
    await composta(p, 'fonti, tutte');
  });

  const SPENTE = ['dropbox', 'chiVede', 'riprendi', 'dropboxAuto', 'soloWifi', 'promemoria', 'anticipo'];
  await t.test('Guida: in testa che cos\'è faro; le voci a gruppi, tutte e una volta sola', async () => {
    await vai(p, 'guida');
    assert.ok((await p.textContent('#vista > p')).startsWith('faro tiene insieme'));
    assert.deepEqual((await p.evaluate(() => [...document.querySelectorAll('#vista details')].map(d => d.id.slice(6)))).sort(), Object.keys(AIUTO).filter(n => !SPENTE.includes(n)).sort());
    await composta(p, 'guida');
    if (largo === 390 && tema === 'scuro') await immagine('guida');
  });
});
