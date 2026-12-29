# Le sei schermate di casa: una struttura diversa per ogni identità.
from base import *
from schermi import *

def _riga_tappa(v, t, quando, cosa, st=None, href=None, segno='futuro'):
    """Riga della linea del tempo (v1)."""
    if segno == 'fatto':
        p = f'<span style="width: 10px; height: 10px; border-radius: 50%; background: {t["testo2"]}"></span>'
    elif segno == 'riprendi':
        p = f'<span style="width: 12px; height: 12px; border-radius: 50%; border: 2px solid {t["accento_testo"]}; box-sizing: border-box; background: {t["fondo"]}"></span>'
    else:
        p = f'<span style="width: 12px; height: 12px; border-radius: 50%; border: 2px solid {t["contorno"]}; box-sizing: border-box; background: {t["fondo"]}"></span>'
    dx = stato(st, t, 12) if st else ''
    tag = 'a' if href else 'div'
    h = f' href="{href}"' if href else ''
    return (f'<{tag}{h} style="display: flex; align-items: center; gap: 10px; min-height: 40px; text-decoration: none; color: {t["testo"]}">'
            f'<span style="width: 20px; display: flex; justify-content: center; flex: none">{p}</span>'
            f'<span style="{MONO}; font-size: 12px; color: {t["testo2"]}; width: 62px; flex: none">{quando}</span>'
            f'<span style="flex: 1; min-width: 0; font-size: 15px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{cosa}</span>{dx}</{tag}>')

# ---------------------------------------------------------------- v1 lanterna: la rotta
def casa_v1(tema='chiaro'):
    v = 'v1'
    t = V[v][tema]
    prossima = scheda(v, t,
                      f'<div style="display: flex; align-items: flex-start; gap: 8px"><div style="flex: 1">{etichetta("La prossima tappa", v, t)}'
                      f'<div style="font-size: 24px; font-weight: 600; line-height: 1.2; margin-top: 4px">Pressione</div>'
                      f'<div style="{MONO}; font-size: 13px; color: {t["testo2"]}; margin-top: 4px">febbraio 2027 - ogni anno</div></div>{info(t)}</div>'
                      f'<div style="display: flex; align-items: center; gap: 12px; margin-top: 12px">{pulsante("Segna fatto", v, t, True)}{stato("presto da rifare", t)}</div>')
    oggi = (f'<div style="display: flex; align-items: center; gap: 10px; min-height: 44px">'
            f'<span style="width: 20px; display: flex; justify-content: center; flex: none"><span style="width: 26px; height: 26px; margin: 0 -3px; border-radius: 50%; background: {mescola(t["accento"], t["fondo"], 0.35)}; display: flex; align-items: center; justify-content: center; flex: none"><span style="width: 14px; height: 14px; border-radius: 50%; background: {t["accento"]}; border: 1px solid {t["accento_testo"]}; box-sizing: border-box"></span></span></span>'
            f'<span style="{MONO}; font-size: 12px; letter-spacing: 0.08em; color: {t["accento_testo"]}">OGGI - 30 DIC 2026</span></div>')
    linea = f'<div aria-hidden="true" style="position: absolute; left: 9px; top: 30px; bottom: 30px; border-left: 2px dashed {mescola(t["contorno"], t["fondo"], 0.55)}"></div>'
    rotta = (f'<div style="position: relative; display: flex; flex-direction: column">{linea}'
             f'<div style="position: relative; display: flex; flex-direction: column">'
             + etichetta('Alle spalle', v, t, extra='; padding: 0 0 2px 30px')
             + _riga_tappa(v, t, 'feb 2026', 'Pressione', segno='fatto')
             + _riga_tappa(v, t, 'giu 2026', 'Denti e gengive', segno='fatto')
             + _riga_tappa(v, t, 'ott 2026', 'Sangue occulto', 'da riprendere', segno='riprendi')
             + oggi
             + etichetta('Davanti a te', v, t, extra='; padding: 2px 0 2px 30px')
             + _riga_tappa(v, t, 'feb 2027', 'Pressione', 'presto da rifare')
             + _riga_tappa(v, t, 'mar 2027', 'Mammografia', 'presto da rifare', href=file(v, 'scheda') if tema == 'chiaro' else None)
             + _riga_tappa(v, t, 'giu 2027', 'Denti e gengive')
             + _riga_tappa(v, t, 'set 2027', 'Colesterolo')
             + f'<a href="#" style="display: inline-flex; align-items: center; min-height: 44px; padding-left: 30px; color: {t["accento_testo"]}; font-size: 15px; font-weight: 600; text-decoration: underline">Altre 3</a>'
             + '</div></div>')
    return telefono(v, tema, prossima + rotta, attiva='casa', fab=True)

