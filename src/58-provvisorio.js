// PROVVISORIO: segnaposto delle schermate, finché ogni modulo non porta la sua. Le funzioni scritte nei file dopo prendono il posto di queste.
const daFare = nome => [el('p', { testo: nome + ': in lavorazione' })];
function vistaDocumenti() { return daFare('Documenti'); }
function vistaCartella() { return daFare('Cartella'); }
function vistaDocumento() { return daFare('Documento'); }
function vistaFascicolo() { return daFare('Fascicolo'); }
function nuovoDocumento() { avviso('In lavorazione'); }
async function scegliAllegato() { return null; }
async function salvaDocumento() { return null; }
function vistaPromemoria() { return daFare('Promemoria'); }
function vistaSincronizzazione() { return daFare('Sincronizzazione'); }
function vistaCopia() { return daFare('Copia'); }
function vistaFonti() { return daFare('Consigli e fonti'); }
function vistaSostieni() { return daFare('Sostieni'); }
