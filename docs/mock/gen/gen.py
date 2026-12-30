# Scrive le tavole della tela (project/*.dc.html, project/canvas.json) e un'anteprima locale.
import json, os, sys, datetime
sys.dont_write_bytecode = True
from base import *
from schermi import *
from case import CASE
from tavole import identita, confronto

QUI = os.path.dirname(os.path.abspath(__file__))
RADICE = os.path.join(os.path.dirname(QUI), 'canvas')
PROGETTO = os.path.join(RADICE, 'project')
ANTEPRIMA = os.path.join(os.path.dirname(QUI), 'anteprima')
FONT_DIR = os.environ.get('FABBRICA_FONT', os.path.join(os.path.dirname(QUI), 'font'))   # cartella font/ della repo fabbrica
os.makedirs(PROGETTO, exist_ok=True)
os.makedirs(ANTEPRIMA, exist_ok=True)

CARATTERI = '<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@600;700&family=Space+Grotesk:wght@400;600&family=Space+Mono&display=swap" rel="stylesheet">'

def pagina(titolo, corpo, w, h):
    return f'''<!doctype html>
<html lang="it">
<head>
<meta charset="utf-8">
<title>{titolo}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
{CARATTERI}
<style>
body{{margin:0}}
a{{color:inherit}}
</style>
</helmet>
{corpo}
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":{w},"height":{h}}}}}'>
class Component extends DCLogic {{
renderVals() {{
return {{}};
}}
}}
</script>
</body>
</html>
'''

tavole = []   # (file, titolo, pagina, w, h, corpo, interattiva)
tavole.append(('Main.dc.html', 'Sei identità a confronto', 'confronto', 1880, 744, confronto(), False))
for v in ORDINE:
    n = V[v]['titolo']
    tavole += [
        (f'{v}-identita.dc.html', f'{n} - identità', v, 1200, 844, identita(v), False),
        (f'{v}-avvio.dc.html', f'{n} - avvio', v, 390, 844, avvio(v), True),
        (f'{v}-casa.dc.html', f'{n} - casa ({V[v]["casa"]})', v, 390, 844, CASE[v]('chiaro'), True),
        (f'{v}-scheda.dc.html', f'{n} - scheda del consiglio', v, 390, 844, schermo_scheda(v), True),
        (f'{v}-documenti.dc.html', f'{n} - documenti', v, 390, 844, schermo_documenti(v), True),
        (f'{v}-impostazioni.dc.html', f'{n} - impostazioni e Dropbox', v, 390, 844, schermo_impostazioni(v), True),
        (f'{v}-casa-scuro.dc.html', f'{n} - casa, tema scuro', v, 390, 844, CASE[v]('scuro'), True),
        (f'{v}-documenti-scuro.dc.html', f'{n} - documenti, tema scuro', v, 390, 844, schermo_documenti(v, 'scuro'), True),
    ]

# ---- identità scelta, seconda stesura: pagine da qa a qf
import q_schermi as qs
import q_tavole as qt
import q_altre as qx
PAGINE_Q = [('qa', 'A - marchio e icone'), ('qb', 'B - avvio e profilo'), ('qc', 'C - casa'), ('qd', 'D - consigli'), ('qe', 'E - documenti'), ('qf', 'F - impostazioni, Dropbox, promemoria'), ('qg', 'G - altre schermate')]
T = lambda nome_file, titolo, pag, corpo, inter=True, w=390, h=844: (f'q-{nome_file}.dc.html', titolo, pag, w, h, corpo, inter)
nuove = [
    T('marchio', 'Marchio - seconda prova', 'qa', qt.tavola_marchio(), False, 1620, 800),
    T('marchio-revisione', 'Marchio - revisione di A1', 'qa', qt.tavola_revisione(), False, 2380, 800),
    T('identita', 'Identità quadro', 'qa', qt.tavola_identita(), False, 1200, 844),
    T('icone', 'Icone delle aree', 'qa', qt.tavola_icone(), False, 1200, 790),
    T('avvio', 'Avvio - alternativa senza bordo', 'qb', qs.avvio_q()),
    T('avvio-cornice', 'Avvio - scelto, con bordo', 'qb', qs.avvio_q(True)),
    T('avvio-cerchio', 'Avvio - alternativa B1', 'qb', qs.avvio_q(False, 'arco')),
    T('profilo-1', 'Profilo 1 - per chi', 'qb', qs.profilo_1()),
    T('profilo-2', 'Profilo 2 - anno di nascita', 'qb', qs.profilo_2()),
    T('profilo-3', 'Profilo 3 - sesso alla nascita', 'qb', qs.profilo_3()),
    T('casa', 'Casa - vista Quadro', 'qc', qs.casa_quadro()),
    T('rotta', 'Casa - vista Rotta', 'qc', qs.casa_rotta()),
    T('casa-foglio', 'Casa - riquadro aperto', 'qc', qs.casa_foglio()),
    T('casa-scuro', 'Casa Quadro - tema scuro', 'qc', qs.casa_quadro('scuro'), False),
    T('rotta-scuro', 'Casa Rotta - tema scuro', 'qc', qs.casa_rotta('scuro'), False),
    T('consigli', 'Consigli - per gruppo', 'qd', qs.consigli('gruppi')),
    T('consigli-aree', 'Consigli - alternativa per area', 'qd', qs.consigli('aree')),
    T('scheda', 'Scheda del consiglio', 'qd', qs.scheda_consiglio()),
    T('scheda-i', 'Scheda - spiegazione aperta', 'qd', qs.scheda_i()),
    T('segna', 'Scheda - segna fatto', 'qd', qs.segna()),
    T('documenti', 'Documenti - cartelle per area', 'qe', qs.documenti()),
    T('cartella', 'Cartella aperta', 'qe', qs.cartella()),
    T('documento', 'Documento', 'qe', qs.documento()),
    T('aggiungi', 'Nuovo documento', 'qe', qs.aggiungi()),
    T('fascicolo', 'Fascicolo per il medico', 'qe', qs.fascicolo()),
    T('documenti-scuro', 'Documenti - tema scuro', 'qe', qs.documenti('scuro'), False),
    T('impostazioni', 'Impostazioni', 'qf', qs.impostazioni()),
    T('dropbox-da-collegare', 'Dropbox - da collegare', 'qf', qs.dropbox('da-collegare')),
    T('dropbox', 'Dropbox - collegato', 'qf', qs.dropbox('collegato')),
    T('dropbox-problema', 'Dropbox - non risponde', 'qf', qs.dropbox('problema')),
    T('promemoria', 'Promemoria', 'qf', qs.promemoria()),
    T('guida', 'Guida', 'qf', qs.guida()),
    T('avvisi', 'Avvisi - memoria piena e versione nuova', 'qf', qs.avvisi()),
    T('recupero', 'Dati illeggibili', 'qf', qs.recupero()),
    T('casa-vuota', 'Casa al primo avvio', 'qg', qx.casa_vuota()),
    T('situazioni', 'Ti riguarda?', 'qg', qx.situazioni()),
    T('non-serve', 'Cosa non serve di routine', 'qg', qx.non_serve()),
    T('aspetto', 'Aspetto e avvio', 'qg', qx.aspetto()),
    T('copia', 'Copia di sicurezza', 'qg', qx.copia()),
    T('fonti', 'Consigli e fonti', 'qg', qx.fonti()),
    T('fascicolo-pdf', 'Fascicolo - pagina del PDF', 'qg', qx.fascicolo_pdf(), False, 596, 842),
]
tavole += nuove

