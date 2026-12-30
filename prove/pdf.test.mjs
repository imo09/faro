// Prove del PDF (src/26-pdf.js): si leggono, si uniscono e si rileggono PDF costruiti qui a mano, nelle forme che si trovano in giro.
// I PDF fatti da un browser vero sono in documenti-schermo.test.mjs.
import test from 'node:test';
import assert from 'node:assert/strict';
import { deflateSync } from 'node:zlib';
import { carica } from './carica.mjs';

const m = carica(['26-pdf.js'], { Blob, Response, DecompressionStream });
const uguale = (a, b) => assert.deepEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)));
const byte = t => new Uint8Array(Buffer.from(t, 'latin1')), testo = b => Buffer.from(b).toString('latin1');
const intero = parti => new Uint8Array(Buffer.concat(parti));
const apri = b => m('apriPdf')(b);
const flusso = (diz, dati) => `<<${diz} /Length ${dati.length}>>\nstream\n${dati}\nendstream`;

// classico(oggetti) -> un PDF con la tabella xref. Gli oggetti sono testi, il primo è il catalogo.
function classico(oggetti, extra = '') {
  let t = '%PDF-1.4\n';
  const posti = oggetti.map((o, k) => { const qui = t.length; t += `${k + 1} 0 obj\n${o}\nendobj\n`; return qui; }), qui = t.length;
  return byte(`${t}xref\n0 ${posti.length + 1}\n0000000000 65535 f \n${posti.map(p => String(p).padStart(10, '0') + ' 00000 n \n').join('')}trailer\n<</Size ${posti.length + 1} /Root 1 0 R ${extra}>>\nstartxref\n${qui}\n%%EOF`);
}
// moderno(oggetti) -> gli stessi, chiusi in un flusso di oggetti con un indice compresso e il predittore PNG "sopra"
function moderno(oggetti) {
  const inizi = []; let dentro = '';
  oggetti.forEach((o, k) => { inizi.push(`${k + 1} ${dentro.length}`); dentro += o + ' '; });
  const capo = inizi.join(' ') + ' ', n = oggetti.length, z = b => deflateSync(typeof b === 'string' ? Buffer.from(b, 'latin1') : b).toString('latin1');
  let t = '%PDF-1.5\n';
  const raccolta = t.length;
  t += `${n + 1} 0 obj\n${flusso(`/Type /ObjStm /N ${n} /First ${capo.length} /Filter /FlateDecode`, z(capo + dentro))}\nendobj\n`;
  const indice = t.length, righe = [[0, 0, 0], ...oggetti.map((_, k) => [2, n + 1, k]), [1, raccolta, 0], [1, indice, 0]].map(([a, b, c]) => [a, b >> 8, b & 255, c]);
  const filtrate = righe.flatMap((r, k) => [2, ...r.map((v, c) => (v - (k ? righe[k - 1][c] : 0)) & 255)]);
  t += `${n + 2} 0 obj\n${flusso(`/Type /XRef /W [1 2 1] /Size ${n + 3} /Root 1 0 R /Filter /FlateDecode /DecodeParms <</Predictor 12 /Columns 4>>`, z(Buffer.from(filtrate)))}\nendobj\nstartxref\n${indice}\n%%EOF`;
  return byte(t);
}
// due pagine: misure, risorse e verso stanno nei rami sopra
const ALBERO = ['<</Type /Catalog /Pages 2 0 R>>', '<</Type /Pages /Kids [3 0 R 5 0 R] /Count 2 /MediaBox [0 0 300 400] /Resources <</Font <</F1 6 0 R>>>> /Rotate 90>>',
  '<</Type /Pages /Parent 2 0 R /Kids [4 0 R] /Count 1 /MediaBox [0 0 100 200]>>', '<</Type /Page /Parent 3 0 R>>', '<</Type /Page /Parent 2 0 R /Rotate 0>>', '<</Type /Font /Subtype /Type1 /BaseFont /Helvetica>>'];

test('legge le tre forme dell\'indice; misure, risorse e verso si ereditano', async () => {
  for (const [forma, b] of [['tabella', classico(ALBERO)], ['compressa', moderno(ALBERO)]]) {
    const { pagine, risolvi } = await apri(b);
    uguale(pagine.map(p => [p['/MediaBox'], p['/Rotate']]), [[[0, 0, 100, 200], 90], [[0, 0, 300, 400], 0]]);
    assert.equal((await risolvi(pagine[0]['/Resources']['/Font']['/F1']))['/BaseFont'], '/Helvetica', forma);
  }
  // un aggiornamento in coda: la pagina 5 cambia, il resto viene dalla parte vecchia attraverso /Prev
  const vecchio = testo(classico(ALBERO)), prev = vecchio.lastIndexOf('xref\n0'), posto = vecchio.length + 1;
  const nuovo = `${vecchio}\n5 0 obj\n<</Type /Page /MediaBox [0 0 50 60]>>\nendobj\n`;
  const { pagine } = await apri(byte(`${nuovo}xref\n5 1\n${String(posto).padStart(10, '0')} 00000 n \ntrailer\n<</Size 7 /Root 1 0 R /Prev ${prev}>>\nstartxref\n${nuovo.length}\n%%EOF`));
  uguale(pagine.map(p => p['/MediaBox']), [[0, 0, 100, 200], [0, 0, 50, 60]]);
});

