# Schermate di completamento dell'identità "quadro": primo avvio, situazioni, cosa non serve, copia, aspetto, fonti, fascicolo in PDF.
from q_schermi import *
from q_schermi import _riquadro, _viste

def casa_vuota():
    t = TQ()
    parti = carta(t,
                  f'{tit("Parti da qui", t)}<div style="font-size: 20px; font-weight: 600; line-height: 1.25; margin-top: 2px">Segna quello che hai già fatto</div>'
                  f'<div style="font-size: 15px; line-height: 1.4; color: {t["testo2"]}; margin-top: 4px">Con calma: il quadro si riempie da solo.</div>'
                  f'<div style="margin-top: 12px">{tasto("Vedi i 12 consigli", t, True, F("consigli"))}</div>')
    griglia = (f'<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px">'
               + _riquadro(t, 'Da riprendere', '-', 'nulla da riprendere', st='da riprendere')
               + _riquadro(t, 'Presto da rifare', '-', 'nulla in arrivo', st='presto da rifare')
               + _riquadro(t, 'In regola', '-', 'ancora niente', st='in regola')
               + _riquadro(t, 'Da segnare', 12, 'Pressione, Denti e altri 10', True, href=F('consigli')) + '</div>')
    docs = gruppo(t, riga(t, f'{ico("cartella", 24, t["testo2"])}<span style="display: flex; flex-direction: column"><span style="font-weight: 600">Documenti</span>'
                             f'<span style="font-size: 13px; color: {t["testo2"]}">Aggiungi il primo con il +</span></span>',
                          f'<span style="{MONO}; font-size: 14px; color: {t["testo2"]}">0</span>', href=F('documenti'), ultimo=True, alta=60))
    return tel('chiaro', _viste(t, 'quadro') + parti + griglia + docs, attiva='casa', fab=True)

def _voce_aperta(t, titolo_v, dentro, area=None):
    g = tessera(area, t, 36) if area else ''
    return gruppo(t, f'<div style="display: flex; align-items: center; gap: 10px; min-height: 52px; padding: 0 12px 0 12px; border-bottom: 1px solid {t["linea"]}">{g}<span style="flex: 1; font-weight: 600; line-height: 1.25">{titolo_v}</span>{ico("su", 20, t["testo2"])}</div>'
                     f'<div style="padding: 12px 14px 14px; display: flex; flex-direction: column; gap: 10px">{dentro}</div>')

def _voce_chiusa(t, titolo_v, area=None, ultimo=False):
    b = '' if ultimo else f'border-bottom: 1px solid {t["linea"]}; '
    g = tessera(area, t, 36) if area else ''
    return (f'<button type="button" style="border: 0; {b}display: flex; align-items: center; gap: 10px; width: 100%; min-height: 52px; padding: 0 12px; box-sizing: border-box; background: none; color: {t["testo"]}; {FONT}; font-size: 15px; text-align: left">'
            f'{g}<span style="flex: 1; font-weight: 600; line-height: 1.25">{titolo_v}</span>{ico("giu", 20, t["testo2"])}</button>')

def _par(t, et, testo):
    return f'<div style="display: flex; flex-direction: column; gap: 1px"><span style="font-size: 13px; font-weight: 600; color: {t["testo2"]}">{et}</span><span style="font-size: 15px; line-height: 1.4">{testo}</span></div>'

def _fonte(t, testo, url):
    return (f'<a href="{url}" style="display: inline-flex; align-items: center; gap: 6px; min-height: 40px; color: {t["accento_testo"]}; font-size: 15px; font-weight: 600; text-decoration: underline">{testo} {ico("esterno", 18, t["accento_testo"])}</a>')

