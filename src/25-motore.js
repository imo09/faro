// MOTORE: quali consigli valgono per un profilo, che stato hanno, quando torna la prossima tappa.
// Nessuna funzione di questo file tocca la pagina: si prova da solo con node (prove/consigli.test.mjs).
// Le date sono testi 'AAAA-MM-GG': si confrontano come testi e non dipendono dal fuso orario.

const GRUPPI = {
  ritmi: 'Ritmi', tappe: 'Tappe dell\'età', autoascolto: 'Autoascolto',
  situazioni: 'Ti riguarda?', valutazione: 'In valutazione in Europa'
};
const STATI = {
  riprendere: 'da riprendere', presto: 'presto da rifare', regola: 'in regola', segnare: 'da segnare',
  fatto: 'fatto questo mese', quando: 'quando vuoi'   // gli ultimi due sono dell'autoascolto, che non è mai in ritardo
};
const MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];

// ---------- date ----------
// dataValida('2026-02-30') -> false
function dataValida(t) {
  const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(t);
  return !!m && +m[2] >= 1 && +m[2] <= 12 && +m[3] >= 1 && +m[3] <= new Date(Date.UTC(+m[1], +m[2], 0)).getUTCDate();
}
// piuMesi('2026-01-31', 1) -> '2026-02-28': il giorno che non esiste diventa l'ultimo del mese. Vale anche all'indietro.
function piuMesi(data, mesi) {
  const [a, m, g] = data.split('-').map(Number), tutti = a * 12 + m - 1 + mesi, anno = Math.floor(tutti / 12), mese = tutti % 12;
  return `${anno}-${due(mese + 1)}-${due(Math.min(g, new Date(Date.UTC(anno, mese + 1, 0)).getUTCDate()))}`;
}
// piuGiorni('2026-12-30', 7) -> '2027-01-06'
function piuGiorni(data, giorni) { return new Date(Date.parse(data) + giorni * 86400000).toISOString().slice(0, 10); }
const dataBreve = d => d.split('-').reverse().join('/');                                    // 30/12/2026
const meseBreve = d => MESI[d.slice(5, 7) - 1].slice(0, 3) + ' ' + d.slice(0, 4);           // dic 2026
const meseLungo = d => MESI[d.slice(5, 7) - 1] + ' ' + d.slice(0, 4);                       // dicembre 2026

// ---------- consigli per un profilo: { anno, sesso: 'F' | 'M' | 'E' } ----------
// Si conosce solo l'anno di nascita: l'età è quella che si compie nell'anno.
const etaDi = (profilo, data = giorno()) => data.slice(0, 4) - profilo.anno;

function tuttiIConsigli() { return [...DATABASE.checks, ...DATABASE.situazionali]; }
function consiglioDi(id) { return tuttiIConsigli().find(c => c.id === id); }

function gruppoDi(c) {
  if (!c.asse) return 'situazioni';
  if (c.asse === 'C') return 'autoascolto';
  return c.tipo_offerta === 'IV' ? 'valutazione' : c.asse === 'A' ? 'ritmi' : 'tappe';
}
// Le situazioni valgono per tutti: chi legge sa se lo riguardano, l'app non lo chiede. Quelle che rimandano a un'altra voce non si ripetono.
function valePer(c, profilo, data = giorno()) {
  if (!c.asse) return !String(c.periodicita_consigliata).startsWith('vedi ');
  const eta = etaDi(profilo, data);
  return (c.eta_min || 18) <= eta && (c.eta_max === null || c.eta_max === undefined || eta <= c.eta_max)
    && (profilo.sesso === 'E' || c.sesso_target === 'tutti' || c.sesso_target === profilo.sesso);
}
function consigliPer(profilo, gruppo) { return tuttiIConsigli().filter(c => valePer(c, profilo) && (!gruppo || gruppoDi(c) === gruppo)); }
// Si segna solo ciò che oggi è offerto ed è un esame: segnare una situazione direbbe qualcosa sulla salute di chi legge.
const siSegna = c => (gruppoDi(c) === 'situazioni' ? ['screening', 'controllo'].includes(c.categoria) : gruppoDi(c) !== 'valutazione');
// i consigli che si contano e si segnano nel tempo: ritmi e tappe
const daSegnarePer = profilo => consigliPer(profilo).filter(c => ['ritmi', 'tappe'].includes(gruppoDi(c)));

// mesiDi(consiglio, profilo, data) -> ogni quanti mesi, all'età di quel giorno; null se non si ripete.
// Fra le regole del database vale l'ultima adatta. Con "entrambi" vale la più larga: mai un avviso in anticipo.
function mesiDi(c, profilo, data = giorno()) {
  const eta = etaDi(profilo, data);
  const per = sesso => { const adatte = (c.mesi || []).filter(r => r.da_eta <= eta && (r.sesso === 'tutti' || r.sesso === sesso)); return adatte.length ? adatte[adatte.length - 1].mesi : null; };
  return profilo.sesso === 'E' ? Math.max(per('F'), per('M')) || null : per(profilo.sesso);
}

// ---------- fatti: le volte segnate, { id, voce, data, nota, modificato } ----------
// ultimoDi(fatti, 'A03') -> la volta più recente, o undefined
function ultimoDi(fatti, voce) { return fatti.filter(f => f.voce === voce).reduce((a, f) => (!a || f.data > a.data ? f : a), undefined); }