# ---------------------------------------------------------------- v2 settore: l'elenco
def casa_v2(tema='chiaro'):
    v = 'v2'
    t = V[v][tema]
    def conta(n, parola, acc=False, ultimo=False):
        b = '' if ultimo else f'border-right: 1px solid {t["linea"]}; '
        c = t['accento_testo'] if acc else t['testo']
        return (f'<div style="{b}flex: 1; padding: 8px 0 8px 12px"><div style="{MONO}; font-size: 24px; line-height: 1; color: {c}">{n}</div>'
                f'<div style="font-size: 12px; color: {t["testo2"]}; margin-top: 6px; line-height: 1.2">{parola}</div></div>')
    conti = (f'<div style="display: flex; background: {t["carta"]}; border: 1px solid {t["linea"]}; border-radius: {V[v]["r"]}px">'
             + conta(1, 'da riprendere', True) + conta(2, 'presto', True) + conta(5, 'in regola') + conta(2, 'da segnare', ultimo=True) + '</div>')
    testa = (f'<div style="display: flex; align-items: center; gap: 8px; padding: 0 2px; {MONO}; font-size: 11px; letter-spacing: 0.08em; color: {t["testo2"]}">'
             f'<span style="flex: 1">CONSIGLIO</span><span style="width: 78px">RITMO</span><span style="width: 68px; text-align: right">PROSSIMA</span></div>')
    def gruppo(st, righe):
        acc = st in ('da riprendere', 'presto da rifare')
        s = f'<div style="display: flex; align-items: center; min-height: 24px; padding: 0 2px; border-bottom: 1px solid {t["testo"]}">{stato(st, t, 12)}</div>'
        for nome_c, ritmo, data, href in righe:
            tag = 'a' if href else 'div'
            h = f' href="{href}"' if href else ''
            s += (f'<{tag}{h} style="display: flex; align-items: center; gap: 8px; min-height: 40px; padding: 0 2px; border-bottom: 1px solid {t["linea"]}; text-decoration: none; color: {t["testo"]}">'
                  f'<span style="flex: 1; min-width: 0; font-size: 15px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{nome_c}</span>'
                  f'<span style="{MONO}; font-size: 12px; color: {t["testo2"]}; width: 78px">{ritmo}</span>'
                  f'<span style="{MONO}; font-size: 12px; color: {t["accento_testo"] if acc else t["testo"]}; width: 68px; text-align: right">{data}</span></{tag}>')
        return s
    sch = file(v, 'scheda') if tema == 'chiaro' else None
    elenco = (f'<div style="display: flex; flex-direction: column">'
              + gruppo('da riprendere', [('Sangue occulto', '2 anni', 'ott 2026', None)])
              + gruppo('presto da rifare', [('Pressione', '1 anno', 'feb 2027', None), ('Mammografia', '2 anni', 'mar 2027', sch)])
              + gruppo('in regola', [('Denti e gengive', '6-12 mesi', 'giu 2027', None), ('Colesterolo', '1-2 anni', 'set 2027', None),
                                     ('HPV test', '5 anni', 'mag 2028', None), ('Glicemia', '3 anni', 'set 2028', None), ('Richiamo dTpa', '10 anni', 'nov 2029', None)])
              + gruppo('da segnare', [('Vista', '2 anni', '-', None), ('Pelle e nei', '1 anno', '-', None)])
              + '</div>')
    return telefono(v, tema, conti + testa + elenco, attiva='casa', fab=True)

