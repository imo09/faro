# Identità "quadro", seconda stesura: marchio a quattro lettere allineate, icone delle aree, guscio del telefono.
from base import *
from schermi import mescola, VERSIONE_APP

Q = 'v5'
def TQ(tema='chiaro'):
    return V[Q][tema]

RQ, RB = 6, 6          # raggi di schede e pulsanti
VELO = '#0A0B0DB3'     # velo dietro i fogli: nero trasparente, come nel guscio

# ---------------------------------------------------------------- marchio
# Ogni lettera sta in una cella quadrata di lato 100; fra le celle 22; il tutto è un quadrato di lato 222.
C, G = 100, 22
LATO = 2 * C + G
VAR, PESO = 'cerchio-scelto', 14     # variante e spessore usati nelle schermate

def _lettere(variante, segno, luce, w=PESO):
    """Le quattro lettere. w = spessore del tratto su una cella di 100."""
    h = w / 2
    dx = f'translate({C + G} 0)'
    giu = f'translate(0 {C + G})'
    if variante.startswith('cerchio'):
        # tutte dal cerchio iscritto nella cella. Dopo il trattino, la revisione di "f" e "r": aperto, spalla, angolo, croce.
        tipo = variante[8:]
        rr, ri = 50 - h, 50 - w
        tratto = f'fill="none" stroke="{segno}" stroke-width="{w}"'
        giro = f'M{h} 100 V50 A{rr} {rr} 0 0 1'     # asta fino a metà lato, poi l'arco
        stanga = lambda fino: f'<rect x="0" y="{50 - h}" width="{fino}" height="{w}" fill="{segno}"></rect>'
        def uncino(da, cx=50, fino=80):
            """Asta da y = da fino a metà lato, poi l'arco del cerchio di centro cx, tagliato in verticale a x = fino."""
            d = fino - cx
            yo, yi = 50 - (2500 - d * d) ** 0.5, 50 - (ri * ri - d * d) ** 0.5
            return f'<path d="M{cx - 50} {da} V50 A50 50 0 0 1 {fino} {yo:.2f} V{yi:.2f} A{ri} {ri} 0 0 0 {cx - ri} 50 V{da} Z" fill="{segno}"></path>'
        if tipo == 'aperto':      # tre ottavi di giro, punta tagliata lungo il raggio
            r = f'<path d="{giro} {50 + rr * 0.7071:.2f} {50 - rr * 0.7071:.2f}" {tratto}></path>'
            f = r + stanga(62)
        elif tipo == 'spalla':    # la "r" ha l'asta intera, come la "a"; punte tagliate in verticale
            r = f'<rect x="0" y="0" width="{w}" height="100" fill="{segno}"></rect>' + uncino(50)
            f = uncino(100) + stanga(62)
        elif tipo == 'angolo':    # un quarto di giro, poi dritto fino al lato destro
            r = f'<path d="{giro} 50 {h} H100" {tratto}></path>'
            f = r + stanga(70)
        elif tipo == 'scelto':    # il marchio scelto: angolo tondo, stanghetta fino al centro del cerchio, "r" con l'asta su tutto il lato
            r = f'<path d="{giro} 50 {h} H100" {tratto}></path>'
            f = r + stanga(50)
            r += f'<rect x="0" y="0" width="{w}" height="100" fill="{segno}"></rect>'
        elif tipo == 'croce':     # il cerchio della "f" scivola a destra e il lato della cella lo taglia; la "r" è quella di spalla
            r = f'<rect x="0" y="0" width="{w}" height="100" fill="{segno}"></rect>' + uncino(50)
            f = uncino(100, 80 - h, 100) + stanga(72)
        else:                     # A1 com'era: mezzo giro e stanghetta per la "f", un quarto per la "r"
            f = f'<path d="{giro} {100 - h} 50" {tratto}></path>' + stanga(64)
            r = f'<path d="{giro} 50 {h}" {tratto}></path>'
        r = f'<g transform="{giu}">{r}</g>'
        a = (f'<g transform="{dx}"><circle cx="50" cy="50" r="{rr}" fill="none" stroke="{segno}" stroke-width="{w}"></circle>'
             f'<rect x="{100 - w}" y="0" width="{w}" height="100" fill="{segno}"></rect></g>')
    else:
        f = f'<path d="M0 0 H100 V{w} H{w} V{48 - h} H78 V{48 + h} H{w} V100 H0 Z" fill="{segno}"></path>'
        wl = round(w * 1.28, 1)
        r = (f'<g transform="{giu}"><path fill-rule="evenodd" d="M0 0 H71 A29 29 0 0 1 71 58 H{w} V100 H0 Z M{w} {w} V{58 - w} H71 A{29 - w} {29 - w} 0 0 0 71 {w} Z" fill="{segno}"></path>'
             f'<path d="M44 58 H{44 + wl} L100 100 H{100 - wl} Z" fill="{segno}"></path></g>')
        if variante == 'maiuscole':
            a = (f'<g transform="{dx}"><path fill-rule="evenodd" d="M0 100 L39 0 H61 L100 100 H75 L67.2 80 H32.8 L25 100 Z M50 35.9 L39.82 62 H60.18 Z" fill="{segno}"></path></g>')
        elif variante == 'tonda':
            a = (f'<g transform="{dx}"><circle cx="50" cy="50" r="{50 - h}" fill="none" stroke="{segno}" stroke-width="{w}"></circle>'
                 f'<rect x="{100 - w}" y="0" width="{w}" height="100" fill="{segno}"></rect></g>')
        else:  # arco: maiuscola con la testa tonda, larga come la O
            cb = 62
            a = (f'<g transform="{dx}"><path fill-rule="evenodd" d="M0 100 V50 A50 50 0 0 1 100 50 V100 H{100 - w} V{cb + w} H{w} V100 Z M{w} {cb} V50 A{50 - w} {50 - w} 0 0 1 {100 - w} 50 V{cb} Z" fill="{segno}"></path></g>')
    o = f'<circle cx="{C + G + 50}" cy="{C + G + 50}" r="50" fill="{luce}"></circle>'
    return f + a + r + o

