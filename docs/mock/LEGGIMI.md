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

## Identità scelta: quadro

Il 30/12/2026 è stata scelta la proposta 5. Le pagine da A a G della tela ne ridisegnano il marchio e completano le schermate. Le decisioni sono in `docs/riepilogo-scelte.md`, sezione 15.

1. **Marchio**: quattro lettere in celle quadrate uguali, allineate sui quattro lati; la "O" piena è l'elemento più evidente. Due famiglie a confronto, ognuna in due spessori: B con la A ad arco, e "dal cerchio" con f, a, r minuscole.
2. **Icone**: un segno a tratto e una tinta tenue per ogni area, gli stessi per i consigli e per le cartelle dei documenti.
3. **Schermate**: avvio e profilo, casa (vista Quadro e vista Rotta), consigli, documenti a cartelle, impostazioni, Dropbox, promemoria, guida, avvisi, dati illeggibili, primo avvio, situazioni, cosa non serve, copia di sicurezza, fonti, pagina del fascicolo.
4. **Dropbox**: file in chiaro, con le stesse cartelle della sezione Documenti.
5. **Per cambiare variante o spessore del marchio**: le due costanti `VAR` e `PESO` in cima alla parte "marchio" di `gen/q_base.py`.
6. **Marchio scelto**: A7, `cerchio-scelto`. Nasce da A5: la stanghetta della "f" si ferma al centro del cerchio e la "r" ha l'asta dritta su tutto il lato sinistro.
7. **Alternative conservate**: B1 (`arco`) e le revisioni di A1, da A3 ad A6, nella tavola "Marchio - revisione di A1" della pagina A. Le varianti si chiamano `cerchio-aperto`, `cerchio-spalla`, `cerchio-angolo` e `cerchio-croce`.

## Cosa c'è qui

| File | Contenuto |
|---|---|
| `gen/base.py` | palette dei due temi, verifica dei contrasti, marchi, icone |
| `gen/schermi.py` | telefono, avvio, scheda del consiglio, documenti, impostazioni con Dropbox |
| `gen/case.py` | le sei schermate di casa |
| `gen/tavole.py` | tavola d'identità e tavola di confronto |
| `gen/q_base.py` | quadro: marchio a quattro lettere, icone delle aree, telefono, dati di esempio |
| `gen/q_schermi.py` | quadro: schermate principali |
| `gen/q_altre.py` | quadro: schermate di completamento |
| `gen/q_tavole.py` | quadro: tavole di marchio, identità e icone |
| `gen/gen.py` | scrive le tavole e un'anteprima locale |
| `gen/foto.cjs` | fotografa l'anteprima e segnala testi fuori tavola |
| `gen/foto-strisce.cjs` | fotografa una pagina a strisce di più tavole |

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
