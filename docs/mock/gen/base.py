# Basi comuni dei mock di faro: palette, verifica contrasti, marchi, icone.
import math

FONT = "font-family: 'Space Grotesk', system-ui, sans-serif"
MONO = "font-family: 'Space Mono', ui-monospace, monospace"
NOME = "font-family: 'Poppins', 'Space Grotesk', sans-serif; font-weight: 600; letter-spacing: -0.01em"

# ---------------------------------------------------------------- versioni
V = {}

V['v1'] = dict(
    n=1, nome='lanterna', titolo='lanterna',
    idea='Il faro visto dall’alto: la luce gira e si ferma su oggi.',
    radici='Continuità con la v1: logo astratto senza torre, la rotta come schermata di casa, carta calda e luce ambra.',
    casa='Rotta', casa_idea='linea del tempo: alle spalle, oggi, davanti a te',
    parole='rotta, tappa, oggi',
    avvio='il fascio fa un giro e si ferma, poi compare il nome',
    tipo_logo='faro, in astratto',
    r=16, rb=12, etichette='mono',
    chiaro=dict(fondo='#F4ECDC', carta='#FBF6EA', rialzo='#FFFDF7', testo='#22313A', testo2='#55626A', linea='#E2D6BE',
                contorno='#7F7767', accento='#E3A43C', su_accento='#22313A', accento_testo='#84560F'),
    scuro=dict(fondo='#101A21', carta='#17242D', rialzo='#1F2F3A', testo='#F1E9D8', testo2='#B7C0C2', linea='#2B3D49',
               contorno='#8494A0', accento='#EDB24F', su_accento='#17212A', accento_testo='#EDB24F'),
    piastrella=dict(fondo='#1B2A33', segno='#F4ECDC', luce='#EDB24F'),
    splash=dict(fondo='#14222B', testo='#F1E9D8', tenue='#B7C0C2', segno='#F1E9D8', luce='#EDB24F'),
)

V['v2'] = dict(
    n=2, nome='lampi', titolo='lampi',
    idea='Ogni faro si riconosce dal ritmo dei suoi lampi. Qui il ritmo scrive la “f”: due brevi, uno lungo, uno breve.',
    radici='Il gruppo “ritmi” del database diventa il linguaggio dell’app: ogni quanto, da quando, la fonte accanto.',
    casa='Elenco', casa_idea='un registro compatto: consiglio, ritmo, prossima data',
    parole='elenco, ritmo, lampo',
    avvio='i quattro lampi si accendono in fila, poi compare il nome',
    tipo_logo='non è un faro: è il suo ritmo',
    r=6, rb=6, etichette='mono',
    chiaro=dict(fondo='#F1EFE4', carta='#FAF9F2', rialzo='#FFFFFF', testo='#14212E', testo2='#4A5868', linea='#D6D6CA',
                contorno='#6D7A86', accento='#B0297A', su_accento='#FFFFFF', accento_testo='#A1226E'),
    scuro=dict(fondo='#0D1620', carta='#131F2B', rialzo='#1A2937', testo='#E8ECEF', testo2='#A9B6C2', linea='#263545',
               contorno='#7D8D9C', accento='#F08CC0', su_accento='#2A0A1C', accento_testo='#F08CC0'),
    piastrella=dict(fondo='#14212E', segno='#F1EFE4', luce='#F08CC0'),
    splash=dict(fondo='#F1EFE4', testo='#14212E', tenue='#4A5868', segno='#14212E', luce='#B0297A'),
)