def marchio_q(px, segno, luce, variante=VAR, cornice=False, guide=None, extra='', w=PESO):
    """Marchio in un quadrato di lato px. cornice: bordo staccato dalle lettere. guide: colore dei righelli."""
    if cornice:
        stacco, spess = 30, w
        m = stacco + spess
        lato = LATO + 2 * m
        dentro = (f'<rect x="{spess / 2}" y="{spess / 2}" width="{lato - spess}" height="{lato - spess}" fill="none" stroke="{segno}" stroke-width="{spess}"></rect>'
                  f'<g transform="translate({m} {m})">{_lettere(variante, segno, luce, w)}</g>')
    else:
        m = 26 if guide else 0
        lato = LATO + 2 * m
        righe = ''
        if guide:
            for q in (0, C, C + G, LATO):
                righe += (f'<path d="M{q + m} 0 V{lato}" stroke="{guide}" stroke-width="1.2"></path><path d="M0 {q + m} H{lato}" stroke="{guide}" stroke-width="1.2"></path>')
            if variante.startswith('cerchio'):
                centri = [(cx, cy) for cx in (50, C + G + 50) for cy in (50, C + G + 50)]
                if variante == 'cerchio-croce':
                    centri[0] = (80 - w / 2, 50)     # il cerchio della "f", scivolato a destra
                for cx, cy in centri:
                    righe += f'<circle cx="{cx + m}" cy="{cy + m}" r="50" fill="none" stroke="{guide}" stroke-width="1.2" stroke-dasharray="3 4"></circle>'
        dentro = f'<g transform="translate({m} {m})">{_lettere(variante, segno, luce, w)}</g>{righe}'
    return (f'<svg width="{px}" height="{px}" viewBox="0 0 {lato} {lato}" role="img" aria-label="marchio faro" style="display: block; flex: none{extra}">{dentro}</svg>')

