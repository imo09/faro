# Guscio del telefono e schermate comuni a tutte le versioni.
from base import *

VERSIONE_APP = '2.0.0'

def mescola(a, b, q):
    a, b = a.lstrip('#'), b.lstrip('#')
    r = [round(int(a[i:i + 2], 16) * q + int(b[i:i + 2], 16) * (1 - q)) for i in (0, 2, 4)]
    return '#%02X%02X%02X' % tuple(r)

SCHEDE = {
    'v1': [('casa', 'Rotta', 'rotta'), ('consigli', 'Consigli', 'consigli'), ('documenti', 'Documenti', 'cartella')],
    'v2': [('casa', 'Elenco', 'elenco'), ('documenti', 'Documenti', 'cartella'), ('fascicolo', 'Fascicolo', 'fascicolo')],
    'v3': [('casa', 'Oggi', 'oggi'), ('consigli', 'Consigli', 'consigli'), ('documenti', 'Documenti', 'cartella')],
    'v4': [('casa', 'Rotta', 'rotta'), ('consigli', 'Consigli', 'consigli'), ('documenti', 'Documenti', 'cartella')],
    'v5': [('casa', 'Quadro', 'quadro'), ('consigli', 'Consigli', 'consigli'), ('documenti', 'Documenti', 'cartella')],
    'v6': [('casa', 'Anno', 'anno'), ('consigli', 'Consigli', 'consigli'), ('documenti', 'Documenti', 'cartella')],
}

def file(v, schermo, tema='chiaro'):
    if tema == 'scuro' and schermo in ('casa', 'documenti'):
        return f'{v}-{schermo}-scuro.dc.html'
    return f'{v}-{schermo}.dc.html'

def telefono(v, tema, corpo, titolo=None, attiva=None, fab=False, sopra=''):
    """Una schermata a 390 x 844: barra in alto (B6), corpo, barra in basso (B7)."""
    t = V[v][tema]
    if titolo is None:
        sin = nome(22, t['testo'])
        pad = '0 6px 0 16px'
    else:
        sin = (f'<a href="{file(v, "casa", tema)}" aria-label="Indietro" style="display: flex; align-items: center; justify-content: center; width: 44px; height: 44px; color: {t["testo"]}">{ic("indietro")}</a>'
               f'<span style="font-size: 18px; font-weight: 600; margin-left: 2px">{titolo}</span>')
        pad = '0 6px'
    ingr = ''
    if titolo != 'Impostazioni':
        ingr = (f'<a href="{file(v, "impostazioni")}" aria-label="Impostazioni" style="display: flex; align-items: center; justify-content: center; width: 44px; height: 44px; border-radius: 12px; color: {t["testo"]}">{ic("ingranaggio")}</a>')
    barra = (f'<div style="height: 56px; flex: none; display: flex; align-items: center; padding: {pad}; border-bottom: 1px solid {t["linea"]}">'
             f'{sin}<div style="flex: 1"></div>{ingr}</div>')
    basso = ''
    if attiva:
        voci = ''
        for chiave, testo, icona in SCHEDE[v]:
            su = chiave == attiva
            col = t['accento_testo'] if su else t['testo2']
            dest = file(v, chiave, tema) if chiave in ('casa', 'documenti') else '#'
            voci += (f'<a href="{dest}" style="flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px; text-decoration: none; color: {col}; font-size: 12px; font-weight: {600 if su else 400}">'
                     f'{ic(icona, 24, col, 2 if su else 1.7)}<span>{testo}</span></a>')
        basso = f'<div style="height: 64px; flex: none; display: flex; border-top: 1px solid {t["linea"]}; background: {t["carta"]}">{voci}</div>'
    piu = ''
    if fab:
        rr = '50%' if V[v]['rb'] >= 12 else f'{V[v]["rb"] + 4}px'
        piu = (f'<a href="#" aria-label="Aggiungi un documento" style="position: absolute; right: 16px; bottom: 80px; width: 56px; height: 56px; border-radius: {rr}; background: {t["accento"]}; color: {t["su_accento"]}; border: 1px solid {t["accento_testo"]}; box-sizing: border-box; display: flex; align-items: center; justify-content: center">{ic("piu", 26, t["su_accento"], 2)}</a>')
    return (f'<div style="width: 390px; height: 844px; box-sizing: border-box; background: {t["fondo"]}; color: {t["testo"]}; {FONT}; font-size: 16px; line-height: 1.4; display: flex; flex-direction: column; position: relative; overflow: hidden">'
            f'{barra}<div style="flex: 1; min-height: 0; box-sizing: border-box; padding: 12px 16px; display: flex; flex-direction: column; gap: 12px">{corpo}</div>{basso}{piu}{sopra}</div>')