V['v3'] = dict(
    n=3, nome='prisma', titolo='prisma',
    idea='La lanterna a facce, piegata come il veliero di nautargo: una faccia si accende.',
    radici='“Figlia di nautargo”: stessi poligoni e stesso arancio dello scafo. In casa, la risposta prima del dato.',
    casa='Oggi', casa_idea='una frase che risponde, sotto i gruppi per stato',
    parole='oggi, faccia, luce',
    avvio='le facce si accendono una dopo l’altra, l’ultima resta accesa',
    tipo_logo='lanterna a facce, senza torre',
    r=14, rb=12, etichette='sans',
    chiaro=dict(fondo='#E9EDEC', carta='#F6F8F7', rialzo='#FFFFFF', testo='#0E1D2A', testo2='#41576A', linea='#CAD2D2',
                contorno='#6B7F90', accento='#D98550', su_accento='#0E1D2A', accento_testo='#8F4718'),
    scuro=dict(fondo='#0A1620', carta='#0E1D2A', rialzo='#13263A', testo='#E9EDEC', testo2='#B3C2CB', linea='#29405A',
               contorno='#7F93A3', accento='#E08A52', su_accento='#0E1D2A', accento_testo='#E8A06C'),
    piastrella=dict(fondo='#EEF1F0', segno='#2B3840', luce='#CB763F'),
    splash=dict(fondo='#E9EDEC', testo='#0E1D2A', tenue='#41576A', segno='#2B3840', luce='#CB763F'),
)

V['v4'] = dict(
    n=4, nome='rotta', titolo='rotta',
    idea='Non il faro ma il viaggio: una rotta tratteggiata che arriva a un punto fermo.',
    radici='La metafora portante della specifica: la prevenzione è una navigazione a tappe. Qui le tappe sono le età.',
    casa='Rotta', casa_idea='la mappa delle età: cosa comincia a 50, 60, 65, 75',
    parole='rotta, tappa, approdo',
    avvio='la rotta si traccia tratto per tratto fino al punto, poi il nome',
    tipo_logo='non è un faro: è la rotta',
    r=20, rb=22, etichette='sans',
    chiaro=dict(fondo='#F1EEE6', carta='#FAF8F2', rialzo='#FFFFFF', testo='#17272E', testo2='#4C5D64', linea='#D9D6C9',
                contorno='#6F7E83', accento='#1F6676', su_accento='#FFFFFF', accento_testo='#1A5B6A'),
    scuro=dict(fondo='#0C1B20', carta='#11262D', rialzo='#17323B', testo='#E7EEEC', testo2='#A8BABD', linea='#24424B',
               contorno='#7B9196', accento='#6CC5D3', su_accento='#06262D', accento_testo='#6CC5D3'),
    piastrella=dict(fondo='#1F6676', segno='#FFFFFF', luce='#FFFFFF'),
    splash=dict(fondo='#1F6676', testo='#FFFFFF', tenue='#D5E6EA', segno='#FFFFFF', luce='#FFFFFF'),
)

V['v5'] = dict(
    n=5, nome='quadro', titolo='quadro',
    idea='Quattro lettere in un quadrato: fa sopra, ro sotto, e la “o” è la luce.',
    radici='“Un quadro unico e immediato” era il motivo per usarla: il marchio e la casa sono lo stesso quadrato a quattro riquadri.',
    casa='Quadro', casa_idea='quattro riquadri: da riprendere, presto, in regola, da segnare',
    parole='quadro, riquadro, acceso',
    avvio='le quattro lettere entrano una alla volta, la “o” si accende per ultima',
    tipo_logo='non è un faro: è il nome',
    r=6, rb=6, etichette='sans',
    chiaro=dict(fondo='#F2F2EE', carta='#FAFAF7', rialzo='#FFFFFF', testo='#17181C', testo2='#51545C', linea='#DADAD3',
                contorno='#73767D', accento='#F0BB3A', su_accento='#17181C', accento_testo='#765300'),
    scuro=dict(fondo='#101114', carta='#17181C', rialzo='#1F2126', testo='#F1F0EA', testo2='#B4B6BC', linea='#2C2E35',
               contorno='#8A8D95', accento='#F5C443', su_accento='#17181C', accento_testo='#F5C443'),
    piastrella=dict(fondo='#17181C', segno='#F2F2EE', luce='#F5C443'),
    splash=dict(fondo='#17181C', testo='#F1F0EA', tenue='#B4B6BC', segno='#F1F0EA', luce='#F5C443'),
)