def piastrella_q(px, tema='scuro', variante=VAR, w=PESO):
    """Icona dell'app: quadrato pieno, lettere dentro."""
    if tema == 'scuro':
        fondo, segno, luce = '#17181C', '#F2F2EE', '#F5C443'
        bordo = ''
    else:
        fondo, segno, luce = '#F2F2EE', '#17181C', '#F0BB3A'
        bordo = '; box-shadow: inset 0 0 0 1px #00000014'
    return (f'<div style="width: {px}px; height: {px}px; border-radius: {round(px * 0.225)}px; background: {fondo}; display: flex; align-items: center; justify-content: center; flex: none{bordo}">'
            + marchio_q(round(px * 0.56), segno, luce, variante, w=w) + '</div>')

# ---------------------------------------------------------------- icone: aree, tipi di documento, comandi (tratto 1,7 su 24)
def _ico(dentro, px, colore, sw=1.7):
    return (f'<svg width="{px}" height="{px}" viewBox="0 0 24 24" fill="none" stroke="{colore}" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display: block; flex: none">'
            + dentro.replace('CC', colore) + '</svg>')

ICONE = {
    # aree
    'cuore': '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z"></path>',
    'sangue': '<path d="M12 3.5c3.3 4.1 5.6 7.1 5.6 10.1a5.6 5.6 0 0 1-11.200 0c0-3 2.300-6 5.600-10.100z"></path>',
    'pelle': '<circle cx="12" cy="12" r="8.5"></circle><circle cx="9.3" cy="9.8" r="1.2" fill="CC" stroke="none"></circle><circle cx="14.300" cy="13.600" r="1.900" fill="CC" stroke="none"></circle><circle cx="9.800" cy="15.300" r="0.900" fill="CC" stroke="none"></circle>',
    'occhi': '<path d="M2.500 12s3.500-6 9.500-6 9.500 6 9.500 6-3.500 6-9.500 6-9.500-6-9.500-6z"></path><circle cx="12" cy="12" r="2.800"></circle>',
    'denti': '<path d="M8.200 3.800c-2.300 0-3.700 1.700-3.700 4 0 1.900.800 3.100 1.200 4.900.500 2.300.500 7.500 2.300 7.500 1.600 0 1.300-4.700 4-4.700s2.400 4.700 4 4.700c1.800 0 1.800-5.200 2.300-7.500.400-1.800 1.200-3 1.200-4.900 0-2.300-1.400-4-3.700-4-1.700 0-2.400.900-3.800.900s-2.100-.900-3.800-.900z"></path>',
    'vaccini': '<g transform="rotate(45 12 12)"><rect x="9" y="6.500" width="6" height="10.500" rx="1"></rect><path d="M12 17v4.500"></path><path d="M12 6.500V3"></path><path d="M9.500 3h5"></path><path d="M9 10h2.200"></path><path d="M9 13h2.200"></path></g>',
    'seno': '<path d="M7 20.500 14.600 9.200C15.800 7.400 15 4 12 4S8.200 7.400 9.400 9.200L17 20.500"></path>',
    'ginecologia': '<circle cx="12" cy="9" r="5.200"></circle><path d="M12 14.200V21"></path><path d="M9 18h6"></path>',
    'urologia': '<circle cx="10" cy="14" r="5.200"></circle><path d="M13.700 10.300 19 5"></path><path d="M14.500 5H19v4.500"></path>',
    'intestino': '<path d="M8 3.500v2A2.500 2.500 0 0 0 10.500 8H15a3 3 0 0 1 0 6H9a3 3 0 0 0 0 6h7.500"></path>',
    'polmoni': '<path d="M12 4v7.500"></path><path d="M12 11.500 9.500 13"></path><path d="M12 11.500l2.500 1.500"></path><path d="M9.500 8.500c-2.800 1.600-5 5-5 8.900 0 1.400 1 2.300 2.300 2.300 1.800 0 2.700-1.300 2.700-3.300z"></path><path d="M14.500 8.500c2.800 1.600 5 5 5 8.900 0 1.400-1 2.300-2.300 2.300-1.800 0-2.700-1.300-2.700-3.300z"></path>',
    'stomaco': '<path d="M9.500 3.500v3.200c0 2.300-4.500 3.300-4.500 7.800a5.500 5.500 0 0 0 5.500 5.500c4.700 0 8.500-3.300 8.500-8 0-2.300-1.500-3.800-3.500-3.800-1.300 0-2.300.600-3 1.300V3.500"></path>',
    'ossa': '<g transform="rotate(-45 12 12.500)"><path d="M7 9.500a2.500 2.500 0 1 0-3.500 3 2.500 2.500 0 1 0 3.500 3h10a2.500 2.500 0 1 0 3.500-3 2.500 2.500 0 1 0-3.500-3z"></path></g>',
    'autoascolto': '<path d="M9 11.500V6a1.500 1.500 0 0 1 3 0v4.500"></path><path d="M12 10.500V5a1.500 1.500 0 0 1 3 0v6"></path><path d="M15 11V7.500a1.500 1.500 0 0 1 3 0V14a6.500 6.500 0 0 1-6.500 6.500c-2.600 0-4-1.100-5.200-3.200L4.200 13.500a1.500 1.500 0 0 1 2.600-1.500L9 15V9"></path>',
    # tipi di documento
    'referto': '<path d="M7 3h7l4 4v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"></path><path d="M14 3v4h4"></path><path d="M9 12h6"></path><path d="M9 16h4"></path>',
    'ricevuta': '<path d="M6 3h12v18l-2-1.500-2 1.500-2-1.500-2 1.500-2-1.500L6 21z"></path><path d="M9 8h6"></path><path d="M9 12h6"></path>',
    'altro': '<rect x="4" y="4" width="16" height="16" rx="2"></rect><path d="M8.500 12h.100"></path><path d="M12 12h.100"></path><path d="M15.500 12h.100"></path>',
    # comandi
    'promemoria': '<rect x="4" y="5.500" width="16" height="14.500" rx="2"></rect><path d="M4 10h16"></path><path d="M8.500 3.500v4"></path><path d="M15.500 3.500v4"></path><circle cx="15.500" cy="15" r="1.600" fill="CC" stroke="none"></circle>',
    'condividi': '<path d="M12 15V4"></path><path d="M8 7.500 12 4l4 3.500"></path><path d="M6 12v7a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-7"></path>',
    'sposta': '<path d="M4 7a2 2 0 0 1 2-2h4l2 2h6a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"></path><path d="M9.500 13.500H15"></path><path d="M13 11.500l2 2-2 2"></path>',
    'cestino': '<path d="M5 7h14"></path><path d="M10 7V4.500h4V7"></path><path d="M7 7l.800 12a1 1 0 0 0 1 1h6.400a1 1 0 0 0 1-1L17 7"></path>',
    'persona': '<circle cx="12" cy="8.500" r="3.700"></circle><path d="M5 20a7 7 0 0 1 14 0"></path>',
    'guida': '<path d="M12 6.500C10.500 5 8 4.500 5 4.500v13c3 0 5.500.500 7 2 1.500-1.500 4-2 7-2v-13c-3 0-5.500.500-7 2z"></path><path d="M12 6.500v13"></path>',
    'fonti': '<path d="M5 5h14v14H5z"></path><path d="M9 10h6"></path><path d="M9 14h6"></path>',
    'chiudi': '<path d="M6 6l12 12"></path><path d="M18 6 6 18"></path>',
    'casella_si': '<rect x="4" y="4" width="16" height="16" rx="2" fill="CC"></rect>',
    'casella_no': '<rect x="4" y="4" width="16" height="16" rx="2"></rect>',
    'wifi': '<path d="M4.500 10a11 11 0 0 1 15 0"></path><path d="M7.500 13.300a6.500 6.500 0 0 1 9 0"></path><path d="M12 17h.100"></path>',
    'meno': '<path d="M5 12h14"></path>',
}