# ---------------------------------------------------------------- pezzi
def scheda(v, t, dentro, pad='14px 16px', extra=''):
    return f'<div style="background: {t["carta"]}; border: 1px solid {t["linea"]}; border-radius: {V[v]["r"]}px; padding: {pad}; box-sizing: border-box{extra}">{dentro}</div>'

def pulsante(testo, v, t, principale=False, href=None, extra='', icona=None):
    if principale:
        st = f'background: {t["accento"]}; color: {t["su_accento"]}; border: 1px solid {t["accento_testo"]}'
        ci = t['su_accento']
    else:
        st = f'background: {t["rialzo"]}; color: {t["testo"]}; border: 1px solid {t["contorno"]}'
        ci = t['testo']
    base = f'display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 44px; padding: 0 16px; box-sizing: border-box; border-radius: {V[v]["rb"]}px; {st}; {FONT}; font-size: 15px; font-weight: 600; text-decoration: none; white-space: nowrap{extra}'
    g = ic(icona, 20, ci) if icona else ''
    if href:
        return f'<a href="{href}" style="{base}">{g}{testo}</a>'
    return f'<button type="button" style="{base}">{g}{testo}</button>'

def info(t, etich='Spiegazione'):
    return (f'<button type="button" aria-label="{etich}" style="width: 44px; height: 44px; margin: -10px -10px -10px 0; padding: 0; border: 0; background: none; color: {t["testo2"]}; display: flex; align-items: center; justify-content: center; flex: none">{ic("i", 20)}</button>')

def interruttore(t, acceso=True, etich=''):
    if acceso:
        return (f'<button type="button" role="switch" aria-checked="true" aria-label="{etich}" style="width: 48px; height: 28px; padding: 0; border-radius: 14px; border: 1px solid {t["accento_testo"]}; background: {t["accento"]}; position: relative; flex: none">'
                f'<span style="position: absolute; right: 3px; top: 3px; width: 20px; height: 20px; border-radius: 50%; background: {t["su_accento"]}"></span></button>')
    return (f'<button type="button" role="switch" aria-checked="false" aria-label="{etich}" style="width: 48px; height: 28px; padding: 0; border-radius: 14px; border: 1px solid {t["contorno"]}; background: {t["rialzo"]}; position: relative; flex: none">'
            f'<span style="position: absolute; left: 3px; top: 3px; width: 20px; height: 20px; border-radius: 50%; background: {t["contorno"]}"></span></button>')

def riga_chiusa(titolo_riga, riassunto, t, ultimo=False):
    b = 'border: 0; ' if ultimo else f'border: 0; border-bottom: 1px solid {t["linea"]}; '
    return (f'<button type="button" style="{b}display: flex; align-items: center; gap: 10px; width: 100%; min-height: 48px; padding: 0 12px 0 16px; box-sizing: border-box; background: none; color: {t["testo"]}; {FONT}; font-size: 16px; text-align: left">'
            f'<span style="font-weight: 600">{titolo_riga}</span><span style="flex: 1; text-align: right; color: {t["testo2"]}; font-size: 14px">{riassunto}</span>{ic("giu", 20, t["testo2"])}</button>')

