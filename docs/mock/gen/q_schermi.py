# Schermate complete dell'identità "quadro".
from q_base import *

F = lambda nome_file: f'q-{nome_file}.dc.html'

# ================================================================ B. avvio e profilo
def avvio_q(cornice=False):
    fondo, segno, luce, tenue = '#17181C', '#F1F0EA', '#F5C443', '#B4B6BC'
    lato = 268 if cornice else 220
    m = marchio_q(lato, segno, luce, 'tonda', cornice=cornice)
    return (f'<a href="{F("profilo-1")}" aria-label="Entra in faro" style="display: block; width: 390px; height: 844px; box-sizing: border-box; background: {fondo}; color: {segno}; {FONT}; position: relative; overflow: hidden; text-decoration: none">'
            f'<div style="position: absolute; left: {(390 - lato) / 2:.0f}px; top: {250 if not cornice else 226}px">{m}</div>'
            f'<div style="position: absolute; left: 0; bottom: 40px; width: 390px; display: flex; flex-direction: column; align-items: center; gap: 6px">'
            f'<span style="{MONO}; font-size: 13px; color: {tenue}">{VERSIONE_APP}</span>'
            f'<span style="{NOME}; font-size: 15px; font-weight: 700; color: {segno}"><b>nautargo</b></span></div></a>')

def _passo(n, domanda, corpo, avanti, dest, sotto='', con_i=True):
    t = TQ()
    quadretti = ''.join(f'<span style="width: 14px; height: 14px; border-radius: 3px; box-sizing: border-box; {"background: " + t["accento"] + "; border: 1px solid " + t["accento_testo"] if i <= n else "border: 1.5px solid " + t["contorno"]}"></span>' for i in (1, 2, 3))
    return (f'<div style="width: 390px; height: 844px; box-sizing: border-box; background: {t["fondo"]}; color: {t["testo"]}; {FONT}; font-size: 16px; line-height: 1.4; display: flex; flex-direction: column; padding: 20px 16px 24px">'
            f'<div style="display: flex; align-items: center; gap: 12px">{marchio_q(40, t["testo"], t["accento"])}<span style="flex: 1"></span>'
            f'<span style="display: flex; gap: 5px">{quadretti}</span><span style="{MONO}; font-size: 13px; color: {t["testo2"]}">{n} di 3</span></div>'
            f'<div style="display: flex; align-items: flex-start; gap: 8px; margin-top: 56px"><div style="flex: 1; font-size: 28px; font-weight: 600; line-height: 1.2">{domanda}</div>{i_(t) if con_i else ""}</div>'
            f'<div style="margin-top: 28px">{corpo}</div><div style="flex: 1"></div>'
            f'{tasto(avanti, t, True, dest, largo=True, extra="; min-height: 52px; font-size: 16px")}{sotto}</div>')

def _scelta(t, testo, scelto=False, icona=None, alta=132):
    if scelto:
        st, c = f'background: {t["accento"]}; color: {t["su_accento"]}; border: 1px solid {t["accento_testo"]}', t['su_accento']
    else:
        st, c = f'background: {t["carta"]}; color: {t["testo"]}; border: 1px solid {t["contorno"]}', t['testo']
    g = ico(icona, 28, c) if icona else ''
    return (f'<button type="button" aria-pressed="{"true" if scelto else "false"}" style="flex: 1; height: {alta}px; padding: 14px; box-sizing: border-box; border-radius: {RQ}px; {st}; {FONT}; font-size: 17px; font-weight: 600; line-height: 1.25; text-align: left; display: flex; flex-direction: column; justify-content: space-between">{g}<span>{testo}</span></button>')

def profilo_1():
    t = TQ()
    corpo = f'<div style="display: flex; gap: 10px">{_scelta(t, "Per me", True, "persona")}{_scelta(t, "Per un’altra persona", False, "persona")}</div>'
    sotto = (f'<a href="{F("dropbox-da-collegare")}" style="display: flex; align-items: center; justify-content: center; min-height: 44px; margin-top: 6px; color: {t["accento_testo"]}; font-size: 15px; font-weight: 600; text-decoration: underline">Ho già i dati su Dropbox</a>')
    return _passo(1, 'Per chi accendiamo la luce?', corpo, 'Avanti', F('profilo-2'), sotto, con_i=False)

def profilo_2():
    t = TQ()
    b = lambda icona, etich: (f'<button type="button" aria-label="{etich}" style="width: 56px; height: 56px; border-radius: {RB}px; border: 1px solid {t["contorno"]}; background: {t["rialzo"]}; color: {t["testo"]}; display: flex; align-items: center; justify-content: center; flex: none">{ico(icona, 24)}</button>')
    corpo = (f'<div style="display: flex; align-items: center; gap: 12px">{b("meno", "Un anno prima")}'
             f'<div style="flex: 1; height: 96px; border-radius: {RQ}px; border: 1px solid {t["contorno"]}; background: {t["carta"]}; display: flex; align-items: center; justify-content: center; {MONO}; font-size: 52px; line-height: 1">1974</div>'
             f'{b("piu", "Un anno dopo")}</div>')
    return _passo(2, 'Anno di nascita', corpo, 'Avanti', F('profilo-3'))

def profilo_3():
    t = TQ()
    corpo = f'<div style="display: flex; gap: 10px">{_scelta(t, "Femminile", True, alta=96)}{_scelta(t, "Maschile", alta=96)}{_scelta(t, "Entrambi", alta=96)}</div>'
    return _passo(3, 'Sesso alla nascita', corpo, 'Accendi il faro', F('casa'))

# ================================================================ C. casa
def _viste(t, vista, vivo=True):
    L = (lambda h: h) if vivo else (lambda h: '#')
    return segmenti(t, [('Quadro', vista == 'quadro', L(F('casa'))), ('Rotta', vista == 'rotta', L(F('rotta')))])