AREE = [('cuore', 'Cuore e pressione'), ('sangue', 'Sangue'), ('pelle', 'Pelle'), ('occhi', 'Occhi'), ('denti', 'Denti'),
        ('vaccini', 'Vaccini'), ('seno', 'Seno'), ('ginecologia', 'Ginecologia'), ('intestino', 'Intestino'), ('polmoni', 'Polmoni'),
        ('urologia', 'Urologia'), ('stomaco', 'Stomaco'), ('ossa', 'Ossa'), ('autoascolto', 'Autoascolto')]
NOME_AREA = dict(AREE)

def ico(chiave, px=24, colore='currentColor', sw=1.7):
    if chiave in ICONE:
        return _ico(ICONE[chiave], px, colore, sw)
    return ic(chiave, px, colore, sw)

# Ogni area ha una tinta sua: fondo tenue e segno più scuro della stessa tinta (in tema scuro si invertono).
import colorsys
TINTE = {'cuore': (355, 1), 'sangue': (15, 1), 'stomaco': (32, 1), 'intestino': (48, 1), 'pelle': (75, 1), 'autoascolto': (112, 1), 'denti': (160, 1),
         'polmoni': (185, 1), 'occhi': (205, 1), 'urologia': (228, 1), 'vaccini': (255, 1), 'ginecologia': (285, 1), 'seno': (322, 1), 'ossa': (40, 0.2)}