V['v6'] = dict(
    n=6, nome='giro', titolo='giro',
    idea='Un anello e un punto che gira: è il giro dell’anno, ed è anche la “o” di faro.',
    radici='“L’ora in cui il faro si accende” della specifica diventa colore: indaco del crepuscolo. In casa, l’anno a colpo d’occhio.',
    casa='Anno', casa_idea='un quadrante con i dodici mesi e le tappe sul bordo',
    parole='giro, mese, anello',
    avvio='il punto fa un giro sull’anello e si ferma su oggi, poi il nome',
    tipo_logo='non è un faro: è il giro, e la “o” del nome',
    r=18, rb=14, etichette='mono',
    chiaro=dict(fondo='#EEEEF4', carta='#F8F8FC', rialzo='#FFFFFF', testo='#1A1B2E', testo2='#50536B', linea='#D6D7E3',
                contorno='#72758F', accento='#4A4FB0', su_accento='#FFFFFF', accento_testo='#4347A6'),
    scuro=dict(fondo='#0F1020', carta='#16182B', rialzo='#1E2138', testo='#ECECF5', testo2='#B2B4CC', linea='#2A2D4A',
               contorno='#8588A8', accento='#A5A9F5', su_accento='#12133A', accento_testo='#A5A9F5'),
    piastrella=dict(fondo='#1A1B3A', segno='#ECECF5', luce='#A5A9F5'),
    splash=dict(fondo='#16173A', testo='#ECECF5', tenue='#B2B4CC', segno='#ECECF5', luce='#A5A9F5'),
)

ORDINE = ['v1', 'v2', 'v3', 'v4', 'v5', 'v6']

# ---------------------------------------------------------------- contrasti (R6)
def _lin(c):
    c = c / 255
    return c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4

def lum(h):
    h = h.lstrip('#')
    r, g, b = int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16)
    return 0.2126 * _lin(r) + 0.7152 * _lin(g) + 0.0722 * _lin(b)

def contrasto(a, b):
    la, lb = lum(a), lum(b)
    if la < lb:
        la, lb = lb, la
    return (la + 0.05) / (lb + 0.05)

def it(x):
    return ('%.2f' % x).replace('.', ',')

def verifica(t):
    """Coppie controllate: testi 4,50; segni e contorni 3,00. Restituisce (righe, sotto_soglia)."""
    righe, sotto = [], []
    for ruolo, soglia in (('testo', 4.5), ('testo2', 4.5), ('accento_testo', 4.5), ('contorno', 3.0)):
        for piano in ('fondo', 'carta', 'rialzo'):
            c = contrasto(t[ruolo], t[piano])
            righe.append((ruolo, piano, c, soglia))
            if c < soglia:
                sotto.append((ruolo, piano, c, soglia))
    c = contrasto(t['su_accento'], t['accento'])
    righe.append(('su_accento', 'accento', c, 4.5))
    if c < 4.5:
        sotto.append(('su_accento', 'accento', c, 4.5))
    return righe, sotto

