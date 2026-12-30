// Prove del servizio su Cloudflare (servizio/index.js) e delle date dei promemoria (src/86-promemoria.js), senza rete.
import test from 'node:test';
import assert from 'node:assert/strict';
import servizio, { firma, mandaAvvisi, controllaLink } from '../servizio/index.js';
import { carica } from './carica.mjs';

const ORIGINE = 'https://faro.nautargo.com', PUSH = 'https://fcm.googleapis.com/fcm/send/abc';
const { privateKey, publicKey } = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
function ambiente() {
  const mappa = new Map();
  return { CHIAVE_PRIVATA: chiave, AVVISI: { mappa,
    async get(k) { return mappa.has(k) ? mappa.get(k).v : null; }, async put(k, v, o = {}) { mappa.set(k, { v, m: o.metadata }); }, async delete(k) { mappa.delete(k); },
    async list({ prefix }) { return { keys: [...mappa].filter(([k]) => k.startsWith(prefix)).map(([name, { m }]) => ({ name, metadata: m })), list_complete: true }; } } };
}
const chiave = JSON.stringify(await crypto.subtle.exportKey('jwk', privateKey));
const chiedi = (env, method, corpo, origine = ORIGINE) => servizio.fetch(new Request('https://x.dev/promemoria', { method, headers: { Origin: origine }, body: corpo && JSON.stringify(corpo) }), env);
async function conRete(risposta, fai) { const vera = globalThis.fetch, viste = []; globalThis.fetch = async (u, o) => { viste.push([String(u), o]); return risposta(String(u)); }; try { await fai(viste); } finally { globalThis.fetch = vera; } }

test('iscrizione: si conservano solo indirizzo e date future', async () => {
  const env = ambiente();
  assert.equal((await chiedi(env, 'PUT', { indirizzo: PUSH, date: ['2020-01-01', '2999-02-01', '2999-01-01'], esame: 'x' })).status, 204);
  const [{ v, m }] = env.AVVISI.mappa.values();
  assert.deepEqual([JSON.parse(v), m], [{ indirizzo: PUSH, date: ['2999-01-01', '2999-02-01'] }, { prossima: '2999-01-01' }]);
  assert.equal((await chiedi(env, 'DELETE', { indirizzo: PUSH })).status, 204);
  assert.equal(env.AVVISI.mappa.size, 0);
});
test('richieste rifiutate: altri siti, indirizzi qualsiasi, date sbagliate', async () => {
  const env = ambiente();
  assert.equal((await chiedi(env, 'PUT', { indirizzo: PUSH, date: [] }, 'https://altro.it')).status, 405);
  for (const corpo of [{ indirizzo: 'https://altro.it/x', date: [] }, { indirizzo: 'https://fcm.googleapis.com.altro.it/', date: [] }, { indirizzo: PUSH, date: ['domani'] }, { indirizzo: PUSH }, 5]) assert.equal((await chiedi(env, 'PUT', corpo)).status, 400);
  assert.equal(env.AVVISI.mappa.size, 0);
});
test('firma: valida, per quel servizio di notifica, con scadenza', async () => {
  const [, t, k] = /^vapid t=([^,]+), k=(.+)$/.exec(await firma(PUSH, ambiente(), 1000000));
  const [a, b, s] = t.split('.');
  assert.ok(await crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, publicKey, Buffer.from(s, 'base64url'), Buffer.from(a + '.' + b)));
  assert.deepEqual(JSON.parse(Buffer.from(b, 'base64url')), { aud: 'https://fcm.googleapis.com', exp: 44200, sub: ORIGINE });
  assert.equal(k, Buffer.from(await crypto.subtle.exportKey('raw', publicKey)).toString('base64url'));
});
test('invio: solo a chi tocca, senza contenuto; iscrizioni finite tolte; guasti riprovati', async () => {
  const env = ambiente(), metti = (n, date) => env.AVVISI.put('avviso:' + n, JSON.stringify({ indirizzo: PUSH + n, date }), { metadata: { prossima: date[0] } });
  await metti('a', ['2026-01-10', '2026-05-01']); await metti('b', ['2026-02-01']); await metti('c', ['2026-01-09']); await metti('d', ['2026-01-10']);
  await conRete(u => new Response(null, { status: u.endsWith('c') ? 410 : u.endsWith('d') ? 500 : 201 }), async viste => {
    assert.equal(await mandaAvvisi(env, '2026-01-10'), 1);
    assert.equal(viste.length, 3);
    assert.ok(viste.every(([, o]) => o.body === undefined));
  });
  const m = env.AVVISI.mappa;
  assert.deepEqual([m.get('avviso:a').m.prossima, m.has('avviso:b'), m.has('avviso:c'), m.has('avviso:d')], ['2026-05-01', true, false, true]);
});
test('link delle fonti: elenca quelli che non rispondono, con le voci', async () => {
  const env = ambiente(), db = { meta: { versione: '1.0' }, checks: [{ id: 'A', url_fonte: 'https://a.it/' }, { id: 'B', url_fonte: 'https://b.it/' }], situazionali: [{ id: 'C', url_fonte: 'https://b.it/' }] };
  await conRete(u => (u.endsWith('.json') ? Response.json(db) : new Response(null, { status: u.includes('b.it') ? 404 : 200 })), () => controllaLink(env));
  assert.deepEqual(JSON.parse(await env.AVVISI.get('link')).da_guardare, [{ url: 'https://b.it/', stato: 404, voci: ['B', 'C'] }]);
});
test('date dei promemoria: anticipo scelto, referto dopo una settimana, niente se spenti', () => {
  const m = carica(['20-formati.js', '22-icone.js', '24-consigli.js', '25-motore.js', '30-archivio.js', '86-promemoria.js']);
  const dati = imp => m('controlla')({ profilo: { anno: 1974, sesso: 'F' }, fatti: [{ id: '1', voce: 'B03', data: '2026-12-28' }], imp: { promemoria: true, ...imp } });
  const avvisi = imp => ({ ...m('avvisiDi')(dati(imp), '2026-12-30') });
  assert.deepEqual(avvisi({}), { '2027-01-04': 'referto', '2028-11-28': 'tappa' });
  assert.deepEqual(avvisi({ anticipo: 'settimana', dopoVisita: false }), { '2028-12-21': 'tappa' });
  assert.deepEqual(avvisi({ promemoria: false }), {});
});
test('consigli scaricati: entrano solo interi e più nuovi', () => {
  const m = carica(['20-formati.js', '22-icone.js', '24-consigli.js', '25-motore.js', '87-consigli-nuovi.js']), valido = m('consigliValidi'), db = () => JSON.parse(JSON.stringify(m('DATABASE')));
  assert.ok(valido(db()));
  for (const guasta of [d => { d.checks[0].url_fonte = 'javascript:alert(1)'; }, d => { d.checks[0].area = 'x'; }, d => { delete d.situazionali; }, d => { d.checks[1].id = d.checks[0].id; }, d => { d.checks[0].mesi = [{ mesi: 0 }]; }]) { const d = db(); guasta(d); assert.ok(!valido(d)); }
  assert.deepEqual([m('piuNuova')('1.10', '1.9') > 0, m('piuNuova')('1.3', '1.3'), m('piuNuova')('1.2', '2.0') < 0], [true, 0, true]);
});
