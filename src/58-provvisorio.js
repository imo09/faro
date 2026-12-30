// PROVVISORIO: segnaposto delle schermate, finché ogni modulo non porta la sua. Le funzioni scritte nei file dopo prendono il posto di queste.
const daFare = nome => [el('p', { testo: nome + ': in lavorazione' })];
function vistaCasa() { return daFare('Casa'); }
function vistaProfilo() { return daFare('Profilo'); }
function vistaConsigli() { return daFare('Consigli'); }
function vistaScheda() { return daFare('Scheda'); }
function vistaSituazioni() { return daFare('Ti riguarda?'); }
function vistaNonServe() { return daFare('Cosa non serve'); }
function segnaFatto() { avviso('In lavorazione'); }
function vistaPromemoria() { return daFare('Promemoria'); }
function vistaSincronizzazione() { return daFare('Sincronizzazione'); }
function vistaCopia() { return daFare('Copia'); }
function vistaFonti() { return daFare('Consigli e fonti'); }
function vistaSostieni() { return daFare('Sostieni'); }
