// IMPOSTAZIONI, GUIDA E FONTI. Le Impostazioni si aprono solo dall'ingranaggio in barra (Regola R3); la Guida dalle Impostazioni e dalle "i" (R5).

const TEMI = [['auto', 'Automatico'], ['chiaro', 'Chiaro'], ['scuro', 'Scuro']];
const AVVII = [['tempo', 'A tempo'], ['tocco', 'A tocco'], ['no', 'Spenta']];   // le tre scelte della Regola R1
const TESTI = [['normale', 'Normale'], ['grande', 'Grande'], ['molto', 'Molto grande']];
const ANTICIPI = { settimana: '1 settimana prima', mese: '1 mese prima', trimestre: '3 mesi prima' };
const SESSI = { F: 'Femminile', M: 'Maschile', E: 'Entrambi' };
const nomeDi = (elenco, valore) => elenco.find(([v]) => v === valore)[1];

// Dove si può sostenere faro. Finché è vuoto la riga nelle Impostazioni non compare: nella prima versione c'era un pulsante che non portava da nessuna parte.
const SOSTEGNO = '';

function vistaImpostazioni() {
  const riga = (href, nome, disegno, riassunto) => voce({ id: 'apri-' + href, href: '#' + href, nome, prima: icona(disegno), freccia: true, dopo: riassunto && el('span.riassunto', { testo: riassunto }) });
  const { tema, avvio, testo, aiuti, promemoria, anticipo, ultimaCopia } = D.imp, { versione, data_verifica } = DATABASE.meta;
  return [
    el('div.gruppo', {}, riga('profilo', 'Profilo', 'persona', D.profilo ? SESSI[D.profilo.sesso] + ', ' + D.profilo.anno : 'da compilare')),

    el('div.gruppo', {},
      sezione('aspetto', 'Aspetto', nomeDi(TEMI, tema), campo('Tema', info('tema'), segmenti('tema', 'Tema', TEMI, tema, v => imposta('tema', v)))),
      sezione('avvio-app', 'Avvio', nomeDi(AVVII, avvio), campo('Schermata di avvio', info('avvio'), segmenti('avvio', 'Schermata di avvio', AVVII, avvio, v => imposta('avvio', v)))),
      sezione('grandezza', 'Testo', nomeDi(TESTI, testo), campo('Grandezza del testo', info('testo'), segmenti('testo', 'Grandezza del testo', TESTI, testo, v => imposta('testo', v)))),
      sezione('spiegazioni', 'Spiegazioni', aiuti ? 'Accese' : 'Spente', el('div.riga', {}, el('span.etichetta', { testo: 'Icone di aiuto' }), info('aiuti'), el('span.cresce'),
        interruttore('aiuti', 'Icone di aiuto', aiuti, v => imposta('aiuti', v))))),

    el('div.gruppo', {},
      riga('promemoria', 'Promemoria', 'promemoria', SERVIZIO && (promemoria ? ANTICIPI[anticipo] : 'Spenti')),
      DROPBOX && riga('sincronizzazione', 'Sincronizzazione', 'nuvola', collegato() ? quandoSincro() : 'spenta'),
      riga('copia', 'Copia di sicurezza', 'condividi', ultimaCopia ? dataBreve(ultimaCopia) : 'nessuna')),

    el('div.gruppo', {},
      riga('fonti', 'Consigli e fonti', 'fonti', versione + ' - ' + dataBreve(data_verifica)),
      riga('guida', 'Guida', 'guida'),
      SOSTEGNO && riga('sostieni', 'Sostieni {{NOME}}', 'cuore')),

    // marchio, versione e firma in fondo (R2, R7): lo stesso numero della schermata di avvio, perché arriva dalla stessa fonte (R11).
    // Se una versione nuova aspetta, qui resta il pulsante per passarci anche dopo che l'avviso è andato via (R9).
    el('footer.piede', {}, marchio(28), el('span.mono', { id: 'versione', testo: 'versione {{VERSIONE}}' }), el('b', { testo: 'nautargo' }),
      aggiorna && el('button.btn', { type: 'button', id: 'aggiorna', testo: 'Aggiorna alla versione nuova', onclick: aggiorna }))
  ];
}

// ---------- Guida ----------
// Mostra per esteso le stesse voci delle "i" (40-aiuto.js), a gruppi. Le voci che qui non sono nominate, quelle delle schermate, stanno nel primo gruppo.
const GUIDA = [
  ['Usare {{NOME}}', []],
  ['Dati e copie', ['dati', 'installa', 'salvataggio', 'protezione', 'copia', 'importa', 'ricordaCopia']],
  ['Dropbox', ['dropbox', 'chiVede', 'riprendi', 'dropboxAuto', 'soloWifi']],
  ['Promemoria', ['promemoria', 'anticipo', 'dopoVisita']],
  ['Aspetto e versione', ['tema', 'avvio', 'testo', 'aiuti', 'aggiornamento']],
  ['Fonti e limiti', ['fonti', 'aggiornaConsigli', 'noMedico']]
];