def _riquadro(t, titolo_r, n, sotto, acceso=False, st=None, href='#'):
    if acceso:
        stile, c2 = f'background: {t["accento"]}; color: {t["su_accento"]}; border: 1px solid {t["accento_testo"]}', t['su_accento']
        segno = ''
    else:
        stile, c2 = f'background: {t["carta"]}; color: {t["testo"]}; border: 1px solid {t["linea"]}', t['testo2']
        segno = segno_stato(st, t) if st else ''
    return (f'<a href="{href}" style="{stile}; border-radius: {RQ}px; box-sizing: border-box; height: 136px; padding: 12px 14px; display: flex; flex-direction: column; text-decoration: none">'
            f'<span style="display: flex; align-items: center; gap: 6px; font-size: 14px; font-weight: 600">{segno}{titolo_r}</span><span style="{MONO}; font-size: 44px; line-height: 1.1; margin-top: 2px">{n}</span>'
            f'<span style="flex: 1"></span><span style="font-size: 13px; line-height: 1.3; color: {c2}">{sotto}</span></a>')

def casa_quadro(tema='chiaro', sopra='', striscia='', fab=True, autoascolto=True):
    t = TQ(tema)
    vivo = tema == 'chiaro'
    L = (lambda h: h) if vivo else (lambda h: '#')
    griglia = (f'<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px">'
               + _riquadro(t, 'Da riprendere', 1, 'Sangue occulto', True, href=L(F('casa-foglio')))
               + _riquadro(t, 'Presto da rifare', 2, 'Pressione, Mammografia', st='presto da rifare', href=L(F('casa-foglio')))
               + _riquadro(t, 'In regola', 5, 'Denti, Colesterolo e altri 3', st='in regola', href=L(F('casa-foglio')))
               + _riquadro(t, 'Da segnare', 4, 'Vista, Pelle e nei e altri 2', st='da segnare', href=L(F('casa-foglio'))) + '</div>')
    prossima = carta(t,
                     f'<div style="display: flex; align-items: center; gap: 12px">{tessera("cuore", t, 44)}<div style="flex: 1; min-width: 0">{tit("La prossima tappa", t)}'
                     f'<div style="font-size: 18px; font-weight: 600; line-height: 1.25">Pressione</div>'
                     f'<div style="{MONO}; font-size: 12px; color: {t["testo2"]}; white-space: nowrap">feb 2027 - ogni anno</div></div>{tasto("Segna fatto", t, href=L(F("segna")))}</div>')
    docs = gruppo(t, riga(t, f'{ico("cartella", 24, t["testo2"])}<span style="display: flex; flex-direction: column"><span style="font-weight: 600">Documenti</span>'
                             f'<span style="font-size: 13px; color: {t["testo2"]}">Ultimo: Controllo denti, 18/06/2026</span></span>',
                          f'<span style="{MONO}; font-size: 14px; color: {t["testo2"]}">9</span>', href=L(F('documenti')), ultimo=True, alta=60))
    auto = ''
    if autoascolto:
        auto = gruppo(t, riga(t, f'{tessera("autoascolto", t, 36)}<span style="display: flex; flex-direction: column"><span style="font-weight: 600">Autoascolto di dicembre</span>'
                                 f'<span style="font-size: 13px; color: {t["testo2"]}">Seno, pelle</span></span>',
                              tasto('Fatto', t, extra='; min-height: 40px; padding: 0 14px'), ultimo=True, alta=60, freccia=False, pad='0 10px 0 12px'))
    return tel(tema, _viste(t, 'quadro', vivo) + griglia + prossima + docs + auto, attiva='casa', fab=fab, sopra=sopra, striscia=striscia, vivo=vivo)

def _tappa(t, quando, cosa, area, st=None, href=None, fatta=False):
    if fatta:
        nodo = (f'<span style="width: 30px; height: 30px; border-radius: {RQ}px; background: {t["testo2"]}; box-sizing: border-box; display: flex; align-items: center; justify-content: center; flex: none">{ico(area, 18, t["fondo"])}</span>')
    elif st == 'da riprendere':
        nodo = (f'<span style="width: 30px; height: 30px; border-radius: {RQ}px; background: {t["fondo"]}; border: 2px solid {t["accento_testo"]}; box-sizing: border-box; display: flex; align-items: center; justify-content: center; flex: none">{ico(area, 18, t["accento_testo"])}</span>')
    else:
        nodo = (f'<span style="width: 30px; height: 30px; border-radius: {RQ}px; background: {t["fondo"]}; border: 1.5px solid {t["contorno"]}; box-sizing: border-box; display: flex; align-items: center; justify-content: center; flex: none">{ico(area, 18, t["testo"])}</span>')
    dx = stato(st, t, 12) if st else ''
    tag = 'a' if href else 'div'
    h = f' href="{href}"' if href else ''
    return (f'<{tag}{h} style="display: flex; align-items: center; gap: 10px; min-height: 46px; text-decoration: none; color: {t["testo"]}">{nodo}'
            f'<span style="{MONO}; font-size: 12px; color: {t["testo2"]}; width: 62px; flex: none; white-space: nowrap">{quando}</span>'
            f'<span style="flex: 1; min-width: 0; font-size: 15px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{cosa}</span>{dx}</{tag}>')