def _hsl(hh, ss, ll):
    r, g, b = colorsys.hls_to_rgb(hh / 360, ll, ss)
    return '#%02X%02X%02X' % (round(r * 255), round(g * 255), round(b * 255))

def tinta(chiave, tema='chiaro'):
    """(fondo, bordo, segno) dell'area. None se la chiave non è un'area."""
    if chiave not in TINTE:
        return None
    hh, q = TINTE[chiave]
    if tema == 'chiaro':
        return _hsl(hh, 0.62 * q, 0.92), _hsl(hh, 0.45 * q, 0.80), _hsl(hh, 0.58 * q, 0.29)
    return _hsl(hh, 0.36 * q, 0.19), _hsl(hh, 0.32 * q, 0.31), _hsl(hh, 0.62 * q, 0.80)

def tema_di(t):
    return 'chiaro' if lum(t['fondo']) > 0.5 else 'scuro'

def tessera(chiave, t, lato=40, acceso=False, vuoto=False, neutro=False):
    """Icona dentro un quadratino: il quadro in piccolo. Le aree portano la loro tinta. vuoto: solo contorno (tappa ancora da fare)."""
    tt = None if neutro else tinta(chiave, tema_di(t))
    if acceso:
        st, c = f'background: {t["accento"]}; border: 1px solid {t["accento_testo"]}', t['su_accento']
    elif tt and vuoto:
        st, c = f'background: {t["fondo"]}; border: 1.5px solid {tt[1]}', tt[2]
    elif tt:
        st, c = f'background: {tt[0]}; border: 1px solid {tt[1]}', tt[2]
    else:
        st, c = f'background: {t["rialzo"]}; border: 1px solid {t["linea"]}', t['testo']
    return (f'<span style="width: {lato}px; height: {lato}px; border-radius: {RQ}px; {st}; box-sizing: border-box; display: flex; align-items: center; justify-content: center; flex: none">'
            + ico(chiave, round(lato * 0.6), c) + '</span>')

# ---------------------------------------------------------------- dati di esempio (profilo: donna, 1974)
# nome, area, ritmo, prossima, stato
CONSIGLI = [
    ('Sangue occulto', 'intestino', 'ogni 2 anni', 'ott 2026', 'da riprendere'),
    ('Pressione', 'cuore', 'ogni anno', 'feb 2027', 'presto da rifare'),
    ('Mammografia', 'seno', 'ogni 2 anni', 'mar 2027', 'presto da rifare'),
    ('Denti e gengive', 'denti', 'ogni 6-12 mesi', 'giu 2027', 'in regola'),
    ('Colesterolo', 'sangue', 'ogni 1-2 anni', 'set 2027', 'in regola'),
    ('HPV test', 'ginecologia', 'ogni 5 anni', 'mag 2028', 'in regola'),
    ('Glicemia', 'sangue', 'ogni 3 anni', 'set 2028', 'in regola'),
    ('Richiamo dTpa', 'vaccini', 'ogni 10 anni', 'nov 2029', 'in regola'),
    ('Vista', 'occhi', 'ogni 2 anni', '-', 'da segnare'),
    ('Pelle e nei', 'pelle', 'ogni anno', '-', 'da segnare'),
    ('Morbillo e varicella', 'vaccini', 'se non immune', '-', 'da segnare'),
    ('Test HIV', 'sangue', 'almeno una volta', '-', 'da segnare'),
]
# titolo, tipo, area, anno, giorno/mese
DOCUMENTI_Q = [
    ('Controllo denti', 'Referto', 'denti', '2026', '18/06'),
    ('Igiene dentale', 'Ricevuta', 'denti', '2026', '18/06'),
    ('Visita dal medico', 'Referto', 'cuore', '2026', '09/02'),
    ('Esami del sangue', 'Referto', 'sangue', '2025', '22/09'),
    ('Mammografia', 'Referto', 'seno', '2025', '14/03'),
    ('Sangue occulto', 'Referto', 'intestino', '2024', '07/10'),
    ('HPV test', 'Referto', 'ginecologia', '2023', '16/05'),
    ('Mammografia', 'Referto', 'seno', '2023', '10/03'),
    ('Richiamo dTpa', 'Vaccino', 'vaccini', '2019', '05/11'),
]