# ---------------------------------------------------------------- avvio (R1, R2, R7)
def avvio(v):
    """Marchio a (129, 250) lato 132, nome sotto: le scene partono dai punti del marchio."""
    s = V[v]['splash']
    mx, my, ml = (95, 216, 200) if v == 'v2' else (129, 250, 132)
    svg = lambda dentro: f'<svg width="390" height="844" viewBox="0 0 390 844" aria-hidden="true" style="position: absolute; left: 0; top: 0">{dentro}</svg>'
    scena = ''
    if v == 'v1':
        scena = svg(f'<path d="M190.9 320.1 L390 235.5 L390 13.5 Z" fill="{mescola(s["luce"], s["fondo"], 0.16)}"></path>')
    if v == 'v2':
        c1, c2 = mescola(s['segno'], s['fondo'], 0.13), mescola(s['luce'], s['fondo'], 0.3)
        r = ''
        for x0 in (-62, 142, 346):
            r += (f'<rect x="{x0}" y="640" width="30" height="30" rx="15" fill="{c1}"></rect><rect x="{x0 + 42}" y="640" width="30" height="30" rx="15" fill="{c1}"></rect>'
                  f'<rect x="{x0 + 84}" y="640" width="60" height="30" rx="15" fill="{c2}"></rect><rect x="{x0 + 156}" y="640" width="30" height="30" rx="15" fill="{c1}"></rect>')
        scena = svg(r)
    if v == 'v3':
        a1, a2 = mescola(s['segno'], s['fondo'], 0.07), mescola(s['segno'], s['fondo'], 0.12)
        l1 = mescola(s['luce'], s['fondo'], 0.3)
        scena = svg(f'<path d="M189 322 L390 20 L390 290 Z" fill="{l1}"></path><path d="M189 322 L390 290 L390 600 Z" fill="{a1}"></path>'
                    f'<path d="M189 322 L390 600 L210 844 Z" fill="{a2}"></path><path d="M189 322 L0 520 L0 210 Z" fill="{a1}"></path>'
                    f'<path d="M189 322 L0 210 L120 0 Z" fill="{a2}"></path>')
    if v == 'v4':
        scena = svg(f'<path d="M-10 800 C 160 800 60 610 195 560" fill="none" stroke="{mescola(s["segno"], s["fondo"], 0.45)}" stroke-width="4" stroke-linecap="round" stroke-dasharray="0.1 14"></path>')
    if v == 'v6':
        scena = svg(f'<circle cx="191" cy="320" r="268" fill="none" stroke="{mescola(s["segno"], s["fondo"], 0.12)}" stroke-width="42"></circle>'
                    f'<circle cx="380.5" cy="130.5" r="34" fill="{mescola(s["luce"], s["fondo"], 0.35)}"></circle>')
    if v == 'v5':
        centro = f'<div style="position: absolute; left: 71px; top: 226px">{quadro(248, s["segno"], s["luce"])}</div>'
    else:
        centro = (f'<div style="position: absolute; left: {mx}px; top: {my}px">{marchio(v, ml, s["segno"], s["luce"])}</div>'
                  f'<div style="position: absolute; left: 0; top: 400px; width: 390px; text-align: center">{nome(46, s["testo"])}</div>')
    return (f'<a href="{file(v, "casa")}" aria-label="Entra in faro" style="display: block; width: 390px; height: 844px; box-sizing: border-box; background: {s["fondo"]}; color: {s["testo"]}; {FONT}; position: relative; overflow: hidden; text-decoration: none">'
            f'{scena}{centro}'
            f'<div style="position: absolute; left: 0; bottom: 40px; width: 390px; display: flex; flex-direction: column; align-items: center; gap: 6px">'
            f'<span style="{MONO}; font-size: 13px; color: {s["tenue"]}">{VERSIONE_APP}</span>'
            f'<span style="{NOME}; font-size: 15px; font-weight: 700; color: {s["testo"]}"><b>nautargo</b></span></div></a>')