def situazioni():
    t = TQ()
    cima = f'<div style="display: flex; align-items: center; gap: 8px"><span style="flex: 1; font-size: 15px; color: {t["testo2"]}">Sai tu se ti riguardano: apri e leggi con calma.</span>{i_(t)}</div>'
    prima = gruppo(t, _voce_chiusa(t, 'Epatite C', 'sangue') + _voce_chiusa(t, 'Rischio familiare per seno e ovaio', 'seno') + _voce_chiusa(t, 'Diabete', 'sangue', True))
    aperta = _voce_aperta(t, 'Vaccini per condizioni di rischio',
                          '<div style="font-size: 15px; line-height: 1.4">Alcune patologie danno diritto a vaccinazioni gratuite aggiuntive.</div>'
                          + _par(t, 'Ti riguarda?', 'Riguarda chi ha patologie croniche (cardiovascolari, respiratorie, epatiche, renali), immunodepressione, asplenia o altre condizioni previste dal piano vaccinale.')
                          + _fonte(t, 'Piano nazionale vaccini 2023-2025', 'https://www.salute.gov.it/new/it/tema/vaccinazioni/calendario-vaccinale/'), 'vaccini')
    dopo = gruppo(t, _voce_chiusa(t, 'Salute dell’osso', 'ossa') + _voce_chiusa(t, 'Infezioni sessualmente trasmesse', 'sangue') + _voce_chiusa(t, 'Epatite B', 'sangue', True))
    return tel('chiaro', cima + prima + aperta + dopo, titolo='Ti riguarda?', indietro=F('consigli'))

def non_serve():
    t = TQ()
    cima = '<div style="font-size: 15px; line-height: 1.4">Senza sintomi e senza un motivo preciso, questi esami fatti di routine non sono consigliati.</div>'
    aperta = _voce_aperta(t, 'Marcatori tumorali nel sangue',
                          _par(t, 'Perché', 'Negli asintomatici senza rischio danno molti falsi positivi e sovradiagnosi; non anticipano utilmente la diagnosi.')
                          + _par(t, 'Quando invece serve', 'Uso mirato su indicazione clinica o follow-up.'))
    altre = gruppo(t, _voce_chiusa(t, 'Tiroide (TSH) di routine') + _voce_chiusa(t, 'Total-body ed ecografie “di controllo”') + _voce_chiusa(t, 'ECG ed ecocardiogramma di routine')
                   + _voce_chiusa(t, 'Radiografia del torace come screening') + _voce_chiusa(t, 'Pacchetti “check-up completo”', ultimo=True))
    fonte = f'<div style="display: flex; flex-direction: column">{tit("Fonte", t)}{_fonte(t, "Choosing Wisely Italia", "https://choosingwiselyitaly.org/")}</div>'
    return tel('chiaro', cima + aperta + altre + fonte, titolo='Cosa non serve di routine', indietro=F('consigli'))

def copia():
    t = TQ()
    stato_c = carta(t, f'<div style="display: flex; align-items: center; gap: 12px"><div style="flex: 1">{tit("Ultima copia", t)}<div style="{MONO}; font-size: 17px; margin-top: 2px">12/12/2026</div></div>{tasto("Esporta tutto", t, True, icona="condividi")}</div>')
    ricorda = (f'<div style="display: flex; flex-direction: column; gap: 6px"><div style="display: flex; align-items: center">{tit("Ricordamelo", t)}<span style="flex: 1"></span>{i_(t)}</div>'
               + segmenti(t, [('Mai', False, None), ('Ogni mese', True, None), ('Ogni 3 mesi', False, None)]) + '</div>')
    r = lambda et, val, acc=False: (f'<span style="color: {t["testo2"]}">{et}</span><span style="{MONO}; font-size: 13px{"; color: " + t["accento_testo"] if acc else ""}">{val}</span>')
    importa = (f'<div style="display: flex; flex-direction: column; gap: 6px">{tit("Importa una copia", t)}'
               + carta(t,
                       f'<div style="display: flex; align-items: center; gap: 10px">{ico("altro", 24, t["testo2"])}<span style="{MONO}; font-size: 13px; flex: 1">faro-copia-2026-11-02.json</span></div>'
                       f'<div style="display: grid; grid-template-columns: 110px minmax(0, 1fr); row-gap: 6px; font-size: 14px; margin-top: 10px; padding-top: 10px; border-top: 1px solid {t["linea"]}">'
                       + r('Dentro', '10 consigli segnati, 7 documenti') + r('Porta di nuovo', '2 documenti, 1 data', True) + '</div>'
                       f'<div style="margin-top: 12px">' + segmenti(t, [('Unisci', True, None), ('Sostituisci', False, None)]) + '</div>'
                       f'<div style="display: flex; align-items: center; gap: 8px; margin-top: 12px">{tasto("Importa", t, True, extra="; flex: 1")}{tasto("Annulla", t)}{i_(t)}</div>') + '</div>')
    return tel('chiaro', stato_c + ricorda + importa, titolo='Copia di sicurezza', indietro=F('impostazioni'))