# ---------------------------------------------------------------- marchi
def marchio(v, px, segno, luce, extra='', lettera=False):
    """Marchio della versione v, in un quadrato di lato px. segno = colore del tratto, luce = colore acceso.
    lettera=True: variante più piena, da usare al posto della "o" nel nome."""
    a = f'<svg width="{px}" height="{px}" viewBox="0 0 64 64" role="img" aria-label="marchio faro" style="display: block; flex: none{extra}">'
    z = '</svg>'
    if v == 'v1':
        if lettera:
            return (a +
                    f'<path d="M30 34 L61.3 20.7 A34 34 0 0 0 48.5 5.5 Z" fill="{luce}"></path>'
                    f'<path d="M47.6 26.9 A19 19 0 1 1 37.1 16.4" fill="none" stroke="{segno}" stroke-width="9.5" stroke-linecap="butt"></path>'
                    f'<circle cx="30" cy="34" r="4.6" fill="{segno}"></circle>' + z)
        return (a +
                f'<path d="M30 34 L61.3 20.7 A34 34 0 0 0 48.5 5.5 Z" fill="{luce}"></path>'
                f'<path d="M49.32 28.82 A20 20 0 1 1 38.45 15.87" fill="none" stroke="{segno}" stroke-width="6.5" stroke-linecap="round"></path>'
                f'<circle cx="30" cy="34" r="5.5" fill="{segno}"></circle>' + z)
    if v == 'v2':
        return (a +
                f'<rect x="1" y="27" width="10" height="10" rx="5" fill="{segno}"></rect>'
                f'<rect x="15" y="27" width="10" height="10" rx="5" fill="{segno}"></rect>'
                f'<rect x="29" y="27" width="20" height="10" rx="5" fill="{luce}"></rect>'
                f'<rect x="53" y="27" width="10" height="10" rx="5" fill="{segno}"></rect>' + z)
    if v == 'v3':
        vs = [(55.1, 41.57), (41.57, 55.1), (22.43, 55.1), (8.9, 41.57), (8.9, 22.43), (22.43, 8.9), (41.57, 8.9), (55.1, 22.43)]
        ax, ay = 29, 35
        if lum(segno) < 0.3:
            toni = ['#2B3840', '#263039', '#2F3A40', '#3F484F', '#242F37', '#2D3A42']
        else:
            toni = ['#5A646E', '#4C565F', '#6A747E', '#525C66', '#48525B', '#6A747E']
        luci = [luce, '#D98B5C' if luce.upper() == '#CB763F' else luce]
        col = {7: toni[0], 0: toni[1], 1: toni[2], 2: toni[3], 3: toni[4], 4: toni[5], 5: luci[1], 6: luci[0]}
        s = a
        for i in range(8):
            x1, y1 = vs[i]
            x2, y2 = vs[(i + 1) % 8]
            s += f'<path d="M{ax} {ay} L{x1} {y1} L{x2} {y2} Z" fill="{col[i]}"></path>'
        return s + z
    if v == 'v4':
        # una rotta a tappe: punti piccoli, una tappa più grande a metà, l'approdo acceso
        P = [(10, 54), (34, 54), (50, 40), (50, 27)]
        def pt(t):
            u = 1 - t
            return (u**3 * P[0][0] + 3 * u * u * t * P[1][0] + 3 * u * t * t * P[2][0] + t**3 * P[3][0],
                    u**3 * P[0][1] + 3 * u * u * t * P[1][1] + 3 * u * t * t * P[2][1] + t**3 * P[3][1])
        camp = [pt(i / 400) for i in range(401)]
        lung = [0.0]
        for i in range(1, 401):
            lung.append(lung[-1] + math.dist(camp[i - 1], camp[i]))
        def a_dist(d):
            for i, l in enumerate(lung):
                if l >= d:
                    return camp[i]
            return camp[-1]
        tot = lung[-1]
        s = a
        for d, r in ((0, 2.5), (tot * 0.16, 2.5), (tot * 0.32, 2.5), (tot * 0.52, 5), (tot * 0.72, 2.5), (tot * 0.86, 2.5), (tot, 2.5)):
            x, y = a_dist(d)
            s += f'<circle cx="{x:.2f}" cy="{y:.2f}" r="{r}" fill="{segno}"></circle>'
        return s + f'<circle cx="50" cy="13" r="8.5" fill="{luce}"></circle>' + z
    if v == 'v5':
        return quadro(px, segno, luce, extra)
    if v == 'v6':
        centro = '' if lettera else ''
        return (a +
                f'<path d="M48.97 34.99 A19 19 0 1 1 29.01 15.03" fill="none" stroke="{segno}" stroke-width="{9.5 if lettera else 8}" stroke-linecap="round"></path>'
                f'<circle cx="43.44" cy="20.56" r="8" fill="{luce}"></circle>' + centro + z)
    raise ValueError(v)