# ---------------------------------------------------------------- v3 prisma: oggi
def casa_v3(tema='chiaro'):
    v = 'v3'
    t = V[v][tema]
    seg = '#2B3840' if tema == 'chiaro' else '#E9EDEC'
    risposta = (f'<div style="display: flex; align-items: flex-start; gap: 12px; padding: 6px 2px 2px"><div style="flex: 1">'
                + etichetta('Oggi, 30 dicembre', v, t)
                + f'<div style="font-size: 25px; font-weight: 600; line-height: 1.22; margin-top: 6px">Una tappa da riprendere, due in arrivo entro marzo.</div></div>'
                + marchio(v, 60, seg, t['accento']) + '</div>')
    def gruppo(st, n, righe, azione=''):
        s = (f'<div style="display: flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 12px 0 16px; border-bottom: 1px solid {t["linea"]}">{stato(st, t, 14)}'
             f'<div style="flex: 1"></div><span style="{MONO}; font-size: 14px; color: {t["testo2"]}">{n}</span>{ic("su", 20, t["testo2"])}</div>')
        for i, (nome_c, sotto, href) in enumerate(righe):
            b = '' if i == len(righe) - 1 and not azione else f'border-bottom: 1px solid {t["linea"]}; '
            tag = 'a' if href else 'div'
            h = f' href="{href}"' if href else ''
            s += (f'<{tag}{h} style="{b}display: flex; align-items: center; gap: 8px; min-height: 56px; padding: 0 12px 0 16px; text-decoration: none; color: {t["testo"]}">'
                  f'<span style="flex: 1; display: flex; flex-direction: column"><span style="font-size: 16px; font-weight: 600">{nome_c}</span>'
                  f'<span style="{MONO}; font-size: 12px; color: {t["testo2"]}">{sotto}</span></span>{ic("avanti", 20, t["testo2"])}</{tag}>')
        if azione:
            s += f'<div style="padding: 10px 16px 14px">{azione}</div>'
        return f'<div style="background: {t["carta"]}; border: 1px solid {t["linea"]}; border-radius: {V[v]["r"]}px; overflow: hidden">{s}</div>'
    g1 = gruppo('da riprendere', 1, [('Sangue occulto', 'ogni 2 anni - era a ottobre 2026', None)], pulsante('Segna fatto', v, t, True))
    g2 = gruppo('presto da rifare', 2, [('Pressione', 'febbraio 2027 - ogni anno', None),
                                        ('Mammografia', 'marzo 2027 - ogni 2 anni', file(v, 'scheda') if tema == 'chiaro' else None)])
    chiuse = (f'<div style="background: {t["carta"]}; border: 1px solid {t["linea"]}; border-radius: {V[v]["r"]}px; overflow: hidden">'
              + riga_chiusa('In regola', '5', t) + riga_chiusa('Da segnare', 'Vista, Pelle e nei', t, True) + '</div>')
    return telefono(v, tema, risposta + g1 + g2 + chiuse, attiva='casa', fab=True)

# ---------------------------------------------------------------- v4 rotta: la mappa delle età
def casa_v4(tema='chiaro'):
    v = 'v4'
    t = V[v][tema]
    adesso = scheda(v, t,
                    f'<div style="display: flex; align-items: center; gap: 8px"><div style="flex: 1">{etichetta("Adesso", v, t)}'
                    f'<div style="font-size: 17px; font-weight: 600; line-height: 1.25; margin-top: 2px">1 da riprendere, 2 presto da rifare</div></div>'
                    f'<a href="#" aria-label="Apri i consigli di adesso" style="display: flex; align-items: center; justify-content: center; width: 44px; height: 44px; margin-right: -8px; color: {t["testo"]}">{ic("avanti")}</a></div>',
                    pad='10px 16px')
    tappe = [  # (y, lato, età, titolo, testo, acceso)
        (34, 'sx', '52', 'Oggi', 'Mammografia e sangue occulto ogni 2 anni, HPV test ogni 5.', True),
        (150, 'dx', '60', 'A 60 anni', 'Antinfluenzale ogni anno, COVID-19 a ogni stagione.', False),
        (266, 'sx', '65', 'A 65 anni', 'Zoster e pneumococco, una volta sola.', False),
        (382, 'dx', '69', 'Fino a 69 anni', 'Mammografia e sangue occulto.', False),
        (498, 'sx', '75', 'A 75 anni', 'Vaccino VRS, secondo indicazione.', False),
    ]
    XS, XD = 34, 324
    d = ''
    for i in range(len(tappe) - 1):
        y1, l1 = tappe[i][0], tappe[i][1]
        y2 = tappe[i + 1][0]
        x1, x2 = (XS, XD) if l1 == 'sx' else (XD, XS)
        m = (y1 + y2) / 2
        d += f'M{x1} {y1} C {x1} {m + 26} {x2} {m - 26} {x2} {y2} '
    svg = (f'<svg width="358" height="540" viewBox="0 0 358 540" aria-hidden="true" style="position: absolute; left: 0; top: 0">'
           f'<path d="{d}" fill="none" stroke="{mescola(t["contorno"], t["fondo"], 0.75)}" stroke-width="3" stroke-linecap="round" stroke-dasharray="0.1 9"></path></svg>')
    punti = ''
    for y, lato, eta, tit, testo, acceso in tappe:
        x = XS if lato == 'sx' else XD
        if acceso:
            punto = (f'<div style="position: absolute; left: {x - 24}px; top: {y - 24}px; width: 48px; height: 48px; border-radius: 50%; background: {t["accento"]}; color: {t["su_accento"]}; border: 1px solid {t["accento_testo"]}; box-sizing: border-box; display: flex; align-items: center; justify-content: center; {MONO}; font-size: 17px">{eta}</div>')
        else:
            punto = (f'<div style="position: absolute; left: {x - 22}px; top: {y - 22}px; width: 44px; height: 44px; border-radius: 50%; background: {t["carta"]}; color: {t["testo"]}; border: 2px solid {t["contorno"]}; box-sizing: border-box; display: flex; align-items: center; justify-content: center; {MONO}; font-size: 16px">{eta}</div>')
        if lato == 'sx':
            pos = f'left: {x + 36}px; width: 226px; text-align: left'
        else:
            pos = f'left: {x - 36 - 226}px; width: 226px; text-align: right'
        punti += (punto + f'<div style="position: absolute; top: {y - 24}px; {pos}"><div style="font-size: 16px; font-weight: 600; line-height: 1.25">{tit}</div>'
                  f'<div style="font-size: 14px; line-height: 1.35; color: {t["testo2"]}; margin-top: 2px">{testo}</div></div>')
    mappa = f'<div style="position: relative; width: 358px; height: 540px; flex: none">{svg}{punti}</div>'
    return telefono(v, tema, adesso + mappa, attiva='casa', fab=True)