def casa_rotta(tema='chiaro'):
    t = TQ(tema)
    vivo = tema == 'chiaro'
    L = (lambda h: h) if vivo else (lambda h: None)
    oggi = (f'<div style="display: flex; align-items: center; gap: 10px; min-height: 52px">'
            f'<span style="width: 30px; height: 30px; border-radius: 50%; background: {t["accento"]}; border: 1px solid {t["accento_testo"]}; box-sizing: border-box; flex: none"></span>'
            f'<span style="{MONO}; font-size: 13px; letter-spacing: 0.06em; color: {t["accento_testo"]}">OGGI - 30 DIC 2026</span></div>')
    linea = f'<div aria-hidden="true" style="position: absolute; left: 14px; top: 34px; bottom: 34px; border-left: 2px dashed {mescola(t["contorno"], t["fondo"], 0.6)}"></div>'
    rotta = (f'<div style="position: relative; display: flex; flex-direction: column">{linea}<div style="position: relative; display: flex; flex-direction: column">'
             + tit('Alle spalle', t, extra='; padding: 0 0 2px 40px')
             + _tappa(t, 'feb 2026', 'Pressione', 'cuore', fatta=True)
             + _tappa(t, 'giu 2026', 'Denti e gengive', 'denti', fatta=True)
             + _tappa(t, 'ott 2026', 'Sangue occulto', 'intestino', 'da riprendere')
             + oggi
             + tit('Davanti a te', t, extra='; padding: 0 0 2px 40px')
             + _tappa(t, 'feb 2027', 'Pressione', 'cuore', 'presto da rifare')
             + _tappa(t, 'mar 2027', 'Mammografia', 'seno', 'presto da rifare', href=L(F('scheda')))
             + _tappa(t, 'giu 2027', 'Denti e gengive', 'denti')
             + _tappa(t, 'set 2027', 'Colesterolo', 'sangue')
             + _tappa(t, 'mag 2028', 'HPV test', 'ginecologia')
             + f'<a href="#" style="display: inline-flex; align-items: center; min-height: 44px; padding-left: 40px; color: {t["accento_testo"]}; font-size: 15px; font-weight: 600; text-decoration: underline">Altre 2</a>'
             + '</div></div>')
    return tel(tema, _viste(t, 'rotta', vivo) + rotta, attiva='casa', fab=True, vivo=vivo)

def _riga_consiglio(t, c, href=None, ultimo=False, con_stato=True, alta=56):
    nome_c, area, ritmo, pross, st = c
    sotto = f'{pross} - {ritmo}' if pross != '-' else ritmo
    return riga(t, f'{tessera(area, t, 36)}<span style="display: flex; flex-direction: column; min-width: 0"><span style="font-size: 15px; font-weight: 600; white-space: nowrap">{nome_c}</span>'
                   f'<span style="{MONO}; font-size: 12px; color: {t["testo2"]}; white-space: nowrap">{sotto}</span></span>',
                stato(st, t, 12) if con_stato else '', href=href or '#', ultimo=ultimo, alta=alta, freccia=not con_stato, pad='0 12px 0 12px')

def casa_foglio():
    t = TQ()
    righe = gruppo(t, _riga_consiglio(t, CONSIGLI[1], con_stato=False) + _riga_consiglio(t, CONSIGLI[2], href=F('scheda'), ultimo=True, con_stato=False), f'; background: {t["rialzo"]}')
    return casa_quadro('chiaro', sopra=foglio(t, 'Presto da rifare', righe + tasto('Vedi tutti i consigli', t, href=F('consigli'), largo=True), conta='2'))

# ================================================================ D. consigli
def consigli(vista='gruppi'):
    t = TQ()
    testa = (f'<div style="display: flex; align-items: baseline; gap: 8px"><span style="font-size: 20px; font-weight: 600">Consigli</span>'
             f'<span style="{MONO}; font-size: 14px; color: {t["testo2"]}">12 per te</span><span style="flex: 1"></span></div>')
    seg = segmenti(t, [('Per gruppo', vista == 'gruppi', F('consigli')), ('Per area', vista == 'aree', F('consigli-aree'))])
    if vista == 'gruppi':
        ritmi = [c for c in CONSIGLI if c[0] in ('Pressione', 'Denti e gengive', 'Colesterolo', 'Glicemia')]
        aperta = gruppo(t,
                        f'<div style="display: flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 12px 0 14px; border-bottom: 1px solid {t["linea"]}"><span style="font-weight: 600">Ritmi</span>'
                        f'{i_(t)}<span style="flex: 1"></span><span style="{MONO}; font-size: 14px; color: {t["testo2"]}">9</span>{ico("su", 20, t["testo2"])}</div>'
                        + ''.join(_riga_consiglio(t, c) for c in ritmi)
                        + f'<a href="#" style="display: flex; align-items: center; min-height: 44px; padding: 0 14px; color: {t["accento_testo"]}; font-size: 15px; font-weight: 600; text-decoration: underline">Altri 5</a>')
        chiuse = gruppo(t, chiusa(t, 'Tappe dell’età', '3') + chiusa(t, 'Autoascolto', '2') + chiusa(t, 'Ti riguarda?', '8 situazioni')
                        + chiusa(t, 'In valutazione in Europa', '2') + chiusa(t, 'Cosa non serve di routine', '6', ultimo=True))
        corpo = aperta + chiuse
    else:
        dati = [('cuore', 1, 'presto da rifare'), ('sangue', 3, 'in regola'), ('seno', 1, 'presto da rifare'), ('intestino', 1, 'da riprendere'),
                ('denti', 1, 'in regola'), ('vaccini', 2, 'in regola'), ('ginecologia', 1, 'in regola'), ('occhi', 1, 'da segnare'),
                ('pelle', 1, 'da segnare'), ('autoascolto', 2, None)]
        celle = ''
        for area, n, st in dati:
            sotto = stato(st, t, 12) if st else f'<span style="font-size: 12px; color: {t["testo2"]}">una volta al mese</span>'
            celle += (f'<a href="#" style="background: {t["carta"]}; border: 1px solid {t["linea"]}; border-radius: {RQ}px; box-sizing: border-box; height: 96px; padding: 10px 12px; display: flex; flex-direction: column; justify-content: space-between; text-decoration: none; color: {t["testo"]}">'
                      f'<span style="display: flex; align-items: center; gap: 10px">{tessera(area, t, 36)}<span style="flex: 1; min-width: 0; font-size: 14px; font-weight: 600; line-height: 1.2">{NOME_AREA[area]}</span>'
                      f'<span style="{MONO}; font-size: 14px; color: {t["testo2"]}">{n}</span></span>{sotto}</a>')
        corpo = f'<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px">{celle}</div>'
    return tel('chiaro', testa + seg + corpo, attiva='consigli')

