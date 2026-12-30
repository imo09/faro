// Prove del motore dei consigli (src/25-motore.js) e della forma dei dati (src/30-archivio.js).
import test from 'node:test';
import assert from 'node:assert/strict';
import { carica, depositoFinto, leggi } from './carica.mjs';

const MOTORE = ['20-formati.js', '22-icone.js', '24-consigli.js', '25-motore.js', '30-archivio.js'];
const uguale = (a, b) => assert.deepEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)));
const m = carica(MOTORE), OGGI = '2026-12-30';
const F52 = { anno: 1974, sesso: 'F' }, M52 = { anno: 1974, sesso: 'M' }, E52 = { anno: 1974, sesso: 'E' };
const finto = (extra = {}) => ({ id: 'X', asse: 'A', tipo_offerta: 'III', sesso_target: 'tutti', eta_min: 18, eta_max: null, mesi: [{ sesso: 'tutti', da_eta: 18, mesi: 24 }], ...extra });
const stato = (c, data, profilo = F52) => m('situazioneDi')(c, profilo, data ? [{ id: '1', voce: 'X', data }] : [], OGGI);

test('date: mesi e giorni, anche a cavallo di fine mese e di anno', () => {
  const piuMesi = m('piuMesi'), valida = m('dataValida');
  assert.equal(piuMesi('2026-01-31', 1), '2026-02-28');
  assert.equal(piuMesi('2027-08-31', 6), '2028-02-29');
  assert.equal(piuMesi('2026-12-30', 3), '2027-03-30');
  assert.equal(piuMesi('2026-01-15', -1), '2025-12-15');
  assert.equal(m('piuGiorni')('2026-12-30', 7), '2027-01-06');
  assert.deepEqual([valida('2026-02-29'), valida('2028-02-29'), valida('2026-13-01'), valida('30/12/2026'), valida('')], [false, true, false, false, false]);
  assert.deepEqual([m('dataBreve')(OGGI), m('meseBreve')(OGGI), m('meseLungo')('2027-03-01')], ['30/12/2026', 'dic 2026', 'marzo 2027']);
});

