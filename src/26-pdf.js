// PDF: scrive il fascicolo per il medico e ci unisce i documenti, foto e PDF. Nessuna libreria.
// Nessuna funzione di questo file tocca la pagina: si prova da solo con node (prove/pdf.test.mjs).
//
// Un valore del PDF qui è: un numero, true, false, null; un testo com'è scritto nel file ('/Nome', '(parole)', '<esadecimale>');
// un elenco; un oggetto con le chiavi '/Come queste'; un RifPdf, cioè un rimando a un altro oggetto; un FlussoPdf, cioè dati con la loro descrizione.
class RifPdf { constructor(n) { this.n = n; } }
class FlussoPdf { constructor(diz, dati) { this.diz = diz; this.dati = typeof dati === 'string' ? inByte(dati) : dati; } }
const inByte = testo => Uint8Array.from(testo, c => c.charCodeAt(0));
function daByte(b, da, a) { let t = ''; for (; da < a && da < b.length; da++) t += String.fromCharCode(b[da]); return t; }

// ================ LETTURA di un PDF fatto da altri ================

// ---------- le parole del file ----------
const BIANCHI_PDF = new Set([0, 9, 10, 12, 13, 32]), SEGNI_PDF = new Set(inByte('()<>[]{}/%'));
class LettorePdf {
  constructor(b, i = 0) { this.b = b; this.i = i; }
  salta() {   // spazi e commenti
    for (;;) {
      if (BIANCHI_PDF.has(this.b[this.i])) this.i++;
      else if (this.b[this.i] === 37) while (this.i < this.b.length && this.b[this.i] !== 10 && this.b[this.i] !== 13) this.i++;
      else return;
    }
  }
  corri() { while (this.i < this.b.length && !BIANCHI_PDF.has(this.b[this.i]) && !SEGNI_PDF.has(this.b[this.i])) this.i++; }
  parola() { this.salta(); const da = this.i; this.corri(); return daByte(this.b, da, this.i); }
  valore() {
    this.salta();
    const b = this.b, da = this.i, segno = String.fromCharCode(b[da]);
    if (segno === '/') { this.i++; this.corri(); return daByte(b, da, this.i); }
    if (segno === '(') {
      for (let aperte = 0; this.i < b.length; this.i++) {
        if (b[this.i] === 92) this.i++;                                     // la barra rovescia protegge il segno dopo
        else if (b[this.i] === 40) aperte++;
        else if (b[this.i] === 41 && --aperte === 0) return daByte(b, da, ++this.i);
      }
      throw new Error('testo senza fine');
    }
    if (segno === '<' && b[da + 1] !== 60) {
      while (this.i < b.length && b[this.i] !== 62) this.i++;
      return daByte(b, da, ++this.i);
    }
    if (segno === '<') {
      const diz = {};
      for (this.i += 2; ;) {
        this.salta();
        if (b[this.i] === 62) { this.i += 2; return diz; }
        const chiave = this.valore();
        if (typeof chiave !== 'string') throw new Error('chiave non valida');
        diz[chiave] = this.valore();
      }
    }
    if (segno === '[') {
      const elenco = [];
      for (this.i++; ;) {
        this.salta();
        if (b[this.i] === 93) { this.i++; return elenco; }
        elenco.push(this.valore());
      }
    }
    const parola = this.parola();
    if (/^[+-]?[\d.]/.test(parola)) {
      const dopo = this.i;
      if (/^\d+$/.test(parola) && /^\d+$/.test(this.parola()) && this.parola() === 'R') return new RifPdf(+parola);   // "12 0 R"
      this.i = dopo;
      return Number(parola) || 0;
    }
    if (!['true', 'false', 'null'].includes(parola)) throw new Error('parola non attesa');
    return { true: true, false: false, null: null }[parola];
  }
}