def scheda_consiglio(tema='chiaro', sopra=''):
    t = TQ(tema)
    testa = (f'<div style="display: flex; align-items: center; gap: 12px">{tessera("seno", t, 48)}<div style="flex: 1">'
             f'<div style="font-size: 13px; color: {t["testo2"]}">Seno - tappa dell’età</div>{stato("presto da rifare", t, 14)}</div>{i_(t, href=F("scheda-i"))}</div>')
    date = carta(t,
                 f'<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px">'
                 f'<div>{tit("Ultima volta", t)}<div style="{MONO}; font-size: 17px; margin-top: 4px">14/03/2025</div></div>'
                 f'<div>{tit("Prossima", t)}<div style="{MONO}; font-size: 17px; margin-top: 4px; color: {t["accento_testo"]}">marzo 2027</div></div></div>'
                 f'<div style="{MONO}; font-size: 13px; color: {t["testo2"]}; margin-top: 12px; padding-top: 10px; border-top: 1px solid {t["linea"]}">ogni 2 anni - dai 50 ai 69 anni</div>')
    testo = '<div style="font-size: 16px; line-height: 1.45">Radiografia del seno per individuare tumori molto piccoli.</div>'
    azioni = f'<div style="display: flex; gap: 8px">{tasto("Segna fatto", t, True, F("segna"), "; flex: 1")}{tasto("Aggiungi referto", t, False, F("aggiungi"), "; flex: 1")}</div>'
    dett = gruppo(t, chiusa(t, 'Come si svolge') + chiusa(t, 'Come prepararsi') + chiusa(t, 'Documenti collegati', '2') + chiusa(t, 'Nota', 'nessuna', ultimo=True))
    fonte = (f'<div style="display: flex; flex-direction: column">{tit("Fonte", t)}'
             f'<a href="https://www.salute.gov.it/new/it/tema/tumori-e-screening/" style="display: inline-flex; align-items: center; gap: 6px; min-height: 40px; color: {t["accento_testo"]}; font-size: 15px; font-weight: 600; text-decoration: underline">Ministero della Salute - EpiCentro-ISS - ONS {ico("esterno", 18, t["accento_testo"])}</a>'
             f'<div style="font-size: 13px; color: {t["testo2"]}">Riletta l’11/07/2026. faro non è un medico: per i tuoi tempi senti il tuo.</div></div>')
    return tel(tema, testa + date + testo + azioni + dett + fonte, titolo='Mammografia', indietro=F('consigli'), sopra=sopra)

def scheda_i():
    t = TQ()
    dentro = (f'<div style="font-size: 16px; line-height: 1.45">È il ritmo del programma pubblico di screening, fra i 50 e i 69 anni. Alcune Regioni estendono l’invito a 45-49 e 70-74 anni.</div>'
              f'<a href="{F("guida")}" style="display: inline-flex; align-items: center; gap: 6px; min-height: 44px; color: {t["accento_testo"]}; font-size: 15px; font-weight: 600; text-decoration: underline">Approfondisci nella Guida {ico("avanti", 18, t["accento_testo"])}</a>')
    return scheda_consiglio('chiaro', sopra=foglio(t, 'Ogni 2 anni', dentro, chiudi=F('scheda')))

def segna():
    t = TQ()
    dentro = (f'<div style="display: flex; align-items: center; gap: 12px">{tessera("seno", t, 40)}<span style="font-size: 16px; font-weight: 600">Mammografia</span></div>'
              + campo(t, 'Quando', '30/12/2026', mono=True)
              + f'<div style="display: flex; flex-direction: column; gap: 4px"><span style="font-size: 14px; font-weight: 600">Referto</span>'
                f'<div style="display: flex; gap: 8px">{tasto("Foto", t, icona="foto", extra="; flex: 1")}{tasto("File", t, icona="referto", extra="; flex: 1")}</div></div>'
              + campo(t, 'Nota', 'Facoltativa', segnaposto=True)
              + f'<div style="display: flex; align-items: baseline; gap: 8px; padding-top: 4px"><span style="font-size: 14px; color: {t["testo2"]}">Prossima</span><span style="{MONO}; font-size: 15px">dicembre 2028</span></div>'
              + tasto('Segna', t, True, F('scheda'), largo=True, extra='; min-height: 48px'))
    return scheda_consiglio('chiaro', sopra=foglio(t, 'Segna fatto', dentro, chiudi=F('scheda')))

# ================================================================ E. documenti
def _cima_documenti(t, vivo=True):
    L = (lambda h: h) if vivo else (lambda h: '#')
    return (f'<div style="display: flex; align-items: center; gap: 8px"><span style="font-size: 20px; font-weight: 600">Documenti</span>'
            f'<span style="{MONO}; font-size: 14px; color: {t["testo2"]}">9</span><div style="flex: 1"></div>'
            f'<a href="{L(F("dropbox"))}" style="display: inline-flex; align-items: center; gap: 6px; min-height: 44px; margin: -8px 0; font-size: 13px; color: {t["testo2"]}; text-decoration: none">{ico("nuvola", 20, t["testo2"])}Dropbox, oggi 08:42</a></div>'
            f'<label style="display: flex; align-items: center; gap: 8px; height: 44px; padding: 0 12px; box-sizing: border-box; border: 1px solid {t["contorno"]}; border-radius: {RB}px; background: {t["rialzo"]}; color: {t["testo2"]}; flex: none">{ico("cerca", 20, t["testo2"])}'
            f'<input type="text" placeholder="Cerca per nome, area o anno" aria-label="Cerca nei documenti" style="flex: 1; min-width: 0; border: 0; outline: 0; background: none; {FONT}; font-size: 16px; color: {t["testo"]}"></label>')

