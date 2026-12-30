// SERVIZIO di faro su Cloudflare (scelta 94): manda i promemoria e controlla i link delle fonti.
// Non sa chi usa l'app né di quale esame si tratta: conserva solo l'indirizzo tecnico delle notifiche e le date in cui avvisare.
// Il database dei consigli non passa da qui: l'app lo chiede al suo stesso sito.

const ORIGINE = 'https://faro.nautargo.com', CONSIGLI = ORIGINE + '/consigli.json';
// si scrive solo ai servizi di notifica dei browser, mai a un indirizzo qualsiasi
const AMMESSI = /^https:\/\/(fcm\.googleapis\.com|web\.push\.apple\.com|updates\.push\.services\.mozilla\.com|[\w-]+\.notify\.windows\.com)\//;
const DATE_MASSIME = 60;

const testo = byte => btoa(String.fromCharCode(...new Uint8Array(byte))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const daScritto = t => testo(new TextEncoder().encode(t));
const oggi = () => new Date().toISOString().slice(0, 10);
const chiaveDi = async indirizzo => 'avviso:' + testo(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(indirizzo)));

// Firma VAPID: dice al servizio di notifica chi scrive. La chiave privata è un segreto di Cloudflare.
export async function firma(indirizzo, env, adesso = Date.now()) {
  const jwk = JSON.parse(env.CHIAVE_PRIVATA), chiave = await crypto.subtle.importKey('jwk', jwk, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
  const corpo = daScritto(JSON.stringify({ typ: 'JWT', alg: 'ES256' })) + '.' + daScritto(JSON.stringify({ aud: new URL(indirizzo).origin, exp: Math.floor(adesso / 1000) + 43200, sub: ORIGINE }));
  const segno = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, chiave, new TextEncoder().encode(corpo));
  const byte = t => Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
  return `vapid t=${corpo}.${testo(segno)}, k=${testo(new Uint8Array([4, ...byte(jwk.x), ...byte(jwk.y)]))}`;
}

async function registra(richiesta, env) {
  let d;
  try { d = await richiesta.json(); } catch (e) { return 400; }
  if (!d || typeof d.indirizzo !== 'string' || d.indirizzo.length > 1000 || !AMMESSI.test(d.indirizzo)) return 400;
  const chiave = await chiaveDi(d.indirizzo);
  if (richiesta.method === 'DELETE') { await env.AVVISI.delete(chiave); return 204; }
  if (!Array.isArray(d.date) || d.date.length > DATE_MASSIME || !d.date.every(g => /^\d{4}-\d\d-\d\d$/.test(g))) return 400;
  const date = [...new Set(d.date)].filter(g => g > oggi()).sort();
  if (date.length) await env.AVVISI.put(chiave, JSON.stringify({ indirizzo: d.indirizzo, date }), { metadata: { prossima: date[0] } });
  else await env.AVVISI.delete(chiave);
  return 204;
}

// ogni giorno: chi ha una data arrivata riceve una notifica vuota; le date passate si cancellano, le iscrizioni finite anche
export async function mandaAvvisi(env, giorno = oggi()) {
  let cursor, mandati = 0;
  do {
    const pagina = await env.AVVISI.list({ prefix: 'avviso:', cursor });
    for (const { name, metadata } of pagina.keys) {
      if (metadata.prossima > giorno) continue;
      const { indirizzo, date } = JSON.parse(await env.AVVISI.get(name));
      let r;
      try { r = await fetch(indirizzo, { method: 'POST', headers: { Authorization: await firma(indirizzo, env), TTL: '259200', Urgency: 'normal' } }); } catch (e) { continue; }   // si riprova domani
      if (r.ok) mandati++; else if (r.status !== 404 && r.status !== 410) continue;
      const restano = r.ok ? date.filter(g => g > giorno) : [];
      if (restano.length) await env.AVVISI.put(name, JSON.stringify({ indirizzo, date: restano }), { metadata: { prossima: restano[0] } });
      else await env.AVVISI.delete(name);
    }
    cursor = pagina.list_complete ? null : pagina.cursor;
  } while (cursor);
  return mandati;
}

// ogni settimana: apre i link delle fonti e scrive quali non rispondono. Si legge in /link
export async function controllaLink(env) {
  const db = await (await fetch(CONSIGLI)).json(), voci = [...db.checks, ...db.situazionali], esito = [];
  for (const url of new Set(voci.map(v => v.url_fonte))) {
    let stato = 0;
    try { stato = (await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(15000) })).status; } catch (e) { /* non risponde */ }
    if (stato < 200 || stato > 299) esito.push({ url, stato, voci: voci.filter(v => v.url_fonte === url).map(v => v.id) });
  }
  await env.AVVISI.put('link', JSON.stringify({ controllati: oggi(), versione: db.meta.versione, da_guardare: esito }, null, 2));
  return esito;
}

export default {
  async fetch(richiesta, env) {
    const { pathname } = new URL(richiesta.url), testa = { 'Access-Control-Allow-Origin': ORIGINE, Vary: 'Origin' };
    if (pathname === '/link' && richiesta.method === 'GET') return new Response(await env.AVVISI.get('link') || '{}', { headers: { ...testa, 'Content-Type': 'application/json' } });
    if (pathname !== '/promemoria') return new Response(null, { status: 404 });
    if (richiesta.method === 'OPTIONS') return new Response(null, { status: 204, headers: { ...testa, 'Access-Control-Allow-Methods': 'PUT, DELETE', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400' } });
    if (!['PUT', 'DELETE'].includes(richiesta.method) || richiesta.headers.get('Origin') !== ORIGINE) return new Response(null, { status: 405, headers: testa });
    return new Response(null, { status: await registra(richiesta, env), headers: testa });
  },
  async scheduled(evento, env, ctx) { ctx.waitUntil(evento.cron === '0 5 * * 1' ? controllaLink(env) : mandaAvvisi(env)); }
};
