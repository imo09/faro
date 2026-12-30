# Tavola d'identità di ogni versione e tavola di confronto.
from base import *
from schermi import mescola

BIANCO, NERO, GRIGIO, RIGA = '#FFFFFF', '#16181D', '#5B616B', '#E3E5E8'

def _campione(t, ruolo, parola):
    bordo = f'; box-shadow: inset 0 0 0 1px {RIGA}' if lum(t[ruolo]) > 0.8 else ''
    return (f'<div style="display: flex; flex-direction: column; gap: 5px; width: 62px"><div style="height: 40px; border-radius: 8px; background: {t[ruolo]}{bordo}"></div>'
            f'<div style="font-size: 11px; line-height: 1.2; color: {NERO}">{parola}</div><div style="{MONO}; font-size: 10px; color: {GRIGIO}">{t[ruolo].upper()}</div></div>')

def _tavolozza(t, titolo_riga):
    righe, sotto = verifica(t)
    m_testi = min(r[2] for r in righe if r[3] == 4.5)
    m_segni = min(r[2] for r in righe if r[3] == 3.0)
    return (f'<div style="display: flex; flex-direction: column; gap: 8px"><div style="display: flex; align-items: baseline; gap: 10px">'
            f'<span style="font-size: 13px; font-weight: 600; color: {NERO}">{titolo_riga}</span>'
            f'<span style="{MONO}; font-size: 11px; color: {GRIGIO}">testi da {it(m_testi)} - contorni da {it(m_segni)}</span></div>'
            f'<div style="display: flex; gap: 10px">'
            + _campione(t, 'fondo', 'fondo') + _campione(t, 'carta', 'carta') + _campione(t, 'testo', 'testo')
            + _campione(t, 'testo2', 'secondo') + _campione(t, 'accento', 'accento') + _campione(t, 'accento_testo', 'accento testo')
            + '</div></div>')

def _voce(tit, testo):
    return (f'<div style="display: flex; flex-direction: column; gap: 2px"><div style="{MONO}; font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase; color: {GRIGIO}">{tit}</div>'
            f'<div style="font-size: 15px; line-height: 1.4; color: {NERO}">{testo}</div></div>')

def _nome_con_marchio(v, px, colore, segno, luce):
    """Variante del nome in cui il marchio prende il posto della o (solo marchi rotondi)."""
    if v == 'v1':
        m, giu, sx = px * 0.82, px * 0.092, -px * 0.055
    else:
        m, giu, sx = px * 0.82, px * 0.092, -px * 0.055
    return (f'<span style="display: inline-flex; align-items: baseline"><span style="{NOME}; font-size: {px}px; line-height: 1; color: {colore}">far</span>'
            f'<span style="display: inline-block; position: relative; top: {giu:.1f}px; margin-left: {sx:.1f}px">{marchio(v, round(m), segno, luce, lettera=True)}</span></span>')

def identita(v):
    d = V[v]
    c, s = d['chiaro'], d['scuro']
    seg_c = c['testo']
    luce_c = d['piastrella']['luce'] if v in ('v3',) else c['accento']
    seg_s = s['testo']
    luce_s = s['accento']
    if v == 'v3':
        seg_c, seg_s, luce_s = '#2B3840', '#E9EDEC', '#CB763F'
    pannello = lambda fondo, dentro, extra='': (f'<div style="background: {fondo}; border-radius: 20px; display: flex; align-items: center; justify-content: center; position: relative{extra}">{dentro}</div>')
    testa = (f'<div style="display: flex; align-items: flex-end; gap: 28px"><div style="display: flex; flex-direction: column; gap: 6px; flex: 1">'
             f'<div style="{MONO}; font-size: 13px; letter-spacing: 0.08em; color: {GRIGIO}">IDENTITÀ {d["n"]} DI 6</div>'
             f'<h1 style="margin: 0; {NOME}; font-size: 44px; line-height: 1.05; color: {NERO}">{d["titolo"]}</h1></div>'
             f'<div style="font-size: 20px; line-height: 1.35; color: {NERO}; width: 620px">{d["idea"]}</div></div>')
    chiaro_p = pannello(c['fondo'], marchio(v, 190, seg_c, luce_c) + f'<span style="position: absolute; left: 16px; bottom: 12px; {MONO}; font-size: 11px; color: {c["testo2"]}">su chiaro</span>', '; height: 290px')
    scuro_p = pannello(s['fondo'], marchio(v, 190, seg_s, luce_s) + f'<span style="position: absolute; left: 16px; bottom: 12px; {MONO}; font-size: 11px; color: {s["testo2"]}">su scuro</span>', '; height: 290px')
    blocco = (f'<div style="display: flex; align-items: center; gap: 14px">{marchio(v, 64, seg_c, luce_c)}{nome(58, c["testo"])}</div>')
    variante = ''
    if v in ('v1', 'v6'):
        variante = (f'<div style="display: flex; flex-direction: column; align-items: center; gap: 6px">{_nome_con_marchio(v, 58, c["testo"], seg_c, luce_c)}</div>')
    icone = (f'<div style="display: flex; align-items: flex-end; gap: 14px">{piastrella(v, 92)}{piastrella(v, 60)}{piastrella(v, 40)}</div>')
    nomi_p = (f'<div style="background: {c["carta"]}; border-radius: 20px; height: 290px; box-sizing: border-box; padding: 18px 20px; display: flex; flex-direction: column; align-items: center; justify-content: space-between; position: relative; box-shadow: inset 0 0 0 1px {c["linea"]}">'
              f'{blocco}{variante}{icone}</div>')
    riga1 = f'<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px">{chiaro_p}{scuro_p}{nomi_p}</div>'
    colori = (f'<div style="display: flex; flex-direction: column; gap: 18px; width: 440px; flex: none">'
              + _tavolozza(c, 'Tema chiaro') + _tavolozza(s, 'Tema scuro')
              + f'<div style="font-size: 12px; line-height: 1.4; color: {GRIGIO}">Contrasti misurati sui tre piani: soglia 4,50 per i testi e 3,00 per i contorni dei controlli.</div></div>')
    parole = (f'<div style="display: flex; flex-direction: column; gap: 14px; flex: 1">'
              + _voce('Da dove viene', d['radici'])
              + _voce('Schermata di casa', f'{d["casa"]} - {d["casa_idea"]}.')
              + f'<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px">'
              + _voce('Parole', d['parole']) + _voce('Marchio', d['tipo_logo']) + '</div>'
              + _voce('Avvio', d['avvio'] + '.') + '</div>')
    riga2 = f'<div style="display: flex; gap: 40px; align-items: flex-start">{colori}{parole}</div>'
    return (f'<div style="width: 1200px; height: 844px; box-sizing: border-box; padding: 40px 44px; background: {BIANCO}; color: {NERO}; {FONT}; display: flex; flex-direction: column; gap: 28px">'
            f'{testa}{riga1}{riga2}</div>')

