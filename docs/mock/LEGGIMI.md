# Mock di identità per la versione 2

Sei proposte di identità per faro, con le stesse schermate e gli stessi dati di esempio. Servono a scegliere marchio, colori, parole e schermata di casa prima di scrivere l'app.

## Le sei proposte

| N. | Nome di lavoro | Marchio | Schermata di casa |
|---|---|---|---|
| 1 | lanterna | il faro visto dall'alto | Rotta: linea del tempo |
| 2 | lampi | il ritmo dei lampi, che scrive la "f" | Elenco: consiglio, ritmo, prossima data |
| 3 | prisma | lanterna a facce, come il veliero di **nautargo** | Oggi: una frase che risponde |
| 4 | rotta | una rotta a tappe fino all'approdo | Rotta: la mappa delle età |
| 5 | quadro | fa sopra, ro sotto, la "o" accesa | Quadro: quattro riquadri |
| 6 | giro | un anello e un punto che gira | Anno: quadrante dei mesi |

## Cosa c'è qui

| File | Contenuto |
|---|---|
| `gen/base.py` | palette dei due temi, verifica dei contrasti, marchi, icone |
| `gen/schermi.py` | telefono, avvio, scheda del consiglio, documenti, impostazioni con Dropbox |
| `gen/case.py` | le sei schermate di casa |
| `gen/tavole.py` | tavola d'identità e tavola di confronto |
| `gen/gen.py` | scrive le tavole e un'anteprima locale |
| `gen/foto.cjs` | fotografa l'anteprima e segnala testi fuori tavola |

## Comandi

```
FABBRICA_FONT=/percorso/fabbrica/font python3 docs/mock/gen/gen.py
node docs/mock/gen/foto.cjs v1
```

Il primo crea `docs/mock/canvas/` e `docs/mock/anteprima/`; il secondo, che richiede Playwright, crea `docs/mock/foto/`. Le tre cartelle non entrano nella repo.

## Regole seguite

1. Linee guida di fabbrica 0.5: barra con nome e ingranaggio, versione e **nautargo** nell'avvio, icone "i", tema chiaro e scuro, caratteri di famiglia.
2. Contrasti misurati sui tre piani di ogni tema: almeno 4,50 per i testi e 3,00 per i contorni. `gen.py` stampa le coppie sotto soglia.
3. Periodicità, età e fonti vengono da `docs/faro_prevenzione_db.json`. Profilo, date e documenti sono dati di esempio.
4. Stati a parole, con una forma accanto: mai solo colore, niente semafori.