# ---------------------------------------------------------------- v5 quadro: quattro riquadri
def casa_v5(tema='chiaro'):
    v = 'v5'
    t = V[v][tema]
    def riq(tit, n, sotto, acceso=False):
        if acceso:
            st = f'background: {t["accento"]}; color: {t["su_accento"]}; border: 1px solid {t["accento_testo"]}'
            c2 = t['su_accento']
        else:
            st = f'background: {t["carta"]}; color: {t["testo"]}; border: 1px solid {t["linea"]}'
            c2 = t['testo2']
        return (f'<a href="#" style="{st}; border-radius: {V[v]["r"]}px; box-sizing: border-box; height: 148px; padding: 12px 14px; display: flex; flex-direction: column; text-decoration: none">'
                f'<span style="font-size: 14px; font-weight: 600">{tit}</span><span style="{MONO}; font-size: 46px; line-height: 1.1; margin-top: 2px">{n}</span>'
                f'<span style="flex: 1"></span><span style="font-size: 13px; line-height: 1.3; color: {c2}">{sotto}</span></a>')
    griglia = (f'<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px">'
               + riq('Da riprendere', 1, 'Sangue occulto', True) + riq('Presto da rifare', 2, 'Pressione, Mammografia')
               + riq('In regola', 5, 'Denti, Colesterolo e altri 3') + riq('Da segnare', 2, 'Vista, Pelle e nei') + '</div>')
    prossima = scheda(v, t,
                      f'<div style="display: flex; align-items: center; gap: 10px"><div style="flex: 1">{etichetta("La prossima tappa", v, t)}'
                      f'<div style="font-size: 19px; font-weight: 600; line-height: 1.25; margin-top: 2px">Pressione</div>'
                      f'<div style="{MONO}; font-size: 13px; color: {t["testo2"]}">febbraio 2027 - ogni anno</div></div>{pulsante("Segna fatto", v, t)}</div>', pad='12px 14px')
    docs = scheda(v, t,
                  f'<div style="display: flex; align-items: baseline; gap: 8px">{etichetta("Documenti", v, t)}<span style="{MONO}; font-size: 13px; color: {t["testo2"]}">7</span></div>'
                  f'<div style="font-size: 14px; color: {t["testo2"]}; margin-top: 2px">Ultimo: Controllo denti, 18/06/2026</div>'
                  f'<div style="display: flex; gap: 8px; margin-top: 10px">{pulsante("Foto", v, t, icona="foto", extra="; flex: 1")}{pulsante("File", v, t, icona="foglio", extra="; flex: 1")}</div>', pad='12px 14px')
    return telefono(v, tema, griglia + prossima + docs, attiva='casa')