def documenti(tema='chiaro', vista='aree', sopra=''):
    t = TQ(tema)
    vivo = tema == 'chiaro'
    L = (lambda h: h) if vivo else (lambda h: '#')
    seg = segmenti(t, [('Per area', vista == 'aree', L(F('documenti'))), ('Per anno', vista == 'anni', L(F('documenti-anni')))])
    if vista == 'aree':
        conta = {}
        for d in DOCUMENTI_Q:
            conta[d[2]] = conta.get(d[2], 0) + 1
        celle = ''
        for area in sorted(conta, key=lambda a: NOME_AREA[a]):
            n = conta[area]
            celle += (f'<a href="{L(F("cartella")) if area == "seno" else "#"}" style="background: {t["carta"]}; border: 1px solid {t["linea"]}; border-radius: {RQ}px; box-sizing: border-box; height: 72px; padding: 0 12px; display: flex; align-items: center; gap: 10px; text-decoration: none; color: {t["testo"]}">'
                      f'{tessera(area, t, 40)}<span style="display: flex; flex-direction: column; min-width: 0"><span style="font-size: 14px; font-weight: 600; line-height: 1.2">{NOME_AREA[area]}</span>'
                      f'<span style="font-size: 12px; color: {t["testo2"]}">{n} {"documento" if n == 1 else "documenti"}</span></span></a>')
        corpo = f'<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px">{celle}</div>'
    else:
        anni = {}
        for d in DOCUMENTI_Q:
            anni.setdefault(d[3], []).append(d)
        righe = ''
        lista = sorted(anni, reverse=True)
        for k, anno in enumerate(lista):
            n = len(anni[anno])
            tipi = ', '.join(sorted({d[1].lower() for d in anni[anno]}))
            righe += riga(t, f'{ico("cartella", 24, t["testo2"])}<span style="display: flex; flex-direction: column"><span style="{MONO}; font-size: 16px">{anno}</span>'
                             f'<span style="font-size: 12px; color: {t["testo2"]}">{tipi}</span></span>',
                          f'<span style="{MONO}; font-size: 14px; color: {t["testo2"]}">{n}</span>', href='#', ultimo=k == len(lista) - 1, alta=56)
        corpo = gruppo(t, righe)
    coda = f'<div style="padding-right: 72px">{tasto("Fascicolo per il medico", t, href=L(F("fascicolo")), icona="fascicolo")}</div>'
    return tel(tema, _cima_documenti(t, vivo) + seg + corpo + coda, attiva='documenti', fab=True, sopra=sopra, vivo=vivo)

def _riga_doc(t, titolo_d, tipo, data, href='#', ultimo=False, sin=''):
    icona = {'Referto': 'referto', 'Vaccino': 'vaccini', 'Ricevuta': 'ricevuta'}.get(tipo, 'altro')
    return riga(t, f'{sin}{ico(icona, 24, t["testo2"])}<span style="display: flex; flex-direction: column"><span style="font-size: 16px; font-weight: 600">{titolo_d}</span>'
                   f'<span style="font-size: 13px; color: {t["testo2"]}">{tipo}</span></span>',
                f'<span style="{MONO}; font-size: 13px; color: {t["testo2"]}">{data}</span>', href=href, ultimo=ultimo, alta=60, freccia=False, pad='0 14px')

def cartella():
    t = TQ()
    percorso = (f'<div style="display: flex; align-items: center; gap: 6px; font-size: 14px; color: {t["testo2"]}"><a href="{F("documenti")}" style="color: {t["accento_testo"]}; font-weight: 600; text-decoration: underline; min-height: 44px; display: inline-flex; align-items: center">Documenti</a>'
                f'{ico("avanti", 16, t["testo2"])}<span>Seno</span><span style="flex: 1"></span><span style="{MONO}; font-size: 13px">2</span></div>')
    def anno(a, righe):
        return (f'<div style="display: flex; flex-direction: column; gap: 6px"><div style="display: flex; align-items: center; gap: 8px; padding: 0 2px">{ico("cartella", 20, t["testo2"])}<span style="{MONO}; font-size: 15px">{a}</span></div>{gruppo(t, righe)}</div>')
    corpo = (anno('2025', _riga_doc(t, 'Mammografia', 'Referto', '14/03', F('documento'), True))
             + anno('2023', _riga_doc(t, 'Mammografia', 'Referto', '10/03', '#', True)))
    legati = gruppo(t, riga(t, f'{tessera("seno", t, 36)}<span style="display: flex; flex-direction: column"><span style="font-size: 13px; color: {t["testo2"]}">Consiglio di quest’area</span><span style="font-size: 15px; font-weight: 600">Mammografia</span></span>',
                            stato('presto da rifare', t, 12), href=F('scheda'), ultimo=True, alta=60, freccia=False, pad='0 12px'))
    su_dbx = (f'<div style="display: flex; align-items: center; gap: 8px; color: {t["testo2"]}">{ico("nuvola", 20, t["testo2"])}<span style="{MONO}; font-size: 12px">faro / Documenti / Seno / 2025</span></div>')
    return tel('chiaro', percorso + corpo + legati + su_dbx, titolo='Seno', indietro=F('documenti'), fab=False, gap=14)

