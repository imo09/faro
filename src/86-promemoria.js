// PROMEMORIA (scelta 95): notifiche vere, anche ad app chiusa. Al servizio di nautargo.com arrivano solo l'indirizzo tecnico che il browser
// assegna per le notifiche e le date in cui avvisare: mai quale esame, mai chi. Il testo della notifica lo scrive il telefono (servizio/sw.js).
// Senza l'indirizzo del servizio in versione.json la parte delle notifiche non compare.
const SERVIZIO = '{{SERVIZIO}}', CHIAVE_NOTIFICHE = '{{CHIAVE_NOTIFICHE}}', MANDATE = '{{NOME}}-promemoria';
const GIORNO_AVVISO = { settimana: d => piuGiorni(d, -7), mese: d => piuMesi(d, -1), trimestre: d => piuMesi(d, -3) };

// avvisiDi(dati, oggi) -> { '2027-01-14': 'tappa', '2027-01-06': 'referto' }: i giorni in cui avvisare, solo futuri
function avvisiDi(dati, oggi = giorno()) {
  const giorni = {};
  if (!dati.profilo || !dati.imp.promemoria) return giorni;
  if (dati.imp.dopoVisita) for (const f of dati.fatti) {
    const quando = piuGiorni(f.data, 7);
    if (quando > oggi && refertiAttesi([f], dati.documenti, quando).length) giorni[quando] = 'referto';
  }
  for (const t of rottaDi(dati.profilo, dati.fatti, oggi).davanti) { const quando = GIORNO_AVVISO[dati.imp.anticipo](t.data); if (quando > oggi) giorni[quando] = 'tappa'; }
  return giorni;
}

const notifichePossibili = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
const manda = (metodo, dati) => fetch(SERVIZIO + '/promemoria', { method: metodo, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(dati) }).then(r => { if (!r.ok) throw new Error('servizio'); });

// Le date si rimandano solo quando cambiano. Il giorno-motivo resta sul telefono, nell'archivio dei file, dove lo legge il service worker.
async function programmaPromemoria() {
  if (!SERVIZIO || !D.imp.promemoria || !notifichePossibili() || Notification.permission !== 'granted') return false;
  const giorni = avvisiDi(D), date = Object.keys(giorni).sort(), registro = await navigator.serviceWorker.ready;
  await mettiFile('@avvisi', giorni);
  const iscrizione = await registro.pushManager.getSubscription()
    || await registro.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: Uint8Array.from(atob(CHIAVE_NOTIFICHE.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)) });
  const testo = JSON.stringify([iscrizione.endpoint, date]);
  if (localStorage.getItem(MANDATE) === testo) return true;
  await manda('PUT', { indirizzo: iscrizione.endpoint, date });
  try { localStorage.setItem(MANDATE, testo); } catch (e) { /* si rimanderanno la prossima volta */ }
  return true;
}
let attesaPromemoria = null;
function aggiornaPromemoria() {
  if (!SERVIZIO) return;
  clearTimeout(attesaPromemoria);
  attesaPromemoria = setTimeout(() => programmaPromemoria().catch(() => {}), 3000);   // senza rete ci riprova alla prossima modifica o apertura
}

async function accendiPromemoria(acceso) {
  if (!acceso) {
    imposta('promemoria', false);
    try {
      const iscrizione = await (await navigator.serviceWorker.ready).pushManager.getSubscription();
      localStorage.removeItem(MANDATE);
      if (iscrizione) { await iscrizione.unsubscribe(); await manda('DELETE', { indirizzo: iscrizione.endpoint }); }
    } catch (e) { /* tolta l'iscrizione, il servizio scarta le date da solo al primo invio */ }
    return;
  }
  if (!notifichePossibili()) { avviso('Qui le notifiche non ci sono: vedi la "i"', { durata: 6 }); return; }
  if (await Notification.requestPermission() !== 'granted') { avviso('Il telefono non ha dato il permesso', { durata: 6 }); return; }
  imposta('promemoria', true);
  try { await programmaPromemoria(); avviso('Promemoria accesi'); }
  catch (e) { imposta('promemoria', false); avviso('Non riuscito: serve la rete, riprova', { durata: 6 }); }
}

function vistaPromemoria() {
  const riga = (id, testo, aiuto, acceso, fai) => el('div.riga.scheda.blocco', {}, el('span.etichetta', { testo }), aiuto, el('span.cresce'), interruttore(id, testo, acceso, fai));
  return [
    SERVIZIO && riga('promemoria', 'Promemoria sul telefono', info('promemoria'), D.imp.promemoria, accendiPromemoria),
    SERVIZIO && D.imp.promemoria && campo('Quanto prima', info('anticipo'), segmenti('anticipo', 'Quanto prima', [['settimana', '1 settimana'], ['mese', '1 mese'], ['trimestre', '3 mesi']], D.imp.anticipo, v => imposta('anticipo', v))),
    riga('dopoVisita', 'Dopo una visita', info('dopoVisita'), D.imp.dopoVisita, v => imposta('dopoVisita', v)),
    SERVIZIO && el('div.gruppo', {}, voce({ id: 'cosa-esce', nome: 'Che cosa esce dal telefono', href: '#guida/promemoria', freccia: true }), voce({ id: 'su-iphone', nome: 'Su iPhone', href: '#guida/installa', freccia: true }))
  ];
}
