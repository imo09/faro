// FILE: foto e PDF dei documenti, in IndexedDB, con lo stesso id del documento a cui appartengono.
// Tutte le funzioni sono asincrone e dichiarano l'esito: chi salva un documento prima mette il file e guarda la risposta, poi scrive i dati.
const DEPOSITO = '{{NOME}}-file';

let depositoAperto = null;
function apriDeposito() {
  depositoAperto = depositoAperto || new Promise((bene, male) => {
    const r = indexedDB.open(DEPOSITO, 1);
    r.onupgradeneeded = () => r.result.createObjectStore('file');
    r.onsuccess = () => {
      r.result.onversionchange = () => { r.result.close(); depositoAperto = null; };
      r.result.onclose = () => { depositoAperto = null; };   // il browser può chiuderlo da solo, per esempio dopo una lunga pausa
      bene(r.result);
    };
    r.onerror = () => male(r.error);
  });
  depositoAperto.catch(() => { depositoAperto = null; });
  return depositoAperto;
}
async function conDeposito(modo, fai) {
  let base = await apriDeposito(), t;
  try { t = base.transaction('file', modo); }
  catch (e) { depositoAperto = null; base = await apriDeposito(); t = base.transaction('file', modo); }   // era chiuso: si riapre, una volta
  return new Promise((bene, male) => {
    const r = fai(t.objectStore('file'));
    t.oncomplete = () => bene(r.result);
    t.onerror = t.onabort = () => male(t.error);
  });
}

// mettiFile(id, blob) -> true se è scritto davvero, false se non c'è spazio o l'archivio è negato
async function mettiFile(id, blob) { try { await conDeposito('readwrite', d => d.put(blob, id)); return true; } catch (e) { return false; } }
// prendiFile(id) -> il Blob, o null se non c'è
async function prendiFile(id) { try { return (await conDeposito('readonly', d => d.get(id))) || null; } catch (e) { return null; } }
async function idDeiFile() { try { return await conDeposito('readonly', d => d.getAllKeys()); } catch (e) { return []; } }

// Eliminare un documento non cancella subito il suo file, così "Annulla" lo ritrova. Il file si toglie qui, all'apertura, solo se
// l'eliminazione è segnata nei dati da più di un giorno. Un file di cui non si sa nulla resta: può essere di un'importazione in corso
// in un'altra scheda, o di dati che non si leggevano e che qualcuno recupererà.
async function pulisciFile() {
  const usati = new Set(D.documenti.map(d => d.id)), ieri = Date.now() - 86400000, ci = new Set(await idDeiFile());
  for (const { id, modificato } of D.eliminati) if (ci.has(id) && !usati.has(id) && modificato < ieri) conDeposito('readwrite', d => d.delete(id)).catch(() => {});
}

// Per la copia di sicurezza: tutti i file come testo, { id: 'data:...' }, e il cammino inverso.
const inTesto = blob => new Promise((bene, male) => { const l = new FileReader(); l.onload = () => bene(l.result); l.onerror = () => male(l.error); l.readAsDataURL(blob); });
async function fileInTesto(documenti) {
  const file = {};
  for (const d of documenti) { const b = await prendiFile(d.id); if (b) file[d.id] = await inTesto(b); }
  return file;
}
function daTesto(indirizzo) {
  const [, tipo, dati] = /^data:([^;,]*)[^,]*;base64,(.*)$/s.exec(indirizzo);
  return new Blob([Uint8Array.from(atob(dati), c => c.charCodeAt(0))], { type: tipo });
}
