# Tavole larghe dell'identità "quadro": marchio con le alternative, identità, icone.
from q_base import *
from tavole import BIANCO, NERO, GRIGIO, RIGA, _tavolozza, _voce

GUIDA = '#D0368A'

def _alt(sigla, titolo_alt, testo, variante, w, scelta=False):
    c = TQ('chiaro')
    segno, luce = c['testo'], c['accento']
    bollo = (f'<span style="font-size: 12px; font-weight: 600; color: {c["su_accento"]}; background: {c["accento"]}; border: 1px solid {c["accento_testo"]}; border-radius: 4px; padding: 2px 8px; white-space: nowrap">scelto</span>') if scelta else ''
    return (f'<div style="display: flex; flex-direction: column; gap: 12px">'
            f'<div style="display: flex; align-items: center; gap: 10px; min-height: 28px"><span style="{MONO}; font-size: 20px; color: {NERO}">{sigla}</span>'
            f'<span style="font-size: 16px; font-weight: 600; color: {NERO}">{titolo_alt}</span>{bollo}</div>'
            f'<div style="background: {c["fondo"]}; border-radius: 14px; height: 236px; display: flex; align-items: center; justify-content: center">{marchio_q(190, segno, luce, variante, guide=GUIDA, w=w)}</div>'
            f'<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px">'
            f'<div style="background: {c["fondo"]}; border-radius: 14px; height: 150px; display: flex; align-items: center; justify-content: center">{marchio_q(118, segno, luce, variante, cornice=True, w=w)}</div>'
            f'<div style="background: #17181C; border-radius: 14px; height: 150px; display: flex; align-items: center; justify-content: center">{marchio_q(96, "#F2F2EE", "#F5C443", variante, w=w)}</div></div>'
            f'<div style="display: flex; align-items: center; gap: 12px">{piastrella_q(68, "scuro", variante, w)}{piastrella_q(46, "scuro", variante, w)}{piastrella_q(30, "scuro", variante, w)}'
            f'<span style="flex: 1"></span>{marchio_q(40, segno, luce, variante, w=w)}{marchio_q(24, segno, luce, variante, w=w)}</div>'
            f'<div style="font-size: 14px; line-height: 1.4; color: {GRIGIO}">{testo}</div></div>')

def tavola_marchio():
    c = TQ('chiaro')
    prima = (f'<div style="display: flex; align-items: center; gap: 10px; flex: none"><span style="font-size: 12px; color: {GRIGIO}">prima</span>{marchio_q(54, c["testo"], c["accento"], "arco", w=22)}</div>')
    return (f'<div style="width: 1620px; height: 800px; box-sizing: border-box; padding: 40px 44px; background: {BIANCO}; color: {NERO}; {FONT}; display: flex; flex-direction: column; gap: 24px">'
            f'<div style="display: flex; align-items: flex-end; gap: 36px"><div style="display: flex; flex-direction: column; gap: 6px; flex: none"><div style="{MONO}; font-size: 13px; letter-spacing: 0.08em; color: {GRIGIO}">MARCHIO - SECONDA PROVA</div>'
            f'<h1 style="margin: 0; {NOME}; font-size: 40px; line-height: 1.05">lettere più leggere, la O davanti</h1></div>'
            f'<div style="font-size: 16px; line-height: 1.4; color: {GRIGIO}; padding-bottom: 3px; flex: 1">Stesse celle quadrate e stessi righelli. Il tratto scende da 22 a 14 o a 9 centesimi della cella, e il bordo ha lo spessore delle lettere: l’unica forma piena resta la “O”.</div>{prima}</div>'
            f'<div style="display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 30px">'
            + _alt('B1', 'A ad arco, medio', 'La tua preferita, alleggerita. A 14 regge anche in piccolo.', 'arco', 14)
            + _alt('B2', 'A ad arco, sottile', 'A 9 la “O” domina di più, ma sotto i 30 px le lettere si assottigliano troppo.', 'arco', 9)
            + _alt('A1', 'dal cerchio, medio', 'f, a, r minuscole: asta fino a metà lato, poi l’arco del cerchio iscritto. La “f” fa mezzo giro e ha la stanghetta, la “r” un quarto.', 'cerchio', 14)
            + _alt('A2', 'dal cerchio, sottile', 'Lo stesso disegno a 9. I cerchi tratteggiati sono la costruzione.', 'cerchio', 9)
            + '</div></div>')

