// Crea la coppia di chiavi per le notifiche. Si usa una volta sola: node servizio/chiavi.mjs
// La pubblica va in versione.json (chiaveNotifiche); la privata si dà a Cloudflare come segreto CHIAVE_PRIVATA e non si scrive da nessun'altra parte.
const { privateKey, publicKey } = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
console.log('chiaveNotifiche:', Buffer.from(await crypto.subtle.exportKey('raw', publicKey)).toString('base64url'));
const { kty, crv, x, y, d } = await crypto.subtle.exportKey('jwk', privateKey);
console.log('CHIAVE_PRIVATA:', JSON.stringify({ kty, crv, x, y, d }));