// ---------- dati compressi: solo quelli che servono a trovare gli oggetti ----------
async function gonfiaPdf(dati) {
  for (let coda = 0; ; coda++) {   // alcuni programmi contano nei dati anche l'a capo finale: si riprova senza
    try { return new Uint8Array(await new Response(new Blob([dati.subarray(0, dati.length - coda)]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer()); }
    catch (e) { if (coda === 2) throw e; }
  }
}
// I predittori PNG: ogni riga è scritta come differenza da ciò che ha a sinistra e sopra.
function togliPredittore(dati, p) {
  const tipo = p['/Predictor'] || 1;
  if (tipo === 1) return dati;
  if (tipo < 10) throw new Error('predittore non previsto');
  const bit = (p['/Colors'] || 1) * (p['/BitsPerComponent'] || 8), passo = Math.max(1, bit >> 3), largo = (bit * (p['/Columns'] || 1) + 7) >> 3;
  const righe = Math.floor(dati.length / (largo + 1)), fuori = new Uint8Array(righe * largo);
  for (let r = 0; r < righe; r++) for (let c = 0, filtro = dati[r * (largo + 1)]; c < largo; c++) {
    const qui = r * largo + c, a = c >= passo ? fuori[qui - passo] : 0, su = r ? fuori[qui - largo] : 0, angolo = r && c >= passo ? fuori[qui - largo - passo] : 0;
    const stima = a + su - angolo, da = Math.abs(stima - a), dsu = Math.abs(stima - su), dan = Math.abs(stima - angolo);
    fuori[qui] = dati[r * (largo + 1) + 1 + c] + [0, a, su, (a + su) >> 1, da <= dsu && da <= dan ? a : dsu <= dan ? su : angolo][filtro];
  }
  return fuori;
}

// ---------- il file: dove sta ogni oggetto, e le pagine in ordine ----------
// apriPdf(byte) -> { pagine, risolvi }. Lancia un errore se il PDF è protetto o non si riesce a leggere.
async function apriPdf(b) {
  const dove = new Map();     // numero -> { posto } nel file, { raccolta } dentro un flusso di oggetti, null se è libero
  const letti = new Map(), raccolte = new Map();
  const segna = (n, v) => { if (!dove.has(n)) dove.set(n, v); };   // si legge dalla parte più nuova del file: vale la prima

  async function risolvi(v) { for (let giri = 0; v instanceof RifPdf && giri < 20; giri++) v = await prendi(v.n); return v === undefined ? null : v; }
  async function prendi(n) {
    if (letti.has(n)) return letti.get(n);
    letti.set(n, null);       // un rimando che torna su se stesso trova null e non gira a vuoto
    const qui = dove.get(n), v = !qui ? null : qui.raccolta ? await daRaccolta(qui.raccolta, n) : await oggettoA(qui.posto, n);
    letti.set(n, v);
    return v;
  }
  async function oggettoA(posto, n) {
    const l = new LettorePdf(b, posto), trovato = +l.parola();
    l.parola();
    if (l.parola() !== 'obj' || (n !== undefined && trovato !== n)) throw new Error('oggetto fuori posto');
    const v = l.valore();
    l.salta();
    if (daByte(b, l.i, l.i + 6) !== 'stream') return v;
    let da = l.i + 6;
    if (b[da] === 13) da++;
    if (b[da] === 10) da++;
    let fine = da + await risolvi(v['/Length']);
    const dopo = new LettorePdf(b, fine);
    if (dopo.parola() !== 'endstream') {   // la lunghezza scritta non torna: si cerca la fine
      for (fine = da; daByte(b, fine, fine + 9) !== 'endstream'; fine++) if (fine > b.length) throw new Error('dati senza fine');
      if (b[fine - 1] === 10) fine--;
      if (b[fine - 1] === 13) fine--;
    }
    return new FlussoPdf(v, b.subarray(da, fine));
  }
  async function sciogli({ diz, dati }) {
    const filtri = [await risolvi(diz['/Filter'])].flat().filter(Boolean), parametri = [await risolvi(diz['/DecodeParms'])].flat();
    for (const [k, filtro] of filtri.entries()) {
      if (filtro !== '/FlateDecode') throw new Error('compressione non prevista');
      dati = togliPredittore(await gonfiaPdf(dati), parametri[k] || {});
    }
    return dati;
  }
  async function daRaccolta(r, n) {
    if (!raccolte.has(r)) {
      const flusso = await prendi(r), dati = await sciogli(flusso), l = new LettorePdf(dati), posti = new Map();
      for (let k = 0; k < flusso.diz['/N'] && l.i < dati.length; k++) { const numero = +l.parola(); posti.set(numero, flusso.diz['/First'] + +l.parola()); }
      raccolte.set(r, { dati, posti });
    }
    const { dati, posti } = raccolte.get(r);
    return posti.has(n) ? new LettorePdf(dati, posti.get(n)).valore() : null;
  }

  // Una parte dell'indice, nella forma a tabella ("xref") o in quella compressa (un flusso). Restituisce la sua descrizione.
  async function indice(posto) {
    const l = new LettorePdf(b, posto);
    if (l.parola() !== 'xref') {
      const flusso = await oggettoA(posto), diz = flusso.diz, dati = await sciogli(flusso), [wt, wa, wb] = diz['/W'], tratti = diz['/Index'] || [0, diz['/Size']];
      let i = 0;
      const cifra = quanti => { let v = 0; for (; quanti > 0; quanti--) v = v * 256 + dati[i++]; return v; };
      for (let k = 0; k < tratti.length; k += 2) for (let n = tratti[k]; n < tratti[k] + tratti[k + 1] && i < dati.length; n++) {
        const tipo = wt ? cifra(wt) : 1, a = cifra(wa);
        cifra(wb);
        segna(n, tipo === 1 ? { posto: a } : tipo === 2 ? { raccolta: a } : null);
      }
      return diz;
    }
    const liberi = [];
    for (let da = l.parola(); da !== 'trailer'; da = l.parola()) {
      if (!/^\d+$/.test(da)) throw new Error('indice non valido');
      for (let n = +da, fine = n + +l.parola(); n < fine; n++) {
        const a = +l.parola();
        l.parola();
        const segno = l.parola();
        if (segno === 'n' && a) segna(n, { posto: a }); else if (segno === 'n' || segno === 'f') liberi.push(n); else throw new Error('indice non valido');
      }
    }
    const diz = l.valore();
    if (diz['/XRefStm']) await indice(diz['/XRefStm']);   // file con le due forme insieme: gli oggetti "liberi" della tabella stanno nel flusso
    for (const n of liberi) segna(n, null);
    return diz;
  }

  let ultimo = b.length;
  while (ultimo > 0 && daByte(b, ultimo, ultimo + 9) !== 'startxref') ultimo--;
  let radice = null;
  const visti = new Set();
  for (let posto = +new LettorePdf(b, ultimo + 9).parola(); posto && !visti.has(posto);) {
    visti.add(posto);
    const diz = await indice(posto);
    if (diz['/Encrypt']) throw new Error('protetto');
    radice = radice || diz['/Root'];
    posto = diz['/Prev'];
  }

  // le pagine, che prendono dai rami sopra di loro ciò che non dicono
  const pagine = [], passati = new Set();
  async function scendi(rif, eredita) {
    const nodo = await risolvi(rif);
    if (!nodo) return;
    const suoi = { ...eredita }, figli = await risolvi(nodo['/Kids']);
    for (const k of ['/MediaBox', '/CropBox', '/Resources', '/Rotate']) if (nodo[k] !== undefined) suoi[k] = nodo[k];
    if (!figli) { pagine.push({ ...nodo, ...suoi }); return; }
    if (passati.has(nodo)) throw new Error('pagine in cerchio');
    passati.add(nodo);
    for (const f of figli) await scendi(f, suoi);
  }
  await scendi((await risolvi(radice))['/Pages'], { '/MediaBox': [0, 0, 612, 792] });
  if (!pagine.length) throw new Error('nessuna pagina');
  return { pagine, risolvi };
}

// ================ SCRITTURA ================

const FOGLIO_A4 = [595.28, 841.89];
function scriviPdf(v) {
  if (typeof v === 'number') return String(Number.isInteger(v) ? v : +v.toFixed(6));
  if (typeof v !== 'object' || v === null) return String(v);
  if (v instanceof RifPdf) return v.n + ' 0 R';
  if (Array.isArray(v)) return '[' + v.map(scriviPdf).join(' ') + ']';
  return '<<' + Object.entries(v).map(([k, x]) => k + ' ' + scriviPdf(x)).join(' ') + '>>';
}

class NuovoPdf {
  constructor() { this.oggetti = []; this.pagine = []; this.albero = this.aggiungi(null); }
  aggiungi(v) { this.oggetti.push(v); return new RifPdf(this.oggetti.length); }
  pagina([largo, alto], disegno, risorse) {
    this.pagine.push(this.aggiungi({ '/Type': '/Page', '/MediaBox': [0, 0, largo, alto], '/Resources': risorse, '/Contents': this.aggiungi(new FlussoPdf({}, disegno)) }));
  }

  // foto(jpeg): una pagina A4, in piedi o distesa come la foto, che ci sta tutta. Una foto piccola non si ingrandisce.
  foto(jpeg) {
    const { largo, alto, colori } = misureJpeg(jpeg), [L, A] = largo > alto ? [...FOGLIO_A4].reverse() : FOGLIO_A4, scala = Math.min((L - 48) / largo, (A - 48) / alto, 1);
    const [l, a] = [largo * scala, alto * scala], immagine = this.aggiungi(new FlussoPdf({ '/Type': '/XObject', '/Subtype': '/Image', '/Width': largo, '/Height': alto,
      '/ColorSpace': colori === 1 ? '/DeviceGray' : '/DeviceRGB', '/BitsPerComponent': 8, '/Filter': '/DCTDecode' }, jpeg));
    this.pagina([L, A], 'q ' + [l, 0, 0, a, (L - l) / 2, (A - a) / 2].map(scriviPdf).join(' ') + ' cm /Foto Do Q', { '/XObject': { '/Foto': immagine } });
  }

  // unisci(byte): porta qui tutte le pagine di un altro PDF. Se non ci riesce lancia un errore e non lascia nulla a metà.
  async unisci(b) {
    const prima = this.oggetti.length, nuove = [];
    try {
      const { pagine, risolvi } = await apriPdf(b), numeri = new Map(), coda = [];
      const copia = v => {
        if (v instanceof RifPdf) {
          if (!numeri.has(v.n)) { numeri.set(v.n, this.aggiungi(null)); coda.push(v.n); }
          return numeri.get(v.n);
        }
        if (v instanceof FlussoPdf) { const { '/Length': lungo, ...diz } = v.diz; return new FlussoPdf(copia(diz), v.dati); }
        if (Array.isArray(v)) return v.map(copia);
        return v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, copia(x)])) : v;
      };
      for (const p of pagine) nuove.push(this.aggiungi(await this.paginaDi(p, risolvi, copia)));
      while (coda.length) {
        const n = coda.pop(), v = await risolvi(new RifPdf(n));
        this.oggetti[numeri.get(n).n - 1] = v && v['/Type'] === '/Page' ? null : copia(v);   // un rimando a una pagina intera non serve a disegnare
      }
    } catch (e) { this.oggetti.length = prima; throw e; }
    this.pagine.push(...nuove);
  }
  // Della pagina si tiene ciò che si vede. Campi compilati, timbri e firme visibili stanno a parte dalla pagina, come annotazioni:
  // qui diventano disegno, così si vedono ovunque. Collegamenti e azioni non passano.
  async paginaDi(p, risolvi, copia) {
    const pagina = { '/Type': '/Page' }, aspetti = {}, numeri = async v => Promise.all(((await risolvi(v)) || []).map(risolvi));
    for (const k of ['/MediaBox', '/CropBox', '/Resources', '/Rotate', '/Contents', '/Group', '/UserUnit']) if (p[k] !== undefined) pagina[k] = copia(p[k]);
    if (p['/Contents'] && !(await risolvi(p['/Contents']))) throw new Error('pagina senza contenuto');   // meglio a parte che una pagina bianca
    let disegno = '';
    for (const rif of (await risolvi(p['/Annots'])) || []) {
      const nota = await risolvi(rif), aspetto = nota && await risolvi(nota['/AP']);
      if (!aspetto || nota['/Subtype'] === '/Popup' || nota['/F'] & 34) continue;   // 34: nascosta, o da non mostrare
      let quale = aspetto['/N'], forma = await risolvi(quale);
      if (forma && !(forma instanceof FlussoPdf)) { quale = forma[nota['/AS']]; forma = await risolvi(quale); }
      if (!(forma instanceof FlussoPdf)) continue;
      const [x1, y1, x2, y2] = await numeri(nota['/Rect']), [a1, b1, a2, b2] = await numeri(forma.diz['/BBox']), m = await numeri(forma.diz['/Matrix']);
      const [a, b, c, d, e, f] = m.length === 6 ? m : [1, 0, 0, 1, 0, 0], angoli = [[a1, b1], [a2, b1], [a1, b2], [a2, b2]];
      const xx = angoli.map(([x, y]) => a * x + c * y + e), yy = angoli.map(([x, y]) => b * x + d * y + f), daX = Math.min(...xx), daY = Math.min(...yy);
      const sx = Math.abs(x2 - x1) / (Math.max(...xx) - daX), sy = Math.abs(y2 - y1) / (Math.max(...yy) - daY);
      if (!(sx > 0 && sy > 0 && sx + sy < Infinity)) continue;   // senza misura non si vede: di solito una firma invisibile
      const nome = '/Nota' + Object.keys(aspetti).length;
      aspetti[nome] = copia(quale);
      disegno += 'q ' + [sx, 0, 0, sy, Math.min(x1, x2) - daX * sx, Math.min(y1, y2) - daY * sy].map(scriviPdf).join(' ') + ` cm ${nome} Do Q\n`;
    }
    if (disegno) {
      const risorse = (await risolvi(p['/Resources'])) || {}, contenuti = await risolvi(p['/Contents']);
      pagina['/Resources'] = copia({ ...risorse, '/XObject': null });
      pagina['/Resources']['/XObject'] = { ...copia(await risolvi(risorse['/XObject'])), ...aspetti };
      pagina['/Contents'] = [this.aggiungi(new FlussoPdf({}, 'q\n')), ...(Array.isArray(contenuti) ? copia(contenuti) : contenuti ? [pagina['/Contents']] : []), this.aggiungi(new FlussoPdf({}, '\nQ\n' + disegno))];
    }
    return pagina;
  }

  // parti() -> il file finito, a pezzi da mettere in un Blob
  parti(titolo) {
    this.oggetti[this.albero.n - 1] = { '/Type': '/Pages', '/Count': this.pagine.length, '/Kids': this.pagine };
    for (const p of this.pagine) this.oggetti[p.n - 1]['/Parent'] = this.albero;
    const radice = this.aggiungi({ '/Type': '/Catalog', '/Pages': this.albero, '/Lang': '(it-IT)' }), info = this.aggiungi({ '/Title': codicePdf(titolo), '/Creator': '({{NOME}})' });
    const pezzi = [], posti = [];
    let lungo = 0;
    const scrivi = v => { const b = typeof v === 'string' ? inByte(v) : v; pezzi.push(b); lungo += b.length; };
    scrivi('%PDF-1.7\n%\u00e2\u00e3\u00cf\u00d3\n');
    this.oggetti.forEach((v, k) => {
      posti.push(lungo);
      if (v instanceof FlussoPdf) { scrivi(`${k + 1} 0 obj\n${scriviPdf({ ...v.diz, '/Length': v.dati.length })}\nstream\n`); scrivi(v.dati); scrivi('\nendstream\nendobj\n'); }
      else scrivi(`${k + 1} 0 obj\n${scriviPdf(v)}\nendobj\n`);
    });
    scrivi(`xref\n0 ${posti.length + 1}\n0000000000 65535 f \n${posti.map(p => String(p).padStart(10, '0') + ' 00000 n \n').join('')}`
      + `trailer\n${scriviPdf({ '/Size': posti.length + 1, '/Root': radice, '/Info': info })}\nstartxref\n${lungo}\n%%EOF\n`);   // qui lungo è ancora il posto dell'indice
    return pezzi;
  }
}

