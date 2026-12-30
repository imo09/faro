# Tavole larghe dell'identità "quadro": marchio con le alternative, identità, icone.
from q_base import *
from tavole import BIANCO, NERO, GRIGIO, RIGA, _tavolozza, _voce

GUIDA = '#D0368A'

def _alt(lettera, titolo_alt, testo, variante, scelta=False):
    c = TQ('chiaro')
    segno, luce = c['testo'], c['accento']
    bollo = (f'<span style="font-size: 12px; font-weight: 600; color: {c["su_accento"]}; background: {c["accento"]}; border: 1px solid {c["accento_testo"]}; border-radius: 4px; padding: 2px 8px">usata nei mock</span>') if scelta else ''
    return (f'<div style="display: flex; flex-direction: column; gap: 14px">'
            f'<div style="display: flex; align-items: center; gap: 10px"><span style="{MONO}; font-size: 22px; color: {NERO}">{lettera}</span>'
            f'<span style="font-size: 17px; font-weight: 600; color: {NERO}">{titolo_alt}</span>{bollo}</div>'
            f'<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px">'
            f'<div style="background: {c["fondo"]}; border-radius: 14px; height: 250px; display: flex; align-items: center; justify-content: center">{marchio_q(190, segno, luce, variante, guide=GUIDA)}</div>'
            f'<div style="background: {c["fondo"]}; border-radius: 14px; height: 250px; display: flex; align-items: center; justify-content: center">{marchio_q(190, segno, luce, variante, cornice=True)}</div></div>'
            f'<div style="display: flex; align-items: center; gap: 14px">{piastrella_q(72, "scuro", variante)}{piastrella_q(48, "scuro", variante)}{piastrella_q(32, "scuro", variante)}'
            f'<span style="flex: 1"></span>{marchio_q(40, segno, luce, variante)}{marchio_q(24, segno, luce, variante)}</div>'
            f'<div style="font-size: 14px; line-height: 1.4; color: {GRIGIO}">{testo}</div></div>')

def tavola_marchio():
    return (f'<div style="width: 1500px; height: 640px; box-sizing: border-box; padding: 40px 44px; background: {BIANCO}; color: {NERO}; {FONT}; display: flex; flex-direction: column; gap: 26px">'
            f'<div style="display: flex; align-items: flex-end; gap: 40px"><div style="display: flex; flex-direction: column; gap: 6px"><div style="{MONO}; font-size: 13px; letter-spacing: 0.08em; color: {GRIGIO}">MARCHIO</div>'
            f'<h1 style="margin: 0; {NOME}; font-size: 40px; line-height: 1.05">quattro lettere in un quadrato</h1></div>'
            f'<div style="font-size: 16px; line-height: 1.4; color: {GRIGIO}; padding-bottom: 3px; flex: 1">Ogni lettera occupa una cella quadrata uguale e ne tocca i quattro lati. I righelli sono gli stessi per F e R a sinistra, per A e O a destra. A destra di ogni alternativa, la versione con il bordo spesso staccato dalle lettere.</div></div>'
            f'<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 36px">'
            + _alt('A', 'a tonda con asta', 'La “a” è un anello largo quanto la “O”, con un’asta a destra che la fa leggere come “a”. Colonna destra tutta tonda.', 'tonda', True)
            + _alt('B', 'A ad arco', 'Maiuscola, con la testa tonda: larga quanto la “O” e a filo sui quattro lati.', 'arco')
            + _alt('C', 'A a punta', 'Tutte maiuscole classiche. La “A” tocca i lati solo alla base e in cima.', 'maiuscole')
            + '</div></div>')

