// Prove a schermo di profilo, casa (Quadro e Rotta), consigli, scheda, "Segna fatto", situazioni e cosa non serve.
import assert from 'node:assert/strict';
import { giri, CHIAVE, INDIRIZZO, AIUTO, pausa, finche, apri, vai, senzaAvvio, finestraChiusa, finestraAperta, avvisoIntero, svuotaAvvisi, guasta, ripara, composta } from './banco.mjs';

// le date dei dati di prova si contano da oggi, così la prova vale in qualsiasi giorno: fa(24, 5) è 24 mesi e 5 giorni fa
const due = n => String(n).padStart(2, '0');
const fa = (mesi, giorni = 0) => { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() - mesi); d.setDate(10); d.setDate(d.getDate() - giorni); return `${d.getFullYear()}-${due(d.getMonth() + 1)}-${due(d.getDate())}`; };
const giorniFa = n => { const d = new Date(); d.setDate(d.getDate() - n); return `${d.getFullYear()}-${due(d.getMonth() + 1)}-${due(d.getDate())}`; };
const ANNO = new Date().getFullYear() - 52;
const fatto = (id, voce, data, nota = '') => ({ id, voce, data, nota, modificato: 1 });
const PIENI = { schema: 1, profilo: { anno: ANNO, sesso: 'F', perAltri: false, modificato: 1 }, cartelle: [], eliminati: [], imp: {},
  fatti: [fatto('f1', 'A03', fa(11)), fatto('f2', 'A08', fa(6)), fatto('f3', 'B04', fa(26)), fatto('f4', 'B03', fa(22), 'Portare gli esami di prima'), fatto('f5', 'B03', fa(46), 'Prima volta'),
    fatto('f6', 'A04', fa(50)), fatto('f7', 'B02', fa(40)), fatto('f8', 'A05', fa(15)), fatto('f9', 'A06', giorniFa(20))],
  documenti: [{ id: 'd1', titolo: 'Mammografia', tipo: 'referto', data: fa(22), cartella: 'seno', voce: 'B03', nota: '', file: { tipo: 'application/pdf', peso: 9 }, modificato: 1 }] };