// misureJpeg(byte) -> { largo, alto, colori }, lette nel file
function misureJpeg(b) {
  for (let i = 2; i < b.length - 9; i += 2 + (b[i + 2] << 8 | b[i + 3])) {
    if (b[0] !== 0xff || b[1] !== 0xd8 || b[i] !== 0xff) break;
    if (b[i + 1] >= 0xc0 && b[i + 1] <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(b[i + 1])) return { alto: b[i + 5] << 8 | b[i + 6], largo: b[i + 7] << 8 | b[i + 8], colori: b[i + 9] };
  }
  throw new Error('foto non leggibile');
}

// ---------- parole: i tre caratteri che ogni lettore di PDF ha già, con le lettere accentate (codifica WinAnsi) ----------
const CARATTERI_PDF = { '/Normale': '/Helvetica', '/Forte': '/Helvetica-Bold', '/Cifre': '/Courier' };
const WINANSI = '\u20ac?\u201a\u0192\u201e\u2026\u2020\u2021\u02c6\u2030\u0160\u2039\u0152?\u017d??\u2018\u2019\u201c\u201d\u2022\u2013\u2014\u02dc\u2122\u0161\u203a\u0153?\u017e\u0178';   // i codici da 128 a 159
function codiceDi(c) {
  const n = c.codePointAt(0);
  return n >= 32 && n < 127 || n >= 160 && n < 256 ? n : c !== '?' && WINANSI.includes(c) ? 128 + WINANSI.indexOf(c) : 0;
}
// codicePdf('Età') -> '<4574e0>'. Una lettera che la codifica non ha perde il segno (ș diventa s); se non basta, "?".
function codicePdf(testo) { return '<' + [...testo.normalize('NFC')].map(c => (codiceDi(c) || codiceDi(c.normalize('NFD')[0]) || 63).toString(16).padStart(2, '0')).join('') + '>'; }