def documento():
    t = TQ()
    righe_foglio = ''.join(f'<span style="height: 5px; width: {w}%; border-radius: 2px; background: {t["linea"]}"></span>' for w in (58, 100, 92, 100, 74, 0, 100, 88, 96, 60, 0, 82, 100, 40))
    anteprima = (f'<div style="height: 250px; border: 1px solid {t["linea"]}; border-radius: {RQ}px; background: {mescola(t["testo"], t["fondo"], 0.06)}; display: flex; align-items: center; justify-content: center; flex: none">'
                 f'<div style="width: 158px; height: 214px; background: {t["rialzo"]}; border: 1px solid {t["linea"]}; box-sizing: border-box; padding: 16px 14px; display: flex; flex-direction: column; gap: 7px">{righe_foglio}</div></div>')
    r = lambda et, val, mono=False, ultimo=False: riga(t, f'<span style="font-size: 14px; color: {t["testo2"]}; width: 92px; flex: none">{et}</span><span style="{MONO + "; font-size: 14px" if mono else "font-size: 15px; font-weight: 600"}">{val}</span>', ultimo=ultimo, alta=44, freccia=False, pad='0 14px')
    dati = gruppo(t, r('Data', '14/03/2025', True) + r('Tipo', 'Referto') + r('Cartella', 'Seno / 2025') + r('Consiglio', 'Mammografia') + r('Nota', 'nessuna', ultimo=True))
    nomef = f'<div style="{MONO}; font-size: 12px; color: {t["testo2"]}">2025-03-14 Mammografia.pdf - 0,42 MB</div>'
    azioni = (f'<div style="display: flex; gap: 8px">{tasto("Condividi", t, icona="condividi", extra="; flex: 1; padding: 0 8px")}{tasto("Sposta", t, icona="sposta", extra="; flex: 1; padding: 0 8px")}{tasto("Elimina", t, icona="cestino", extra="; flex: 1; padding: 0 8px")}</div>')
    return tel('chiaro', anteprima + nomef + dati + azioni, titolo='Mammografia', indietro=F('cartella'))

def aggiungi():
    t = TQ()
    grande = lambda testo, icona: (f'<button type="button" style="flex: 1; height: 68px; border-radius: {RQ}px; border: 1px solid {t["contorno"]}; background: {t["rialzo"]}; color: {t["testo"]}; {FONT}; font-size: 16px; font-weight: 600; display: flex; align-items: center; justify-content: center; gap: 10px">{ico(icona, 26)}{testo}</button>')
    dentro = (f'<div style="display: flex; gap: 10px">{grande("Foto", "foto")}{grande("File", "referto")}</div>'
              + campo(t, 'Titolo', 'Per esempio: Mammografia', segnaposto=True)
              + campo(t, 'Data', '30/12/2026', mono=True)
              + f'<div style="display: flex; flex-direction: column; gap: 4px"><span style="font-size: 14px; font-weight: 600">Tipo</span>'
              + segmenti(t, [('Referto', True, None), ('Vaccino', False, None), ('Ricevuta', False, None), ('Altro', False, None)]) + '</div>'
              + gruppo(t, chiusa(t, 'Cartella', 'Seno / 2026', href='#') + chiusa(t, 'Consiglio', 'Mammografia', ultimo=True, href='#'), f'; background: {t["rialzo"]}')
              + tasto('Salva', t, True, F('documenti'), largo=True, extra='; min-height: 48px'))
    return documenti('chiaro', 'aree', sopra=foglio(t, 'Nuovo documento', dentro, chiudi=F('documenti')))

def fascicolo():
    t = TQ()
    def casella(si):
        if si:
            return (f'<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" style="display: block; flex: none"><rect x="3" y="3" width="18" height="18" rx="3" fill="{t["accento"]}" stroke="{t["accento_testo"]}" stroke-width="1"></rect>'
                    f'<path d="M7.500 12.500l3 3 6-7" fill="none" stroke="{t["su_accento"]}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>')
        return (f'<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" style="display: block; flex: none"><rect x="3.500" y="3.500" width="17" height="17" rx="3" fill="{t["rialzo"]}" stroke="{t["contorno"]}" stroke-width="1.500"></rect></svg>')
    scelti = {0, 3, 4}
    righe = ''
    mostrati = DOCUMENTI_Q[:7]
    for k, d in enumerate(mostrati):
        b = '' if k == len(mostrati) - 1 else f'border-bottom: 1px solid {t["linea"]}; '
        righe += (f'<label style="{b}display: flex; align-items: center; gap: 12px; min-height: 56px; padding: 0 14px">{casella(k in scelti)}'
                  f'<span style="flex: 1; display: flex; flex-direction: column"><span style="font-size: 15px; font-weight: 600">{d[0]}</span><span style="font-size: 12px; color: {t["testo2"]}">{d[1]} - {NOME_AREA[d[2]]}</span></span>'
                  f'<span style="{MONO}; font-size: 12px; color: {t["testo2"]}">{d[4]}/{d[3]}</span></label>')
    cima = (f'<div style="display: flex; align-items: center; gap: 8px"><span style="font-size: 15px; color: {t["testo2"]}">Scegli che cosa portare</span><span style="flex: 1"></span>{i_(t)}</div>')
    piede = (f'<div style="flex: 1"></div><div style="display: flex; align-items: center; gap: 12px; padding-top: 12px; border-top: 1px solid {t["linea"]}">'
             f'<span style="flex: 1"><span style="{MONO}; font-size: 20px">3</span> <span style="font-size: 14px; color: {t["testo2"]}">documenti scelti</span></span>{tasto("Crea il PDF", t, True, icona="fascicolo")}</div>')
    return tel('chiaro', cima + gruppo(t, righe) + f'<a href="#" style="display: inline-flex; align-items: center; min-height: 44px; margin: -8px 0; color: {t["accento_testo"]}; font-size: 15px; font-weight: 600; text-decoration: underline">Altri 2</a>' + piede,
               titolo='Fascicolo per il medico', indietro=F('documenti'))