test('le parole del PDF: testi con parentesi, nomi, numeri, rimandi, commenti', () => {
  const Lettore = m('LettorePdf'), valore = t => new Lettore(byte(t)).valore();
  uguale(valore('<< /A (uno (due) \\) tre) /B<4a>/C[1 0 R -2.5 .5 7 8]% nota\n/D true /E null>>'), { '/A': '(uno (due) \\) tre)', '/B': '<4a>', '/C': [{ n: 1 }, -2.5, 0.5, 7, 8], '/D': true, '/E': null });
  for (const rotto of ['(aperta', '[1 2', '<</A 1', 'ciao', '']) assert.throws(() => valore(rotto), rotto);
  assert.equal(m('scriviPdf')({ '/A': [1, 0.1234567, null, true], '/B': new (m('RifPdf'))(3) }), '<</A [1 0.123457 null true] /B 3 0 R>>');
});

test('i cinque predittori PNG', () => {
  const togli = m('togliPredittore'), originale = [[10, 20, 30], [15, 25, 200], [1, 2, 3], [9, 8, 7], [50, 60, 70]];
  const paeth = (a, b, c) => { const p = a + b - c, [x, y, z] = [a, b, c].map(v => Math.abs(p - v)); return x <= y && x <= z ? a : y <= z ? b : c; };
  const scritte = originale.flatMap((r, k) => [k, ...r.map((v, i) => { const a = i ? r[i - 1] : 0, su = k ? originale[k - 1][i] : 0, an = k && i ? originale[k - 1][i - 1] : 0; return (v - [0, a, su, (a + su) >> 1, paeth(a, su, an)][k]) & 255; })]);
  uguale([...togli(new Uint8Array(scritte), { '/Predictor': 15, '/Columns': 3 })], originale.flat());
});

const JPEG = Uint8Array.from([0xff, 0xd8, 0xff, 0xe0, 0, 4, 1, 1, 0xff, 0xc0, 0, 17, 8, 0x03, 0x20, 0x04, 0xb0, 3, 1, 0x11, 0, 2, 0x11, 1, 3, 0x11, 1, 0xff, 0xd9]);   // 1200 x 800, solo la testata
const dati = (documenti, controlli = []) => ({ creato: '30/12/2026', profilo: 'femminile, 52 anni', controlli, documenti: documenti.map((b, k) => ({ titolo: 'Documento ' + (k + 1), tipo: 'Referto - Seno', data: '14/03/2025', byte: b })) });
const crea = async (...a) => { const r = await m('creaFascicolo')(dati(...a)); return { ...r, b: intero(r.parti) }; };
const scritto = b => [...testo(b).matchAll(/<([0-9a-f]+)> Tj/g)].map(x => Buffer.from(x[1], 'hex').toString('latin1'));

test('fascicolo: prima pagina, poi i documenti in ordine; ciò che non si legge resta a parte e non lascia nulla a metà', async () => {
  const protetto = classico(ALBERO, '/Encrypt <</Filter /Standard>>'), rotto = byte('%PDF-1.4\nniente'), monco = classico(ALBERO).slice(0, 300);
  const mezzo = classico([...ALBERO.slice(0, 5), '(aperta']);   // si legge fino al carattere, poi no
  const r = await crea([JPEG, protetto, classico(ALBERO), rotto, monco, mezzo, moderno(ALBERO)]);
  uguale([r.pagine, r.aParte], [6, [1, 3, 4, 5]]);
  const { pagine, risolvi } = await apri(r.b);
  uguale(pagine.map(p => p['/MediaBox'].slice(2)), [[595.28, 841.89], [841.89, 595.28], [100, 200], [300, 400], [100, 200], [300, 400]]);
  uguale(pagine.map(p => p['/Rotate'] || 0), [0, 0, 90, 0, 90, 0]);
  for (const p of pagine.slice(2)) assert.equal((await risolvi(p['/Resources']['/Font']['/F1']))['/BaseFont'], '/Helvetica');
  const foto = await risolvi(pagine[1]['/Resources']['/XObject']['/Foto']);
  uguale([foto.diz['/Width'], foto.diz['/Height'], foto.dati.length], [1200, 800, JPEG.length]);
  const parole = scritto(r.b);
  assert.equal(parole.filter(p => p.includes('(a\u00a0parte)')).length, 4);
  assert.ok(parole.includes('1 di 6') && parole.includes('nautargo') && parole.some(p => p.includes('Non è un referto medico.')));
  // ogni posto scritto nell'indice porta davvero al suo oggetto
  const t = testo(r.b), righe = t.slice(+t.match(/startxref\n(\d+)/)[1]).match(/\d{10} 00000 n /g);
  righe.forEach((riga, k) => assert.ok(t.startsWith(`${k + 1} 0 obj`, +riga.slice(0, 10)), 'oggetto ' + (k + 1)));
});