# ---------------------------------------------------------------- scheda del consiglio
def schermo_scheda(v, tema='chiaro'):
    t = V[v][tema]
    r = V[v]['r']
    cima = (f'<div style="display: flex; align-items: center; justify-content: space-between; gap: 8px">{stato("presto da rifare", t, 14)}{info(t)}</div>')
    date = scheda(v, t,
                  f'<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px">'
                  f'<div>{etichetta("Ultima volta", v, t)}<div style="{MONO}; font-size: 17px; margin-top: 4px">14/03/2025</div></div>'
                  f'<div>{etichetta("Prossima", v, t)}<div style="{MONO}; font-size: 17px; margin-top: 4px; color: {t["accento_testo"]}">marzo 2027</div></div></div>'
                  f'<div style="{MONO}; font-size: 13px; color: {t["testo2"]}; margin-top: 12px; padding-top: 10px; border-top: 1px solid {t["linea"]}">ogni 2 anni - dai 50 ai 69 anni</div>')
    testo = '<div style="font-size: 16px; line-height: 1.45">Radiografia del seno per individuare tumori molto piccoli.</div>'
    azioni = (f'<div style="display: flex; gap: 8px">{pulsante("Segna fatto", v, t, True, extra="; flex: 1")}{pulsante("Aggiungi referto", v, t, extra="; flex: 1")}</div>')
    dett = (f'<div style="background: {t["carta"]}; border: 1px solid {t["linea"]}; border-radius: {r}px; overflow: hidden">'
            + riga_chiusa('Come si svolge', '', t) + riga_chiusa('A cosa serve', '', t)
            + riga_chiusa('Documenti collegati', '1', t) + riga_chiusa('Nota', 'nessuna', t, True) + '</div>')
    fonte = (f'<div style="display: flex; flex-direction: column; gap: 2px">{etichetta("Fonte", v, t)}'
             f'<a href="https://www.salute.gov.it/new/it/tema/tumori-e-screening/" style="display: inline-flex; align-items: center; gap: 6px; min-height: 44px; color: {t["accento_testo"]}; font-size: 15px; font-weight: 600; text-decoration: underline">Ministero della Salute - EpiCentro-ISS - ONS {ic("esterno", 18, t["accento_testo"])}</a>'
             f'<div style="font-size: 13px; color: {t["testo2"]}">Riletta l’11/07/2026. faro non è un medico: per i tuoi tempi senti il tuo.</div></div>')
    return telefono(v, tema, cima + date + testo + azioni + dett + fonte, titolo='Mammografia')

# ---------------------------------------------------------------- documenti
DOCUMENTI = [
    ('2026', [('Controllo denti', 'Referto - Denti e gengive', '18/06'), ('Visita dal medico', 'Referto - Pressione', '09/02')]),
    ('2025', [('Esami del sangue', 'Referto - Colesterolo, Glicemia', '22/09'), ('Mammografia', 'Referto - Mammografia', '14/03')]),
    ('2024', [('Sangue occulto', 'Referto - Sangue occulto', '07/10')]),
]

def schermo_documenti(v, tema='chiaro'):
    t = V[v][tema]
    r = V[v]['r']
    cima = (f'<div style="display: flex; align-items: center; gap: 8px"><span style="font-size: 20px; font-weight: 600">Documenti</span>'
            f'<span style="{MONO}; font-size: 14px; color: {t["testo2"]}">7</span><div style="flex: 1"></div>'
            f'<span style="display: inline-flex; align-items: center; gap: 6px; font-size: 13px; color: {t["testo2"]}">{ic("nuvola", 20, t["testo2"])}Dropbox, oggi 08:42</span></div>')
    cerca = (f'<label style="display: flex; align-items: center; gap: 8px; height: 44px; padding: 0 12px; box-sizing: border-box; border: 1px solid {t["contorno"]}; border-radius: {V[v]["rb"]}px; background: {t["rialzo"]}; color: {t["testo2"]}">{ic("cerca", 20, t["testo2"])}'
             f'<input type="text" placeholder="Cerca per nome o anno" aria-label="Cerca nei documenti" style="flex: 1; min-width: 0; border: 0; outline: 0; background: none; {FONT}; font-size: 16px; color: {t["testo"]}"></label>')
    gruppi = ''
    for anno, righe in DOCUMENTI:
        rr = ''
        for i, (tit, sotto, data) in enumerate(righe):
            b = '' if i == len(righe) - 1 else f'border-bottom: 1px solid {t["linea"]}; '
            dest = file(v, 'scheda') if tit == 'Mammografia' and tema == 'chiaro' else '#'
            rr += (f'<a href="{dest}" style="{b}display: flex; align-items: center; gap: 12px; min-height: 60px; padding: 0 14px; text-decoration: none; color: {t["testo"]}">'
                   f'{ic("foglio", 24, t["testo2"])}<span style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px"><span style="font-size: 16px; font-weight: 600">{tit}</span>'
                   f'<span style="font-size: 13px; color: {t["testo2"]}">{sotto}</span></span><span style="{MONO}; font-size: 13px; color: {t["testo2"]}">{data}</span></a>')
        gruppi += (f'<div style="display: flex; flex-direction: column; gap: 6px"><div style="display: flex; align-items: baseline; gap: 8px; padding: 0 2px">'
                   f'<span style="{MONO}; font-size: 14px; font-weight: 400; color: {t["testo"]}">{anno}</span><span style="font-size: 13px; color: {t["testo2"]}">{len(righe)} {"documento" if len(righe) == 1 else "documenti"}</span></div>'
                   f'<div style="background: {t["carta"]}; border: 1px solid {t["linea"]}; border-radius: {r}px; overflow: hidden">{rr}</div></div>')
    coda = (f'<div style="display: flex; align-items: center; gap: 8px"><a href="#" style="display: inline-flex; align-items: center; min-height: 44px; color: {t["accento_testo"]}; font-size: 15px; font-weight: 600; text-decoration: underline">Altri 2</a>'
            f'<div style="flex: 1"></div></div>'
            f'<div style="padding-right: 72px">{pulsante("Fascicolo per il medico", v, t, icona="fascicolo")}</div>')
    return telefono(v, tema, cima + cerca + gruppi + coda, attiva='documenti', fab=True)