def confronto():
    col = ''
    for v in ORDINE:
        d = V[v]
        c = d['chiaro']
        seg, luce = c['testo'], c['accento']
        if v == 'v3':
            seg, luce = '#2B3840', '#CB763F'
        punti = ''.join(f'<span style="width: 22px; height: 22px; border-radius: 50%; background: {c[r]}; box-shadow: inset 0 0 0 1px #00000022"></span>' for r in ('fondo', 'testo', 'testo2', 'accento', 'accento_testo'))
        col += (f'<div style="background: {c["fondo"]}; border-radius: 20px; padding: 26px 22px 22px; display: flex; flex-direction: column; gap: 16px; color: {c["testo"]}">'
                f'<div style="display: flex; align-items: center; justify-content: space-between">{piastrella(v, 84)}<span style="{MONO}; font-size: 40px; line-height: 1; color: {c["testo2"]}">{d["n"]}</span></div>'
                f'<div style="display: flex; align-items: center; gap: 10px; height: 52px">{marchio(v, 44, seg, luce)}{nome(40, c["testo"])}</div>'
                f'<div style="display: flex; flex-direction: column; gap: 4px"><div style="{MONO}; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: {c["testo2"]}">{d["titolo"]}</div>'
                f'<div style="font-size: 16px; line-height: 1.4; min-height: 112px">{d["idea"]}</div></div>'
                f'<div style="display: flex; flex-direction: column; gap: 2px; padding-top: 12px; border-top: 1px solid {c["linea"]}"><div style="font-size: 13px; color: {c["testo2"]}">Casa</div>'
                f'<div style="font-size: 15px; font-weight: 600; line-height: 1.35; min-height: 62px">{d["casa"]} - {d["casa_idea"]}</div></div>'
                f'<div style="display: flex; flex-direction: column; gap: 2px"><div style="font-size: 13px; color: {c["testo2"]}">Marchio</div>'
                f'<div style="font-size: 15px; line-height: 1.35; min-height: 42px">{d["tipo_logo"]}</div></div>'
                f'<div style="display: flex; gap: 6px">{punti}</div></div>')
    return (f'<div style="width: 1880px; height: 744px; box-sizing: border-box; padding: 44px 40px 40px; background: {BIANCO}; color: {NERO}; {FONT}; display: flex; flex-direction: column; gap: 30px">'
            f'<div style="display: flex; align-items: flex-end; gap: 40px"><h1 style="margin: 0; {NOME}; font-size: 48px; line-height: 1.05">faro - sei identità</h1>'
            f'<div style="font-size: 18px; line-height: 1.4; color: {GRIGIO}; padding-bottom: 4px">Stessa app, stessi dati di esempio, stessi caratteri di famiglia. Cambiano marchio, colori, parole e schermata di casa. Ogni identità ha la sua pagina.</div></div>'
            f'<div style="display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 20px">{col}</div></div>')