# ================================================================ F. impostazioni, Dropbox, promemoria
def impostazioni():
    t = TQ()
    g1 = gruppo(t, chiusa(t, 'Profilo', 'Donna, 1974', ultimo=True, href='#', icona='persona'))
    g2 = gruppo(t, chiusa(t, 'Aspetto', 'Automatico') + chiusa(t, 'Avvio', 'A tempo') + chiusa(t, 'Testo', 'Normale') + chiusa(t, 'Spiegazioni', 'Accese', ultimo=True))
    g3 = gruppo(t, chiusa(t, 'Promemoria', '1 mese prima', href=F('promemoria'), icona='promemoria') + chiusa(t, 'Sincronizzazione', 'oggi 08:42', href=F('dropbox'), icona='nuvola')
                + chiusa(t, 'Copia di sicurezza', '12/12/2026', ultimo=True, href='#', icona='condividi'))
    g4 = gruppo(t, chiusa(t, 'Consigli e fonti', '1.2 - 11/07/2026', href='#', icona='fonti') + chiusa(t, 'Guida', '', href=F('guida'), icona='guida') + chiusa(t, 'Sostieni faro', '', ultimo=True, href='#', icona='cuore'))
    firma = (f'<div style="flex: 1"></div><div style="display: flex; align-items: center; justify-content: center; gap: 12px; padding-bottom: 4px">{marchio_q(28, t["testo"], t["accento"])}'
             f'<span style="{MONO}; font-size: 13px; color: {t["testo2"]}">faro {VERSIONE_APP}</span><span style="{NOME}; font-size: 14px; font-weight: 700"><b>nautargo</b></span></div>')
    return tel('chiaro', g1 + g2 + g3 + g4 + firma, titolo='Impostazioni')

def _albero(t, con_conti=True):
    def r(livello, icona, testo, n=None, mono=False):
        dx = f'<span style="{MONO}; font-size: 12px; color: {t["testo2"]}">{n}</span>' if (n is not None and con_conti) else ''
        return (f'<div style="display: flex; align-items: center; gap: 8px; min-height: 30px; padding-left: {livello * 22}px">{ico(icona, 18, t["testo2"])}'
                f'<span style="{MONO if mono else FONT}; font-size: {13 if mono else 14}px; flex: 1">{testo}</span>{dx}</div>')
    return carta(t, r(0, 'cartella', 'faro') + r(1, 'cartella', 'Documenti', 9) + r(2, 'cartella', 'Cuore e pressione', 1) + r(2, 'cartella', 'Denti', 2)
                 + r(2, 'cartella', 'Seno', 2) + r(3, 'cartella', '2025', 1, True) + r(4, 'referto', '2025-03-14 Mammografia.pdf', None, True)
                 + r(2, 'cartella', 'altre 4 cartelle', 4) + r(1, 'altro', 'faro-dati.json', None, True), pad='8px 12px')

def dropbox(stato_s='collegato'):
    t = TQ()
    if stato_s == 'da-collegare':
        corpo = (f'<div style="display: flex; align-items: flex-start; gap: 12px">{tessera("nuvola", t, 48)}<div style="flex: 1"><div style="font-size: 20px; font-weight: 600; line-height: 1.25">Una copia nel tuo Dropbox</div>'
                 f'<div style="font-size: 15px; line-height: 1.4; color: {t["testo2"]}; margin-top: 4px">Le stesse cartelle che vedi in Documenti. I file si aprono anche senza faro.</div></div>{i_(t)}</div>'
                 + _albero(t, False)
                 + tasto('Collega Dropbox', t, True, F('dropbox'), largo=True, extra='; min-height: 48px')
                 + gruppo(t, chiusa(t, 'Chi può vedere i file', '', href='#') + chiusa(t, 'Riprendi da Dropbox', 'se hai già i dati', ultimo=True, href='#')))
        return tel('chiaro', corpo, titolo='Sincronizzazione', indietro=F('impostazioni'))
    problema = stato_s == 'problema'
    testa = (f'<div style="display: flex; align-items: center; gap: 12px">{tessera("nuvola", t, 44, acceso=not problema)}<div style="flex: 1"><div style="font-size: 17px; font-weight: 600">{"In attesa" if problema else "Sincronizzato"}</div>'
             f'<div style="font-size: 13px; color: {t["testo2"]}">Dropbox - cartella di faro</div></div>{i_(t)}</div>'
             f'<div style="display: grid; grid-template-columns: 96px minmax(0, 1fr); row-gap: 6px; font-size: 14px; margin-top: 12px">'
             f'<span style="color: {t["testo2"]}">Ultima</span><span style="{MONO}; font-size: 13px">{"ieri, 21:15" if problema else "oggi, 08:42"}</span>'
             f'<span style="color: {t["testo2"]}">Contenuto</span><span style="{MONO}; font-size: 13px">9 documenti - 5,10 MB</span>'
             + (f'<span style="color: {t["testo2"]}">Da caricare</span><span style="{MONO}; font-size: 13px; color: {t["accento_testo"]}">2 documenti</span>' if problema else '') + '</div>')
    leve = gruppo(t, riga(t, '<span style="font-weight: 600">Sincronizza da sola</span>', leva(t, True, 'Sincronizza da sola'), alta=52, freccia=False, pad='0 14px')
                  + riga(t, f'{ico("wifi", 22, t["testo2"])}<span style="font-weight: 600">Solo con Wi-Fi</span>', leva(t, False, 'Solo con Wi-Fi'), ultimo=True, alta=52, freccia=False, pad='0 14px'))
    sul = f'<div style="display: flex; flex-direction: column; gap: 6px">{tit("Sul tuo Dropbox", t)}{_albero(t)}</div>'
    azioni = f'<div style="display: flex; gap: 8px">{tasto("Sincronizza ora", t, True, extra="; flex: 1")}{tasto("Scollega", t)}</div>'
    stri = ''
    if problema:
        stri = striscia_q(t, 'Dropbox non risponde. I documenti restano su questo telefono: riprovo da solo fra poco.', tasto('Riprova', t, extra='; min-height: 40px'))
    return tel('chiaro', carta(t, testa) + leve + sul + azioni, titolo='Sincronizzazione', indietro=F('impostazioni'), striscia=stri)

