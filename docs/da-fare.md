# faro - da fare

Situazione della 1.0.0 al 30/12/2026. Nessuna di queste voci è stata corretta: vanno discusse e approvate.

## A. Correzioni, in ordine di gravità

1. **Archivio pieno** (alta, provato): se il salvataggio non riesce, l'app conferma comunque ("Segnato", "Documento al sicuro") e il dato va perso alla chiusura. È probabile con molte foto, perché la memoria del browser è di pochi MB.
2. **Dati illeggibili** (alta, provato): l'app riparte dall'avvio come se fosse nuova e, completandolo, sovrascrive i dati precedenti.
3. **Epatite C, scheda S01** (alta): dice "prorogato fino al 31 dicembre 2026". Verificare se c'è una nuova proroga e aggiornare.
4. **Ripristino da backup** (media, dal codice): sostituisce i dati attuali senza chiedere conferma.
5. **Backup in chiaro** (media): chi apre il file vede anche i referti. La specifica lo prevedeva cifrato.
6. **Controlli su iPhone e memoria** (media): Safari può svuotare la memoria del browser dopo lunga inattività.
7. **Rotta, titolo fuori posto** (bassa): "Davanti a te" compare sotto le tappe future.
8. **Avviso di backup** (bassa): chiuso con la x, non torna fino al backup successivo.
9. **Caratteri da Google Fonts** (bassa): servono la rete e un contatto con un servizio esterno.
10. **Pulsante del caffè** (bassa): non ha un collegamento.
11. **Riquadro "I tuoi dati"** (bassa): la classe `.privacy` non ha stile.
12. **Fonti** (periodica): ferme all'11/07/2026; il piano vaccinale citato è il 2023-2025.

## B. Deciso e non ancora fatto

13. **Allegati PDF** oltre alle immagini.
14. **Promemoria veri** e promemoria di caricare il referto dopo una visita: servono le notifiche dell'app nativa.
15. **Widget** per aggiungere subito un documento: serve l'app nativa.

## C. Confronto con le Regole di fabbrica 0.5

Valutazione dal codice.

| Regola | Stato | Cosa manca |
|---|---|---|
| R1 Splash | parziale | si salta con un tocco, ma torna a ogni ricarica e non ha le tre scelte nelle Impostazioni |
| R2 Versione a vista | no | nello splash non c'è; nelle Impostazioni si legge "V1 CONCEPT" |
| R3 Ingranaggio | sì | - |
| R4 Icona "i" | no | le spiegazioni sono didascalie fisse |
| R5 Guida | no | - |
| R6 Chiaro e scuro | no | solo tema chiaro, contrasti non misurati |
| R7 nautargo | parziale | la firma è "BY NAUTARGO", maiuscola |
| R8 Schermate basse | parziale | Consigli è una pagina lunga, con gruppi non richiudibili |
| R9 Avviso di versione nuova | no | manca anche il funzionamento senza rete |
| R10 Esito del salvataggio | no | vedi punti 1 e 2 |
| R11 Versione unica | no | il numero in `package.json` non arriva all'app |

## D. Da decidere

16. **Strada tecnica**: (a) correggere la 1.0.0 in React, più rapido; (b) ripartire dal guscio di fabbrica portandoci database e schermate, più lavoro ma R1-R11 già pronte.
17. **Sincronizzazione**: (a) dati solo sul dispositivo; (b) cloud personale, facoltativo e cifrato.
18. **Logo**: (a) confermare il faro dall'alto; (b) varianti.
19. **Note mediche**: appunto del 22/12/2026, da definire.
