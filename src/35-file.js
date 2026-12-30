// FILE: foto e PDF dei documenti, in IndexedDB, con lo stesso id del documento a cui appartengono.
// Tutte le funzioni sono asincrone e dichiarano l'esito: chi salva un documento prima mette il file e guarda la risposta, poi scrive i dati.
const DEPOSITO = '{{NOME}}-file';

let depositoAperto = null;
function apriDeposito() {
  depositoAperto = depositoAperto || new Promise((bene, male) => {
    const r = indexedDB.open(DEPOSITO, 1);
    r.onupgradeneeded = () => r.result.createObjectStore('file');
    r.onsuccess = () => { r.result.onversionchange = () => { r.result.close(); depositoAperto = null; }; bene(r.result); };
    r.onerror = () => male(r.error);
  });
  depositoAperto.catch(() => { depositoAperto = null; });
  return depositoAperto;
}
async function conDeposito(modo, fai) {
  const base = await apriDeposito();
  return new Promise((bene, male) => {
    const t = base.transaction('file', modo), r = fai(t.objectStore('file'));
    t.oncomplete = () => bene(r.result);
    t.onerror = t.onabort = () => male(t.error);
  });
}

// mettiFile(id, blob) -> true se è scritto davvero, false se non c'è spazio o l'archivio è negato
async function mettiFile(id, blob) { try { await conDeposito('readwrite', d => d.put(blob, id)); return true; } catch (e) { return false; } }
// prendiFile(id) -> il Blob, o null se non c'è
async function prendiFile(id) { try { return (await conDeposito('readonly', d => d.get(id))) || null; } catch (e) { return null; } }
async function idDeiFile() { try { return await conDeposito('readonly', d => d.getAllKeys()); } catch (e) { return []; } }

// Eliminare un documento non cancella subito il suo file, così "Annulla" lo ritrova. I file rimasti senza documento si tolgono qui,
// all'apertura e solo dopo un giorno. Se i dati di prima non si leggevano non si toglie nulla: chi li recupera ritrova anche le foto.
const FILE_FERMI = '{{NOME}}-file-fermi';   // scritto da chi ricomincia dopo dati illeggibili (90-avvio.js)
async function pulisciFile() {
  try { if (datiDaParte() !== null || localStorage.getItem(FILE_FERMI)) return; } catch (e) { return; }
  const usati = new Set(D.documenti.map(d => d.id)), ieri = Date.now() - 86400000;
  for (const id of await idDeiFile()) if (!usati.has(id) && parseInt(id.slice(0, 8), 36) < ieri) conDeposito('readwrite', d => d.delete(id)).catch(() => {});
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