// larghezze dei segni da 32 a 126, in millesimi del corpo: servono per andare a capo. Una lettera accentata è larga come la sua lettera.
const LARGHEZZE = {
  '/Normale': [278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 278, 278, 584, 584, 584, 556,
    1015, 667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667, 556, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 278, 278, 278, 469, 556,
    333, 556, 556, 500, 556, 556, 278, 556, 556, 222, 222, 500, 222, 833, 556, 556, 556, 556, 333, 500, 278, 556, 500, 722, 500, 500, 500, 334, 260, 334, 584],
  '/Forte': [278, 333, 474, 556, 556, 889, 722, 238, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 333, 333, 584, 584, 584, 611,
    975, 722, 722, 722, 722, 667, 611, 778, 722, 278, 556, 722, 611, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 333, 278, 333, 584, 556,
    333, 556, 611, 556, 611, 556, 333, 611, 611, 278, 278, 556, 278, 889, 611, 611, 611, 611, 389, 556, 333, 611, 556, 778, 556, 556, 500, 389, 280, 389, 584]
};
function largoPdf(testo, carattere, corpo) {
  return [...testo].reduce((somma, c) => somma + (carattere === '/Cifre' ? 600 : LARGHEZZE[carattere][c.normalize('NFD').charCodeAt(0) - 32] || 1000), 0) * corpo / 1000;
}
// righePdf(testo, carattere, corpo, largo) -> il testo diviso in righe che ci stanno; una parola troppo lunga si spezza
function righePdf(testo, carattere, corpo, largo) {
  const righe = [''], sta = t => largoPdf(t, carattere, corpo) <= largo;
  for (const parola of testo.split(/[ \n\t]+/).filter(Boolean)) {
    const insieme = (righe.at(-1) + ' ' + parola).trim();
    if (sta(insieme)) { righe[righe.length - 1] = insieme; continue; }
    if (righe.at(-1)) righe.push('');
    for (const c of parola) if (sta(righe.at(-1) + c)) righe[righe.length - 1] += c; else righe.push(c);
  }
  return righe;
}