# ---------------------------------------------------------------- pezzi
def carta(t, dentro, pad='12px 14px', extra=''):
    return f'<div style="background: {t["carta"]}; border: 1px solid {t["linea"]}; border-radius: {RQ}px; padding: {pad}; box-sizing: border-box{extra}">{dentro}</div>'

def gruppo(t, dentro, extra=''):
    return f'<div style="background: {t["carta"]}; border: 1px solid {t["linea"]}; border-radius: {RQ}px; overflow: hidden{extra}">{dentro}</div>'

def tasto(testo, t, principale=False, href=None, extra='', icona=None, largo=False):
    if principale:
        st, ci = f'background: {t["accento"]}; color: {t["su_accento"]}; border: 1px solid {t["accento_testo"]}', t['su_accento']
    else:
        st, ci = f'background: {t["rialzo"]}; color: {t["testo"]}; border: 1px solid {t["contorno"]}', t['testo']
    base = (f'display: {"flex" if largo else "inline-flex"}; align-items: center; justify-content: center; gap: 8px; min-height: 44px; padding: 0 16px; box-sizing: border-box; '
            f'border-radius: {RB}px; {st}; {FONT}; font-size: 15px; font-weight: 600; text-decoration: none; white-space: nowrap{extra}')
    g = ico(icona, 20, ci) if icona else ''
    if href:
        return f'<a href="{href}" style="{base}">{g}{testo}</a>'
    return f'<button type="button" style="{base}">{g}{testo}</button>'

def tit(testo, t, colore=None, extra=''):
    return f'<div style="font-size: 13px; font-weight: 600; color: {colore or t["testo2"]}; line-height: 1.3{extra}">{testo}</div>'

def i_(t, etich='Spiegazione', href=None):
    st = f'width: 44px; height: 44px; margin: -10px -10px -10px 0; padding: 0; border: 0; background: none; color: {t["testo2"]}; display: flex; align-items: center; justify-content: center; flex: none'
    if href:
        return f'<a href="{href}" aria-label="{etich}" style="{st}">{ico("i", 20)}</a>'
    return f'<button type="button" aria-label="{etich}" style="{st}">{ico("i", 20)}</button>'

def leva(t, acceso=True, etich=''):
    if acceso:
        return (f'<button type="button" role="switch" aria-checked="true" aria-label="{etich}" style="width: 48px; height: 28px; padding: 0; border-radius: 14px; border: 1px solid {t["accento_testo"]}; background: {t["accento"]}; position: relative; flex: none">'
                f'<span style="position: absolute; right: 3px; top: 3px; width: 20px; height: 20px; border-radius: 50%; background: {t["su_accento"]}"></span></button>')
    return (f'<button type="button" role="switch" aria-checked="false" aria-label="{etich}" style="width: 48px; height: 28px; padding: 0; border-radius: 14px; border: 1px solid {t["contorno"]}; background: {t["rialzo"]}; position: relative; flex: none">'
            f'<span style="position: absolute; left: 3px; top: 3px; width: 20px; height: 20px; border-radius: 50%; background: {t["contorno"]}"></span></button>')