def quadro(px, segno, luce, extra=''):
    """Marchio v5: fa / ro in un quadrato, la o è un disco acceso."""
    f = px * 0.47
    cella = f'display: flex; align-items: center; justify-content: center; height: {px / 2:.1f}px; {NOME}; font-size: {f:.1f}px; line-height: 1; color: {segno}'
    d = px * 0.262
    return (f'<div role="img" aria-label="marchio faro" style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); width: {px}px; height: {px}px; flex: none{extra}">'
            f'<div style="{cella}; padding-left: {px * 0.07:.1f}px">f</div><div style="{cella}; padding-right: {px * 0.07:.1f}px">a</div>'
            f'<div style="{cella}; align-items: flex-start; padding-left: {px * 0.07:.1f}px">r</div>'
            f'<div style="{cella}; align-items: flex-start; padding-right: {px * 0.07:.1f}px"><div style="width: {d:.1f}px; height: {d:.1f}px; border-radius: 50%; background: {luce}; margin-top: {px * 0.122:.1f}px"></div></div>'
            f'</div>')

def piastrella(v, px, raggio=None):
    """Icona dell'app: quadrato pieno con il marchio."""
    p = V[v]['piastrella']
    rr = raggio if raggio is not None else round(px * 0.225)
    m = round(px * (0.80 if v == 'v2' else 0.68))
    bordo = '; box-shadow: inset 0 0 0 1px #00000014' if lum(p['fondo']) > 0.6 else ''
    return (f'<div style="width: {px}px; height: {px}px; border-radius: {rr}px; background: {p["fondo"]}; display: flex; align-items: center; justify-content: center; flex: none{bordo}">'
            + marchio(v, m, p['segno'], p['luce']) + '</div>')

def nome(px, colore, extra=''):
    return f'<span style="{NOME}; font-size: {px}px; line-height: 1; color: {colore}{extra}">faro</span>'

# ---------------------------------------------------------------- icone a tratto (B18)
def ic(nome_icona, px=24, colore='currentColor', sw=1.7):
    d = {
        'ingranaggio': '<circle cx="12" cy="12" r="3"></circle><path d="M19 12a7 7 0 0 0-.1-1.2l2-1.6-2-3.4-2.4 1a7 7 0 0 0-2-1.2L14 3h-4l-.5 2.6a7 7 0 0 0-2 1.2l-2.4-1-2 3.4 2 1.6A7 7 0 0 0 5 12c0 .4 0 .8.1 1.2l-2 1.6 2 3.4 2.4-1a7 7 0 0 0 2 1.2L10 21h4l.5-2.6a7 7 0 0 0 2-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2z"></path>',
        'i': '<circle cx="12" cy="12" r="9"></circle><path d="M12 11v6"></path><path d="M12 7.5v.2"></path>',
        'piu': '<path d="M12 5v14"></path><path d="M5 12h14"></path>',
        'indietro': '<path d="M15 5l-7 7 7 7"></path>',
        'giu': '<path d="M6 9l6 6 6-6"></path>',
        'su': '<path d="M6 15l6-6 6 6"></path>',
        'avanti': '<path d="M9 5l7 7-7 7"></path>',
        'nuvola': '<path d="M7 18a4 4 0 0 1-.6-7.96A6 6 0 0 1 18 9.5a4.25 4.25 0 0 1 .5 8.47z"></path><path d="M9.5 13.5l2 2 3.5-4"></path>',
        'foglio': '<path d="M7 3h7l4 4v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"></path><path d="M14 3v4h4"></path><path d="M9 12h6"></path><path d="M9 16h4"></path>',
        'esterno': '<path d="M14 5h5v5"></path><path d="M19 5l-8 8"></path><path d="M18 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h4"></path>',
        'cerca': '<circle cx="11" cy="11" r="6.5"></circle><path d="M16 16l4 4"></path>',
        'elenco': '<path d="M8 7h12"></path><path d="M8 12h12"></path><path d="M8 17h12"></path><path d="M4 7h.2"></path><path d="M4 12h.2"></path><path d="M4 17h.2"></path>',
        'rotta': '<circle cx="6" cy="19" r="2"></circle><circle cx="18" cy="5" r="2"></circle><path d="M8 19h6a4 4 0 0 0 0-8H9a4 4 0 0 1 0-8h7" stroke-dasharray="2.5 3"></path>',
        'cartella': '<path d="M4 7a2 2 0 0 1 2-2h4l2 2h6a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"></path>',
        'oggi': '<circle cx="12" cy="12" r="3.2"></circle><path d="M12 3v2.5"></path><path d="M12 18.5V21"></path><path d="M3 12h2.5"></path><path d="M18.5 12H21"></path>',
        'quadro': '<rect x="4" y="4" width="7" height="7" rx="1.2"></rect><rect x="13" y="4" width="7" height="7" rx="1.2"></rect><rect x="4" y="13" width="7" height="7" rx="1.2"></rect><rect x="13" y="13" width="7" height="7" rx="1.2"></rect>',
        'anno': '<circle cx="12" cy="12" r="8.5"></circle><path d="M12 12V7"></path><path d="M12 12l3.5 2"></path>',
        'consigli': '<path d="M5 6h14"></path><path d="M5 12h10"></path><path d="M5 18h6"></path>',
        'fascicolo': '<path d="M6 4h9l3 3v13H6z"></path><path d="M9 4v5l2-1.3L13 9V4"></path>',
        'foto': '<path d="M4 8a1 1 0 0 1 1-1h2.5l1.5-2h6l1.5 2H19a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z"></path><circle cx="12" cy="13" r="3.5"></circle>',
        'spunta': '<path d="M5 12.5l4.5 4.5L19 7.5"></path>',
        'lucchetto': '<rect x="5" y="11" width="14" height="9" rx="2"></rect><path d="M8 11V8a4 4 0 0 1 8 0v3"></path>',
    }[nome_icona]
    return (f'<svg width="{px}" height="{px}" viewBox="0 0 24 24" fill="none" stroke="{colore}" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display: block; flex: none">'
            + d + '</svg>')

