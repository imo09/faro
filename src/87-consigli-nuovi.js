// CONSIGLI AGGIORNATI senza una nuova versione dell'app (scelta 94): all'apertura, al massimo una volta al giorno, si chiede a questo stesso
// sito il file consigli.json. Se è più nuovo e ha la forma giusta prende il posto di quello dentro l'app. Non si invia nulla.
const CONSIGLI_NUOVI = '{{NOME}}-consigli';

const piuNuova = (a, b) => { const [x, y] = [a, b].map(v => String(v).split('.').map(Number)); return x[0] - y[0] || x[1] - y[1]; };
// consigliValidi(db) -> true se l'app lo può usare per intero: un file a metà non entra
function consigliValidi(db) {
  try {
    const voci = [...db.checks, ...db.situazionali];
    return /^\d+\.\d+$/.test(db.meta.versione) && dataValida(db.meta.data_verifica) && Array.isArray(db.non_raccomandati_di_routine.voci) && db.checks.length > 0
      && new Set(voci.map(c => c.id)).size === voci.length
      && voci.every(c => [c.id, c.nome, c.nome_breve, c.ritmo_breve, c.descrizione_breve, c.fonte].every(t => typeof t === 'string' && t) && AREE[c.area] && /^https:\/\//.test(c.url_fonte)
        && dataValida(c.data_revisione) && (c.mesi === null || c.mesi.every(r => r.mesi > 0 && r.da_eta >= 0 && ['tutti', 'F', 'M'].includes(r.sesso))));
  } catch (e) { return false; }
}
// all'avvio: la copia scaricata vale solo finché è più nuova di quella dentro l'app
function usaConsigliNuovi() {
  try {
    const { db } = JSON.parse(localStorage.getItem(CONSIGLI_NUOVI)) || {};
    if (db && consigliValidi(db) && piuNuova(db.meta.versione, DATABASE.meta.versione) > 0) DATABASE = db;
  } catch (e) { /* resta quella dentro l'app */ }
}
async function controllaConsigli() {
  if (!D.imp.aggiornaConsigli || location.protocol === 'file:') return;
  let prima = {};
  try { prima = JSON.parse(localStorage.getItem(CONSIGLI_NUOVI)) || {}; } catch (e) { /* si riparte da capo */ }
  if (prima.guardato === giorno()) return;
  try {
    const r = await fetch('consigli.json', { cache: 'no-cache' });
    if (!r.ok) return;
    const db = await r.json(), nuovo = consigliValidi(db) && piuNuova(db.meta.versione, DATABASE.meta.versione) > 0;
    localStorage.setItem(CONSIGLI_NUOVI, JSON.stringify({ guardato: giorno(), db: nuovo ? db : prima.db }));
    if (nuovo) { usaConsigliNuovi(); disegna(); avviso('Consigli aggiornati alla ' + db.meta.versione); }
  } catch (e) { /* senza rete se ne riparla alla prossima apertura */ }
}