// ================ FASCICOLO PER IL MEDICO ================

const FIRMA = '<b>nautargo</b>'.slice(3, -4);   // nella pagina va in grassetto
// Gli inchiostri della pagina stampata, sempre su carta bianca: quelli del tema chiaro, scritti come li vuole un PDF.
const NERO = '.09 .094 .11', GRIGIO = '.318 .329 .361', TENUE = '.855 .855 .827', LUCE = '.941 .733 .227';

// creaFascicolo({ creato: '30/12/2026', profilo: 'femminile, 52 anni', controlli: [{ nome, ultima, ritmo }], documenti: [{ titolo, tipo, data, byte }] })
// -> { parti, pagine, aParte }. In "byte" c'è un JPEG o un PDF. aParte dice quali documenti (per posizione) non si sono potuti unire.
async function creaFascicolo({ creato, profilo, controlli, documenti }) {
  const pdf = new NuovoPdf(), aParte = [];
  for (const [k, { byte }] of documenti.entries()) {
    try { if (daByte(byte, 0, 4) === '%PDF') await pdf.unisci(byte); else pdf.foto(byte); }
    catch (e) { aParte.push(k); }
  }
  const allegate = pdf.pagine, caratteri = Object.fromEntries(Object.entries(CARATTERI_PDF).map(([nome, vero]) =>
    [nome, pdf.aggiungi({ '/Type': '/Font', '/Subtype': '/Type1', '/BaseFont': vero, '/Encoding': '/WinAnsiEncoding' })]));
  pdf.pagine = [];
  const prime = primePagine({ creato, profilo, controlli, documenti: documenti.map((d, k) => ({ ...d, aParte: aParte.includes(k) })) }), pagine = prime.length + allegate.length;
  prime.forEach((disegna, k) => pdf.pagina(FOGLIO_A4, disegna(k + 1, pagine), { '/Font': caratteri }));
  pdf.pagine.push(...allegate);
  return { parti: pdf.parti('Fascicolo per il medico'), pagine, aParte };
}