# ---------------------------------------------------------------- stati calmi: una forma e una parola, mai solo colore
def segno_stato(stato, t, px=14):
    c2, ca = t['testo2'], t['accento_testo']
    a = f'<svg width="{px}" height="{px}" viewBox="0 0 16 16" aria-hidden="true" style="display: block; flex: none">'
    if stato == 'in regola':
        return a + f'<circle cx="8" cy="8" r="5" fill="{c2}"></circle></svg>'
    if stato == 'presto da rifare':
        return a + f'<circle cx="8" cy="8" r="5.2" fill="none" stroke="{ca}" stroke-width="1.6"></circle><path d="M8 2.8 A5.2 5.2 0 0 1 8 13.2 Z" fill="{ca}"></path></svg>'
    if stato == 'da riprendere':
        return a + f'<circle cx="8" cy="8" r="5.2" fill="none" stroke="{ca}" stroke-width="1.6"></circle><circle cx="8" cy="8" r="1.8" fill="{ca}"></circle></svg>'
    return a + f'<circle cx="8" cy="8" r="5.2" fill="none" stroke="{c2}" stroke-width="1.6" stroke-dasharray="2.2 2.2"></circle></svg>'

def stato(nome_stato, t, px=13):
    col = t['accento_testo'] if nome_stato in ('presto da rifare', 'da riprendere') else t['testo2']
    return (f'<span style="display: inline-flex; align-items: center; gap: 6px; font-size: {px}px; line-height: 1.2; color: {col}; white-space: nowrap">'
            + segno_stato(nome_stato, t) + f'{nome_stato}</span>')

def etichetta(testo, v, t, colore=None, extra=''):
    c = colore or t['testo2']
    if V[v]['etichette'] == 'mono':
        return f'<div style="{MONO}; font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase; color: {c}; line-height: 1.3{extra}">{testo}</div>'
    return f'<div style="font-size: 13px; font-weight: 600; color: {c}; line-height: 1.3{extra}">{testo}</div>'