def aspetto():
    t = TQ()
    blocco = lambda et, voci, con_i=True: (f'<div style="display: flex; flex-direction: column; gap: 6px"><div style="display: flex; align-items: center">{tit(et, t)}<span style="flex: 1"></span>{i_(t) if con_i else ""}</div>{segmenti(t, voci)}</div>')
    corpo = (blocco('Aspetto', [('Automatico', True, None), ('Chiaro', False, None), ('Scuro', False, None)], False)
             + blocco('Avvio', [('A tempo', True, None), ('A tocco', False, None), ('Spento', False, None)])
             + blocco('Testo', [('Normale', True, None), ('Grande', False, None), ('Molto grande', False, None)], False)
             + gruppo(t, riga(t, '<span style="font-weight: 600">Spiegazioni</span>', leva(t, True, 'Spiegazioni') + i_(t), ultimo=True, alta=52, freccia=False, pad='0 14px'))
             + carta(t, f'{tit("Anteprima", t)}<div style="display: flex; align-items: center; gap: 12px; margin-top: 8px">{tessera("cuore", t, 44)}<div style="flex: 1"><div style="font-size: 18px; font-weight: 600; line-height: 1.25">Pressione</div>'
                        f'<div style="{MONO}; font-size: 12px; color: {t["testo2"]}">feb 2027 - ogni anno</div></div>{stato("presto da rifare", t, 12)}</div>'))
    return tel('chiaro', corpo, titolo='Aspetto e avvio', indietro=F('impostazioni'))

def fonti():
    t = TQ()
    testa = carta(t, f'<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px">'
                     f'<div>{tit("Versione", t)}<div style="{MONO}; font-size: 17px; margin-top: 2px">1.2</div></div>'
                     f'<div>{tit("Riletta il", t)}<div style="{MONO}; font-size: 17px; margin-top: 2px">11/07/2026</div></div>'
                     f'<div>{tit("Voci", t)}<div style="{MONO}; font-size: 17px; margin-top: 2px">33</div></div></div>')
    agg = gruppo(t, riga(t, '<span style="display: flex; flex-direction: column"><span style="font-weight: 600">Aggiorna da solo</span>'
                            f'<span style="font-size: 13px; color: {t["testo2"]}">scarica l’elenco, non invia nulla</span></span>', leva(t, True, 'Aggiorna da solo') + i_(t), ultimo=True, alta=60, freccia=False, pad='0 14px'))
    elenco = [('Ministero della Salute - screening', 'https://www.salute.gov.it/new/it/tema/tumori-e-screening/'), ('ISS - EpiCentro', 'https://www.epicentro.iss.it/screening/'),
              ('Calendario vaccinale', 'https://www.salute.gov.it/new/it/tema/vaccinazioni/calendario-vaccinale/'),
              ('Consiglio dell’Unione europea, 2022', 'https://www.consilium.europa.eu/it/press/press-releases/2022/12/09/council-updates-its-recommendation-to-screen-for-cancer/'),
              ('Uniti contro l’AIDS', 'https://www.uniticontrolaids.it/'), ('AIRC', 'https://www.airc.it/'), ('Choosing Wisely Italia', 'https://choosingwiselyitaly.org/')]
    righe = ''
    for k, (nome_f, url) in enumerate(elenco):
        b = '' if k == len(elenco) - 1 else f'border-bottom: 1px solid {t["linea"]}; '
        righe += (f'<a href="{url}" style="{b}display: flex; align-items: center; gap: 10px; min-height: 46px; padding: 0 12px 0 14px; text-decoration: none; color: {t["testo"]}"><span style="flex: 1; font-size: 15px; font-weight: 600">{nome_f}</span>{ico("esterno", 18, t["testo2"])}</a>')
    fon = f'<div style="display: flex; flex-direction: column; gap: 6px">{tit("Fonti principali", t)}{gruppo(t, righe)}</div>'
    avv = f'<div style="font-size: 13px; line-height: 1.4; color: {t["testo2"]}">faro non è un medico e non sostituisce il parere del medico.</div>'
    return tel('chiaro', testa + agg + fon + avv, titolo='Consigli e fonti', indietro=F('impostazioni'))