const conDati = (contesto, dati) => contesto.addInitScript(([k, v]) => { if (localStorage.getItem(k) === null) localStorage.setItem(k, v); }, [CHIAVE, JSON.stringify(dati)]);
const testo = (p, dove) => p.evaluate(d => { const e = document.querySelector(d); return e && e.innerText.replace(/\s+/g, ' ').trim(); }, dove);
const salvati = p => p.evaluate(k => JSON.parse(localStorage.getItem(k)), CHIAVE);
const annulla = async p => { await p.click('.avviso .btn'); await finche(p, () => !document.querySelector('.avviso.con-azione')); };
const VIETATE = /raccomanda|prescritt|dovresti|\bdevi\b|[\u2012-\u2015\u00b7]|\bundefined\b|\bnull\b|\bNaN\b|\[object|\b[ABCS]\d\d\b/i;   // anche i codici interni del database non si mostrano
const parole = async (p, dove) => assert.equal(((await p.evaluate(() => document.body.innerText)).match(VIETATE) || [])[0], undefined, 'parole fuori posto: ' + dove);
const guarda = async (p, dove) => { await composta(p, dove); await parole(p, dove); };
const conTesto = async (p, grandezza, corpo) => { await p.evaluate(g => { document.documentElement.dataset.testo = g; }, grandezza); await corpo(); await p.evaluate(() => { document.documentElement.dataset.testo = 'normale'; }); };

giri('profilo', async ({ t, p, largo, alto, immagine }) => {
  await apri(p);
  const passoOra = () => testo(p, '.quadretti');

  await t.test('prima apertura: a tutto schermo, tre domande, tutto a vista, indietro senza perdere le risposte', async () => {
    assert.deepEqual(await p.evaluate(() => [document.querySelector('.barra').checkVisibility(), document.getElementById('navigazione').hidden]), [false, true]);
    assert.equal(await passoOra(), '1 di 3');
    assert.equal(await testo(p, '.domanda h2'), 'Per chi accendiamo la luce?');
    assert.ok(await p.evaluate(() => document.getElementById('avanti').getBoundingClientRect().bottom <= innerHeight), 'Avanti nella prima schermata');
    await immagine('profilo-1');
    await guarda(p, 'profilo 1');
    await p.click('[data-i="profilo"]');
    assert.equal(await testo(p, '.riquadro p'), AIUTO.profilo.breve);
    await composta(p, 'profilo 1 con la spiegazione');
    await p.keyboard.press('Escape');
    await p.click('#perAltri-true');
    await p.click('#avanti');
    assert.equal(await passoOra(), '2 di 3');
    assert.equal(await p.evaluate(() => document.activeElement.textContent), 'Anno di nascita', 'il fuoco passa alla domanda nuova');
    await p.goBack();   // il tasto Indietro del telefono torna alla domanda prima
    await finche(p, () => document.querySelector('.quadretti').textContent === '1 di 3');
    assert.equal(await p.getAttribute('#perAltri-true', 'aria-pressed'), 'true');
    await p.click('#avanti');
  });

  await t.test('anno: solo dai 18 anni, con parole calme accanto; più e meno; si resta sulla domanda finché non va', async () => {
    const questo = new Date().getFullYear(), prova = async v => { await p.fill('.anno input', v); await p.click('#avanti'); return testo(p, '#profilo-errore'); };
    assert.match(await prova(''), /quattro cifre/);
    assert.match(await prova('74'), /quattro cifre/);
    assert.match(await prova(String(questo + 1)), /quattro cifre/);
    assert.match(await prova('abcd'), /quattro cifre/);
    assert.match(await prova(String(questo - 17)), /dai 18 anni in su/);
    await guarda(p, 'profilo 2 con l\'avviso');
    await p.fill('.anno input', '1974');
    await p.click('[aria-label="Un anno dopo"]'); await p.click('[aria-label="Un anno dopo"]'); await p.click('[aria-label="Un anno prima"]');
    assert.deepEqual([await p.inputValue('.anno input'), await testo(p, '#profilo-errore')], ['1975', ''], 'cambiando l\'anno l\'avviso va via');
    await immagine('profilo-2');
    await conTesto(p, 'molto', () => guarda(p, 'profilo 2, testo molto grande'));
    await p.click('#avanti');
    assert.equal(await passoOra(), '3 di 3');
    await p.click('#domanda-prima');
    await finche(p, () => document.querySelector('.anno input'));
    assert.equal(await p.inputValue('.anno input'), '1975', 'tornando indietro la risposta resta');
    await p.keyboard.press('Escape');
    await p.click('#avanti');
  });

  await t.test('sesso: senza scelta lo dice; una ricarica non fa perdere le risposte; alla fine compare la casa e i passi delle domande si restituiscono', async () => {
    await p.click('#avanti');
    assert.match(await testo(p, '#profilo-errore'), /Scegli una delle tre/);
    await guarda(p, 'profilo 3');
    await conTesto(p, 'molto', () => guarda(p, 'profilo 3, testo molto grande'));
    await p.reload(); await senzaAvvio(p);
    assert.equal(await passoOra(), '3 di 3');
    await p.click('#sesso-E');
    await immagine('profilo-3');
    await p.click('#avanti');
    await finche(p, () => document.getElementById('quadro-segnare'));
    const { profilo } = await salvati(p);
    assert.deepEqual([profilo.anno, profilo.sesso, profilo.perAltri, profilo.modificato > 0], [1975, 'E', true, true]);
    assert.deepEqual(await p.evaluate(() => [document.querySelector('.barra').checkVisibility(), document.getElementById('navigazione').hidden, !history.state.domanda]), [true, false, true]);
  });

  await t.test('da Impostazioni: profilo già compilato, tre passi, si torna da dove si è venuti; date e documenti restano', async () => {
    await p.evaluate(() => { metti('fatti', { voce: 'A03', data: giorno(), nota: '' }); salva(); });
    await vai(p, 'impostazioni');
    await vai(p, 'profilo');
    assert.deepEqual(await p.evaluate(() => [document.querySelector('.barra').checkVisibility(), document.querySelector('#perAltri-true').ariaPressed]), [true, 'true']);
    await guarda(p, 'profilo da Impostazioni');
    await p.click('#avanti'); await p.click('#avanti');
    assert.equal(await p.getAttribute('#sesso-E', 'aria-pressed'), 'true');
    await p.click('#sesso-M');
    assert.equal(await testo(p, '#avanti'), 'Salva');
    await p.click('#avanti');
    await finche(p, () => location.hash === '#impostazioni');
    await avvisoIntero(p, 'Profilo salvato');
    const d = await salvati(p);
    assert.deepEqual([d.profilo.sesso, d.fatti.length], ['M', 1]);
    // uscire a metà non cambia nulla, e la volta dopo si riparte dal profilo vero
    await vai(p, 'profilo');
    await p.click('#perAltri-false');
    await p.click('#indietro');
    await finche(p, () => location.hash === '#impostazioni');
    await vai(p, 'profilo');
    assert.equal(await p.getAttribute('#perAltri-true', 'aria-pressed'), 'true');
    assert.equal((await salvati(p)).profilo.perAltri, true);
  });

  await t.test('senza profilo ogni schermata che ne ha bisogno mostra le domande; se non si salva lo dice la striscia', async () => {
    await p.evaluate(k => { D.profilo = null; salva(); }, CHIAVE);
    for (const dove of ['consigli', 'scheda/B03', 'situazioni', 'documenti']) { await vai(p, dove); assert.ok(await p.$('.profilo'), dove); }
    await vai(p, 'non-serve'); assert.equal(await p.$('.profilo'), null);
    await vai(p, '');
    await guasta(p);
    await p.click('#avanti'); await p.fill('.anno input', '1980'); await p.click('#avanti'); await p.click('#sesso-F'); await p.click('#avanti');
    await finche(p, () => document.getElementById('quadro-segnare'));
    assert.match(await testo(p, '#striscia'), /Non salvato/);
    await ripara(p);
  });
});

giri('casa', async ({ t, p, contesto, largo, alto, immagine }) => {
  await conDati(contesto, PIENI);
  await apri(p);

  await t.test('quadro: quattro riquadri che contano giusto, uno solo acceso, prossima tappa, documenti, autoascolto', async () => {
    const atteso = await p.evaluate(() => Object.values(quadroDi(D.profilo, D.fatti)).map(v => String(v.length)));
    assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll('.quadrato .cifra')].map(e => e.textContent)), atteso);
    assert.deepEqual(atteso, ['1', '2', '5', '4']);
    assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll('.quadrato.acceso')].map(e => e.id)), ['quadro-riprendere']);
    assert.match(await testo(p, '#quadro-presto'), /^Presto da rifare 2 Pressione, Mammografia$/);
    assert.match(await testo(p, '#quadro-regola'), /e altri 3$/);
    assert.match(await testo(p, '#vista'), /La prossima tappa Pressione/);
    assert.match(await testo(p, '#vista'), /Documenti Ultimo: Mammografia, .* 1 /);
    assert.match(await testo(p, '#vista'), /Autoascolto di \S+ Seno, pelle Fatto/);
    await immagine('casa');
    await guarda(p, 'quadro');
    await conTesto(p, 'molto', () => guarda(p, 'quadro, testo molto grande'));
  });

  await t.test('un riquadro apre il suo elenco; da lì alla scheda, e Indietro torna alla casa in un passo', async () => {
    await p.click('#quadro-presto');
    await finestraAperta(p);
    assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll('dialog .nome')].map(e => e.textContent)), ['Pressione', 'Mammografia']);
    await immagine('casa-foglio');
    await guarda(p, 'foglio del quadro');
    await p.click('dialog a[href="#scheda/B03"]');
    await finche(p, () => location.hash === '#scheda/B03' && !document.querySelector('dialog'));
    await pausa(80);
    assert.equal(await testo(p, '#titolo'), 'Mammografia');
    await p.goBack();
    await finche(p, () => location.hash === '' && document.getElementById('quadro-presto'));
    assert.equal(await p.evaluate(() => !!(history.state && history.state.finestra)), false);
    await p.click('#quadro-segnare'); await finestraAperta(p);
    await p.click('dialog [aria-label="Chiudi"]'); await finestraChiusa(p);
  });

  await t.test('autoascolto: "Fatto" segna i gesti che mancano, Annulla li toglie', async () => {
    const quanti = () => p.evaluate(() => D.fatti.filter(f => f.voce[0] === 'C').length);
    await p.click('#autoascolto-fatto');
    await avvisoIntero(p, 'Autoascolto segnato');
    assert.deepEqual([await quanti(), /fatto questo mese/.test(await testo(p, '#vista')), await p.$('#autoascolto-fatto')], [2, true, null]);
    await guarda(p, 'autoascolto fatto');
    await annulla(p);
    assert.deepEqual([await quanti(), !!(await p.$('#autoascolto-fatto'))], [0, true]);
  });

  await t.test('"Hai il referto?": Aggiungi passa i dati giusti; "No, grazie" non lo chiede più, e si annulla', async () => {
    assert.match(await testo(p, '#vista'), /Visita della pelle: hai il referto\?/);
    const passati = await p.evaluate(() => { let visti; nuovoDocumento = d => { visti = d; }; document.getElementById('referto-si').click(); return visti; });
    assert.deepEqual(passati, { voce: 'A06', data: giorniFa(20), titolo: 'Visita della pelle', cartella: 'pelle' });
    await p.click('#referto-no');
    assert.equal(await p.$('#referto-no'), null);
    assert.equal((await salvati(p)).fatti.find(f => f.id === 'f9').senzaReferto, true);
    await annulla(p);
    assert.ok(await p.$('#referto-no'));
  });

  await t.test('rotta: i titoli stanno sopra le loro date, OGGI in mezzo, "Altre N" apre e richiude', async () => {
    await p.click('#casa-rotta');
    assert.equal((await salvati(p)).imp.casa, 'rotta', 'la vista si ricorda');
    const righe = () => p.evaluate(() => [...document.querySelectorAll('.rotta > *')].map(e => (e.matches('.tappa') ? 'tappa' : e.matches('.altre-righe') ? e.textContent : e.textContent.split(' -')[0])));
    const r = await righe(), oggi = r.indexOf('Oggi');
    assert.equal(r[0], 'Alle spalle');
    assert.equal(r[oggi + 1], 'Davanti a te', 'il titolo viene prima delle tappe future');
    assert.equal(r[oggi + 2], 'tappa');
    assert.deepEqual([r.slice(0, oggi).filter(v => v === 'tappa').length, r.slice(oggi).filter(v => v === 'tappa').length], [5, 5], 'le ultime quattro più quella da riprendere; le prime cinque');
    assert.deepEqual(r.filter(v => /^Altre/.test(v)), ['Altre 3', 'Altre 2']);
    const date = await p.evaluate(() => { const { spalle, davanti } = rottaDi(D.profilo, D.fatti), o = giorno(); return [spalle.every(t => t.data <= o), davanti.every(t => t.data >= o)]; });
    assert.deepEqual(date, [true, true]);
    await immagine('rotta');
    await guarda(p, 'rotta');
    await conTesto(p, 'molto', () => guarda(p, 'rotta, testo molto grande'));
    await p.click('#altri-davanti'); await p.click('#altri-spalle');
    assert.equal((await righe()).filter(v => v === 'tappa').length, 15);
    await p.click('#altri-davanti'); await p.click('#altri-spalle');
    assert.equal((await righe()).filter(v => v === 'tappa').length, 10);
    await p.click('#casa-quadro');
  });

  await t.test('primo avvio: invito a segnare, trattini al posto degli zeri, anche nella rotta', async () => {
    await p.evaluate(() => { D.fatti = []; D.documenti = []; salva(); disegna(); });
    assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll('.quadrato .cifra')].map(e => e.textContent)), ['-', '-', '-', '12']);
    assert.match(await testo(p, '#vista'), /Parti da qui Segna quello che hai già fatto .* Vedi i consigli \(12\) .* Aggiungi il primo con il \+ 0/);
    assert.equal(await p.$('#autoascolto-fatto'), null);
    await immagine('casa-vuota');
    await guarda(p, 'casa vuota');
    await p.click('#casa-rotta');
    assert.match(await testo(p, '#vista'), /Vedi i consigli \(12\)/);
    await guarda(p, 'rotta vuota');
    await p.click('.parti .btn');
    await finche(p, () => location.hash === '#consigli');
  });
});