def segmenti(t, voci, mono=False):
    """voci: (testo, scelto, href). Scelte brevi su una riga."""
    s = ''
    for testo, su, href in voci:
        if su:
            st = f'background: {t["accento"]}; color: {t["su_accento"]}; border: 1px solid {t["accento_testo"]}; font-weight: 600'
        else:
            st = f'background: none; color: {t["testo"]}; border: 1px solid transparent'
        base = f'flex: 1; min-height: 40px; display: flex; align-items: center; justify-content: center; border-radius: {RB - 2}px; box-sizing: border-box; {st}; {MONO if mono else FONT}; font-size: 15px; text-decoration: none; white-space: nowrap; padding: 0 4px'
        if href:
            s += f'<a href="{href}" aria-current="{"true" if su else "false"}" style="{base}">{testo}</a>'
        else:
            s += f'<button type="button" aria-pressed="{"true" if su else "false"}" style="{base}">{testo}</button>'
    return f'<div style="display: flex; gap: 3px; padding: 3px; border: 1px solid {t["contorno"]}; border-radius: {RB}px; background: {t["rialzo"]}; flex: none">{s}</div>'

def riga(t, sin, des='', href=None, ultimo=False, alta=52, pad='0 12px 0 14px', freccia=True):
    b = '' if ultimo else f'border-bottom: 1px solid {t["linea"]}; '
    fr = ico('avanti', 20, t['testo2']) if freccia else ''
    st = f'{b}display: flex; align-items: center; gap: 10px; min-height: {alta}px; padding: {pad}; box-sizing: border-box; text-decoration: none; color: {t["testo"]}'
    if href:
        return f'<a href="{href}" style="{st}">{sin}<span style="flex: 1"></span>{des}{fr}</a>'
    return f'<div style="{st}">{sin}<span style="flex: 1"></span>{des}{fr}</div>'

def chiusa(t, titolo_riga, riassunto='', ultimo=False, href=None, icona=None):
    b = 'border: 0; ' if ultimo else f'border: 0; border-bottom: 1px solid {t["linea"]}; '
    g = ico(icona, 22, t['testo2']) if icona else ''
    st = (f'{b}display: flex; align-items: center; gap: 10px; width: 100%; min-height: 48px; padding: 0 12px 0 14px; box-sizing: border-box; background: none; color: {t["testo"]}; {FONT}; font-size: 16px; text-align: left; text-decoration: none')
    dentro = (f'{g}<span style="font-weight: 600; white-space: nowrap">{titolo_riga}</span><span style="flex: 1; min-width: 0; text-align: right; color: {t["testo2"]}; font-size: 14px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{riassunto}</span>{ico("avanti" if href else "giu", 20, t["testo2"])}')
    if href:
        return f'<a href="{href}" style="{st}">{dentro}</a>'
    return f'<button type="button" style="{st}">{dentro}</button>'

def campo(t, etich, valore, mono=False, segnaposto=False, id_=''):
    col = t['testo2'] if segnaposto else t['testo']
    fam = MONO if mono else FONT
    attr = f'placeholder="{valore}"' if segnaposto else f'value="{valore}"'
    return (f'<label style="display: flex; flex-direction: column; gap: 4px"><span style="font-size: 14px; font-weight: 600">{etich}</span>'
            f'<input type="text" {attr} style="height: 44px; padding: 0 12px; box-sizing: border-box; border: 1px solid {t["contorno"]}; border-radius: {RB}px; background: {t["rialzo"]}; color: {col}; {fam}; font-size: 16px; width: 100%"></label>')

# ---------------------------------------------------------------- telefono
SCHEDE_Q = [('casa', 'Quadro', 'quadro', 'q-casa.dc.html'), ('consigli', 'Consigli', 'consigli', 'q-consigli.dc.html'), ('documenti', 'Documenti', 'cartella', 'q-documenti.dc.html')]