// Con una chiave si apre su quella voce: lì la frase breve non si ripete, perché chi arriva da "Approfondisci" l'ha appena letta nel riquadro.
function vistaGuida(chiave) {
  const spente = [...(DROPBOX ? [] : ['dropbox', 'chiVede', 'riprendi', 'dropboxAuto', 'soloWifi']), ...(SERVIZIO ? [] : ['promemoria', 'anticipo'])];   // di ciò che non è acceso non si parla
  const altre = Object.keys(AIUTO).filter(nome => !GUIDA.some(([, nomi]) => nomi.includes(nome)));
  const unaVoce = nome => el('details.sezione', { id: 'guida-' + nome, open: nome === chiave },
    el('summary', {}, el('span.sezione-titolo.cresce', { testo: AIUTO[nome].titolo }), icona('freccia')),
    el('div.sezione-corpo', {}, nome !== chiave && el('p', { testo: AIUTO[nome].breve }),
      PARAGRAFI.filter(([parte]) => AIUTO[nome][parte]).map(([parte, titolo]) => el('p', {}, el('b', { testo: titolo + '. ' }), AIUTO[nome][parte]))));
  return [
    el('p.testo-lungo', { testo: '{{NOME}} tiene insieme due cose: i consigli di prevenzione adatti alla tua età e i tuoi documenti sanitari. Segni quando hai fatto un controllo, e {{NOME}} ti ricorda quando ha senso rifarlo. Tutto resta sul tuo dispositivo' + (DROPBOX ? ', e nel tuo Dropbox se lo colleghi.' : '.') }),
    ...GUIDA.map(([titolo, nomi]) => [titolo, (nomi.length ? nomi : altre).filter(n => !spente.includes(n))]).filter(([, nomi]) => nomi.length).map(([titolo, nomi]) =>
      el('section.parte', {}, el('h2.occhiello', { testo: titolo }), el('div.gruppo', {}, nomi.map(unaVoce))))
  ];
}

// ---------- consigli e fonti ----------

// fontiPrincipali() -> [{ nome, indirizzo, voci }]: le fonti del database, una per indirizzo, prima quelle usate da più voci.
// Se lo stesso indirizzo è citato con parole diverse vale la forma più corta.
function fontiPrincipali() {
  const fonti = new Map();
  for (const { fonte, url_fonte } of [...tuttiIConsigli(), DATABASE.non_raccomandati_di_routine]) {
    if (!url_fonte) continue;
    const f = fonti.get(url_fonte) || { nome: fonte, indirizzo: url_fonte, voci: 0 };
    if (fonte.length < f.nome.length) f.nome = fonte;
    f.voci++;
    fonti.set(url_fonte, f);
  }
  return [...fonti.values()].sort((a, b) => b.voci - a.voci);
}

const FONTI_IN_VISTA = 7;
function vistaFonti() {
  const { versione, data_verifica } = DATABASE.meta, dato = (nome, valore) => el('div', {}, el('span.occhiello', { testo: nome }), el('div.data-grande', { testo: valore }));
  const righe = fontiPrincipali().map(f => collegamento(f.nome, f.indirizzo)), altre = righe.slice(FONTI_IN_VISTA);
  const elenco = el('div.gruppo.elenco-fonti', { id: 'elenco-fonti' }, righe.slice(0, FONTI_IN_VISTA));
  const mostra = el('button.btn.piatto', { type: 'button', id: 'altre-fonti', testo: 'Altre ' + altre.length, onclick: () => { mostra.remove(); elenco.append(...altre); altre[0].focus(); } });
  return [
    el('div.scheda.tre-dati', {}, dato('Versione', versione), dato('Aggiornata al', dataBreve(data_verifica)), dato('Voci', tuttiIConsigli().length)),
    // l'interruttore c'è solo quando c'è chi fa il lavoro
    typeof controllaConsigli === 'function' && el('div.scheda.riga.riga-scheda', {}, el('span.etichetta', { testo: 'Aggiorna da solo' }), info('aggiornaConsigli'), el('span.cresce'),
      interruttore('aggiorna-consigli', 'Aggiorna da solo', D.imp.aggiornaConsigli, v => imposta('aggiornaConsigli', v))),
    el('section.parte', {}, el('div.campo-testa', {}, el('h2.occhiello', { testo: 'Fonti principali' }), info('fonti')), elenco, altre.length > 0 && mostra),
    el('p.tenue', { testo: '{{NOME}} non è un medico e non sostituisce il parere del medico.' })
  ];
}

// ---------- sostegno ----------
function vistaSostieni() {
  return [el('p.testo-lungo', { testo: SOSTEGNO ? '{{NOME}} è gratuito. Se ti è utile, puoi sostenerlo con una mancia.' : 'Per ora non c\'è un modo per sostenere {{NOME}}. Quando ci sarà, lo troverai qui.' }),
    SOSTEGNO && collegamento('Sostieni {{NOME}}', SOSTEGNO)];
}