# ---------------------------------------------------------------- v6 giro: il quadrante dell'anno
def casa_v6(tema='chiaro'):
    v = 'v6'
    t = V[v][tema]
    def seg(txt, su=False):
        if su:
            st = f'background: {t["accento"]}; color: {t["su_accento"]}; border: 1px solid {t["accento_testo"]}; font-weight: 600'
        else:
            st = f'background: none; color: {t["testo"]}; border: 1px solid transparent'
        return f'<button type="button" aria-pressed="{"true" if su else "false"}" style="flex: 1; min-height: 44px; border-radius: {V[v]["rb"] - 3}px; {st}; {MONO}; font-size: 15px">{txt}</button>'
    anni = (f'<div style="display: flex; gap: 3px; padding: 3px; border: 1px solid {t["contorno"]}; border-radius: {V[v]["rb"]}px; background: {t["rialzo"]}">'
            + seg('2027', True) + seg('2028') + seg('2029') + '</div>')
    mesi = ['G', 'F', 'M', 'A', 'M', 'G', 'L', 'A', 'S', 'O', 'N', 'D']
    segnati = {1: 'Pressione', 2: 'Mammografia', 5: 'Denti e gengive', 8: 'Colesterolo'}
    cx = cy = 150
    s = f'<circle cx="{cx}" cy="{cy}" r="104" fill="{t["carta"]}" stroke="{t["linea"]}" stroke-width="1"></circle>'
    lab = ''
    for i in range(12):
        ang = math.radians(-90 + 15 + i * 30)
        x1, y1 = cx + 96 * math.cos(ang), cy + 96 * math.sin(ang)
        x2, y2 = cx + 112 * math.cos(ang), cy + 112 * math.sin(ang)
        xl, yl = cx + 132 * math.cos(ang), cy + 132 * math.sin(ang)
        if i in segnati:
            xm, ym = cx + 104 * math.cos(ang), cy + 104 * math.sin(ang)
            s += f'<circle cx="{xm:.1f}" cy="{ym:.1f}" r="11" fill="{t["accento"]}" stroke="{t["accento_testo"]}" stroke-width="1"></circle>'
            col, peso = t['accento_testo'], 700
        else:
            s += f'<path d="M{x1:.1f} {y1:.1f} L{x2:.1f} {y2:.1f}" stroke="{t["contorno"]}" stroke-width="3" stroke-linecap="round"></path>'
            col, peso = t['testo2'], 400
        lab += (f'<span style="position: absolute; left: {xl - 12:.1f}px; top: {yl - 10:.1f}px; width: 24px; height: 20px; display: flex; align-items: center; justify-content: center; {MONO}; font-size: 13px; font-weight: {peso}; color: {col}">{mesi[i]}</span>')
    s += f'<path d="M{cx} {cy - 118} L{cx} {cy - 74}" stroke="{t["accento_testo"]}" stroke-width="2.5" stroke-linecap="round"></path>'
    quad = (f'<div style="position: relative; width: 300px; height: 300px; align-self: center; flex: none">'
            f'<svg width="300" height="300" viewBox="0 0 300 300" aria-hidden="true" style="position: absolute; left: 0; top: 0">{s}</svg>{lab}'
            f'<span style="position: absolute; left: 126px; top: 1px; width: 48px; text-align: center; {MONO}; font-size: 11px; letter-spacing: 0.08em; color: {t["accento_testo"]}; background: {t["fondo"]}">OGGI</span>'
            f'<div style="position: absolute; left: 75px; top: 108px; width: 150px; text-align: center"><div style="{MONO}; font-size: 40px; line-height: 1; color: {t["testo"]}">4</div>'
            f'<div style="font-size: 15px; font-weight: 600; margin-top: 6px">tappe nel 2027</div><div style="font-size: 13px; color: {t["testo2"]}">la prima a febbraio</div></div></div>')
    def riga(mese, cosa, st=None, href=None, ultimo=False):
        b = '' if ultimo else f'border-bottom: 1px solid {t["linea"]}; '
        tag = 'a' if href else 'div'
        h = f' href="{href}"' if href else ''
        return (f'<{tag}{h} style="{b}display: flex; align-items: center; gap: 10px; min-height: 44px; padding: 0 14px; text-decoration: none; color: {t["testo"]}">'
                f'<span style="{MONO}; font-size: 12px; color: {t["testo2"]}; width: 30px">{mese}</span>'
                f'<span style="flex: 1; font-size: 15px; font-weight: 600">{cosa}</span>{stato(st, t, 12) if st else ""}</{tag}>')
    lista = (f'<div style="background: {t["carta"]}; border: 1px solid {t["linea"]}; border-radius: {V[v]["r"]}px; overflow: hidden">'
             + riga('2026', 'Sangue occulto', 'da riprendere')
             + riga('feb', 'Pressione', 'presto da rifare')
             + riga('mar', 'Mammografia', 'presto da rifare', file(v, 'scheda') if tema == 'chiaro' else None)
             + riga('giu', 'Denti e gengive')
             + riga('set', 'Colesterolo', ultimo=True) + '</div>')
    return telefono(v, tema, anni + quad + lista, attiva='casa', fab=True)

CASE = {'v1': casa_v1, 'v2': casa_v2, 'v3': casa_v3, 'v4': casa_v4, 'v5': casa_v5, 'v6': casa_v6}