def tavola_revisione():
    c = TQ('chiaro')
    prima = (f'<div style="display: flex; align-items: center; gap: 10px; flex: none"><span style="font-size: 12px; color: {GRIGIO}">A1 com’era</span>{marchio_q(54, c["testo"], c["accento"], "cerchio", w=14)}</div>')
    return (f'<div style="width: 2380px; height: 800px; box-sizing: border-box; padding: 40px 44px; background: {BIANCO}; color: {NERO}; {FONT}; display: flex; flex-direction: column; gap: 24px">'
            f'<div style="display: flex; align-items: flex-end; gap: 36px"><div style="display: flex; flex-direction: column; gap: 6px; flex: none"><div style="{MONO}; font-size: 13px; letter-spacing: 0.08em; color: {GRIGIO}">MARCHIO - REVISIONE DI A1</div>'
            f'<h1 style="margin: 0; {NOME}; font-size: 40px; line-height: 1.05">la f e la r, dal cerchio al marchio scelto</h1></div>'
            f'<div style="font-size: 16px; line-height: 1.4; color: {GRIGIO}; padding-bottom: 3px; flex: 1">A7 è il marchio scelto; le altre restano qui, se servisse ripensarci. Nelle revisioni cambiano solo la “f” e la “r”: restano la “a” ad anello, la “O” piena, le celle quadrate e il tratto a 14. I cerchi tratteggiati sono la costruzione.</div>{prima}</div>'
            f'<div style="display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 30px">'
            + _alt('A7', 'angolo tondo, rifinito', 'Nasce da A5. La stanghetta della “f” si ferma al centro del cerchio; la “r” ha anche l’asta dritta su tutto il lato sinistro, come la “a” sul destro.', 'cerchio-scelto', 14, True)
            + _alt('B1', 'A ad arco, medio', 'Il riferimento: maiuscole a tratto, con la “A” larga come la “O”.', 'arco', 14)
            + _alt('A3', 'giro aperto', 'La correzione più piccola. Il giro si ferma a tre ottavi: la “f” resta aperta e non si legge più come una “P”; la “r” fa lo stesso giro e si allarga.', 'cerchio-aperto', 14)
            + _alt('A4', 'spalla', 'L’asta della “r” sale fino in cima, come quella della “a”, e l’arco se ne stacca. Le punte sono tagliate in verticale, come le aste.', 'cerchio-spalla', 14)
            + _alt('A5', 'angolo tondo', 'Un quarto di giro e poi dritto fino al lato destro: “f” e “r” riempiono tutta la cella. È la più vicina a B1.', 'cerchio-angolo', 14)
            + _alt('A6', 'stanghetta che attraversa', 'Il cerchio della “f” scivola a destra finché il lato della cella lo taglia: l’asta rientra e la stanghetta la attraversa, come nella “f” scritta a mano. La “r” è quella di A4.', 'cerchio-croce', 14)
            + '</div></div>')

def tavola_identita():
    c, s = TQ('chiaro'), TQ('scuro')
    pann = lambda fondo, dentro, extra='': f'<div style="background: {fondo}; border-radius: 20px; display: flex; align-items: center; justify-content: center; position: relative{extra}">{dentro}</div>'
    testa = (f'<div style="display: flex; align-items: flex-end; gap: 28px"><div style="display: flex; flex-direction: column; gap: 6px; flex: 1">'
             f'<div style="{MONO}; font-size: 13px; letter-spacing: 0.08em; color: {GRIGIO}">IDENTITÀ SCELTA</div>'
             f'<h1 style="margin: 0; {NOME}; font-size: 44px; line-height: 1.05">quadro</h1></div>'
             f'<div style="font-size: 20px; line-height: 1.35; width: 640px">Il nome sta in un quadrato: F e A sopra, R e O sotto. Le lettere sono a tratto, la “O” è l’unica forma piena: è la luce, ed è anche il segno di OGGI nella rotta.</div></div>')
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
              + _voce('Forme', 'Quadrati con angoli appena smussati: riquadri, tessere delle aree, pulsante “+”. Il giallo della “O” è l’unico colore che si tocca; le aree hanno ciascuna una tinta tenue.')
              + f'<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px">'
              + _voce('Parole', 'quadro, riquadro, rotta, tappa, oggi') + _voce('Caratteri', 'Poppins per il nome, Space Grotesk per i testi, Space Mono per date e cifre') + '</div>'
              + _voce('Avvio', 'Le quattro lettere entrano una alla volta, la “O” si accende per ultima.') + '</div>')
    riga2 = f'<div style="display: flex; gap: 40px; align-items: flex-start">{colori}{parole}</div>'
    return (f'<div style="width: 1200px; height: 844px; box-sizing: border-box; padding: 40px 44px; background: {BIANCO}; color: {NERO}; {FONT}; display: flex; flex-direction: column; gap: 28px">{testa}{riga1}{riga2}</div>')