def fascicolo_pdf():
    """Anteprima della pagina A4 del fascicolo (596 x 842)."""
    n, g, l = '#17181C', '#51545C', '#DADAD3'
    riga_t = lambda a, b, c, testa=False: (f'<div style="display: grid; grid-template-columns: 2.2fr 1fr 1fr; gap: 12px; padding: 7px 0; border-bottom: 1px solid {l}; font-size: {11 if testa else 13}px; color: {g if testa else n}; {"font-weight: 600" if testa else ""}">'
                                           f'<span style="{"" if testa else "font-weight: 600"}">{a}</span><span style="{MONO if not testa else FONT}">{b}</span><span style="{MONO if not testa else FONT}">{c}</span></div>')
    riga_d = lambda k, a, b, c: (f'<div style="display: grid; grid-template-columns: 24px 2fr 1.2fr 1fr; gap: 12px; padding: 7px 0; border-bottom: 1px solid {l}; font-size: 13px; color: {n}">'
                                 f'<span style="{MONO}; color: {g}">{k}</span><span style="font-weight: 600">{a}</span><span>{b}</span><span style="{MONO}">{c}</span></div>')
    return (f'<div style="width: 596px; height: 842px; box-sizing: border-box; background: #FFFFFF; color: {n}; {FONT}; padding: 44px 48px 36px; display: flex; flex-direction: column">'
            f'<div style="display: flex; align-items: center; gap: 14px">{marchio_q(44, n, "#F0BB3A")}<div style="flex: 1"><div style="font-size: 22px; font-weight: 600; line-height: 1.2">Fascicolo per il medico</div>'
            f'<div style="font-size: 12px; color: {g}">Creato il 30/12/2026 - profilo: femminile, 52 anni</div></div></div>'
            f'<div style="font-size: 12px; color: {g}; margin-top: 14px; padding: 8px 10px; border: 1px solid {l}; border-radius: 4px">Documento informativo preparato da chi usa faro. Non è un referto medico.</div>'
            f'<div style="font-size: 14px; font-weight: 600; margin-top: 24px">Controlli segnati</div>'
            + riga_t('Controllo', 'Ultima volta', 'Ritmo', True)
            + riga_t('Mammografia', '14/03/2025', 'ogni 2 anni') + riga_t('Esami del sangue: colesterolo, glicemia', '22/09/2025', 'ogni 1-3 anni')
            + riga_t('Denti e gengive', '18/06/2026', 'ogni 6-12 mesi') + riga_t('Pressione', '09/02/2026', 'ogni anno') + riga_t('Sangue occulto', '07/10/2024', 'ogni 2 anni')
            + f'<div style="font-size: 14px; font-weight: 600; margin-top: 26px">Documenti allegati</div>'
            + riga_d('1', 'Controllo denti', 'Referto - Denti', '18/06/2026') + riga_d('2', 'Esami del sangue', 'Referto - Sangue', '22/09/2025') + riga_d('3', 'Mammografia', 'Referto - Seno', '14/03/2025')
            + f'<div style="font-size: 12px; color: {g}; margin-top: 10px">I tre documenti seguono nelle pagine successive, uno per pagina.</div>'
            f'<div style="flex: 1"></div><div style="display: flex; align-items: baseline; gap: 10px; font-size: 11px; color: {g}; border-top: 1px solid {l}; padding-top: 10px"><span>faro</span><span style="{NOME}; font-weight: 700; color: {n}"><b>nautargo</b></span><span style="flex: 1"></span><span style="{MONO}">1 di 4</span></div></div>')