def tel(tema, corpo, titolo=None, indietro='q-casa.dc.html', attiva=None, fab=False, sopra='', striscia='', vivo=True, pad='12px 16px', gap=12):
    t = TQ(tema)
    L = (lambda h: h) if vivo else (lambda h: '#')
    if titolo is None:
        sin, p = nome(22, t['testo']), '0 6px 0 16px'
    else:
        sin = (f'<a href="{L(indietro)}" aria-label="Indietro" style="display: flex; align-items: center; justify-content: center; width: 44px; height: 44px; color: {t["testo"]}">{ico("indietro")}</a>'
               f'<span style="font-size: 18px; font-weight: 600; margin-left: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{titolo}</span>')
        p = '0 6px'
    ingr = ''
    if titolo != 'Impostazioni':
        ingr = (f'<a href="{L("q-impostazioni.dc.html")}" aria-label="Impostazioni" style="display: flex; align-items: center; justify-content: center; width: 44px; height: 44px; border-radius: 12px; color: {t["testo"]}; flex: none">{ico("ingranaggio")}</a>')
    barra = (f'<div style="height: 56px; flex: none; display: flex; align-items: center; padding: {p}; border-bottom: 1px solid {t["linea"]}">{sin}<div style="flex: 1"></div>{ingr}</div>')
    basso = ''
    if attiva:
        voci = ''
        for chiave, testo, icona, dest in SCHEDE_Q:
            su = chiave == attiva
            col = t['accento_testo'] if su else t['testo2']
            voci += (f'<a href="{L(dest)}" style="flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px; text-decoration: none; color: {col}; font-size: 12px; font-weight: {600 if su else 400}">'
                     f'{ico(icona, 24, col, 2 if su else 1.7)}<span>{testo}</span></a>')
        basso = f'<div style="height: 64px; flex: none; display: flex; border-top: 1px solid {t["linea"]}; background: {t["carta"]}">{voci}</div>'
    piu = ''
    if fab:
        piu = (f'<a href="{L("q-aggiungi.dc.html")}" aria-label="Aggiungi un documento" style="position: absolute; right: 16px; bottom: 80px; width: 56px; height: 56px; border-radius: {RB + 4}px; background: {t["accento"]}; color: {t["su_accento"]}; border: 1px solid {t["accento_testo"]}; box-sizing: border-box; display: flex; align-items: center; justify-content: center">{ico("piu", 26, t["su_accento"], 2)}</a>')
    return (f'<div style="width: 390px; height: 844px; box-sizing: border-box; background: {t["fondo"]}; color: {t["testo"]}; {FONT}; font-size: 16px; line-height: 1.4; display: flex; flex-direction: column; position: relative; overflow: hidden">'
            f'{barra}{striscia}<div style="flex: 1; min-height: 0; box-sizing: border-box; padding: {pad}; display: flex; flex-direction: column; gap: {gap}px">{corpo}</div>{basso}{piu}{sopra}</div>')

def foglio(t, titolo_foglio, dentro, chiudi='q-casa.dc.html', conta=''):
    """Foglio dal basso (B8), sopra la schermata velata."""
    c = f'<span style="{MONO}; font-size: 14px; color: {t["testo2"]}">{conta}</span>' if conta else ''
    return (f'<div style="position: absolute; left: 0; top: 0; width: 390px; height: 844px; background: {VELO}"></div>'
            f'<div style="position: absolute; left: 0; bottom: 0; width: 390px; box-sizing: border-box; background: {t["carta"]}; border-top: 1px solid {t["contorno"]}; border-radius: 14px 14px 0 0; padding: 8px 16px 20px; display: flex; flex-direction: column; gap: 12px">'
            f'<div style="width: 40px; height: 4px; border-radius: 2px; background: {t["contorno"]}; align-self: center"></div>'
            f'<div style="display: flex; align-items: center; gap: 8px"><span style="font-size: 18px; font-weight: 600">{titolo_foglio}</span>{c}<span style="flex: 1"></span>'
            f'<a href="{chiudi}" aria-label="Chiudi" style="display: flex; align-items: center; justify-content: center; width: 44px; height: 44px; margin: -6px -10px -6px 0; color: {t["testo"]}">{ico("chiudi")}</a></div>'
            f'{dentro}</div>')

def striscia_q(t, testo, azioni):
    """Striscia fissa sotto la barra (R10): ciò che non deve sparire da solo."""
    return (f'<div style="flex: none; display: flex; flex-direction: column; gap: 6px; padding: 10px 16px 12px 12px; border-left: 4px solid {t["accento_testo"]}; border-bottom: 1px solid {t["linea"]}; background: {t["carta"]}">'
            f'<div style="font-size: 15px; line-height: 1.35">{testo}</div><div style="display: flex; gap: 8px">{azioni}</div></div>')