test('ciò che sta sopra la pagina (campi compilati, timbri) diventa disegno; collegamenti e note nascoste no', async () => {
  const forma = flusso('/Type /XObject /Subtype /Form /BBox [0 0 10 20] /Matrix [1 0 0 1 5 5]', '0 0 10 20 re f');
  const b = classico(['<</Type /Catalog /Pages 2 0 R>>', '<</Type /Pages /Kids [3 0 R] /Count 1>>',
    '<</Type /Page /Parent 2 0 R /MediaBox [0 0 200 200] /Contents 4 0 R /Annots [<</Subtype /Widget /P 3 0 R /Rect [100 50 120 90] /AS /Si /AP <</N <</Si 5 0 R /No 4 0 R>>>>>> <</Subtype /Link /Rect [0 0 9 9] /A <</URI (altrove)>>>> <</Subtype /Stamp /F 2 /Rect [0 0 9 9] /AP <</N 5 0 R>>>> <</Subtype /Widget /Rect [0 0 0 0] /AP <</N 5 0 R>>>>]>>',
    flusso('', 'q 2 0 0 2 0 0 cm'), forma]);
  const { pagine, risolvi } = await apri((await crea([b])).b), p = pagine[1], pezzi = [];
  for (const c of p['/Contents']) pezzi.push(testo((await risolvi(c)).dati));
  uguale(pezzi, ['q\n', 'q 2 0 0 2 0 0 cm', '\nQ\nq 2 0 0 2 90 40 cm /Nota0 Do Q\n']);
  assert.equal(testo((await risolvi(p['/Resources']['/XObject']['/Nota0'])).dati), '0 0 10 20 re f');
  assert.equal(p['/Annots'], undefined);
});

test('molti controlli: la tabella continua, ripete titolo e testate, e nulla esce dal fondo', async () => {
  const controlli = Array.from({ length: 70 }, (_, k) => ({ nome: 'Controllo ' + k, ultima: '09/02/2026', ritmo: 'ogni 1-5 anni per età' })), r = await crea([], controlli), parole = scritto(r.b);
  assert.equal(r.pagine, 3);
  assert.equal(parole.filter(p => p === 'Controlli segnati').length, 3);
  for (let k = 0; k < 70; k++) assert.equal(parole.filter(p => p === 'Controllo ' + k).length, 1);
  for (const x of testo(r.b).matchAll(/ (\d+(?:\.\d+)?) Td/g)) assert.ok(+x[1] >= 30 && +x[1] <= 810, x[0]);
  assert.ok(parole.includes('3 di 3') && !parole.includes('Documenti allegati'));
});

test('parole: lettere accentate, segni che la codifica non ha, righe che vanno a capo', () => {
  const codice = t => Buffer.from(m('codicePdf')(t).slice(1, -1), 'hex').toString('latin1'), righe = m('righePdf');
  assert.equal(codice('Età, perché: più'), 'Età, perché: più');
  assert.equal(codice('Eta\u0300'), 'Età');
  assert.equal(codice('10 \u20ac \u201cs\u00ec\u201d \u0219 \u{1F600}?'), '10 \x80 \x93s\u00ec\x94 s ??');
  uguale(righe('uno due tre', '/Cifre', 10, 43), ['uno due', 'tre']);
  uguale(righe('uno abcdefghij', '/Cifre', 10, 30), ['uno', 'abcde', 'fghij']);
  uguale(righe('', '/Forte', 10, 30), ['']);
});

test('un PDF guasto in un punto qualsiasi non blocca: o si unisce, o resta a parte', async () => {
  let seme = 7;
  const caso = n => (seme = (seme * 48271) % 2147483647) % n;
  for (const sano of [classico(ALBERO), moderno(ALBERO)]) for (let giro = 0; giro < 150; giro++) {
    const b = sano.slice();
    for (let k = 0; k < 3; k++) b[caso(b.length)] = caso(256);
    const r = await crea([b]);
    assert.equal(r.pagine > 1, !r.aParte.length);
    assert.equal((await apri(r.b)).pagine.length, r.pagine);
  }
});