test('database: ogni voce ha area, nome breve, ritmo, fonte e gruppo', () => {
  const aree = Object.keys(m('AREE')), db = m('DATABASE'), voci = m('tuttiIConsigli')();
  assert.equal(voci.length, 33);
  assert.equal(new Set(voci.map(c => c.id)).size, 33);
  for (const c of voci) {
    assert.ok(aree.includes(c.area), c.id + ': area ' + c.area);
    assert.ok(c.nome_breve && c.nome_breve.length <= 28, c.id + ': nome breve');
    assert.ok(c.ritmo_breve && c.ritmo_breve.length <= 24, c.id + ': ritmo breve');
    assert.ok(c.mesi === null || (c.mesi.length && c.mesi.every((r, i) => r.mesi > 0 && r.da_eta >= 0 && ['tutti', 'F', 'M'].includes(r.sesso) && (!i || r.da_eta >= c.mesi[i - 1].da_eta))), c.id + ': regole dei mesi');
    assert.ok(c.fonte, c.id + ': fonte');
    assert.match(c.url_fonte, /^https:\/\//, c.id + ': link della fonte');
    assert.ok(m('GRUPPI')[m('gruppoDi')(c)], c.id + ': gruppo');
    assert.ok(m('dataValida')(c.data_revisione), c.id + ': data di rilettura');
  }
  assert.match(db.meta.versione, /^\d+\.\d+$/);
  const testi = leggi('docs/faro_prevenzione_db.json');
  assert.equal(testi.match(/[\u2012-\u2015\u00b7]/), null, 'niente lineette lunghe né punti mediani');
});

test('consigli per età e sesso', () => {
  const ids = (p, g) => m('consigliPer')(p, g).map(c => c.id);
  assert.ok(ids(F52).includes('B03') && !ids(M52).includes('B03'), 'la mammografia riguarda il seno femminile');
  assert.ok(ids(M52).includes('B08') && !ids(F52).includes('B08'));
  assert.ok(ids(E52).includes('B03') && ids(E52).includes('B08'), 'con "entrambi" valgono tutti e due');
  assert.ok(ids({ anno: 1998, sesso: 'F' }).includes('B01') && !ids({ anno: 1998, sesso: 'F' }).includes('B02'));
  for (const p of [F52, M52, E52]) assert.ok(!ids(p, 'situazioni').includes('S02'), 'S02 rimanda a B07 e non si ripete');
  assert.ok(ids(F52, 'valutazione').every(id => m('consiglioDi')(id).tipo_offerta === 'IV'));
});

test('stati: da segnare, in regola, presto da rifare, da riprendere, con i loro confini', () => {
  assert.equal(stato(finto(), null).stato, 'segnare');
  assert.deepEqual([stato(finto(), '2026-01-10').stato, stato(finto(), '2026-01-10').prossima], ['regola', '2028-01-10']);
  assert.equal(stato(finto(), '2025-03-30').stato, 'regola', 'a tre mesi esatti è ancora in regola');
  assert.equal(stato(finto(), '2025-03-29').stato, 'presto');
  assert.equal(stato(finto(), '2024-12-30').stato, 'presto', 'il giorno stesso non è passato');
  assert.equal(stato(finto(), '2024-12-29').stato, 'riprendere');
  assert.deepEqual([stato(finto({ mesi: null }), '2010-01-01').stato, stato(finto({ mesi: null }), '2010-01-01').prossima], ['regola', null], 'una volta sola');
  assert.deepEqual([stato(finto({ eta_max: 53 }), '2026-06-01').stato, stato(finto({ eta_max: 53 }), '2026-06-01').prossima], ['regola', null], 'la fascia finisce prima della prossima tappa');
});

test('autoascolto: mai in ritardo', () => {
  const c = finto({ asse: 'C', mesi: [{ sesso: 'tutti', da_eta: 18, mesi: 1 }] });
  assert.equal(stato(c, null).stato, 'quando');
  assert.equal(stato(c, '2020-01-01').stato, 'quando');
  assert.equal(stato(c, '2026-12-01').stato, 'fatto');
  assert.ok(!Object.values(m('quadroDi')(F52, [], OGGI)).flat().some(v => v.consiglio.asse === 'C'), 'non entra nel quadro');
});

test('ritmo: segue età e sesso; con "entrambi" vale il più largo', () => {
  const c = finto({ mesi: [{ sesso: 'tutti', da_eta: 18, mesi: 60 }, { sesso: 'M', da_eta: 40, mesi: 24 }, { sesso: 'F', da_eta: 50, mesi: 24 }] });
  const mesi = (anno, sesso) => m('mesiDi')(c, { anno, sesso }, OGGI);
  assert.deepEqual([mesi(1996, 'F'), mesi(1981, 'M'), mesi(1981, 'F'), mesi(1981, 'E'), mesi(1974, 'E')], [60, 24, 60, 60, 24]);
  assert.equal(m('mesiDi')(finto({ mesi: null }), E52, OGGI), null);
});

test('compleanno: un ritmo più stretto non rende in ritardo ciò che era in regola', () => {
  const c = { id: 'X', asse: 'A', eta_min: 18, sesso_target: 'tutti', mesi: [{ sesso: 'tutti', da_eta: 18, mesi: 36 }, { sesso: 'tutti', da_eta: 40, mesi: 12 }] };
  const prossima = (data, oggi) => { const s = m('situazioneDi')(c, { anno: 1987, sesso: 'F' }, [{ id: '1', voce: 'X', data }], oggi); return [s.stato, s.prossima]; };
  assert.deepEqual(prossima('2024-06-10', '2026-12-31'), ['regola', '2027-06-10']);
  assert.deepEqual(prossima('2024-06-10', '2027-01-01'), ['regola', '2027-06-10'], 'resta la data che si vedeva');
  assert.deepEqual(prossima('2026-11-10', '2027-01-01'), ['regola', '2028-01-01'], 'il ritmo nuovo conta dall\'inizio della fascia');
  assert.deepEqual(prossima('2027-02-10', '2027-03-01'), ['regola', '2028-02-10']);
  assert.deepEqual(prossima('2022-06-10', '2027-01-01'), ['riprendere', '2025-06-10'], 'ciò che era già passato resta');
  assert.deepEqual([1987, 1997].map(anno => m('ritmoDi')({ ...c, ritmo_breve: 'ogni 1-3 anni' }, { anno: new Date().getFullYear() - (anno === 1987 ? 45 : 30), sesso: 'F' })), ['ogni anno', 'ogni 3 anni']);
});

test('quadro e rotta: ogni consiglio in un solo stato, date in ordine', () => {
  const fatti = [{ id: '1', voce: 'A03', data: '2020-02-01' }, { id: '2', voce: 'A03', data: '2026-02-10' }, { id: '3', voce: 'B03', data: '2025-02-14' }, { id: '4', voce: 'B04', data: '2024-10-07' }];
  const q = m('quadroDi')(F52, fatti, OGGI), tutti = Object.values(q).flat();
  assert.equal(tutti.length, m('daSegnarePer')(F52).length);
  assert.deepEqual([...q.presto.map(v => v.consiglio.id)].sort(), ['A03', 'B03']);
  assert.deepEqual([...q.riprendere.map(v => v.consiglio.id)], ['B04']);
  const r = m('rottaDi')(F52, fatti, OGGI);
  assert.deepEqual([...r.spalle.map(v => v.consiglio.id)], ['B04', 'B03', 'A03'], 'alle spalle l\'ultima volta di ciascuno');
  assert.deepEqual([...r.davanti.map(v => v.consiglio.id)], ['A03', 'B03'], 'davanti solo le date che devono ancora venire');
});

test('referto: si ricorda solo dopo una settimana, per due mesi, e se non c\'è', () => {
  const attesi = (data, documenti = []) => m('refertiAttesi')([{ id: '1', voce: 'B03', data }], documenti, OGGI).length;
  assert.deepEqual([attesi('2026-12-29'), attesi('2026-12-23'), attesi('2026-10-31'), attesi('2026-10-30')], [0, 1, 1, 0]);
  assert.equal(attesi('2026-12-20', [{ voce: 'B03', data: '2026-12-22' }]), 0);
});

test('nomi dei file: data, titolo senza segni che i sistemi rifiutano, estensione vera', () => {
  const nome = m('nomeFile');
  assert.equal(nome({ data: '2025-03-14', titolo: 'Mammografia', file: { tipo: 'application/pdf' } }), '2025-03-14 Mammografia.pdf');
  assert.equal(nome({ data: '2025-03-14', titolo: ' a/b: "c"? ', file: { tipo: 'image/jpeg' } }), '2025-03-14 a b c.jpg');
  assert.equal(nome({ data: '2025-03-14', titolo: '...', file: { tipo: 'image/png' } }), '2025-03-14 Documento.png');
});

test('dati: forma controllata, dati sbagliati riconosciuti e mai sovrascritti', () => {
  assert.equal(m('riassuntoDati')(m('datiNuovi')()), '0 date, 0 documenti');
  for (const grezzo of ['{"fatti":"tanti"}', '{"fatti":[{"id":"a","voce":"A03","data":"ieri"}]}', '{"fatti":[],"documenti":[{"id":"a","titolo":"x","data":"2026-01-01"}]}', '{"fatti":[],"profilo":{"anno":"1974","sesso":"F"}}']) {
    const deposito = depositoFinto({ '{{NOME}}-dati': grezzo }), n = carica(MOTORE, { localStorage: deposito });
    assert.equal(n('leggiArchivio')().esito, 'illeggibile', grezzo);
    assert.equal(n('salvaArchivio')(n('datiNuovi')()), false);
    assert.equal(deposito.mappa.get('{{NOME}}-dati'), grezzo);
  }
});

test('unione: vince la modifica più recente, un\'eliminazione non torna indietro, e si dice a parole', () => {
  const d = (documenti, eliminati = [], extra = {}) => m('controlla')({ fatti: [], documenti: documenti.map(([id, titolo, modificato]) => ({ id, titolo, modificato, data: '2026-01-01', cartella: 'seno', tipo: 'referto' })), eliminati, ...extra });
  const miei = d([['a', 'A', 1], ['b', 'B', 5]], [{ id: 'z', modificato: 9 }]), altri = d([['a', 'A nuovo', 3], ['c', 'C', 1], ['z', 'Z', 2]], [{ id: 'b', modificato: 7 }]);
  const insieme = m('unisciDati')(miei, altri);
  uguale(insieme.documenti.map(v => v.titolo).sort(), ['A nuovo', 'C']);
  assert.equal(m('novitaUnione')(miei, altri), '1 documento nuovo, 1 aggiornamento, 1 eliminazione');
  uguale(m('unisciDati')(insieme, altri), insieme);
  // chi importa una copia riprende anche ciò che aveva eliminato
  assert.ok(m('unisciDati')(miei, m('daImportare')(miei, altri)).documenti.some(v => v.id === 'z'));
  const p = (modificato, anno) => d([], [], { profilo: { anno, sesso: 'F', modificato } });
  assert.equal(m('unisciDati')(p(1, 1970), p(2, 1980)).profilo.anno, 1980);
  assert.equal(m('unisciDati')(p(2, 1970), p(1, 1980)).profilo.anno, 1970);
});