# ---------------------------------------------------------------- impostazioni, con la sincronizzazione aperta
def schermo_impostazioni(v, tema='chiaro'):
    t = V[v][tema]
    r = V[v]['r']
    gruppo = lambda dentro: f'<div style="background: {t["carta"]}; border: 1px solid {t["linea"]}; border-radius: {r}px; overflow: hidden">{dentro}</div>'
    a = gruppo(riga_chiusa('Aspetto', 'Automatico', t) + riga_chiusa('Avvio', 'A tempo', t) + riga_chiusa('Testo', 'Normale', t, True))
    testa = (f'<div style="display: flex; align-items: center; gap: 10px; min-height: 48px; padding: 0 12px 0 16px; border-bottom: 1px solid {t["linea"]}">'
             f'<span style="font-weight: 600">Sincronizzazione</span><span style="flex: 1; text-align: right; color: {t["testo2"]}; font-size: 14px">Dropbox</span>{ic("su", 20, t["testo2"])}</div>')
    riga = lambda sin, des: (f'<div style="display: flex; align-items: center; gap: 8px; min-height: 44px">{sin}<div style="flex: 1"></div>{des}</div>')
    corpo = (f'<div style="padding: 10px 16px 16px; display: flex; flex-direction: column; gap: 4px">'
             + riga(f'<span style="display: inline-flex; align-items: center; gap: 8px">{ic("nuvola", 22, t["accento_testo"])}<span>Collegato alla cartella di faro</span></span>', info(t))
             + f'<div style="display: grid; grid-template-columns: 96px minmax(0, 1fr); row-gap: 6px; padding: 4px 0 8px; font-size: 14px">'
               f'<span style="color: {t["testo2"]}">Ultima</span><span style="{MONO}; font-size: 13px">oggi, 08:42</span>'
               f'<span style="color: {t["testo2"]}">Contenuto</span><span style="{MONO}; font-size: 13px">7 documenti - 4,20 MB</span></div>'
             + riga('<span>Sincronizza da sola</span>', interruttore(t, True, 'Sincronizza da sola'))
             + riga(f'<span style="display: inline-flex; align-items: center; gap: 8px">{ic("lucchetto", 20, t["testo2"])}Cifra con parola chiave</span>', interruttore(t, True, 'Cifra con parola chiave'))
             + f'<div style="display: flex; gap: 8px; margin-top: 8px">{pulsante("Sincronizza ora", v, t, True, extra="; flex: 1")}{pulsante("Scollega", v, t)}</div></div>')
    s = gruppo(testa + corpo)
    b = gruppo(riga_chiusa('Copia di sicurezza', '12/12/2026', t) + riga_chiusa('Spiegazioni', 'Accese', t) + riga_chiusa('Guida', '', t, True))
    firma = (f'<div style="flex: 1"></div><div style="display: flex; align-items: baseline; justify-content: center; gap: 10px; padding-bottom: 8px">'
             f'<span style="{MONO}; font-size: 13px; color: {t["testo2"]}">faro {VERSIONE_APP}</span><span style="{NOME}; font-size: 14px; font-weight: 700"><b>nautargo</b></span></div>')
    return telefono(v, tema, a + s + b + firma, titolo='Impostazioni')
