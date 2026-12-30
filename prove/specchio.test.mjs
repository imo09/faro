// Prove del piano di sincronizzazione con Dropbox (src/27-specchio.js), senza rete.
import test from 'node:test';
import assert from 'node:assert/strict';
import { carica } from './carica.mjs';

const m = carica(['20-formati.js', '22-icone.js', '25-motore.js', '27-specchio.js']);
const doc = (id, extra = {}) => ({ id, titolo: 'Mammografia', data: '2025-03-14', cartella: 'seno', file: { tipo: 'application/pdf', peso: 10 }, ...extra });
const VIA = '/Documenti/Seno/2025/2025-03-14 Mammografia.pdf';
const rem = (id, path = VIA, extra = {}) => ({ id, path, hash: 'h', size: 10, ...extra });
const piano = x => JSON.parse(JSON.stringify(m('pianoSpecchio')({ documenti: [], eliminati: [], cartelle: [], legami: {}, remoti: [], locali: new Map(), ...x })));
const nomi = p => p.map(a => a.fai);
const L = { a: { id: 'r1', path: VIA, hash: 'h' } };

test('percorsi: gli stessi dell\'app, e il cammino inverso', () => {
  assert.equal(m('percorsoDi')(doc('a'), []), VIA);
  assert.equal(m('percorsoDi')(doc('a', { cartella: 'x' }), [{ id: 'x', nome: 'Papà / vista' }]), '/Documenti/Papà vista/2025/2025-03-14 Mammografia.pdf');
  assert.deepEqual({ ...m('daPercorso')(VIA) }, { cartella: 'Seno', data: '2025-03-14', titolo: 'Mammografia', tipo: 'application/pdf' });
  assert.deepEqual({ ...m('daPercorso')('/Documenti/analisi.JPG', '2026-05-02T10:00:00Z') }, { cartella: 'Altro', data: '2026-05-02', titolo: 'analisi', tipo: 'image/jpeg' });
});
test('tutto uguale: niente da fare', () => assert.deepEqual(piano({ documenti: [doc('a')], legami: L, remoti: [rem('r1')], locali: new Map([['a', 10]]) }), []));
test('documento nuovo: si carica; due con lo stesso nome non si coprono', () => {
  const p = piano({ documenti: [doc('a'), doc('b')], locali: new Map([['a', 10], ['b', 20]]) });
  assert.deepEqual(p.map(a => a.path), [VIA, VIA.replace('.pdf', ' (2).pdf')]);
});
test('su un dispositivo nuovo i file si scaricano', () => assert.deepEqual(nomi(piano({ documenti: [doc('a')], legami: L, remoti: [rem('r1')] })), ['scarica']));
test('caricamento interrotto: il file già arrivato si riconosce, non si raddoppia', () => {
  assert.deepEqual(nomi(piano({ documenti: [doc('a')], remoti: [rem('r1')], locali: new Map([['a', 10]]) })), ['lega']);
  assert.deepEqual(nomi(piano({ documenti: [doc('a')], remoti: [rem('r1')] })), ['lega', 'scarica']);
});
test('stesso nome ma file diverso: si tengono tutti e due', () => assert.deepEqual(nomi(piano({ documenti: [doc('a')], remoti: [rem('r1', VIA, { size: 99 })], locali: new Map([['a', 10]]) })), ['carica', 'adotta']));
test('titolo o cartella cambiati nell\'app: il file si sposta', () => {
  const p = piano({ documenti: [doc('a', { cartella: 'pelle' })], legami: L, remoti: [rem('r1')], locali: new Map([['a', 10]]) });
  assert.deepEqual([p[0].fai, p[0].da, p[0].a], ['sposta', VIA, VIA.replace('Seno', 'Pelle')]);
});
test('spostato a mano su Dropbox: l\'app lo segue; se sono cambiati tutti e due vale l\'app', () => {
  const remoti = [rem('r1', VIA.replace('Seno', 'Visite'))], locali = new Map([['a', 10]]);
  assert.deepEqual(nomi(piano({ documenti: [doc('a')], legami: L, remoti, locali })), ['segui']);
  assert.deepEqual(nomi(piano({ documenti: [doc('a', { cartella: 'pelle' })], legami: L, remoti, locali })), ['sposta']);
});
test('contenuto cambiato: vale chi l\'ha cambiato', () => {
  assert.deepEqual(nomi(piano({ documenti: [doc('a')], legami: L, remoti: [rem('r1', VIA, { hash: 'nuovo', size: 12 })], locali: new Map([['a', 10]]) })), ['scarica']);
  const p = piano({ documenti: [doc('a', { file: { tipo: 'application/pdf', peso: 15 } })], legami: L, remoti: [rem('r1')], locali: new Map([['a', 15]]) });
  assert.deepEqual([p[0].fai, p[0].sopra], ['carica', true]);
  // il documento dice che la versione buona pesa 10, come su Dropbox: qui c'è la vecchia, e non deve coprirla
  assert.deepEqual(nomi(piano({ documenti: [doc('a')], legami: L, remoti: [rem('r1')], locali: new Map([['a', 15]]) })), ['scarica']);
});
test('eliminato nell\'app: si elimina su Dropbox; eliminato a mano su Dropbox: torna, i documenti non si perdono', () => {
  assert.deepEqual(nomi(piano({ eliminati: [{ id: 'a' }], legami: L, remoti: [rem('r1')] })), ['elimina']);
  assert.deepEqual(nomi(piano({ documenti: [doc('a')], eliminati: [{ id: 'a' }], legami: L, remoti: [rem('r1')], locali: new Map([['a', 10]]) })), [], 'ripreso con Annulla: non si tocca');
  assert.deepEqual(nomi(piano({ documenti: [doc('a')], legami: L, locali: new Map([['a', 10]]) })), ['carica']);
});
test('un titolo che finisce con un numero fra parentesi non fa rinominare il file a ogni giro', () => {
  const via = VIA.replace('.pdf', ' (2).pdf');
  assert.deepEqual(piano({ documenti: [doc('a', { titolo: 'Mammografia (2)' })], legami: { a: { id: 'r1', path: via, hash: 'h' } }, remoti: [rem('r1', via)], locali: new Map([['a', 10]]) }), []);
});
test('file messi a mano: si adottano solo foto e PDF', () => {
  assert.deepEqual(piano({ remoti: [rem('r1', '/Documenti/Visite/2024/cuore.pdf'), rem('r2', '/Documenti/appunti.docx')] }).map(a => a.remoto.id), ['r1']);
});
