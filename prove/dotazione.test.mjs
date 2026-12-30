// Prove dei calcoli della dotazione: quando ricordare la copia di sicurezza, elenco delle fonti. Senza pagina e senza browser.
import test from 'node:test';
import assert from 'node:assert/strict';
import { carica } from './carica.mjs';

const m = carica(['20-formati.js', '22-icone.js', '24-consigli.js', '25-motore.js', '30-archivio.js', '40-aiuto.js', '70-impostazioni.js', '72-copia.js']);
const alle = data => new Date(data + 'T12:00:00').getTime();
const dati = (imp, ...quando) => m('controlla')({ fatti: quando.map((q, i) => ({ id: 'f' + i, voce: 'A03', data: '2020-01-01', modificato: alle(q) })), imp });
const dovuta = (d, oggi) => m('copiaDovuta')(d, oggi);

test('promemoria della copia: il tempo si conta dall\'ultima copia', () => {
  const mese = dati({ ultimaCopia: '2026-11-30' }, '2026-01-10');
  assert.deepEqual([dovuta(mese, '2026-12-29'), dovuta(mese, '2026-12-30'), dovuta(mese, '2027-06-01')], [false, true, true]);
  const tre = dati({ ricordaCopia: 'trimestre', ultimaCopia: '2026-11-30' }, '2026-01-10');
  assert.deepEqual([dovuta(tre, '2027-02-27'), dovuta(tre, '2027-02-28')], [false, true]);
  assert.equal(dovuta(dati({ ricordaCopia: 'mai', ultimaCopia: '2020-01-01' }, '2020-01-01'), '2026-12-30'), false);
});

test('promemoria della copia: chi non ne ha mai fatta una lo vede un mese dopo la prima cosa segnata, mai senza dati', () => {
  const mai = dati({}, '2026-12-20', '2026-11-15');   // vale quando è stata segnata, non la data dell'esame
  assert.deepEqual([dovuta(mai, '2026-12-14'), dovuta(mai, '2026-12-15')], [false, true]);
  assert.equal(dovuta(dati({ ricordaCopia: 'trimestre' }, '2026-11-15'), '2026-12-15'), true);
  assert.equal(dovuta(dati({}), '2030-01-01'), false);
  const documento = m('controlla')({ fatti: [], documenti: [{ id: 'd', titolo: 'Referto', data: '2026-01-01', cartella: 'seno', modificato: alle('2026-11-15') }] });
  assert.equal(dovuta(documento, '2026-12-15'), true, 'bastano i documenti');
});

test('promemoria della copia: "Più tardi" lo rimanda, poi torna', () => {
  const d = dati({ ultimaCopia: '2026-10-01', copiaRimandata: '2026-12-20' }, '2026-01-10');
  assert.deepEqual([dovuta(d, '2026-12-19'), dovuta(d, '2026-12-20'), dovuta(d, '2027-03-01')], [false, true, true]);
});

test('fonti: ogni indirizzo del database una volta sola, prima quelle usate da più voci', () => {
  const fonti = m('fontiPrincipali()'), base = m('DATABASE');
  const attesi = new Set([...base.checks, ...base.situazionali, base.non_raccomandati_di_routine].map(v => v.url_fonte).filter(Boolean));
  assert.deepEqual([...fonti].map(f => f.indirizzo).sort(), [...attesi].sort());
  assert.ok(fonti.every((f, i) => f.nome && (!i || fonti[i - 1].voci >= f.voci)));
});

test('Guida: i gruppi nominano solo voci che esistono, ognuna una volta', () => {
  const nomi = [...m('GUIDA')].flatMap(([, voci]) => [...voci]), aiuto = m('AIUTO');
  assert.deepEqual(nomi.filter(n => !aiuto[n]), []);
  assert.equal(new Set(nomi).size, nomi.length);
});