def promemoria():
    t = TQ()
    g1 = gruppo(t, riga(t, '<span style="font-weight: 600">Promemoria sul telefono</span>', leva(t, True, 'Promemoria sul telefono'), ultimo=True, alta=52, freccia=False, pad='0 14px'))
    quanto = (f'<div style="display: flex; flex-direction: column; gap: 6px"><div style="display: flex; align-items: center">{tit("Quanto prima", t)}<span style="flex: 1"></span>{i_(t)}</div>'
              + segmenti(t, [('1 settimana', False, None), ('1 mese', True, None), ('3 mesi', False, None)]) + '</div>')
    g2 = gruppo(t, riga(t, '<span style="display: flex; flex-direction: column"><span style="font-weight: 600">Dopo una visita</span>'
                           f'<span style="font-size: 13px; color: {t["testo2"]}">ricorda di caricare il referto</span></span>', leva(t, True, 'Dopo una visita'), ultimo=True, alta=60, freccia=False, pad='0 14px'))
    notifica = (f'<div style="display: flex; flex-direction: column; gap: 6px">{tit("Come arriva", t)}'
                f'<div style="background: {t["rialzo"]}; border: 1px solid {t["linea"]}; border-radius: 14px; padding: 12px; display: flex; gap: 12px; align-items: flex-start">{piastrella_q(40)}'
                f'<div style="flex: 1"><div style="display: flex; align-items: baseline; gap: 8px"><span style="font-size: 14px; font-weight: 600">faro</span><span style="flex: 1"></span><span style="font-size: 12px; color: {t["testo2"]}">adesso</span></div>'
                f'<div style="font-size: 15px; line-height: 1.35; margin-top: 2px">C’è una tappa in arrivo. Apri faro per vedere quale.</div></div></div></div>')
    g3 = gruppo(t, chiusa(t, 'Che cosa esce dal telefono', 'solo la data', href='#') + chiusa(t, 'Su iPhone', 'serve l’app installata', ultimo=True, href='#'))
    return tel('chiaro', g1 + quanto + g2 + notifica + g3, titolo='Promemoria', indietro=F('impostazioni'))

def guida():
    t = TQ()
    par = lambda et, testo: (f'<div style="display: flex; flex-direction: column; gap: 1px"><span style="font-size: 13px; font-weight: 600; color: {t["testo2"]}">{et}</span><span style="font-size: 15px; line-height: 1.4">{testo}</span></div>')
    aperta = gruppo(t,
                    f'<div style="display: flex; align-items: center; gap: 8px; min-height: 48px; padding: 0 12px 0 14px; border-bottom: 1px solid {t["linea"]}"><span style="font-weight: 600">Gli stati</span><span style="flex: 1"></span>{ico("su", 20, t["testo2"])}</div>'
                    f'<div style="padding: 12px 14px 14px; display: flex; flex-direction: column; gap: 10px">'
                    + par('A cosa serve', 'Dicono a che punto è ogni consiglio, a parole.')
                    + par('Come funziona', 'faro parte dall’ultima volta che hai segnato e aggiunge il ritmo.')
                    + par('Opzioni', 'In regola, presto da rifare (mancano meno di 3 mesi), da riprendere, da segnare.')
                    + par('Esempio', 'Mammografia a marzo 2025, ogni 2 anni: da metà dicembre 2026 è “presto da rifare”.')
                    + par('Attenzione', 'Sono promemoria, non scadenze: i tempi giusti per te li sa il tuo medico.') + '</div>')
    prima = gruppo(t, chiusa(t, 'Le parole di faro', 'glossario') + chiusa(t, 'Il quadro e la rotta', '', ultimo=True))
    dopo = gruppo(t, chiusa(t, 'Le fonti dei consigli') + chiusa(t, 'Documenti e cartelle') + chiusa(t, 'Dropbox') + chiusa(t, 'Promemoria') + chiusa(t, 'Copia di sicurezza', ultimo=True))
    return tel('chiaro', prima + aperta + dopo, titolo='Guida', indietro=F('impostazioni'))

def avvisi():
    t = TQ()
    stri = striscia_q(t, 'Memoria piena: l’ultima foto non è stata salvata.', tasto('Libera spazio', t, True, extra='; min-height: 40px') + tasto('Riprova', t, extra='; min-height: 40px'))
    avviso = (f'<div style="position: absolute; left: 12px; right: 12px; bottom: 76px; box-sizing: border-box; background: {t["testo"]}; color: {t["fondo"]}; border-radius: {RQ + 2}px; padding: 8px 8px 8px 14px; display: flex; align-items: center; gap: 10px">'
              f'<span style="flex: 1; font-size: 15px">È pronta la versione 2.0.1</span>'
              f'<button type="button" style="min-height: 40px; padding: 0 14px; border-radius: {RB}px; border: 0; background: {t["accento"]}; color: {t["su_accento"]}; {FONT}; font-size: 15px; font-weight: 600">Aggiorna</button></div>')
    return casa_quadro('chiaro', sopra=avviso, striscia=stri, fab=False, autoascolto=False)

def recupero():
    t = TQ()
    return (f'<div style="width: 390px; height: 844px; box-sizing: border-box; background: {t["fondo"]}; color: {t["testo"]}; {FONT}; font-size: 16px; line-height: 1.4; display: flex; flex-direction: column; padding: 20px 16px 24px">'
            f'{marchio_q(40, t["testo"], t["accento"])}'
            f'<div style="font-size: 26px; font-weight: 600; line-height: 1.2; margin-top: 56px">I dati salvati non si leggono</div>'
            f'<div style="font-size: 16px; line-height: 1.45; margin-top: 12px">Non ho cancellato né sovrascritto nulla. Scegli tu come proseguire.</div>'
            f'<div style="display: flex; flex-direction: column; gap: 10px; margin-top: 28px">'
            + tasto('Riprova', t, True, largo=True, extra='; min-height: 48px')
            + tasto('Scarica i dati così come sono', t, largo=True, icona='condividi', extra='; min-height: 48px')
            + tasto('Riprendi da Dropbox', t, largo=True, icona='nuvola', extra='; min-height: 48px')
            + tasto('Ricomincia da capo', t, largo=True, extra='; min-height: 48px') + '</div>'
            f'<div style="flex: 1"></div><div style="{MONO}; font-size: 12px; color: {t["testo2"]}">faro {VERSIONE_APP} - dati del 29/12/2026 - 4,80 MB</div></div>')
