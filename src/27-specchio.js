// SPECCHIO: che cosa fare perché la cartella di Dropbox e i documenti dell'app coincidano.
// Motore puro: guarda com'è di qua e di là e scrive un elenco di azioni; le esegue 85-dropbox.js. Prove in prove/specchio.test.mjs.
// Regola che vale più di tutte: nel dubbio si tiene un file in più, non se ne perde mai uno.

const ESTENSIONI = { pdf: 'application/pdf', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp' };
const senzaNumero = p => p.replace(/ \(\d+\)(?=\.\w+$)/, '').toLowerCase();   // "a (2).pdf" e "a.pdf" sono lo stesso nome

// percorsoDi(documento, cartelle) -> '/Documenti/Seno/2025/2025-03-14 Mammografia.pdf'
function percorsoDi(d, cartelle) { return ['/Documenti', senzaSegni(nomeCartella(d.cartella, cartelle)), d.data.slice(0, 4), nomeFile(d)].join('/'); }

// daPercorso('/Documenti/Seno/2025/2025-03-14 Mammografia.pdf') -> { cartella: 'Seno', data, titolo, tipo }, dove "cartella" è il nome.
// Vale anche per i file messi a mano, che non hanno la data nel nome: allora resta la data del file.
function daPercorso(path, quando) {
  const pezzi = path.split('/').slice(2), nome = pezzi.pop(), punto = nome.lastIndexOf('.'), base = nome.slice(0, punto), inizio = base.slice(0, 10);
  const conData = dataValida(inizio);
  return { cartella: pezzi[0] || 'Altro', data: conData ? inizio : (quando || giorno()).slice(0, 10), titolo: (conData ? base.slice(10) : base).trim() || 'Documento', tipo: ESTENSIONI[nome.slice(punto + 1).toLowerCase()] };
}

// pianoSpecchio(...) -> [{ fai, ... }]
//   documenti, eliminati, cartelle   i dati dell'app
//   legami   { idDocumento: { id, path, hash } }: il file di Dropbox di ogni documento, com'era l'ultima volta
//   remoti   [{ id, path, hash, size, quando }]: i file che ci sono adesso in Documenti
//   locali   Map idDocumento -> peso: i file che ci sono su questo dispositivo
// Azioni: elimina, carica (con "sopra" se riscrive lo stesso file), scarica, sposta, segui (spostato a mano su Dropbox), lega, adotta (messo a mano)
function pianoSpecchio({ documenti, eliminati, cartelle, legami, remoti, locali }) {
  const azioni = [], perId = new Map(remoti.map(r => [r.id, r])), presi = new Set(), vivi = new Set(documenti.map(d => d.id));
  const occupati = new Set(remoti.map(r => r.path.toLowerCase()));
  const libero = path => {
    let p = path;
    for (let n = 2; occupati.has(p.toLowerCase()); n++) p = path.replace(/(\.\w+)$/, ` (${n})$1`);
    occupati.add(p.toLowerCase());
    return p;
  };
  for (const { id } of eliminati) {
    const r = !vivi.has(id) && legami[id] && perId.get(legami[id].id);
    if (r) { presi.add(r.id); azioni.push({ fai: 'elimina', documento: id, path: r.path }); }
  }
  for (const d of documenti) { const r = legami[d.id] && perId.get(legami[d.id].id); if (r) presi.add(r.id); }
  for (const d of [...documenti].sort((a, b) => a.id.localeCompare(b.id))) {
    const voluto = percorsoDi(d, cartelle), prima = legami[d.id], qui = locali.get(d.id);
    let r = prima && perId.get(prima.id);
    if (!r) {   // mai visto, o caricato da un'altra volta interrotta: vale il file con lo stesso nome, se il peso torna
      r = remoti.find(x => !presi.has(x.id) && senzaNumero(x.path) === voluto.toLowerCase() && (qui === undefined ? !d.file || x.size === d.file.peso : x.size === qui));
      if (r) { presi.add(r.id); azioni.push({ fai: 'lega', documento: d.id, remoto: r }); if (qui === undefined) azioni.push({ fai: 'scarica', documento: d.id, remoto: r }); }
      else if (qui !== undefined) azioni.push({ fai: 'carica', documento: d.id, path: libero(voluto) });
      continue;
    }
    // il peso scritto nei dati è quello dell'ultima versione: se è quello di Dropbox, qui c'è la vecchia
    if (r.hash !== prima.hash || qui === undefined || (qui !== r.size && d.file && d.file.peso === r.size)) azioni.push({ fai: 'scarica', documento: d.id, remoto: r });   // cambiato su Dropbox, o qui non c'è
    else if (qui !== r.size) azioni.push({ fai: 'carica', documento: d.id, path: r.path, sopra: true });
    const alPosto = p => [p.toLowerCase(), senzaNumero(p)].includes(voluto.toLowerCase());
    if (alPosto(r.path)) { if (r.path !== prima.path) azioni.push({ fai: 'lega', documento: d.id, remoto: r }); continue; }
    if (r.path !== prima.path && alPosto(prima.path)) azioni.push({ fai: 'segui', documento: d.id, remoto: r });
    else azioni.push({ fai: 'sposta', documento: d.id, da: r.path, a: libero(voluto) });
  }
  for (const r of remoti) if (!presi.has(r.id) && daPercorso(r.path).tipo) azioni.push({ fai: 'adotta', remoto: r });
  return azioni;
}