def tavola_icone():
    c, sc = TQ('chiaro'), TQ('scuro')
    def cella(chiave, parola, neutro=False):
        return (f'<div style="display: flex; align-items: center; gap: 12px">{tessera(chiave, c, 48, neutro=neutro)}<span style="font-size: 15px; line-height: 1.25; color: {NERO}">{parola}</span></div>')
    aree = ''.join(cella(k, n) for k, n in AREE)
    scure = ''.join(tessera(k, sc, 44) for k, n in AREE)
    piene = ''.join(tessera(k, c, 44, vuoto=True) for k, n in AREE[:7])
    tipi = cella('referto', 'Referto', True) + cella('vaccini', 'Vaccino', True) + cella('ricevuta', 'Ricevuta', True) + cella('altro', 'Altro', True)
    stati = ''.join(f'<div style="display: flex; align-items: center; min-height: 32px">{stato(st, c, 15)}</div>' for st in ('in regola', 'presto da rifare', 'da riprendere', 'da segnare'))
    comandi = ''.join(f'<div style="display: flex; flex-direction: column; align-items: center; gap: 6px; width: 74px">{ico(k, 26, NERO)}<span style="font-size: 11px; color: {GRIGIO}; text-align: center; line-height: 1.2">{n}</span></div>'
                      for k, n in (('ingranaggio', 'impostazioni'), ('i', 'spiegazione'), ('piu', 'aggiungi'), ('cerca', 'cerca'), ('nuvola', 'Dropbox'), ('promemoria', 'promemoria'),
                                   ('fascicolo', 'fascicolo'), ('condividi', 'condividi'), ('sposta', 'sposta'), ('cestino', 'elimina'), ('foto', 'foto'), ('guida', 'guida')))
    blocco = lambda titolo_b, dentro, extra='': (f'<div style="display: flex; flex-direction: column; gap: 14px{extra}"><div style="{MONO}; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: {GRIGIO}">{titolo_b}</div>{dentro}</div>')
    return (f'<div style="width: 1200px; height: 790px; box-sizing: border-box; padding: 40px 44px; background: {BIANCO}; color: {NERO}; {FONT}; display: flex; flex-direction: column; gap: 26px">'
            f'<div style="display: flex; align-items: flex-end; gap: 40px"><div style="display: flex; flex-direction: column; gap: 6px"><div style="{MONO}; font-size: 13px; letter-spacing: 0.08em; color: {GRIGIO}">ICONE</div>'
            f'<h1 style="margin: 0; {NOME}; font-size: 40px; line-height: 1.05">un segno e una tinta per area</h1></div>'
            f'<div style="font-size: 16px; line-height: 1.4; color: {GRIGIO}; padding-bottom: 3px; flex: 1">Fondo tenue e segno più scuro della stessa tinta: un solo colore per icona. L’area è la stessa per i consigli e per le cartelle. Accanto c’è sempre la parola.</div></div>'
            + blocco('Aree', f'<div style="display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 16px 20px">{aree}</div>')
            + f'<div style="display: grid; grid-template-columns: 1.6fr 1fr; gap: 40px">'
            + blocco('In tema scuro', f'<div style="background: {sc["fondo"]}; border-radius: 12px; padding: 14px; display: flex; flex-wrap: wrap; gap: 8px">{scure}</div>')
            + blocco('Tappa ancora da fare, nella rotta', f'<div style="display: flex; flex-wrap: wrap; gap: 8px; padding: 14px 0">{piene}</div>')
            + '</div>'
            + f'<div style="display: grid; grid-template-columns: 1.1fr 0.7fr 2fr; gap: 40px">'
            + blocco('Tipi di documento', f'<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px 16px">{tipi}</div>')
            + blocco('Stati', f'<div style="display: flex; flex-direction: column; gap: 4px">{stati}</div>')
            + blocco('Comandi', f'<div style="display: flex; flex-wrap: wrap; gap: 14px 6px">{comandi}</div>')
            + '</div></div>')