SOTTO = {'q-marchio-revisione.dc.html': 'q-marchio.dc.html'}   # tavole messe sotto un'altra, fuori dalla fila
boards, order = {}, []
x_per_pagina = {}
for f, titolo, pag, w, h, corpo, inter in tavole:
    if f in SOTTO:
        su = boards[SOTTO[f]]
        voce = {'x': su['x'], 'y': su['y'] + su['h'] + 120, 'w': w, 'h': h, 'title': titolo, 'page': pag}
    else:
        x = x_per_pagina.get(pag, 0)
        voce = {'x': x, 'y': 0, 'w': w, 'h': h, 'title': titolo, 'page': pag}
        x_per_pagina[pag] = x + w + 80
    if inter:
        voce['is_interactive'] = True
    boards[f] = voce
    order.append(f)
    with open(os.path.join(PROGETTO, f), 'w', encoding='utf-8') as fh:
        fh.write(pagina(titolo, corpo, w, h))

pages = ([{'id': k, 'name': n} for k, n in PAGINE_Q] + [{'id': 'confronto', 'name': 'Prima stesura - confronto'}]
         + [{'id': v, 'name': f'Prima stesura - {V[v]["n"]} {V[v]["titolo"]}'} for v in ORDINE])
_idx = os.path.join(PROGETTO, 'canvas.json')
_quando = json.load(open(_idx, encoding='utf-8'))['createdOnFiles']['at'] if os.path.exists(_idx) else datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')
canvas = {
    'v': 3,
    'createdOnFiles': {'v': 1, 'at': _quando},
    'title': 'faro - identità e mock',
    'launch': {'view': 'canvas', 'page': 'qa'},
    'pages': pages,
    'boards': boards,
    'order': order,
    'notes': {},
    'designSystems': [],
}
with open(_idx, 'w', encoding='utf-8') as fh:
    json.dump(canvas, fh, ensure_ascii=False, indent=1)

# ---- anteprima locale: stesse tavole, caratteri presi da fabbrica
facce = ''.join(f"@font-face{{font-family:'{fam}';font-weight:{peso};src:url('file://{FONT_DIR}/{nomef}') format('woff2')}}"
                for fam, peso, nomef in (('Space Grotesk', 400, 'SpaceGrotesk-400.woff2'), ('Space Grotesk', 600, 'SpaceGrotesk-600.woff2'),
                                         ('Space Mono', 400, 'SpaceMono-400.woff2'), ('Poppins', 600, 'Poppins-600.woff2'), ('Poppins', 700, 'Poppins-600.woff2')))
for pag in [k for k, _ in PAGINE_Q] + ['confronto'] + ORDINE:
    pezzi = ''.join(f'<div class="tav" data-f="{f}" style="width:{w}px;height:{h}px;flex:none;overflow:hidden">{corpo}</div>'
                    for f, titolo, p, w, h, corpo, inter in tavole if p == pag)
    with open(os.path.join(ANTEPRIMA, f'{pag}.html'), 'w', encoding='utf-8') as fh:
        fh.write(f'<!doctype html><html lang="it"><head><meta charset="utf-8"><style>{facce}body{{margin:0;background:#8a8f98}}a{{color:inherit}}.fila{{display:flex;gap:40px;padding:30px;width:max-content}}</style></head><body><div class="fila">{pezzi}</div></body></html>')

sotto = []
for v in ORDINE:
    for tema in ('chiaro', 'scuro'):
        sotto += [(v, tema) + r for r in verifica(V[v][tema])[1]]
print(len(tavole), 'tavole, di cui nuove', len(nuove), '; contrasti sotto soglia:', sotto or 'nessuno')