// primePagine(...) -> una funzione per pagina: riceve il numero e il totale, e dà il disegno. Le misure sono in punti, dall'alto a sinistra.
function primePagine({ creato, profilo, controlli, documenti }) {
  const [largo, alto] = FOGLIO_A4, SX = 48, DX = largo - 48, FONDO = alto - 64, pagine = [[]];
  let y = 44;
  const scritta = (x, y, testo, carattere, corpo, colore = NERO) => `BT ${carattere} ${corpo} Tf ${colore} rg ${scriviPdf(x)} ${scriviPdf(alto - y)} Td ${codicePdf(testo)} Tj ET`;
  const filo = y => `${TENUE} RG .75 w ${SX} ${scriviPdf(alto - y)} m ${scriviPdf(DX)} ${scriviPdf(alto - y)} l S`;
  const traccia = (...disegni) => pagine.at(-1).push(...disegni);

  // il marchio, lo stesso di 00-pagina.html: quattro lettere in celle da 100, qui grandi 44 punti
  const cerchio = (x, y, r) => { const k = r * .5523; return [[x + r, y, 'm'], [x + r, y + k, x + k, y + r, x, y + r, 'c'], [x - k, y + r, x - r, y + k, x - r, y, 'c'], [x - r, y - k, x - k, y - r, x, y - r, 'c'], [x + k, y - r, x + r, y - k, x + r, y, 'c']].map(p => p.map(v => (typeof v === 'number' ? scriviPdf(v) : v)).join(' ')).join(' '); };
  const uncino = y => `7 ${y + 100} m 7 ${y + 50} l 7 ${y + 26.25} 26.25 ${y + 7} 50 ${y + 7} c 100 ${y + 7} l S`;
  traccia(`q ${scriviPdf(44 / 222)} 0 0 ${scriviPdf(-44 / 222)} ${SX} ${scriviPdf(alto - y)} cm ${NERO} rg ${NERO} RG 14 w ${uncino(0)} 0 43 50 14 re f ${cerchio(172, 50, 43)} S 208 0 14 100 re f ${uncino(122)} 0 122 14 100 re f ${LUCE} rg ${cerchio(172, 172, 50)} f Q`,
    scritta(SX + 58, y + 20, 'Fascicolo per il medico', '/Forte', 20), scritta(SX + 58, y + 38, `Creato il ${creato}${profilo ? ' - profilo: ' + profilo : ''}`, '/Normale', 10.5, GRIGIO),
    `${TENUE} RG .75 w ${SX} ${scriviPdf(alto - y - 88)} ${scriviPdf(DX - SX)} 28 re S`, scritta(SX + 10, y + 78, 'Documento informativo preparato da chi usa {{NOME}}. Non è un referto medico.', '/Normale', 10.5, GRIGIO));
  y += 122;

  // una tabella che continua sulla pagina dopo quando serve, ripetendo titolo e testate. Colonne: [testata, inizio, larghezza, carattere, colore]
  const tabella = (titolo, colonne, righe) => {
    const conTestate = colonne.some(c => c[0]), testa = () => {
      traccia(scritta(SX, y, titolo, '/Forte', 12.5));
      y += 8;
      if (conTestate) { traccia(...colonne.map(([nome, x]) => scritta(x, y + 13, nome, '/Forte', 9, GRIGIO))); y += 20; }
      traccia(filo(y));
    };
    righe.forEach((riga, k) => {
      const celle = riga.map((testo, c) => righePdf(testo, colonne[c][3], 10.5, colonne[c][2])), serve = Math.max(...celle.map(c => c.length)) * 13 + 11;
      if (y + serve + (k ? 0 : 28) > FONDO) { pagine.push([]); y = 56; if (k) testa(); }
      if (!k) testa();
      celle.forEach((righe, c) => righe.forEach((testo, r) => traccia(scritta(colonne[c][1], y + 16 + r * 13, testo, colonne[c][3], 10.5, colonne[c][4]))));
      y += serve;
      traccia(filo(y));
    });
    if (righe.length) y += 30;
  };
  tabella('Controlli segnati', [['Controllo', SX, 238, '/Forte'], ['Ultima volta', 300, 80, '/Cifre'], ['Ritmo', 392, DX - 392, '/Cifre']], controlli.map(c => [c.nome, c.ultima, c.ritmo]));
  tabella('Documenti allegati', [['', SX, 24, '/Cifre', GRIGIO], ['', 78, 208, '/Forte'], ['', 300, 160, '/Normale'], ['', DX - 63, 64, '/Cifre']],
    documenti.map((d, k) => [String(k + 1), d.titolo, d.tipo + (d.aParte ? ' (a\u00a0parte)' : ''), d.data]));
  if (documenti.length) {
    const uniti = documenti.some(d => !d.aParte), parti = documenti.some(d => d.aParte);
    traccia(scritta(SX, y - 12, [uniti && 'I documenti seguono nelle pagine successive, nell\'ordine dell\'elenco.', parti && 'Quelli "a parte" sono file separati.'].filter(Boolean).join(' '), '/Normale', 9.5, GRIGIO));
  }

  return pagine.map(disegni => (numero, totale) => {
    const conto = `${numero} di ${totale}`;
    return [...disegni, filo(alto - 48), scritta(SX, alto - 32, '{{NOME}}', '/Normale', 9, GRIGIO), scritta(SX + 24, alto - 32, FIRMA, '/Forte', 9), scritta(DX - largoPdf(conto, '/Cifre', 9), alto - 32, conto, '/Cifre', 9, GRIGIO)].join('\n');
  });
}