// prossimaDi(...) -> la data della prossima volta, o null. Se con gli anni il ritmo si fa più stretto non si applica all'indietro: vale la data
// che si vedeva prima oppure un ritmo nuovo contato dall'inizio della fascia, la prima delle due. Così nulla diventa "da riprendere" per un compleanno.
function prossimaDi(c, profilo, ultima, oggi) {
  const mesi = mesiDi(c, profilo, oggi), prima = mesiDi(c, profilo, ultima);
  if (!mesi) return null;
  if (!prima || prima <= mesi) return piuMesi(ultima, mesi);
  let anno = +oggi.slice(0, 4);
  while (mesiDi(c, profilo, anno - 1 + '-01-01') === mesi) anno--;
  return [piuMesi(ultima, prima), piuMesi(anno + '-01-01', mesi)].sort()[0];
}

// ritmoDi(consiglio, profilo) -> il ritmo in poche parole; se cambia con l'età, quello dell'età di adesso
function ritmoDi(c, profilo) {
  const mesi = profilo && (c.mesi || []).length > 1 && mesiDi(c, profilo);
  return !mesi || mesi % 12 ? c.ritmo_breve : mesi === 12 ? 'ogni anno' : `ogni ${mesi / 12} anni`;
}

// situazioneDi(consiglio, profilo, fatti, oggi) -> { stato, ultima, prossima }. Le date possono mancare (null).
function situazioneDi(c, profilo, fatti, oggi = giorno()) {
  const fatto = ultimoDi(fatti, c.id), ultima = fatto ? fatto.data : null;
  if (c.asse === 'C') return { stato: ultima && ultima.slice(0, 7) === oggi.slice(0, 7) ? 'fatto' : 'quando', ultima, prossima: null };
  if (!ultima) return { stato: 'segnare', ultima, prossima: null };
  let prossima = prossimaDi(c, profilo, ultima, ultima > oggi ? ultima : oggi);
  if (prossima && c.eta_max && etaDi(profilo, prossima) > c.eta_max) prossima = null;   // la fascia d'età finisce prima: nessuna tappa
  if (!prossima) return { stato: 'regola', ultima, prossima };
  return { stato: prossima < oggi ? 'riprendere' : prossima < piuMesi(oggi, 3) ? 'presto' : 'regola', ultima, prossima };
}

// quadroDi(...) -> i quattro stati, ognuno con i suoi consigli: { riprendere: [...], presto: [...], regola: [...], segnare: [...] }
function quadroDi(profilo, fatti, oggi = giorno()) {
  const quadro = { riprendere: [], presto: [], regola: [], segnare: [] };
  for (const c of daSegnarePer(profilo)) { const s = situazioneDi(c, profilo, fatti, oggi); quadro[s.stato].push({ consiglio: c, ...s }); }
  for (const elenco of Object.values(quadro)) elenco.sort((a, b) => (a.prossima || '9').localeCompare(b.prossima || '9'));
  return quadro;
}

// rottaDi(...) -> { spalle: [...], davanti: [...] }, in ordine di data. Alle spalle l'ultima volta di ogni consiglio segnato
// (anche di quelli che per età non valgono più), davanti le prossime tappe. L'autoascolto non è una tappa e non compare.
function rottaDi(profilo, fatti, oggi = giorno()) {
  const spalle = [], davanti = [];
  for (const c of tuttiIConsigli()) {
    if (c.asse === 'C' || !ultimoDi(fatti, c.id)) continue;
    const s = situazioneDi(c, profilo, fatti, oggi), valido = c.asse && valePer(c, profilo);
    spalle.push({ consiglio: c, data: s.ultima, stato: valido && s.stato === 'riprendere' ? s.stato : null });
    if (valido && s.prossima && s.prossima >= oggi) davanti.push({ consiglio: c, data: s.prossima, stato: s.stato });
  }
  const perData = (a, b) => a.data.localeCompare(b.data);
  return { spalle: spalle.sort(perData), davanti: davanti.sort(perData) };
}

// refertiAttesi(...) -> le volte segnate da poco (fra 7 e 60 giorni fa) senza un documento collegato: "hai il referto?"
function refertiAttesi(fatti, documenti, oggi = giorno()) {
  return fatti.filter(f => { const c = consiglioDi(f.voce); return c && c.asse !== 'C' && f.data <= piuGiorni(oggi, -7) && f.data >= piuGiorni(oggi, -60)
    && !f.senzaReferto && !documenti.some(d => d.voce === f.voce && d.data >= f.data); });
}

// ---------- nomi dei file, uguali nell'app, nella condivisione e su Dropbox ----------
// nomeFile({ data, titolo, file }) -> '2025-03-14 Mammografia.pdf'
const senzaSegni = t => t.replace(/[\\/:*?"<>|\u0000-\u001f]/g, ' ').replace(/\s+/g, ' ').replace(/^[. ]+|[. ]+$/g, '').slice(0, 80) || 'Documento';
function nomeFile(d) { return `${d.data} ${senzaSegni(d.titolo)}.${{ 'application/pdf': 'pdf', 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' }[d.file && d.file.tipo] || 'bin'}`; }
// nomeCartella('seno', cartelle) -> 'Seno'; per una cartella propria, il nome dato da chi usa l'app
function nomeCartella(chiave, cartelle) { return AREE[chiave] || (cartelle.find(c => c.id === chiave) || { nome: 'Altro' }).nome; }

const nuovoId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