giri('consigli', async ({ t, p, contesto, largo, alto, immagine }) => {
  await conDati(contesto, PIENI);
  await apri(p);

  await t.test('per gruppo: sezioni chiudibili, prime righe e "Altri N"; numeri uguali al motore', async () => {
    await p.click('a[href="#consigli"].scheda-basso');
    await finche(p, () => document.getElementById('gruppo-ritmi'));
    assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll('#vista .sezione, #vista .gruppo > .voce')].map(e => (e.open ? '*' : '') + (e.querySelector('.sezione-titolo') || e.querySelector('.nome')).textContent)),
      ['*Ritmi', 'Tappe dell\'età', 'Autoascolto', 'Ti riguarda?', 'In valutazione in Europa', 'Cosa non serve di routine']);
    assert.equal(await testo(p, '.testa .conta'), '12 per te');
    assert.deepEqual(await p.evaluate(() => [document.querySelectorAll('#gruppo-ritmi .voce').length, document.getElementById('altri-ritmi').textContent, document.querySelector('#gruppo-ritmi .nome').textContent]), [4, 'Altri 5', 'Pressione']);
    await immagine('consigli');
    await guarda(p, 'consigli per gruppo');
    await p.click('#altri-ritmi');
    assert.equal(await p.locator('#gruppo-ritmi .voce').count(), 9);
    await p.click('#gruppo-tappe summary');
    assert.equal(await p.locator('#gruppo-tappe .voce').count(), 3);
    await vai(p, 'consigli');
    await guarda(p, 'consigli tutti aperti');
    await conTesto(p, 'molto', () => guarda(p, 'consigli, testo molto grande'));
  });

  await t.test('per area: nessun consiglio si perde, l\'elenco si apre, la scelta si ricorda; "entrambi" vede i consigli dei due', async () => {
    await p.click('#consigli-area');
    assert.equal((await salvati(p)).imp.consigli, 'area');
    const conti = () => p.evaluate(() => [[...document.querySelectorAll('.area .mono')].reduce((s, e) => s + +e.textContent, 0), consigliPer(D.profilo).filter(c => c.asse).length]);
    const [a, b] = await conti(); assert.equal(a, b);
    await immagine('consigli-aree');
    await guarda(p, 'consigli per area');
    await conTesto(p, 'molto', () => guarda(p, 'consigli per area, testo molto grande'));
    await p.click('#area-sangue'); await finestraAperta(p);
    assert.equal(await p.locator('dialog .voce').count(), 3);
    await guarda(p, 'foglio di un\'area');
    await p.keyboard.press('Escape'); await finestraChiusa(p);
    assert.equal(await p.$('#area-urologia'), null);
    await p.evaluate(() => { D.profilo = { ...D.profilo, sesso: 'E' }; salva(); disegna(); });
    const [c, d] = await conti(); assert.equal(c, d);
    assert.deepEqual([!!(await p.$('#area-urologia')), !!(await p.$('#area-ginecologia'))], [true, true]);
    await p.evaluate(() => { D.profilo = { ...D.profilo, sesso: 'F' }; salva(); disegna(); });
    await p.click('#consigli-gruppo');
  });

  await t.test('scheda: date, ritmo per esteso ed età, testi del database, documenti, fonte con il suo collegamento', async () => {
    await vai(p, 'scheda/B03');
    await p.evaluate(() => scrollTo(0, 0));
    const v = await testo(p, '#vista'), c = await p.evaluate(() => { const c = consiglioDi('B03'); return { ...c, url: c.url_fonte }; });
    assert.match(v, /Seno - tappa dell'età presto da rifare/);
    assert.match(v, /Ultima volta \d\d\/\d\d\/\d{4} Prossima [a-z]+ \d{4} ogni 2 anni - da 50 a 69 anni/);
    for (const parte of ['serve_a', 'svolgimento', 'preparazione', 'durata', 'previene', 'specialista']) assert.ok(v.includes(c.descrizione_lunga[parte]), parte);
    assert.ok(v.includes(c.nota_regionale), 'nota regionale');
    assert.deepEqual(await p.evaluate(() => { const a = document.querySelector('.fonte a'); return [a.getAttribute('href'), a.target, a.rel, document.querySelector('#vista a[href="#documento/d1"] .nome').textContent]; }), [c.url, '_blank', 'noopener noreferrer', 'Mammografia']);
    assert.match(v, /Ultimo controllo: \d\d\/\d\d\/\d{4}(?!,)/);
    // chi non è stato letto sulla pagina lo dice
    assert.deepEqual(await p.evaluate(() => ['pagina', 'estratto'].map(verifica => fonteDi({ ...consiglioDi('B03'), verifica }).textContent.includes('su estratti della pagina'))), [false, true]);
    await immagine('scheda');
    await guarda(p, 'scheda');
    await conTesto(p, 'molto', () => guarda(p, 'scheda, testo molto grande'));
    await p.click('[data-i="ritmo"]'); await composta(p, 'scheda con la spiegazione'); await p.keyboard.press('Escape');
    assert.deepEqual(await p.evaluate(() => { let visti; nuovoDocumento = d => { visti = d; }; document.getElementById('aggiungi-referto').click(); return visti; }), { voce: 'B03', titolo: 'Mammografia', cartella: 'seno' });
  });

  await t.test('date segnate: si eliminano e tornano con Annulla; la nota si salva scrivendo e resta con la sua data', async () => {
    const date = () => p.evaluate(() => D.fatti.filter(f => f.voce === 'B03').map(f => f.id).sort());
    assert.match(await testo(p, '.date-segnate'), /Prima volta/);
    await p.click('.date-segnate li:first-child button');
    await avvisoIntero(p, 'Data eliminata');
    assert.deepEqual([await date(), (await salvati(p)).fatti.some(f => f.id === 'f4'), /da riprendere/.test(await testo(p, '#vista'))], [['f5'], false, true]);
    await guarda(p, 'scheda da riprendere');
    await annulla(p);
    assert.deepEqual([await date(), (await salvati(p)).fatti.find(f => f.id === 'f4').nota, (await salvati(p)).eliminati.length], [['f4', 'f5'], 'Portare gli esami di prima', 0]);
    await p.fill('textarea', 'Centro di via Roma');
    assert.equal((await salvati(p)).fatti.find(f => f.id === 'f4').nota, 'Centro di via Roma');
    assert.equal(await testo(p, '#B03-nota .sezione-riassunto'), 'scritta');
    await p.fill('textarea', '');
    assert.equal(await testo(p, '#B03-nota .sezione-riassunto'), 'nessuna');
    assert.equal((await salvati(p)).fatti.length, 9);
  });

  await t.test('segna fatto: la prossima segue la data, niente giorni futuri, avviso con Annulla', async () => {
    await p.click('#segna'); await finestraAperta(p);
    const oggi = giorniFa(0), prossima = () => testo(p, '.prossima');
    assert.equal(await p.inputValue('#segna-quando'), oggi);
    assert.match(await prossima(), new RegExp(`^Prossima [a-z]+ ${+oggi.slice(0, 4) + 2}$`));
    await immagine('segna');
    await guarda(p, 'segna fatto');
    await conTesto(p, 'molto', () => guarda(p, 'segna fatto, testo molto grande'));
    await p.fill('#segna-quando', giorniFa(-3));
    assert.equal(await p.isVisible('.prossima'), false);
    await p.click('#segna-conferma');
    assert.match(await testo(p, 'dialog .errore'), /fra la nascita e oggi/);
    await guarda(p, 'segna fatto con l\'avviso');
    await p.fill('#segna-quando', fa(1));
    assert.match(await prossima(), new RegExp(`${+fa(1).slice(0, 4) + 2}$`));
    await p.fill('#segna-nota', 'Tutto bene');
    await p.click('#segna-conferma');
    await finestraChiusa(p);
    await avvisoIntero(p, 'Segnato: Mammografia');
    const messo = (await salvati(p)).fatti.find(f => f.nota === 'Tutto bene');
    assert.deepEqual([messo.voce, messo.data, (await p.evaluate(() => location.hash))], ['B03', fa(1), '#scheda/B03']);
    assert.match(await testo(p, '#vista'), /in regola/);
    // lo stesso giorno non si segna due volte
    await p.evaluate(() => segnaFatto('B03')); await finestraAperta(p);
    await p.fill('#segna-quando', fa(1));
    await p.click('#segna-conferma'); await finestraChiusa(p);
    assert.deepEqual((await salvati(p)).fatti.filter(f => f.voce === 'B03' && f.data === fa(1)).map(f => f.nota), ['Tutto bene']);
    await svuotaAvvisi(p);
    await p.evaluate(id => { togli('fatti', id); salva(); disegna(); }, messo.id);
    assert.equal((await salvati(p)).fatti.length, 9);
    // un indirizzo scritto male porta alla casa, e poi si torna qui
    for (const storto of ['%E0', '100%', 'constructor']) { await p.evaluate(h => { location.hash = h; }, storto); await finche(p, h => location.hash === '#' + h && !!document.querySelector('#vista .segmenti, #vista .griglia'), storto); }
    await vai(p, 'scheda/B03');
  });

  await t.test('segna fatto con il referto: prima il documento, poi la data; se non si salva il foglio resta aperto; Annulla toglie tutti e due', async () => {
    // al posto delle due funzioni dei documenti, due finte che rispettano il contratto
    await p.evaluate(() => {
      scegliAllegato = async tipo => ({ blob: new Blob(['x'], { type: 'image/jpeg' }), nome: 'una-foto-con-un-nome-molto-molto-lungo-' + tipo + '.jpg' });
      salvaDocumento = async (d, blob) => { window.__dato = { ...d, pesa: blob.size, fatti: D.fatti.length }; if (window.__pieno) return null; const doc = metti('documenti', { ...d, file: { tipo: blob.type, peso: blob.size } }); return salva() ? doc : null; };
      window.__pieno = true;
    });
    await p.click('#segna'); await finestraAperta(p);
    await p.click('#allega-foto');
    await p.waitForSelector('#togli-allegato');
    await guarda(p, 'segna fatto con un allegato');
    await p.click('#togli-allegato'); await p.click('#allega-file'); await p.waitForSelector('#togli-allegato');
    await p.fill('#segna-quando', fa(1));
    await p.click('#segna-conferma');
    await finche(p, () => /non si è salvato/.test(document.querySelector('dialog .errore').textContent));
    assert.equal((await salvati(p)).fatti.length, 9, 'senza documento la data non è segnata');
    await guarda(p, 'documento non salvato');
    await p.evaluate(() => { window.__pieno = false; });
    await p.click('#segna-conferma');
    await finestraChiusa(p);
    assert.deepEqual(await p.evaluate(() => window.__dato), { titolo: 'Mammografia', tipo: 'referto', data: fa(1), cartella: 'seno', voce: 'B03', nota: '', pesa: 1, fatti: 9 });
    assert.deepEqual(await p.evaluate(() => [D.fatti.length, D.documenti.length]), [10, 2]);
    await annulla(p);
    const d = await salvati(p);
    assert.deepEqual([d.fatti.length, d.documenti.length], [9, 1]);
  });

  await t.test('se non si salva, nessun avviso dice che è segnato: parla la striscia', async () => {
    await svuotaAvvisi(p);
    await guasta(p);
    await p.click('#segna'); await finestraAperta(p); await p.click('#segna-conferma'); await finestraChiusa(p);
    assert.deepEqual([await p.locator('.avviso').count(), /Non salvato/.test(await testo(p, '#striscia'))], [0, true]);
    await ripara(p);
    await p.evaluate(() => salva());
  });

  await t.test('ogni scheda del database si apre composta; ciò che è in valutazione e le condizioni non si segnano', async () => {
    const ids = await p.evaluate(() => tuttiIConsigli().filter(c => !c.rimanda_a).map(c => c.id)), siSegna = [];
    for (const id of ids) { await vai(p, 'scheda/' + id); await guarda(p, 'scheda ' + id); if (await p.$('#segna')) siSegna.push(id); }
    assert.deepEqual(ids.filter(id => !siSegna.includes(id)), ['B07', 'B08', 'B09', 'B11', 'S03', 'S04', 'S05']);
    // una data segnata su un consiglio che per età non vale più resta, senza stato né prossima tappa
    await p.evaluate(() => { metti('fatti', { voce: 'B01', data: '2003-05-04', nota: '' }); salva(); });
    await vai(p, 'scheda/B01');
    assert.match(await testo(p, '#vista'), /^Ginecologia - tappa dell'età Ultima volta 04\/05\/2003 ogni 3 anni/);
  });

  await t.test('"Ti riguarda?" e "Cosa non serve": si apre e si legge, nessuna domanda e nessun controllo', async () => {
    await vai(p, 'situazioni');
    assert.equal(await p.locator('#vista details').count(), 7);
    assert.equal(await p.locator('#vista input, #vista textarea, #vista select, #vista [aria-pressed], #vista [role="switch"]').count(), 0);
    assert.equal(await p.locator('#vista .fonte a[href^="https://"]').count(), 7);
    await immagine('situazioni');
    await guarda(p, 'situazioni');
    await conTesto(p, 'molto', () => guarda(p, 'situazioni, testo molto grande'));
    await p.click('a[href="#scheda/S01"]');
    await finche(p, () => location.hash === '#scheda/S01');
    await vai(p, 'non-serve');
    assert.equal(await p.locator('#vista details').count(), await p.evaluate(() => DATABASE.non_raccomandati_di_routine.voci.length));
    assert.equal(await p.locator('#vista .fonte a').count(), 1);
    await immagine('non-serve');
    await guarda(p, 'cosa non serve');
  });

  await t.test('un indirizzo con la chiave apre quella situazione; le "i" si spengono e tutto resta composto', async () => {
    await p.goto(INDIRIZZO + '#situazioni/S08'); await p.reload(); await senzaAvvio(p);
    assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll('#vista details[open]')].map(e => e.id)), ['situazione-S08']);
    await p.evaluate(() => imposta('aiuti', false));
    for (const dove of ['', 'consigli', 'scheda/B03', 'situazioni']) { await vai(p, dove); await composta(p, dove + ' senza icone'); }
  });
});