def tavola_identita():
    c, s = TQ('chiaro'), TQ('scuro')
    pann = lambda fondo, dentro, extra='': f'<div style="background: {fondo}; border-radius: 20px; display: flex; align-items: center; justify-content: center; position: relative{extra}">{dentro}</div>'
    testa = (f'<div style="display: flex; align-items: flex-end; gap: 28px"><div style="display: flex; flex-direction: column; gap: 6px; flex: 1">'
             f'<div style="{MONO}; font-size: 13px; letter-spacing: 0.08em; color: {GRIGIO}">IDENTITÀ SCELTA</div>'
             f'<h1 style="margin: 0; {NOME}; font-size: 44px; line-height: 1.05">quadro</h1></div>'
             f'<div style="font-size: 20px; line-height: 1.35; width: 640px">Il nome sta in un quadrato: F e a sopra, R e O sotto. La “O” piena è la luce, ed è anche il segno di OGGI nella rotta.</div></div>')
    p1 = pann(c['fondo'], marchio_q(170, c['testo'], c['accento']) + f'<span style="position: absolute; left: 16px; bottom: 12px; {MONO}; font-size: 11px; color: {c["testo2"]}">su chiaro</span>', '; height: 280px')
    p2 = pann(s['fondo'], marchio_q(170, s['testo'], s['accento']) + f'<span style="position: absolute; left: 16px; bottom: 12px; {MONO}; font-size: 11px; color: {s["testo2"]}">su scuro</span>', '; height: 280px')
    p3 = (f'<div style="background: {c["carta"]}; border-radius: 20px; height: 280px; box-sizing: border-box; padding: 22px; display: flex; flex-direction: column; align-items: center; justify-content: space-between; box-shadow: inset 0 0 0 1px {c["linea"]}">'
          f'<div style="display: flex; align-items: center; gap: 16px">{marchio_q(64, c["testo"], c["accento"])}{nome(54, c["testo"])}</div>'
          f'<div style="display: flex; align-items: flex-end; gap: 14px">{piastrella_q(92)}{piastrella_q(60)}{piastrella_q(40)}{piastrella_q(60, "chiaro")}</div></div>')
    riga1 = f'<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px">{p1}{p2}{p3}</div>'
    colori = (f'<div style="display: flex; flex-direction: column; gap: 18px; width: 440px; flex: none">' + _tavolozza(c, 'Tema chiaro') + _tavolozza(s, 'Tema scuro')
              + f'<div style="font-size: 12px; line-height: 1.4; color: {GRIGIO}">Contrasti misurati sui tre piani: soglia 4,50 per i testi e 3,00 per i contorni dei controlli.</div></div>')
    parole = (f'<div style="display: flex; flex-direction: column; gap: 14px; flex: 1">'
              + _voce('Dove si usa il marchio', 'Icona dell’app, avvio, piè delle Impostazioni, intestazione del fascicolo. In barra resta il nome scritto, minuscolo.')
              + _voce('Forme', 'Quadrati con angoli appena smussati: riquadri, tessere delle aree, pulsante “+”. Un solo colore acceso, il giallo della “O”.')
              + f'<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px">'
              + _voce('Parole', 'quadro, riquadro, rotta, tappa, oggi') + _voce('Caratteri', 'Poppins per il nome, Space Grotesk per i testi, Space Mono per date e cifre') + '</div>'
              + _voce('Avvio', 'Le quattro lettere entrano una alla volta, la “O” si accende per ultima.') + '</div>')
    riga2 = f'<div style="display: flex; gap: 40px; align-items: flex-start">{colori}{parole}</div>'
    return (f'<div style="width: 1200px; height: 844px; box-sizing: border-box; padding: 40px 44px; background: {BIANCO}; color: {NERO}; {FONT}; display: flex; flex-direction: column; gap: 28px">{testa}{riga1}{riga2}</div>')

def tavola_icone():
    c = TQ('chiaro')
    def cella(chiave, parola):
        return (f'<div style="display: flex; align-items: center; gap: 12px">{tessera(chiave, c, 48)}<span style="font-size: 15px; line-height: 1.25; color: {NERO}">{parola}</span></div>')
    aree = ''.join(cella(k, n) for k, n in AREE)
    tipi = cella('referto', 'Referto') + cella('vaccini', 'Vaccino') + cella('ricevuta', 'Ricevuta') + cella('altro', 'Altro')
    stati = ''.join(f'<div style="display: flex; align-items: center; min-height: 32px">{stato(st, c, 15)}</div>' for st in ('in regola', 'presto da rifare', 'da riprendere', 'da segnare'))
    comandi = ''.join(f'<div style="display: flex; flex-direction: column; align-items: center; gap: 6px; width: 74px">{ico(k, 26, NERO)}<span style="font-size: 11px; color: {GRIGIO}; text-align: center; line-height: 1.2">{n}</span></div>'
                      for k, n in (('ingranaggio', 'impostazioni'), ('i', 'spiegazione'), ('piu', 'aggiungi'), ('cerca', 'cerca'), ('nuvola', 'Dropbox'), ('promemoria', 'promemoria'),
                                   ('fascicolo', 'fascicolo'), ('condividi', 'condividi'), ('sposta', 'sposta'), ('cestino', 'elimina'), ('foto', 'foto'), ('guida', 'guida')))
    blocco = lambda titolo_b, dentro, extra='': (f'<div style="display: flex; flex-direction: column; gap: 14px{extra}"><div style="{MONO}; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: {GRIGIO}">{titolo_b}</div>{dentro}</div>')
    return (f'<div style="width: 1200px; height: 600px; box-sizing: border-box; padding: 40px 44px; background: {BIANCO}; color: {NERO}; {FONT}; display: flex; flex-direction: column; gap: 28px">'
            f'<div style="display: flex; align-items: flex-end; gap: 40px"><div style="display: flex; flex-direction: column; gap: 6px"><div style="{MONO}; font-size: 13px; letter-spacing: 0.08em; color: {GRIGIO}">ICONE</div>'
            f'<h1 style="margin: 0; {NOME}; font-size: 40px; line-height: 1.05">un segno per ogni area</h1></div>'
            f'<div style="font-size: 16px; line-height: 1.4; color: {GRIGIO}; padding-bottom: 3px; flex: 1">A tratto, stesso spessore, dentro una tessera quadrata. L’area è la stessa per i consigli e per le cartelle dei documenti. Accanto all’icona c’è sempre la parola.</div></div>'
            + blocco('Aree', f'<div style="display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 16px 20px">{aree}</div>')
            + f'<div style="display: grid; grid-template-columns: 1.1fr 0.7fr 2fr; gap: 40px">'
            + blocco('Tipi di documento', f'<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px 16px">{tipi}</div>')
            + blocco('Stati', f'<div style="display: flex; flex-direction: column; gap: 4px">{stati}</div>')
            + blocco('Comandi', f'<div style="display: flex; flex-wrap: wrap; gap: 14px 6px">{comandi}</div>')
            + '</div></div>')
