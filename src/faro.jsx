import { useState, useEffect, useMemo, useRef } from "react";

/* ============================================================
   faro · v1 · by nautargo
   App di prevenzione: consigli per età e sesso, vault documenti,
   fascicolo PDF. Local-first: tutto vive su questo dispositivo.
   ============================================================ */

/* ----------------------- design tokens ---------------------- */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@600&family=Space+Grotesk:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap');
:root{
  --carta:#F7F0E1; --sup:#FDF9EF; --ink:#24333B; --ink2:#5C6B72;
  --luce:#DFA23B; --luce-soft:#F6E3BD; --mare:#4A737C; --mare-soft:#DEE9E6;
  --terra:#BE6B4C; --terra-soft:#F3DFD2; --linea:#E4D9C3;
  --ui:'Space Grotesk',sans-serif; --mono:'IBM Plex Mono',monospace; --marca:'Poppins',sans-serif;
}
*{margin:0;padding:0;box-sizing:border-box;-webkit-tap-highlight-color:transparent}
html,body,#root{height:100%}
body{background:#1D2A30;font-family:var(--ui)}
.stage{min-height:100vh;display:flex;justify-content:center;background:#1D2A30;
  background-image:radial-gradient(ellipse 90% 50% at 50% -10%, #2A3B43, #1D2A30 60%)}
.app{width:100%;max-width:480px;min-height:100vh;background:var(--carta);color:var(--ink);
  position:relative;display:flex;flex-direction:column;overflow:hidden;
  box-shadow:0 0 90px rgba(0,0,0,.5)}
.body{flex:1;overflow-y:auto;padding:20px 20px 120px;scrollbar-width:none}
.body::-webkit-scrollbar{display:none}
.fade{animation:fade .28s ease}
@keyframes fade{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){
  .fade{animation:none}.beamspin,.pulse::after,.drawring{animation:none !important}
}

/* tipografia scalabile */
.app{font-size:15px}
.app[data-scale="2"]{font-size:16.5px}
.app[data-scale="3"]{font-size:18.5px}

h1.big{font-size:1.5em;font-weight:600;line-height:1.25}
.sub{color:var(--ink2);font-size:.92em;line-height:1.55}
.mono{font-family:var(--mono)}
.meta{font-family:var(--mono);font-size:.68em;letter-spacing:.14em;color:var(--ink2);text-transform:uppercase}
.sectlabel{font-family:var(--mono);font-size:.66em;letter-spacing:.2em;color:var(--ink2);
  text-transform:uppercase;margin:24px 0 10px}

.card{background:var(--sup);border:1px solid var(--linea);border-radius:18px;padding:16px;margin-bottom:12px}
.pill{display:inline-block;font-size:.7em;font-weight:500;padding:4px 10px;border-radius:999px;white-space:nowrap}
.pill.ok{background:var(--mare-soft);color:var(--mare)}
.pill.presto{background:var(--luce-soft);color:#96690F}
.pill.tardi{background:var(--terra-soft);color:var(--terra)}
.pill.mai{background:transparent;border:1px dashed var(--linea);color:var(--ink2)}
.pill.info{background:#EDE7D6;color:var(--ink2)}

.btn{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;border:none;
  border-radius:14px;padding:14px;font-family:var(--ui);font-size:.98em;font-weight:600;cursor:pointer}
.btn.primary{background:var(--luce);color:#3A2A08}
.btn.secondary{background:transparent;border:1.5px solid var(--ink);color:var(--ink)}
.btn.ghost{background:var(--sup);border:1px solid var(--linea);color:var(--ink)}
.btn:disabled{opacity:.45;cursor:default}
.btncap{font-size:.75em;color:var(--ink2);text-align:center;margin:8px 0 4px;line-height:1.5}

.iconbtn{width:38px;height:38px;border-radius:12px;border:1px solid var(--linea);background:var(--sup);
  display:flex;align-items:center;justify-content:center;cursor:pointer;color:var(--ink2);flex-shrink:0}
.iconbtn svg{width:18px;height:18px}
.apphead{display:flex;align-items:center;justify-content:space-between}
.wordmark{font-family:var(--marca);font-weight:600;font-size:1.15em}
.headicons{display:flex;gap:8px}
.backrow{display:flex;align-items:center;gap:8px;margin-bottom:16px;cursor:pointer;color:var(--ink2);font-size:.9em}

details.dd{border-top:1px solid var(--linea)}
details.dd summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;
  padding:13px 0;font-weight:500;font-size:.95em;gap:10px}
details.dd summary::-webkit-details-marker{display:none}
details.dd summary::after{content:"+";font-family:var(--mono);color:var(--ink2)}
details.dd[open] summary::after{content:"–"}
details.dd .dbody{padding:0 0 14px;font-size:.9em;line-height:1.6;color:var(--ink2)}

.kv{display:flex;justify-content:space-between;gap:12px;padding:8px 0;border-bottom:1px solid var(--linea);font-size:.9em}
.kv:last-child{border-bottom:none}
.kv .k{color:var(--ink2);flex-shrink:0}
.kv .v{font-family:var(--mono);font-size:.92em;text-align:right}

.fonte{display:flex;gap:9px;background:var(--sup);border:1px dashed var(--linea);border-radius:12px;
  padding:11px 13px;font-size:.8em;color:var(--ink2);line-height:1.5;margin:14px 0;align-items:flex-start}
.fonte a{color:var(--mare);font-weight:500;text-decoration:none;word-break:break-word}

textarea.note,input.txt,select.sel{width:100%;border:1px solid var(--linea);border-radius:12px;background:var(--sup);
  font-family:var(--ui);font-size:.92em;color:var(--ink);padding:12px}
textarea.note{resize:none;height:64px}
textarea.note::placeholder,input.txt::placeholder{color:#A9A28F}
input[type=date].txt{font-family:var(--mono)}

/* nav */
.nav{position:absolute;left:0;right:0;bottom:0;padding:10px 0 16px;display:flex;justify-content:center;
  background:linear-gradient(to top,var(--carta) 55%,rgba(247,240,225,0));pointer-events:none;z-index:5}
.nav .bar{background:var(--sup);border:1px solid var(--linea);border-radius:20px;display:flex;gap:2px;padding:6px;pointer-events:auto}
.nav button{display:flex;flex-direction:column;align-items:center;gap:3px;border:none;background:transparent;
  cursor:pointer;border-radius:14px;padding:8px 15px;color:var(--ink2);font-family:var(--ui);font-size:10px;font-weight:500}
.nav button svg{width:20px;height:20px}
.nav button.on{background:var(--carta);color:var(--ink)}
.fab{position:absolute;right:16px;bottom:92px;width:56px;height:56px;border-radius:19px;border:none;z-index:6;
  background:var(--luce);color:#3A2A08;font-size:26px;cursor:pointer;display:flex;align-items:center;justify-content:center;
  box-shadow:0 8px 22px rgba(223,162,59,.4);font-family:var(--mono)}

/* rotta */
.nextcard{position:relative;overflow:hidden}
.nextcard::before{content:"";position:absolute;top:-40px;right:-50px;width:170px;height:170px;
  background:radial-gradient(circle,rgba(223,162,59,.22),rgba(223,162,59,0) 65%)}
.rotta{position:relative;padding-left:26px;margin-top:6px}
.rotta::before{content:"";position:absolute;left:7px;top:6px;bottom:6px;border-left:2px dashed var(--linea)}
.wp{position:relative;padding:0 0 20px;cursor:pointer}
.wp::before{content:"";position:absolute;left:-24px;top:5px;width:10px;height:10px;border-radius:50%;
  background:var(--carta);border:2px solid var(--ink2)}
.wp.done::before{background:var(--mare);border-color:var(--mare)}
.wp .wname{font-weight:500;font-size:.97em;margin:3px 0 5px}
.oggi{position:relative;padding:2px 0 22px}
.oggi .dot{position:absolute;left:-29px;top:1px;width:20px;height:20px;border-radius:50%;
  background:var(--luce);box-shadow:0 0 0 5px var(--luce-soft)}
.pulse::after{content:"";position:absolute;inset:-5px;border-radius:50%;animation:pulse 2.6s ease-out infinite}
@keyframes pulse{from{box-shadow:0 0 0 0 rgba(223,162,59,.45)}to{box-shadow:0 0 0 14px rgba(223,162,59,0)}}
.oggi .meta{color:var(--ink);font-weight:500}

/* liste consigli / documenti */
.row{display:flex;gap:12px;align-items:center;padding:13px 0;border-bottom:1px solid var(--linea);cursor:pointer}
.row:last-child{border-bottom:none}
.row .grow{flex:1;min-width:0}
.row .rname{font-weight:500;font-size:.95em}
.row .rmeta{font-family:var(--mono);font-size:.68em;letter-spacing:.06em;color:var(--ink2);margin-top:4px}
.dicon{width:40px;height:40px;border-radius:13px;background:var(--sup);border:1px solid var(--linea);
  display:flex;align-items:center;justify-content:center;color:var(--mare);flex-shrink:0;overflow:hidden}
.dicon img{width:100%;height:100%;object-fit:cover}
.dicon svg{width:17px;height:17px}
.tags{display:flex;gap:5px;margin-top:6px;flex-wrap:wrap}
.tag{font-size:.66em;border:1px solid var(--linea);border-radius:999px;padding:2px 8px;color:var(--ink2)}

/* segmentati / chip */
.seg{display:flex;background:var(--sup);border:1px solid var(--linea);border-radius:14px;padding:4px;gap:4px}
.seg button{flex:1;border:none;background:transparent;border-radius:10px;padding:11px 4px;
  font-family:var(--ui);font-size:.86em;font-weight:500;color:var(--ink2);cursor:pointer}
.seg button.on{background:var(--carta);color:var(--ink);box-shadow:inset 0 0 0 1px var(--linea)}
.chips{display:flex;flex-wrap:wrap;gap:8px}
.chips button{border:1px solid var(--linea);background:var(--sup);border-radius:999px;padding:9px 14px;
  font-family:var(--ui);font-size:.85em;color:var(--ink2);cursor:pointer}
.chips button.on{border-color:var(--mare);color:var(--mare);background:var(--mare-soft)}
.steps{display:flex;gap:6px;margin-bottom:24px}
.steps span{width:26px;height:4px;border-radius:99px;background:var(--linea)}
.steps span.on{background:var(--luce)}
.numbox{display:flex;align-items:center;justify-content:space-between;background:var(--sup);
  border:1px solid var(--linea);border-radius:14px;padding:8px 10px}
.numbox .val{font-family:var(--mono);font-size:1.4em}
.numbox button{width:42px;height:42px;border-radius:11px;border:1px solid var(--linea);background:var(--carta);
  font-size:1.1em;cursor:pointer;color:var(--ink);font-family:var(--mono)}
.field{margin-bottom:20px}
.field label{display:block;font-weight:500;margin-bottom:9px;font-size:.96em}
.field .hint{font-size:.78em;color:var(--ink2);margin-top:7px;line-height:1.5}

/* splash */
.splash{position:absolute;inset:0;background:var(--carta);z-index:50;display:flex;flex-direction:column;
  align-items:center;justify-content:center;cursor:pointer;transition:opacity .5s ease}
.splash.out{opacity:0;pointer-events:none}
.beamspin{transform-origin:60px 60px;animation:spin 2.6s cubic-bezier(.2,.7,.25,1) forwards}
@keyframes spin{from{transform:rotate(-620deg);opacity:.35}70%{opacity:1}to{transform:rotate(0deg)}}
.drawring{stroke-dasharray:170;stroke-dashoffset:170;animation:draw 1.4s ease .9s forwards}
@keyframes draw{to{stroke-dashoffset:0}}
.rise{opacity:0;animation:rise .8s ease 1.7s forwards}
@keyframes rise{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.splashname{font-family:var(--marca);font-weight:600;font-size:2.4em;margin-top:16px}
.splashsub{color:var(--ink2);font-size:.95em;margin-top:4px}
.byline{position:absolute;bottom:36px;font-family:var(--mono);font-size:.7em;letter-spacing:.2em;color:var(--ink2)}

/* banner gentile */
.banner{background:var(--luce-soft);border:1px solid #EAD3A0;border-radius:16px;padding:13px 15px;
  font-size:.85em;line-height:1.5;color:#6E4E10;margin-bottom:14px;display:flex;gap:10px;align-items:flex-start}
.banner b{font-weight:600}
.banner .x{margin-left:auto;cursor:pointer;font-family:var(--mono);color:#96690F}

/* modali */
.sheetback{position:absolute;inset:0;background:rgba(36,51,59,.35);z-index:20;display:flex;align-items:flex-end}
.sheet{background:var(--carta);width:100%;max-height:88%;overflow-y:auto;border-radius:26px 26px 0 0;
  padding:22px 20px 30px;animation:up .28s ease}
@keyframes up{from{transform:translateY(40px);opacity:0}to{transform:none;opacity:1}}
.grab{width:44px;height:4px;border-radius:99px;background:var(--linea);margin:0 auto 18px}
.toast{position:absolute;left:50%;transform:translateX(-50%);bottom:104px;background:var(--ink);color:var(--carta);
  font-size:.85em;padding:11px 18px;border-radius:999px;z-index:30;animation:fade .25s ease;max-width:85%;text-align:center}

/* fascicolo / stampa */
.printwrap{display:none}
@media print{
  body{background:#fff}
  .stage .app{display:none}
  .printwrap{display:block;font-family:Georgia,serif;color:#222;padding:10mm}
  .printwrap h1{font-family:var(--ui);font-size:20pt;margin-bottom:2mm}
  .printwrap .pmeta{font-family:var(--mono);font-size:8pt;color:#666;margin-bottom:8mm}
  .printwrap table{width:100%;border-collapse:collapse;margin-bottom:8mm}
  .printwrap th,.printwrap td{border:1px solid #bbb;padding:2mm 3mm;font-size:9.5pt;text-align:left;font-family:var(--ui)}
  .printwrap .pdoc{page-break-before:always;padding-top:6mm}
  .printwrap .pdoc h2{font-family:var(--ui);font-size:13pt;margin-bottom:1mm}
  .printwrap .pdoc .pm{font-family:var(--mono);font-size:8pt;color:#666;margin-bottom:4mm}
  .printwrap .pdoc img{max-width:100%;max-height:220mm;border:1px solid #ccc}
}
.checkbox{width:22px;height:22px;border-radius:7px;border:1.5px solid var(--linea);background:var(--sup);
  display:flex;align-items:center;justify-content:center;color:#fff;flex-shrink:0;font-size:13px}
.checkbox.on{background:var(--mare);border-color:var(--mare)}
`;

/* --------------------------- icone --------------------------- */
const I = {
  route: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h6a4 4 0 0 0 0-8H9a4 4 0 0 1 0-8h7" strokeDasharray="3 3"/></svg>,
  list: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="15" y2="12"/><line x1="4" y1="17" x2="11" y2="17"/></svg>,
  folder: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><path d="M4 6a2 2 0 0 1 2-2h4l2 2h6a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/></svg>,
  gear: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 0 0-.1-1.2l2-1.6-2-3.4-2.4 1a7 7 0 0 0-2-1.2L14 3h-4l-.5 2.6a7 7 0 0 0-2 1.2l-2.4-1-2 3.4 2 1.6A7 7 0 0 0 5 12c0 .4 0 .8.1 1.2l-2 1.6 2 3.4 2.4-1a7 7 0 0 0 2 1.2L10 21h4l.5-2.6a7 7 0 0 0 2-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2z"/></svg>,
  back: <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M15 18l-6-6 6-6"/></svg>,
  doc: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="5" y="3" width="14" height="18" rx="2"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="9" y1="12" x2="15" y2="12"/></svg>,
  vax: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 3v13"/><path d="M8 12l4 4 4-4"/><path d="M5 21h14"/></svg>,
  clock: <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v4l2.5 2.5"/></svg>,
};

/* logo astratto: il faro visto dall'alto — anello + fascio + fuoco */
function Beacon({ size = 120, animate = false }) {
  const gapA = -55, gapB = 5; // apertura del fascio (gradi)
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} aria-label="faro">
      <circle cx="60" cy="60" r="34" fill="none" stroke="var(--ink)" strokeWidth="7"
        strokeLinecap="round" strokeDasharray="178 36" strokeDashoffset="-24"
        transform="rotate(-25 60 60)" className={animate ? "drawring" : ""} />
      <g className={animate ? "beamspin" : ""}>
        <path d="M60 60 L107.5 26.7 A58 58 0 0 1 117.8 54.9 Z" fill="var(--luce)" opacity="0.85" />
      </g>
      <circle cx="60" cy="60" r="9" fill="var(--luce)" />
      <circle cx="60" cy="60" r="3.4" fill="var(--ink)" />
    </svg>
  );
}

/* ------------------- database prevenzione v1.2 ------------------- */
/* per: null = una tantum / su indicazione · numero = mesi · [[etàMin,mesi],…] */
const URL_VAX = "https://www.salute.gov.it/new/it/tema/vaccinazioni/calendario-vaccinale/";
const URL_SCR = "https://www.epicentro.iss.it/screening/";
const URL_AMD = "https://aemmedi.it/contenuti/esami-di-controllo-chi-quando-e-quali-fare/";
const URL_TUM = "https://www.salute.gov.it/new/it/tema/tumori-e-screening/";
const URL_UE  = "https://www.consilium.europa.eu/it/press/press-releases/2022/12/09/council-updates-its-recommendation-to-screen-for-cancer/";
const URL_UEP = "https://www.salute.gov.it/new/it/tema/tumori-e-screening/nuovo-approccio-ue-ai-tumori-tumore-polmonare-e-prostata/";
const URL_AIDS= "https://www.uniticontrolaids.it/";
const URL_AIRC= "https://www.airc.it/cancro/prevenzione-tumore";

const DB = [
/* ---- Asse A · ritmi continuativi ---- */
{ id:"A01", asse:"A", nome:"Richiamo dTpa (tetano-difterite-pertosse)", sesso:"T", eta:[18,null], per:120, perTxt:"ogni 10 anni",
  off:"I", evi:"forte", breve:"Richiamo che mantiene la protezione contro tetano, difterite e pertosse.",
  det:{sp:"MMG o centro vaccinale (ASL)", se:"Rinnovare un'immunità che l'organismo non mantiene a vita.", sv:"Iniezione intramuscolare, in ambulatorio.", du:"Pochi minuti.", pr:"Tetano, difterite, pertosse.", pp:"Nessuna; porta il libretto vaccinale.", fo:"Consigliato a ogni gravidanza (27ª-36ª settimana). Un richiamo saltato non fa ricominciare il ciclo."},
  fonte:"PNPV 2023-2025 · Calendario vaccinale (Ministero della Salute)", url:URL_VAX },
{ id:"A02", asse:"A", nome:"Vaccino antinfluenzale", sesso:"T", eta:[60,null], per:12, perTxt:"ogni anno (ott-dic)",
  off:"I", evi:"forte", breve:"Vaccino stagionale che riduce rischio e gravità dell'influenza.",
  det:{sp:"MMG, farmacia (dove previsto), centro vaccinale.", se:"Proteggere dalle complicanze, soprattutto in anziani e fragili.", sv:"Iniezione; ogni anno perché il virus cambia.", du:"Pochi minuti.", pr:"Influenza e complicanze (polmonite, scompensi).", pp:"Nessuna; periodo tipico ottobre-dicembre.", fo:"Gratuito dai 60 anni e per categorie a rischio."},
  notaR:"Alcune Regioni estendono l'offerta gratuita sotto i 60.",
  fonte:"PNPV 2023-2025 · Circolare influenza (Ministero della Salute)", url:URL_VAX },
{ id:"A03", asse:"A", nome:"Pressione arteriosa", sesso:"T", eta:[18,null], per:[[18,60],[40,12]], perTxt:"ogni 5 anni · ogni anno dai 40",
  off:"III", evi:"moderata", breve:"Misura la forza del sangue sulle arterie; individua l'ipertensione, spesso silenziosa.",
  det:{sp:"MMG; anche in farmacia o a casa con misuratore.", se:"Individuare l'ipertensione, principale fattore di rischio per infarto e ictus.", sv:"Rilevazione con bracciale, da seduti e a riposo.", du:"Pochi minuti.", pr:"Danni cardiovascolari, renali, cerebrali.", pp:"Evita caffè, fumo e sforzi nei minuti precedenti.", fo:"Normalità indicativa sotto 140/90 mmHg; più controlli con valori alti o in terapia."},
  fonte:"Linee guida ESC/ESH 2024 · intervallo operativo AMD", url:URL_AMD },
{ id:"A04", asse:"A", nome:"Profilo lipidico (colesterolo)", sesso:"T", eta:[18,null], per:[[18,60],[40,24]], perTxt:"ogni 5 anni · 1-2 anni dai 40/50",
  off:"III", evi:"moderata", breve:"Esame del sangue che misura colesterolo e trigliceridi.",
  det:{sp:"MMG prescrive; prelievo in laboratorio.", se:"Valutare il rischio cardiovascolare legato ai grassi nel sangue.", sv:"Prelievo di sangue venoso.", du:"Pochi minuti.", pr:"Placche arteriose, infarto, ictus.", pp:"In genere digiuno di alcune ore.", fo:"Si guarda soprattutto l'LDL; se alterato, intervallo a 1-2 anni."},
  fonte:"Associazione Medici Diabetologi (AMD) · SID", url:URL_AMD },
{ id:"A05", asse:"A", nome:"Glicemia a digiuno", sesso:"T", eta:[18,null], per:36, perTxt:"ogni 3 anni · più spesso dai 40",
  off:"III", evi:"moderata", breve:"Esame del sangue che misura lo zucchero; individua diabete e pre-diabete.",
  det:{sp:"MMG prescrive; prelievo in laboratorio.", se:"Individuare precocemente alterazioni della glicemia.", sv:"Prelievo di sangue, di norma a digiuno.", du:"Pochi minuti.", pr:"Complicanze del diabete non diagnosticato.", pp:"Digiuno di almeno 8 ore.", fo:"Attenzione con familiarità, sovrappeso, sedentarietà."},
  fonte:"Associazione Medici Diabetologi (AMD) · SID", url:URL_AMD },
{ id:"A06", asse:"A", nome:"Controllo cute e nei (visita)", sesso:"T", eta:[18,null], per:[[18,24],[40,12]], perTxt:"ogni 1-2 anni · annuale dai 40",
  off:"III", evi:"limitata", breve:"Controllo della pelle e dei nei per intercettare precocemente i tumori cutanei.",
  det:{sp:"Dermatologo; autoesame a casa (vedi la scheda dedicata).", se:"Riconoscere in anticipo melanoma e altri tumori della pelle.", sv:"Osservazione di tutta la pelle, spesso con dermatoscopio; in casi selezionati mappatura dei nei.", du:"Circa 15-30 minuti.", pr:"Diagnosi tardiva di melanoma.", pp:"Senza smalto e trucco; segnala i nei cambiati.", fo:"Pelle chiara, molti nei o familiarità: controlli più ravvicinati su indicazione."},
  fonte:"AIRC · sezione prevenzione", url:URL_AIRC },
{ id:"A07", asse:"A", nome:"Controllo oculistico", sesso:"T", eta:[18,null], per:[[18,36],[40,24],[60,12]], perTxt:"2-3 anni · 2 dai 40 · 1 dai 60",
  off:"III", evi:"limitata", breve:"Visita che valuta vista e salute degli occhi.",
  det:{sp:"Oculista (oftalmologo).", se:"Correggere i difetti visivi e individuare glaucoma, cataratta, maculopatia.", sv:"Acuità visiva, pressione oculare, fondo oculare (a volte con gocce dilatanti).", du:"Circa 20-40 minuti.", pr:"Perdita della vista da patologie silenziose (glaucoma).", pp:"Con gocce dilatanti non guidare subito dopo; porta gli occhiali.", fo:"Attenzione dai 40 e con familiarità per glaucoma o diabete."},
  fonte:"Orientamento clinico (intervalli non normati da programma nazionale)", url:null },
{ id:"A08", asse:"A", nome:"Salute orale", sesso:"T", eta:[18,null], per:12, perTxt:"ogni 6-12 mesi",
  off:"III", evi:"limitata", breve:"Controllo dei denti e delle gengive con igiene professionale.",
  det:{sp:"Odontoiatra e igienista dentale.", se:"Prevenire carie e parodontite, intercettare lesioni del cavo orale.", sv:"Visita ed eventuale igiene (ablazione del tartaro).", du:"Circa 30-45 minuti.", pr:"Carie, parodontite, perdita dei denti.", pp:"Nessuna.", fo:"Infiammazioni gengivali trascurate aumentano il rischio di complicanze."},
  fonte:"Orientamento clinico (non normato da programma nazionale)", url:null },
{ id:"A09", asse:"A", nome:"Vaccino COVID-19 (stagionale)", sesso:"T", eta:[60,null], per:12, perTxt:"ogni stagione",
  off:"I", evi:"forte", breve:"Richiamo stagionale che protegge dalle forme gravi di COVID-19.",
  det:{sp:"MMG, farmacia (dove previsto), centro vaccinale.", se:"Ridurre ricoveri e forme gravi in anziani e fragili.", sv:"Iniezione con formulazione aggiornata; co-somministrabile con l'antinfluenzale.", du:"Pochi minuti.", pr:"COVID-19 grave e complicanze.", pp:"Nessuna.", fo:"Fasce e dosi aggiornate ogni anno per circolare."},
  fonte:"Ministero della Salute · circolari COVID-19 · ISS/EpiCentro", url:URL_VAX },
{ id:"A10", asse:"A", nome:"MPR e varicella (se non immune)", sesso:"T", eta:[18,null], per:null, perTxt:"2 dosi, una volta",
  off:"II", evi:"forte", breve:"Recupero vaccinale per gli adulti non immuni a morbillo, parotite, rosolia e varicella.",
  det:{sp:"MMG / centro vaccinale.", se:"Proteggere gli adulti suscettibili e contribuire all'eliminazione di morbillo e rosolia.", sv:"Vaccino MPR (ed eventuale varicella), 2 dosi se mai vaccinati o immuni.", du:"Pochi minuti a dose.", pr:"Morbillo, parotite, rosolia, varicella e complicanze.", pp:"Verifica lo stato immunitario (anamnesi o titolo).", fo:"Importante per donne in età fertile non immuni (rosolia). Controindicato in gravidanza (vaccino vivo)."},
  fonte:"PNPV 2023-2025 · Calendario vaccinale (Ministero della Salute)", url:URL_VAX },
{ id:"A11", asse:"A", nome:"Test HIV", sesso:"T", eta:[18,null], per:null, perTxt:"almeno una volta nella vita",
  off:"II", evi:"forte", breve:"Esame del sangue che accerta l'infezione da HIV, spesso a lungo silente.",
  det:{sp:"SSN, servizi dedicati, consultori; disponibile anche anonimo e gratuito.", se:"Diagnosi precoce e avvio della terapia (che azzera la trasmissibilità).", sv:"Prelievo o test rapido; considera il periodo finestra (~40-90 giorni).", du:"Pochi minuti.", pr:"Progressione verso l'AIDS e trasmissione ad altri.", pp:"Nessuna; sempre consigliato in gravidanza e con altra IST o epatite.", fo:"Chi è a maggior rischio ripete a intervalli (es. 3-12 mesi)."},
  fonte:"Ministero della Salute · ISS · Uniti contro l'AIDS", url:URL_AIDS },

/* ---- Asse B · tappe per fascia ---- */
{ id:"B01", asse:"B", nome:"Screening cervice · Pap test", sesso:"F", eta:[25,29], per:36, perTxt:"ogni 3 anni",
  off:"I", evi:"forte", breve:"Test che cerca alterazioni delle cellule del collo dell'utero.",
  det:{sp:"Ginecologo/ostetrica (screening organizzato).", se:"Individuare lesioni pre-tumorali prima che diventino tumore.", sv:"Prelievo di cellule dal collo dell'utero durante una visita.", du:"Pochi minuti.", pr:"Tumore della cervice uterina.", pp:"Evita rapporti, lavande e ovuli nei giorni prima; non in mestruazione.", fo:"25-29 anni; dai 30 si passa all'HPV test."},
  fonte:"Ministero della Salute · EpiCentro-ISS", url:URL_SCR },
{ id:"B02", asse:"B", nome:"Screening cervice · HPV-DNA test", sesso:"F", eta:[30,64], per:60, perTxt:"ogni 5 anni",
  off:"I", evi:"forte", breve:"Test che cerca il papillomavirus (HPV) ad alto rischio.",
  det:{sp:"Screening organizzato (ginecologo/ostetrica).", se:"Individuare l'infezione da HPV con anticipo maggiore del Pap.", sv:"Prelievo di cellule dalla cervice, simile al Pap.", du:"Pochi minuti.", pr:"Tumore della cervice uterina.", pp:"Come per il Pap test.", fo:"Test primario ormai adottato in quasi tutte le Regioni."},
  fonte:"Ministero della Salute · EpiCentro-ISS", url:URL_SCR },
{ id:"B03", asse:"B", nome:"Screening mammella · mammografia", sesso:"F", eta:[50,69], per:24, perTxt:"ogni 2 anni",
  off:"I", evi:"forte", breve:"Radiografia del seno per individuare tumori molto piccoli.",
  det:{sp:"Radiologo e tecnico di radiologia nei centri screening.", se:"Diagnosi precoce del tumore della mammella.", sv:"Compressione del seno tra due piastre e radiografia bilaterale.", du:"Circa 10-15 minuti.", pr:"Diagnosi tardiva del tumore al seno.", pp:"Niente deodorante, talco o creme sul seno; porta gli esami precedenti.", fo:"Complementare alla consapevolezza del seno."},
  notaR:"Alcune Regioni estendono a 45-49 e 70-74 anni.",
  fonte:"Ministero della Salute · EpiCentro-ISS · ONS", url:URL_SCR },
{ id:"B04", asse:"B", nome:"Screening colon-retto · sangue occulto (FIT)", sesso:"T", eta:[50,69], per:24, perTxt:"ogni 2 anni",
  off:"I", evi:"forte", breve:"Test che cerca tracce di sangue nascoste nelle feci.",
  det:{sp:"Screening organizzato; colonscopia (gastroenterologo) se positivo.", se:"Individuare precocemente tumori e polipi del colon-retto.", sv:"Raccolta di un campione di feci a casa, consegnato al punto di raccolta.", du:"Pochi minuti (raccolta).", pr:"Tumore del colon-retto.", pp:"Nessuna dieta particolare per il FIT; segui le istruzioni del kit.", fo:"Se positivo, colonscopia."},
  notaR:"Alcune Regioni estendono a 70-74 anni.",
  fonte:"Ministero della Salute · EpiCentro-ISS · ONS", url:URL_SCR },
{ id:"B05", asse:"B", nome:"Vaccino Herpes Zoster", sesso:"T", eta:[65,null], per:null, perTxt:"una volta (2 dosi)",
  off:"I", evi:"forte", breve:"Protegge dal fuoco di Sant'Antonio e dalle sue complicanze.",
  det:{sp:"MMG / centro vaccinale.", se:"Prevenire l'herpes zoster e la nevralgia post-erpetica.", sv:"Vaccino ricombinante, 2 dosi.", du:"Pochi minuti a dose.", pr:"Herpes zoster e dolore cronico associato.", pp:"Nessuna.", fo:"Gratuito dai 65 e per i soggetti a rischio dai 18."},
  fonte:"PNPV 2023-2025 (Ministero della Salute)", url:URL_VAX },
{ id:"B06", asse:"B", nome:"Vaccino pneumococco", sesso:"T", eta:[65,null], per:null, perTxt:"una volta (ciclo)",
  off:"I", evi:"forte", breve:"Protegge da polmoniti e infezioni gravi da pneumococco.",
  det:{sp:"MMG / centro vaccinale.", se:"Ridurre polmonite, meningite e sepsi da pneumococco.", sv:"Iniezione, secondo la schedula prevista.", du:"Pochi minuti.", pr:"Infezioni pneumococciche gravi.", pp:"Nessuna.", fo:"Dai 65 e per soggetti a rischio."},
  fonte:"PNPV 2023-2025 (Ministero della Salute)", url:URL_VAX },
{ id:"B10", asse:"B", nome:"Vaccino HPV (recupero giovani adulti)", sesso:"T", eta:[18,26], per:null, perTxt:"ciclo di recupero (2-3 dosi)",
  off:"I", evi:"forte", breve:"Recupero della vaccinazione anti-HPV per i giovani adulti non vaccinati.",
  det:{sp:"MMG / centro vaccinale; per le donne, offerta attiva alla prima chiamata dello screening cervicale.", se:"Prevenire i tumori HPV-correlati (cervice, altri genitali, cavo orale) e i condilomi.", sv:"Iniezione, ciclo di 2-3 dosi in base all'età.", du:"Pochi minuti a dose.", pr:"Tumori e lesioni da papillomavirus.", pp:"Nessuna.", fo:"Gratuito in recupero alle donne fino a 25 (allo screening) e ai ragazzi fino a 18; oltre, valutazione individuale."},
  notaR:"Alcune Regioni ampliano coorti ed età dell'offerta gratuita.",
  fonte:"PNPV 2023-2025 · Calendario vaccinale (Ministero della Salute)", url:URL_VAX },
{ id:"B11", asse:"B", nome:"Vaccino VRS (virus respiratorio sinciziale)", sesso:"T", eta:[75,null], per:null, perTxt:"su indicazione",
  off:"II", evi:"moderata", breve:"Protegge gli anziani dalle forme gravi da virus respiratorio sinciziale.",
  det:{sp:"MMG / centro vaccinale.", se:"Ridurre bronchioliti e polmoniti gravi da VRS negli anziani e fragili.", sv:"Iniezione, in genere dose singola.", du:"Pochi minuti.", pr:"Infezioni respiratorie gravi da VRS.", pp:"Nessuna.", fo:"Offerta e fasce in via di definizione a livello nazionale e regionale."},
  notaR:"Offerta anziani/fragili variabile per Regione.",
  fonte:"Ministero della Salute · ISS/EpiCentro (in aggiornamento)", url:URL_VAX },

/* ---- Asse C · autoconsapevolezza (mai allarmi) ---- */
{ id:"C01", asse:"C", nome:"Consapevolezza e autopalpazione del seno", sesso:"F", eta:[18,null], per:1, perTxt:"ogni mese",
  off:"III", evi:"limitata", breve:"Conoscere il proprio seno per notare tempestivamente eventuali cambiamenti.",
  det:{sp:"Autoesame a casa; in caso di dubbio senologo o MMG.", se:"Familiarizzare con l'aspetto normale e cogliere cambiamenti da approfondire.", sv:"Osservazione allo specchio e palpazione a rotazione, in piedi e distese.", du:"Pochi minuti.", pr:"Non è uno screening: aiuta la diagnosi precoce.", pp:"Dopo la menopausa in qualunque giorno; in età fertile pochi giorni dopo le mestruazioni.", fo:"Da sola non basta; segnala noduli, retrazioni, secrezioni o cambiamenti della pelle."},
  fonte:"AIRC", url:"https://www.airc.it/cancro/prevenzione-tumore/prevenzione-donna/seno-autopalpazione-visita-senologica" },
{ id:"C02", asse:"C", nome:"Autopalpazione dei testicoli", sesso:"M", eta:[18,40], per:1, perTxt:"ogni mese",
  off:"III", evi:"limitata", breve:"Conoscere i propri testicoli per riconoscere noduli o cambiamenti.",
  det:{sp:"Autoesame a casa; in caso di dubbio urologo/andrologo.", se:"Cogliere precocemente il tumore del testicolo, il più frequente nei giovani uomini (circa 15-40 anni).", sv:"Palpare ogni testicolo facendolo ruotare tra pollice e indice, meglio dopo una doccia calda.", du:"Pochi minuti.", pr:"Non è uno screening: facilita la diagnosi precoce.", pp:"Nessuna.", fo:"Attenzione a noduli indolori, variazioni di volume, pesantezza."},
  fonte:"AIRC", url:"https://www.airc.it/cancro/informazioni-tumori/guida-ai-tumori/tumore-dei-testicoli" },
{ id:"C03", asse:"C", nome:"Autoesame della pelle (regola ABCDE)", sesso:"T", eta:[18,null], per:1, perTxt:"ogni mese",
  off:"III", evi:"limitata", breve:"Osservare nei e macchie della pelle per notare cambiamenti sospetti.",
  det:{sp:"Autoesame a casa; in caso di dubbio dermatologo.", se:"Riconoscere precocemente melanoma e altri tumori cutanei.", sv:"Osserva tutta la pelle, anche le zone nascoste (schiena, cuoio capelluto, tra le dita), con uno specchio.", du:"Pochi minuti.", pr:"Non è uno screening: aiuta a cogliere i cambiamenti.", pp:"Buona illuminazione; un aiuto per le zone non visibili.", fo:"ABCDE = Asimmetria, Bordi irregolari, Colore disomogeneo, Diametro oltre 6 mm, Evoluzione nel tempo."},
  fonte:"AIRC · sezione prevenzione", url:URL_AIRC },

/* ---- In valutazione in Europa (informativi) ---- */
{ id:"B07", asse:"E", nome:"Screening polmone · TC a bassa dose", sesso:"T", eta:[50,75], per:null, perTxt:"in valutazione",
  off:"IV", evi:"forte", inVal:true, riguarda:"Riguarda i forti fumatori o ex forti fumatori (smesso da meno di 15 anni), 50-75 anni, circa 30+ pack-year.",
  breve:"TC a bassa dose per il tumore del polmone nei forti fumatori.",
  det:{sp:"Centri della Rete Italiana Screening Polmonare (RISP).", se:"Diagnosi precoce del tumore del polmone in chi è ad alto rischio.", sv:"TC a bassa dose, senza mezzo di contrasto.", du:"Pochi minuti.", pr:"Diagnosi tardiva del tumore del polmone.", pp:"Nessuna particolare.", fo:"Evidenza forte per gli alti rischi, ma non ancora un programma organizzato in Italia."},
  fonte:"Consiglio UE 2022 · Ministero della Salute (RISP)", url:URL_UEP },
{ id:"B08", asse:"E", nome:"Screening prostata · PSA + risonanza", sesso:"M", eta:[18,70], per:null, perTxt:"in valutazione",
  off:"IV", evi:"moderata", inVal:true, riguarda:"Riguarda gli uomini fino a 70 anni; decisione individuale da prendere col medico.",
  breve:"Esame del sangue (PSA), eventualmente con risonanza, per il tumore della prostata.",
  det:{sp:"Urologo / MMG.", se:"Valutare il rischio di tumore della prostata.", sv:"Prelievo per il PSA; risonanza come secondo livello.", du:"Pochi minuti (prelievo).", pr:"Diagnosi tardiva del tumore della prostata.", pp:"Evita sforzi, rapporti e attività intensa nei giorni prima.", fo:"Il PSA di massa indiscriminato non è appropriato; il beneficio va bilanciato con la sovradiagnosi, insieme al medico."},
  fonte:"Consiglio UE 2022 · Ministero della Salute", url:URL_UEP },
{ id:"B09", asse:"E", nome:"Screening stomaco · Helicobacter pylori", sesso:"T", eta:[18,null], per:null, perTxt:"in valutazione",
  off:"IV", evi:"moderata", inVal:true, riguarda:"Riguarda chi vive in aree ad alta incidenza di tumore gastrico.",
  breve:"Ricerca del batterio H. pylori, legato al tumore dello stomaco.",
  det:{sp:"Gastroenterologo / MMG.", se:"Individuare e trattare l'infezione dove il rischio gastrico è elevato.", sv:"Test (respiro, feci o sangue) e trattamento se positivo.", du:"Variabile per tipo di test.", pr:"Alcune forme di tumore dello stomaco.", pp:"Dipende dal test (es. sospensione farmaci per il breath test).", fo:"Non attivo in Italia come programma."},
  fonte:"Consiglio UE 2022", url:URL_UE },

/* ---- In base alla tua situazione ---- */
{ id:"S01", asse:"S", nome:"Screening epatite C (HCV)", sesso:"T", eta:null, coorte:[1969,1989], per:null, perTxt:"una volta",
  off:"I", evi:"forte", riguarda:"Riguarda chi è nato tra il 1969 e il 1989 e non ha mai fatto il test né una terapia (inoltre: SerD e persone detenute, di qualsiasi anno).",
  breve:"Prelievo gratuito che individua l'epatite C, spesso senza sintomi e oggi curabile.",
  det:{sp:"SSN, punti prelievo.", se:"Individuare l'HCV, spesso silente, e curarla (guarigione oltre il 95%).", sv:"Prelievo per gli anticorpi anti-HCV; conferma se positivo.", du:"Pochi minuti.", pr:"Cirrosi e tumore del fegato.", pp:"Nessuna; non serve impegnativa né digiuno.", fo:"Gratuito, una sola volta."},
  notaT:"Programma prorogato fino al 31 dicembre 2026.",
  fonte:"Ministero della Salute · screening nazionale HCV", url:URL_TUM },
{ id:"S03", asse:"S", nome:"Rischio eredo-familiare mammella e ovaio", sesso:"F", eta:null, per:null, perTxt:"percorso personalizzato",
  off:"II", evi:"moderata", riguarda:"Riguarda chi ha familiarità per tumore di mammella/ovaio o mutazioni note (es. BRCA); in parte anche gli uomini portatori.",
  breve:"Percorso di sorveglianza su misura per chi ha un rischio familiare aumentato.",
  det:{sp:"Centri di senologia / genetista / oncologo.", se:"Sorveglianza personalizzata e anticipata rispetto allo screening standard.", sv:"Valutazione del rischio, eventuale test genetico, controlli (mammografia/RM) su misura.", du:"Variabile.", pr:"Diagnosi tardiva nei soggetti ad alto rischio.", pp:"Raccogli la storia familiare oncologica.", fo:"Non è uno screening di popolazione; parte da una valutazione clinica."},
  fonte:"Piano Nazionale della Prevenzione 2020-2025 · AIOM", url:URL_SCR },
{ id:"S04", asse:"S", nome:"Diabete: vaccini e controlli dedicati", sesso:"T", eta:null, per:null, perTxt:"secondo il piano di cura",
  off:"II", evi:"forte", riguarda:"Riguarda chi ha una diagnosi di diabete.",
  breve:"Vaccinazioni e controlli più ravvicinati per ridurre infezioni e complicanze.",
  det:{sp:"Diabetologo / MMG.", se:"Ridurre infezioni e complicanze.", sv:"Vaccinazioni dedicate (influenza, pneumococco, zoster) e controlli metabolici più ravvicinati.", du:"Variabile.", pr:"Complicanze infettive e d'organo.", pp:"Segui il piano di cura.", fo:"La frequenza dei controlli va concordata col medico."},
  fonte:"PNPV 2023-2025 · società scientifiche di diabetologia", url:URL_VAX },
{ id:"S05", asse:"S", nome:"Condizioni di rischio: offerta vaccinale ampliata", sesso:"T", eta:null, per:null, perTxt:"secondo PNPV",
  off:"I", evi:"forte", riguarda:"Riguarda chi ha patologie croniche (cardiovascolari, respiratorie, epatiche, renali), immunodepressione, asplenia o altre condizioni previste dal PNPV.",
  breve:"Vaccinazioni gratuite aggiuntive per chi ha condizioni che aumentano il rischio.",
  det:{sp:"MMG / specialista di riferimento.", se:"Proteggere i soggetti più fragili dalle complicanze infettive.", sv:"Offerta vaccinale ampliata e gratuita (es. epatite B, pneumococco, influenza, zoster, VRS).", du:"Variabile.", pr:"Complicanze gravi di malattie infettive.", pp:"Verifica la tua condizione col medico.", fo:"L'elenco delle condizioni è nel PNPV; l'offerta può variare per Regione."},
  fonte:"PNPV 2023-2025", url:URL_VAX },
{ id:"S06", asse:"S", nome:"Salute dell'osso (MOC)", sesso:"T", eta:null, per:null, perTxt:"su indicazione",
  off:"III", evi:"moderata", riguarda:"Riguarda chi è in post-menopausa o ha fattori di rischio (familiarità, terapie croniche, fratture da fragilità); anche gli uomini dopo i 60.",
  breve:"Densitometria ossea che individua osteopenia e osteoporosi prima delle fratture.",
  det:{sp:"MMG / specialista; MOC in radiologia.", se:"Individuare osteopenia e osteoporosi prima delle fratture.", sv:"Densitometria ossea (MOC), rapida e indolore.", du:"Circa 10-20 minuti.", pr:"Fratture da fragilità.", pp:"Nessuna particolare.", fo:"Anche gli uomini possono sviluppare osteoporosi, soprattutto dopo i 60."},
  fonte:"Raccomandazioni di società scientifiche", url:URL_TUM },
{ id:"S07", asse:"S", nome:"Infezioni sessualmente trasmesse (IST)", sesso:"T", eta:null, per:null, perTxt:"su esposizione · annuale nei giovani attivi",
  off:"III", evi:"moderata", riguarda:"Riguarda chi è sessualmente attivo, soprattutto sotto i 25 anni, con nuovi o più partner o rapporti non protetti; sempre con sintomi o dopo un rapporto a rischio.",
  breve:"Test per clamidia, gonorrea, sifilide e altre infezioni spesso senza sintomi.",
  det:{sp:"MMG, consultori, centri IST/malattie infettive.", se:"Diagnosticare e trattare precocemente le IST, evitando complicanze (anche sulla fertilità).", sv:"Tampone e/o prelievo di sangue a seconda dell'infezione; rispetta i tempi di incubazione del test.", du:"Pochi minuti.", pr:"Complicanze da IST e ulteriore trasmissione.", pp:"In caso di IST diagnosticata si testa anche l'HIV.", fo:"La fascia più a rischio è quella giovanile (circa 15-24 anni)."},
  fonte:"Ministero della Salute · ISS · Uniti contro l'AIDS", url:URL_AIDS },
{ id:"S08", asse:"S", nome:"Epatite B (HBsAg) per categorie a rischio", sesso:"T", eta:null, per:null, perTxt:"una volta (più spesso se esposizione persiste)",
  off:"II", evi:"moderata", riguarda:"Riguarda conviventi/partner di portatori, uso di droghe iniettive, provenienza da aree ad alta endemia, esposizione professionale, gravidanza.",
  breve:"Esame del sangue che individua l'epatite B, spesso silente.",
  det:{sp:"MMG, centri malattie infettive.", se:"Individuare l'HBV e proteggere partner e conviventi; chi non è immune può vaccinarsi.", sv:"Prelievo di sangue (HBsAg ed eventuali altri marcatori).", du:"Pochi minuti.", pr:"Epatite cronica, cirrosi e tumore del fegato.", pp:"Nessuna.", fo:"In gravidanza il test è di routine; vaccino disponibile per i suscettibili a rischio."},
  fonte:"Ministero della Salute · ISS · PNPV 2023-2025", url:URL_AIDS },
];

const NON_SERVE = {
  intro:"A eccezione dei tre screening oncologici del Ministero (mammella, cervice, colon-retto) e dei consigli qui sopra, non è appropriato fare esami periodici di routine da sani, senza una precisa ipotesi diagnostica.",
  fonte:"Choosing Wisely Italia · Slow Medicine",
  url:"https://choosingwiselyitaly.org/raccomandazione-prof/non-prescrivere-esami-di-routine-senza-una-precisa-ipotesi-diagnostica/",
  items:[
    ["Marcatori tumorali come screening","Nei sani senza rischio (es. CA-125, PSA di massa) danno falsi positivi e sovradiagnosi. Eccezione: uso mirato su indicazione o follow-up."],
    ["TSH (tiroide) di routine","Non appropriato come screening generale negli adulti senza sintomi. Eccezione: sintomi, gravidanza, fattori di rischio."],
    ["Imaging total-body ed ecografie generalizzate","Molti reperti incidentali, esami e ansia senza beneficio. Eccezione: quesito clinico definito."],
    ["ECG/ecocardiogramma di routine","Nei sani a basso rischio non migliorano gli esiti. Eccezione: idoneità sportiva agonistica, sintomi, rischio elevato."],
    ["Rx torace come screening del polmone","Non efficace; per i forti fumatori lo strumento è la TC a bassa dose."],
    ["Pacchetti \u201Ccheck-up completo\u201D periodici","Aumentano falsi positivi e cascate diagnostiche. Eccezione: percorsi personalizzati col medico."],
  ]
};

/* ------------------------- utilità date ------------------------- */
const MESI = ["gen","feb","mar","apr","mag","giu","lug","ago","set","ott","nov","dic"];
const oggi = () => new Date();
const iso = d => d.toISOString().slice(0,10);
const fmt = s => { if(!s) return "—"; const d=new Date(s+"T12:00"); return `${String(d.getDate()).padStart(2,"0")} ${MESI[d.getMonth()].toUpperCase()} ${d.getFullYear()}`; };
const fmtMY = s => { const d=new Date(s+"T12:00"); return `${MESI[d.getMonth()].toUpperCase()} ${d.getFullYear()}`; };
const addMonths = (s,m) => { const d=new Date(s+"T12:00"); d.setMonth(d.getMonth()+m); return iso(d); };
const giorniA = s => Math.round((new Date(s+"T12:00")-oggi())/86400000);

function periodo(item, eta){
  if(item.per==null) return null;
  if(typeof item.per==="number") return item.per;
  let m=item.per[0][1];
  for(const [a,mm] of item.per) if(eta>=a) m=mm;
  return m;
}
function applicabile(item, eta, sesso, anno){
  if(item.coorte) return anno>=item.coorte[0] && anno<=item.coorte[1];
  if(item.eta){ if(eta<item.eta[0]) return false; if(item.eta[1]!=null && eta>item.eta[1]) return false; }
  if(item.sesso==="T"||sesso==="E") return true;
  return item.sesso===sesso;
}
/* stato calmo: mai colpevolizzare · asse C mai in ritardo */
function statoDi(item, rec, eta){
  const perM = periodo(item, eta);
  if(!rec || !rec.ultima){
    return { key:"mai", label:"da segnare", next:null };
  }
  if(perM==null) return { key:"ok", label:"fatto", next:null };
  const next = addMonths(rec.ultima, perM);
  const g = giorniA(next);
  if(item.asse==="C"){
    return g>=-10 ? {key:"ok",label:"questo mese ✓",next} : {key:"mai",label:"quando vuoi",next};
  }
  if(g<0)  return { key:"tardi", label:"da riprendere", next };
  if(g<=90) return { key:"presto", label:"presto da rifare", next };
  return { key:"ok", label:"in regola", next };
}

/* ------------------------- persistenza ------------------------- */
const KEY="faro:v1";
async function load(){
  try{ const r=await window.storage.get(KEY); return r?JSON.parse(r.value):null; }catch(e){ return null; }
}
async function save(data){
  try{ await window.storage.set(KEY, JSON.stringify(data)); }catch(e){ console.error("salvataggio non riuscito", e); }
}

/* ridimensiona un'immagine per il vault */
function shrink(file){ return new Promise(res=>{
  const rd=new FileReader();
  rd.onload=()=>{ const img=new Image();
    img.onload=()=>{ const M=820, k=Math.min(1,M/Math.max(img.width,img.height));
      const c=document.createElement("canvas"); c.width=img.width*k; c.height=img.height*k;
      c.getContext("2d").drawImage(img,0,0,c.width,c.height);
      res(c.toDataURL("image/jpeg",0.66)); };
    img.onerror=()=>res(null); img.src=rd.result; };
  rd.onerror=()=>res(null); rd.readAsDataURL(file);
});}

/* =========================== APP =========================== */
export default function Faro(){
  const [ready,setReady]=useState(false);
  const [splash,setSplash]=useState(true);
  const [profilo,setProfilo]=useState(null);          // {anno, sesso:'F'|'M'|'E', perAltri, creato}
  const [stati,setStati]=useState({});                // {id:{ultima, note, anticipo}}
  const [docs,setDocs]=useState([]);                  // [{id,tipo,titolo,data,checkId,nota,img}]
  const [sett,setSett]=useState({scala:"1", backupCad:"mese", lastBackup:null, bannerOff:false});
  const [tab,setTab]=useState("rotta");
  const [overlay,setOverlay]=useState(null);          // {t:'dettaglio'|'riepilogo'|'imp'|'adddoc'|'doc'|'fascicolo', id?}
  const [toast,setToast]=useState(null);
  const [printSel,setPrintSel]=useState(null);        // array docId in stampa
  const fileRef=useRef(null); const restoreRef=useRef(null);

  /* caricamento iniziale */
  useEffect(()=>{ (async()=>{
    const d=await load();
    if(d){ setProfilo(d.profilo||null); setStati(d.stati||{}); setDocs(d.docs||[]); setSett(s=>({...s,...(d.sett||{})})); }
    setReady(true);
    setTimeout(()=>setSplash(false), 3000);
  })(); },[]);
  /* salvataggio */
  const first=useRef(true);
  useEffect(()=>{ if(!ready) return; if(first.current){first.current=false;return;}
    save({profilo,stati,docs,sett}); },[profilo,stati,docs,sett,ready]);

  const notify=m=>{ setToast(m); setTimeout(()=>setToast(null),2400); };

  const eta = profilo? (new Date().getFullYear()-profilo.anno) : null;
  const visibili = useMemo(()=> profilo? DB.filter(i=>applicabile(i,eta,profilo.sesso,profilo.anno)) :[],
    [profilo,eta]);
  const conStato = useMemo(()=> visibili.map(i=>({...i, st:statoDi(i,stati[i.id],eta), ultima:stati[i.id]?.ultima||null})),[visibili,stati,eta]);
  const segnati = conStato.filter(i=>stati[i.id]?.ultima);
  const pianificati = conStato.filter(i=>i.st.next && i.asse!=="C");
  const prossima = useMemo(()=>{
    const tardi=pianificati.filter(i=>i.st.key==="tardi").sort((a,b)=>giorniA(a.st.next)-giorniA(b.st.next));
    if(tardi.length) return tardi[0];
    const resto=pianificati.filter(i=>i.st.key!=="tardi").sort((a,b)=>giorniA(a.st.next)-giorniA(b.st.next));
    return resto[0]||null;
  },[pianificati]);

  const backupDovuto = useMemo(()=>{
    if(sett.bannerOff) return false;
    if(!segnati.length && !docs.length) return false;
    if(!sett.lastBackup) return true;
    const gg={settimana:7,mese:31,trimestre:92}[sett.backupCad]||31;
    return giorniA(sett.lastBackup) < -gg;
  },[sett,segnati.length,docs.length]);

  /* azioni */
  function segnaFatto(id, data){
    setStati(s=>({...s,[id]:{...(s[id]||{}), ultima:data}}));
    const item=DB.find(i=>i.id===id); const pm=periodo(item,eta);
    notify(pm? `Segnato. Prossima tappa: ${fmtMY(addMonths(data,pm))}.` : "Segnato sulla rotta.");
  }
  function salvaNota(id, note){ setStati(s=>({...s,[id]:{...(s[id]||{}), note}})); }
  function setAnticipo(id, anticipo){ setStati(s=>({...s,[id]:{...(s[id]||{}), anticipo}})); }
  async function addDoc(d){ setDocs(x=>[{...d,id:"d"+Date.now()},...x]); notify("Documento al sicuro nel tuo archivio."); }
  function delDoc(id){ setDocs(x=>x.filter(d=>d.id!==id)); setOverlay(null); notify("Documento eliminato."); }

  function backupNow(){
    const blob=new Blob([JSON.stringify({profilo,stati,docs,v:1})],{type:"application/json"});
    const a=document.createElement("a"); a.href=URL.createObjectURL(blob);
    a.download=`faro-backup-${iso(oggi())}.json`; a.click(); URL.revokeObjectURL(a.href);
    setSett(s=>({...s,lastBackup:iso(oggi()),bannerOff:false}));
    notify("Backup scaricato. Conservalo dove vuoi tu.");
  }
  function restore(file){
    const rd=new FileReader();
    rd.onload=()=>{ try{ const d=JSON.parse(rd.result);
      if(d.profilo) setProfilo(d.profilo); setStati(d.stati||{}); setDocs(d.docs||[]);
      notify("Rotta ripristinata dal backup.");
    }catch(e){ notify("File di backup non riconosciuto."); } };
    rd.readAsText(file);
  }
  function stampa(sel){
    setPrintSel(sel); setOverlay(null);
    setTimeout(()=>{ window.print(); setTimeout(()=>setPrintSel(null),400); },250);
  }

  /* --------------------- viste --------------------- */
  if(!ready) return <div className="stage"><style>{CSS}</style><div className="app"/></div>;

  const dettItem = overlay?.t==="dettaglio" ? conStato.find(i=>i.id===overlay.id)||DB.find(i=>i.id===overlay.id) : null;
  const dettDocs = dettItem? docs.filter(d=>d.checkId===dettItem.id) : [];

  return (
  <div className="stage">
    <style>{CSS}</style>
    <div className="app" data-scale={sett.scala}>

      {/* SPLASH */}
      <div className={"splash"+(splash?"":" out")} onClick={()=>setSplash(false)}>
        <Beacon size={150} animate />
        <div className="splashname rise">faro</div>
        <div className="splashsub rise">una luce sulla tua prevenzione</div>
        <div className="byline">BY NAUTARGO</div>
      </div>

      {/* ONBOARDING */}
      {!profilo && !splash && <Onboarding onDone={p=>{setProfilo(p); setTab("rotta");}} />}

      {/* CORPO */}
      {profilo && <>
        <div className="body fade" key={tab}>
          {tab==="rotta" && <Rotta profilo={profilo} conStato={conStato} segnati={segnati}
            prossima={prossima} backupDovuto={backupDovuto}
            openDett={id=>setOverlay({t:"dettaglio",id})}
            openRie={()=>setOverlay({t:"riepilogo"})} openImp={()=>setOverlay({t:"imp"})}
            goConsigli={()=>setTab("consigli")}
            chiudiBanner={()=>setSett(s=>({...s,bannerOff:true}))} vaiBackup={()=>setOverlay({t:"imp"})} />}
          {tab==="consigli" && <Consigli conStato={conStato} openDett={id=>setOverlay({t:"dettaglio",id})}
            openImp={()=>setOverlay({t:"imp"})} />}
          {tab==="documenti" && <Documenti docs={docs} openDoc={id=>setOverlay({t:"doc",id})}
            add={()=>setOverlay({t:"adddoc"})} fascicolo={()=>setOverlay({t:"fascicolo"})}
            openImp={()=>setOverlay({t:"imp"})} />}
        </div>

        <button className="fab" title="Aggiungi documento" onClick={()=>setOverlay({t:"adddoc"})}>+</button>

        <div className="nav"><div className="bar">
          {[["rotta","Rotta",I.route],["consigli","Consigli",I.list],["documenti","Documenti",I.folder]].map(([k,l,ic])=>
            <button key={k} className={tab===k?"on":""} onClick={()=>{setTab(k);setOverlay(null);}}>{ic}{l}</button>)}
        </div></div>

        {/* OVERLAY */}
        {overlay?.t==="dettaglio" && dettItem &&
          <Sheet onClose={()=>setOverlay(null)}>
            <Dettaglio item={dettItem} eta={eta} rec={stati[dettItem.id]} docsCollegati={dettDocs}
              onFatto={d=>segnaFatto(dettItem.id,d)} onNota={n=>salvaNota(dettItem.id,n)}
              onAnticipo={a=>setAnticipo(dettItem.id,a)}
              addDoc={()=>setOverlay({t:"adddoc", preCheck:dettItem.id})} />
          </Sheet>}
        {overlay?.t==="riepilogo" &&
          <Sheet onClose={()=>setOverlay(null)}>
            <Riepilogo conStato={conStato} docs={docs} openDett={id=>setOverlay({t:"dettaglio",id})}/>
          </Sheet>}
        {overlay?.t==="imp" &&
          <Sheet onClose={()=>setOverlay(null)}>
            <Impostazioni sett={sett} setSett={setSett} backupNow={backupNow}
              restoreRef={restoreRef} onRestore={restore}/>
          </Sheet>}
        {overlay?.t==="adddoc" &&
          <Sheet onClose={()=>setOverlay(null)}>
            <AddDoc preCheck={overlay.preCheck} consigli={visibili} fileRef={fileRef}
              onSave={async d=>{ await addDoc(d); setOverlay(null); }}/>
          </Sheet>}
        {overlay?.t==="doc" && (()=>{ const d=docs.find(x=>x.id===overlay.id); return d&&
          <Sheet onClose={()=>setOverlay(null)}>
            <DocView d={d} check={DB.find(i=>i.id===d.checkId)} onDelete={()=>delDoc(d.id)}/>
          </Sheet>; })()}
        {overlay?.t==="fascicolo" &&
          <Sheet onClose={()=>setOverlay(null)}>
            <Fascicolo docs={docs} onPrint={stampa}/>
          </Sheet>}

        {toast && <div className="toast">{toast}</div>}
      </>}
    </div>

    {/* VISTA DI STAMPA (fascicolo) */}
    {printSel && <div className="printwrap">
      <h1>Fascicolo salute · faro</h1>
      <div className="pmeta">Generato il {fmt(iso(oggi()))} · profilo: {profilo?.sesso==="F"?"femminile":profilo?.sesso==="M"?"maschile":"—"}, {eta} anni · documento informativo, non referto medico · by nautargo</div>
      <table><thead><tr><th>Documento</th><th>Tipo</th><th>Data</th><th>Consiglio collegato</th><th>Nota</th></tr></thead>
        <tbody>{printSel.map(id=>{const d=docs.find(x=>x.id===id); if(!d) return null;
          const c=DB.find(i=>i.id===d.checkId);
          return <tr key={id}><td>{d.titolo}</td><td>{d.tipo}</td><td>{fmt(d.data)}</td><td>{c?c.nome:"—"}</td><td>{d.nota||"—"}</td></tr>;})}
        </tbody></table>
      {printSel.map(id=>{const d=docs.find(x=>x.id===id); if(!d||!d.img) return null;
        return <div className="pdoc" key={"p"+id}><h2>{d.titolo}</h2>
          <div className="pm">{d.tipo.toUpperCase()} · {fmt(d.data)}</div>
          <img src={d.img} alt={d.titolo}/></div>;})}
    </div>}
  </div>);
}

/* ------------------------ Onboarding ------------------------ */
function Onboarding({onDone}){
  const [step,setStep]=useState(0);
  const annoNow=new Date().getFullYear();
  const [anno,setAnno]=useState(annoNow-40);
  const [sesso,setSesso]=useState(null);
  const [perAltri,setPerAltri]=useState(null);
  const eta=annoNow-anno;
  return <div className="body fade">
    <div style={{display:"flex",alignItems:"center",gap:10,margin:"6px 0 20px"}}>
      <Beacon size={40}/><span className="wordmark" style={{fontSize:"1.25em"}}>faro</span>
    </div>
    <div className="steps">{[0,1,2].map(i=><span key={i} className={i<=step?"on":""}/>)}</div>

    {step===0 && <>
      <h1 className="big">Per chi accendiamo la luce?</h1>
      <p className="sub" style={{margin:"8px 0 24px"}}>faro può accompagnare te o una persona che segui da vicino.</p>
      <div className="field"><div className="seg">
        <button className={perAltri===false?"on":""} onClick={()=>setPerAltri(false)}>Per me</button>
        <button className={perAltri===true?"on":""} onClick={()=>setPerAltri(true)}>Per un'altra persona</button>
      </div><p className="hint">Un profilo alla volta, tutto su questo dispositivo.</p></div>
      <button className="btn primary" disabled={perAltri===null} onClick={()=>setStep(1)}>Avanti</button>
    </>}

    {step===1 && <>
      <h1 className="big">{perAltri?"Il suo anno di nascita":"Il tuo anno di nascita"}</h1>
      <p className="sub" style={{margin:"8px 0 24px"}}>Serve per proporre i controlli della fascia d'età giusta.</p>
      <div className="field"><div className="numbox">
        <button onClick={()=>setAnno(a=>Math.max(a-1,annoNow-110))}>–</button>
        <span className="val">{anno}</span>
        <button onClick={()=>setAnno(a=>Math.min(a+1,annoNow-18))}>+</button>
      </div><p className="hint">{eta} anni · faro è pensato per adulti (18+).</p></div>
      <button className="btn primary" onClick={()=>setStep(2)}>Avanti</button>
    </>}

    {step===2 && <>
      <h1 className="big">Sesso alla nascita</h1>
      <p className="sub" style={{margin:"8px 0 24px"}}>Serve solo a selezionare i controlli pertinenti. Se preferisci, puoi vedere entrambi i percorsi.</p>
      <div className="field"><div className="seg">
        <button className={sesso==="F"?"on":""} onClick={()=>setSesso("F")}>Femminile</button>
        <button className={sesso==="M"?"on":""} onClick={()=>setSesso("M")}>Maschile</button>
        <button className={sesso==="E"?"on":""} onClick={()=>setSesso("E")}>Entrambi</button>
      </div></div>
      <button className="btn primary" disabled={!sesso}
        onClick={()=>onDone({anno,sesso,perAltri,creato:iso(oggi())})}>Accendi il faro</button>
      <p className="btncap">Nessun account, nessuna registrazione. faro raccoglie consigli di prevenzione da fonti pubbliche e non sostituisce il medico.</p>
    </>}
  </div>;
}

/* --------------------------- Rotta --------------------------- */
function Rotta({profilo,conStato,segnati,prossima,backupDovuto,openDett,openRie,openImp,goConsigli,chiudiBanner,vaiBackup}){
  const d=oggi();
  const GIORNI=["DOMENICA","LUNEDÌ","MARTEDÌ","MERCOLEDÌ","GIOVEDÌ","VENERDÌ","SABATO"];
  const past=[...segnati].filter(i=>i.asse!=="C"&&i.ultima).sort((a,b)=>a.ultima<b.ultima?1:-1);
  const futuri=conStato.filter(i=>i.st.next && i.asse!=="C").sort((a,b)=>giorniA(a.st.next)-giorniA(b.st.next)).slice(0,6);
  const coldStart=segnati.length===0;
  return <>
    <div className="apphead">
      <span className="wordmark">faro</span>
      <div className="headicons">
        <button className="iconbtn" onClick={openRie} title="Riepilogo">{I.list}</button>
        <button className="iconbtn" onClick={openImp} title="Impostazioni">{I.gear}</button>
      </div>
    </div>
    <div className="meta" style={{margin:"12px 0 18px"}}>{GIORNI[d.getDay()]} {String(d.getDate()).padStart(2,"0")} {MESI[d.getMonth()].toUpperCase()} {d.getFullYear()}</div>

    {backupDovuto && <div className="banner">
      <span>💾</span>
      <span><b>Un backup piccolo, ogni tanto.</b> I tuoi dati vivono solo su questo dispositivo: se lo perdi senza backup, non c'è recupero. Bastano pochi secondi. <span style={{textDecoration:"underline",cursor:"pointer"}} onClick={vaiBackup}>Fallo ora</span></span>
      <span className="x" onClick={chiudiBanner}>×</span>
    </div>}

    {coldStart ?
      <div className="card nextcard">
        <div className="meta" style={{marginBottom:8}}>PARTI DA QUI</div>
        <h2 style={{fontSize:"1.2em",fontWeight:600,marginBottom:4}}>Segna i punti sulla mappa</h2>
        <p className="sub" style={{marginBottom:14}}>Hai già fatto alcuni di questi controlli? Segnali quando vuoi, senza fretta: la rotta si disegnerà da sola.</p>
        <button className="btn primary" onClick={goConsigli}>Vedi i consigli per {profilo.perAltri?"la sua età":"la tua età"}</button>
      </div>
    : prossima &&
      <div className="card nextcard">
        <div className="meta" style={{marginBottom:8}}>LA PROSSIMA TAPPA</div>
        <h2 style={{fontSize:"1.2em",fontWeight:600,marginBottom:4}}>{prossima.nome}</h2>
        <p className="sub" style={{marginBottom:14}}>
          {prossima.st.key==="tardi" ? `Prevista da ${fmtMY(prossima.st.next)}` : `Entro ${fmtMY(prossima.st.next)}`}
          {"  "}<span className={"pill "+prossima.st.key}>{prossima.st.label}</span>
        </p>
        <button className="btn primary" onClick={()=>openDett(prossima.id)}>Vedi dettagli</button>
      </div>}

    {past.length>0 && <>
      <div className="sectlabel">Dietro di te</div>
      <div className="rotta">
        {past.slice(0,5).map(i=>
          <div className="wp done" key={i.id} onClick={()=>openDett(i.id)}>
            <div className="meta">{fmtMY(i.ultima)}</div>
            <div className="wname">{i.nome}</div>
            <span className={"pill "+i.st.key}>{i.st.label}</span>
          </div>)}
        <div className="oggi"><span className="dot pulse"/><div className="meta">OGGI</div></div>
        {futuri.map(i=>
          <div className="wp" key={i.id} onClick={()=>openDett(i.id)}>
            <div className="meta">{i.st.key==="tardi"?"PREVISTA DA ":"ENTRO "}{fmtMY(i.st.next)}</div>
            <div className="wname">{i.nome}</div>
            <span className={"pill "+i.st.key}>{i.st.label}</span>
          </div>)}
      </div>
      <div className="sectlabel" style={{marginTop:0}}>Davanti a te</div>
    </>}

    <p className="btncap" style={{marginTop:18}}>faro non sostituisce il tuo medico: ti ricorda cosa chiedergli.</p>
  </>;
}

/* --------------------------- Consigli --------------------------- */
function Consigli({conStato,openDett,openImp}){
  const grp = a => conStato.filter(i=>i.asse===a);
  const Sez=({titolo,items,nota})=> items.length? <>
    <div className="sectlabel">{titolo}</div>
    {nota && <p className="sub" style={{fontSize:".82em",margin:"-4px 0 8px"}}>{nota}</p>}
    <div className="card" style={{padding:"2px 16px"}}>
      {items.map(i=><div className="row" key={i.id} onClick={()=>openDett(i.id)}>
        <div className="grow">
          <div className="rname">{i.nome}</div>
          <div className="rmeta">{i.perTxt.toUpperCase()}</div>
        </div>
        <span className={"pill "+i.st.key}>{i.st.label}</span>
      </div>)}
    </div>
  </>:null;
  return <>
    <div className="apphead">
      <span className="wordmark">faro</span>
      <div className="headicons"><button className="iconbtn" onClick={openImp}>{I.gear}</button></div>
    </div>
    <h1 className="big" style={{margin:"14px 0 4px"}}>I consigli per te</h1>
    <p className="sub" style={{marginBottom:6}}>Dalle fonti pubbliche italiane ed europee, per la tua età. Le periodicità sono orientative: parlane col tuo medico.</p>

    <Sez titolo="I tuoi ritmi" items={grp("A")}/>
    <Sez titolo="Le tappe della tua età" items={grp("B")}/>
    <Sez titolo="Gesti di autoascolto" items={grp("C")} nota="Non sono esami: piccole abitudini per conoscere il proprio corpo. Senza scadenze rigide."/>
    <Sez titolo="In base alla tua situazione" items={grp("S")} nota="Sai tu se ti riguardano: apri la scheda e leggi con calma."/>
    <Sez titolo="In valutazione in Europa" items={grp("E")} nota="Non ancora programmi attivi in Italia: utile saperlo, senza fretta."/>

    <div className="sectlabel">E poi basta</div>
    <div className="card" style={{padding:"2px 16px 6px"}}>
      <details className="dd" style={{borderTop:"none"}}>
        <summary>Cosa non serve fare di routine</summary>
        <div className="dbody">
          <p style={{marginBottom:10}}>{NON_SERVE.intro}</p>
          {NON_SERVE.items.map(([t,d],k)=><p key={k} style={{marginBottom:8}}><b style={{color:"var(--ink)"}}>{t}.</b> {d}</p>)}
          <p style={{marginTop:10}}>Fonte · <a href={NON_SERVE.url} target="_blank" rel="noreferrer" style={{color:"var(--mare)"}}>{NON_SERVE.fonte} ↗</a></p>
        </div>
      </details>
    </div>
  </>;
}

/* --------------------------- Dettaglio --------------------------- */
function Dettaglio({item,eta,rec,docsCollegati,onFatto,onNota,onAnticipo,addDoc}){
  const [data,setData]=useState(iso(oggi()));
  const [marking,setMarking]=useState(false);
  const [nota,setNota]=useState(rec?.note||"");
  const st=statoDi(item,rec,eta);
  const OFF={I:"programma pubblico gratuito",II:"offerta attiva per chi rientra",III:"buona pratica, ritmo col medico",IV:"in valutazione in Europa"};
  return <>
    <h1 className="big">{item.nome}</h1>
    <div className="meta" style={{margin:"8px 0 10px"}}>{item.perTxt.toUpperCase()}{item.eta?` · ${item.eta[0]}${item.eta[1]?`–${item.eta[1]}`:"+"} ANNI`:""}</div>
    <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
      <span className={"pill "+st.key}>{st.label}</span>
      <span className="pill info">{OFF[item.off]}</span>
    </div>
    {item.riguarda && <p className="sub" style={{marginTop:12}}><b style={{color:"var(--ink)"}}>Ti riguarda?</b> {item.riguarda}</p>}
    <p className="sub" style={{margin:"12px 0 4px",color:"var(--ink)"}}>{item.breve}</p>

    <details className="dd" style={{marginTop:10}}>
      <summary>Perché si fa e come si svolge</summary>
      <div className="dbody">
        <p><b>A cosa serve.</b> {item.det.se}</p>
        <p style={{marginTop:8}}><b>Come si svolge.</b> {item.det.sv} Durata: {item.det.du.toLowerCase()}</p>
        <p style={{marginTop:8}}><b>Aiuta a evitare.</b> {item.det.pr}</p>
        <p style={{marginTop:8}}><b>Preparazione.</b> {item.det.pp}</p>
        <p style={{marginTop:8}}><b>Da chi.</b> {item.det.sp}</p>
        <p style={{marginTop:8}}><b>Da sapere.</b> {item.det.fo}</p>
        {item.notaR && <p style={{marginTop:8}}><b>Nota regionale.</b> {item.notaR}</p>}
        {item.notaT && <p style={{marginTop:8}}><b>Nota.</b> {item.notaT}</p>}
      </div>
    </details>

    <div className="fonte">{I.clock}<span>Fonte · {item.url? <a href={item.url} target="_blank" rel="noreferrer">{item.fonte} ↗</a> : item.fonte}</span></div>

    <div className="card">
      <div className="meta" style={{marginBottom:6}}>LA TUA SITUAZIONE</div>
      <div className="kv"><span className="k">Ultima volta</span><span className="v">{rec?.ultima?fmt(rec.ultima):"—"}</span></div>
      {st.next && <div className="kv"><span className="k">Prossima</span><span className="v">{fmtMY(st.next)}</span></div>}
      <div className="kv"><span className="k">Promemoria</span>
        <span className="v">
          <select className="sel" style={{padding:"4px 8px",width:"auto",fontFamily:"var(--mono)",fontSize:"1em"}}
            value={rec?.anticipo||"1m"} onChange={e=>onAnticipo(e.target.value)}>
            <option value="2s">2 settimane prima</option>
            <option value="1m">1 mese prima</option>
            <option value="2m">2 mesi prima</option>
          </select>
        </span></div>
      {docsCollegati.length>0 && <div className="kv"><span className="k">Documenti</span>
        <span className="v">{docsCollegati.length} collegat{docsCollegati.length===1?"o":"i"}</span></div>}
    </div>

    <textarea className="note" placeholder="Una nota per te (es. sede preferita, cosa ha detto il medico)…"
      value={nota} onChange={e=>setNota(e.target.value)} onBlur={()=>onNota(nota)} />

    <div style={{height:14}}/>
    {!marking ?
      <button className="btn primary" onClick={()=>setMarking(true)}>{item.asse==="C"?"Fatto questo mese":"L'ho fatto"}</button>
    : <div className="card">
        <div className="meta" style={{marginBottom:10}}>QUANDO?</div>
        <input type="date" className="txt" value={data} max={iso(oggi())} onChange={e=>setData(e.target.value)}/>
        <div style={{height:10}}/>
        <button className="btn primary" onClick={()=>{onFatto(data);setMarking(false);}}>Segna sulla rotta</button>
      </div>}
    <div style={{height:8}}/>
    <button className="btn ghost" onClick={addDoc}>Aggiungi un documento collegato</button>
    <p className="btncap">In base alla tua situazione, parlane col medico.</p>
  </>;
}

/* --------------------------- Riepilogo --------------------------- */
function Riepilogo({conStato,docs,openDett}){
  const fatti=conStato.filter(i=>i.st.key!=="mai"&&i.st.label!=="quando vuoi");
  const dafare=conStato.filter(i=>i.st.key==="mai"||i.st.key==="tardi"||i.st.key==="presto");
  const nd=id=>docs.filter(d=>d.checkId===id).length;
  const Riga=({i})=><div className="row" onClick={()=>openDett(i.id)}>
    <div className="grow"><div className="rname">{i.nome}</div>
      <div className="rmeta">{i.perTxt.toUpperCase()}{nd(i.id)?` · ${nd(i.id)} DOC`:""}</div></div>
    <span className={"pill "+i.st.key}>{i.st.label}</span></div>;
  return <>
    <h1 className="big">Riepilogo</h1>
    <p className="sub" style={{margin:"6px 0 16px"}}>Tutto in una vista sola, da aprire e chiudere.</p>
    <details className="dd" open><summary>In regola <span className="mono" style={{color:"var(--ink2)",fontSize:".85em"}}>({fatti.length})</span></summary>
      <div className="dbody" style={{color:"var(--ink)"}}>{fatti.length?fatti.map(i=><Riga i={i} key={i.id}/>):<p className="sub">Ancora niente qui: segna il primo punto dalla lista Consigli.</p>}</div>
    </details>
    <details className="dd" open><summary>Da fare o da segnare <span className="mono" style={{color:"var(--ink2)",fontSize:".85em"}}>({dafare.length})</span></summary>
      <div className="dbody" style={{color:"var(--ink)"}}>{dafare.map(i=><Riga i={i} key={i.id}/>)}</div>
    </details>
  </>;
}

/* --------------------------- Documenti --------------------------- */
function Documenti({docs,openDoc,add,fascicolo,openImp}){
  const anni=[...new Set(docs.map(d=>d.data?.slice(0,4)||"—"))].sort().reverse();
  const TIPI={referto:I.doc,vaccino:I.vax,ricevuta:I.doc,altro:I.doc};
  return <>
    <div className="apphead">
      <span className="wordmark">faro</span>
      <div className="headicons"><button className="iconbtn" onClick={openImp}>{I.gear}</button></div>
    </div>
    <h1 className="big" style={{margin:"14px 0 4px"}}>Documenti</h1>
    <p className="sub" style={{marginBottom:16}}>Referti, vaccini, ricevute. Tutto qui, tutto tuo.</p>

    <div style={{display:"flex",gap:8,marginBottom:18}}>
      <button className="btn ghost" onClick={add}>+ Aggiungi</button>
      <button className="btn secondary" onClick={fascicolo} disabled={!docs.length}>Crea fascicolo PDF</button>
    </div>

    {!docs.length && <div className="card" style={{textAlign:"center",padding:"28px 18px"}}>
      <Beacon size={54}/>
      <p className="sub" style={{marginTop:10}}>L'archivio è vuoto. Una foto appena esci dalla farmacia o dalla visita, e il documento è al sicuro qui.</p>
    </div>}

    {anni.map(a=><div key={a}>
      <div className="sectlabel">{a}</div>
      <div className="card" style={{padding:"2px 16px"}}>
        {docs.filter(d=>(d.data?.slice(0,4)||"—")===a).map(d=>
          <div className="row" key={d.id} onClick={()=>openDoc(d.id)}>
            <div className="dicon">{d.img?<img src={d.img} alt=""/>:TIPI[d.tipo]||I.doc}</div>
            <div className="grow">
              <div className="rname">{d.titolo}</div>
              <div className="rmeta">{d.tipo.toUpperCase()} · {fmt(d.data)}</div>
              {(d.checkId||d.nota)&&<div className="tags">
                {d.checkId&&<span className="tag">collegato a consiglio</span>}
                {d.nota&&<span className="tag">nota</span>}</div>}
            </div>
          </div>)}
      </div>
    </div>)}
  </>;
}

/* ------------------------- Aggiungi doc ------------------------- */
function AddDoc({preCheck,consigli,fileRef,onSave}){
  const [tipo,setTipo]=useState("referto");
  const [titolo,setTitolo]=useState("");
  const [data,setData]=useState(iso(oggi()));
  const [checkId,setCheckId]=useState(preCheck||"");
  const [nota,setNota]=useState("");
  const [img,setImg]=useState(null);
  const [busy,setBusy]=useState(false);
  async function pick(e){ const f=e.target.files?.[0]; if(!f) return;
    setBusy(true); const r=await shrink(f); setImg(r); setBusy(false);
    if(!titolo && f.name) setTitolo(f.name.replace(/\.[^.]+$/,"")); }
  return <>
    <h1 className="big">Nuovo documento</h1>
    <p className="sub" style={{margin:"6px 0 18px"}}>Una foto dalla fotocamera o un'immagine dal dispositivo (anche uno screenshot del referto arrivato via mail).</p>
    <div className="field"><div className="seg">
      {["referto","vaccino","ricevuta","altro"].map(t=>
        <button key={t} className={tipo===t?"on":""} onClick={()=>setTipo(t)}>{t[0].toUpperCase()+t.slice(1)}</button>)}
    </div></div>
    <div className="field"><label>Titolo</label>
      <input className="txt" placeholder="Es. Analisi del sangue" value={titolo} onChange={e=>setTitolo(e.target.value)}/></div>
    <div className="field"><label>Data</label>
      <input type="date" className="txt" value={data} onChange={e=>setData(e.target.value)}/></div>
    <div className="field"><label>Collega a un consiglio <span style={{fontWeight:400,color:"var(--ink2)"}}>(facoltativo)</span></label>
      <select className="sel" value={checkId} onChange={e=>setCheckId(e.target.value)}>
        <option value="">Nessuno</option>
        {consigli.map(c=><option key={c.id} value={c.id}>{c.nome}</option>)}
      </select></div>
    <div className="field"><label>Foto o file</label>
      <input ref={fileRef} type="file" accept="image/*" style={{display:"none"}} onChange={pick}/>
      <div style={{display:"flex",gap:8}}>
        <button className="btn ghost" onClick={()=>fileRef.current?.click()}>{busy?"Un attimo…":img?"Sostituisci immagine":"Scegli / scatta"}</button>
      </div>
      {img && <img src={img} alt="anteprima" style={{marginTop:10,width:"100%",borderRadius:14,border:"1px solid var(--linea)"}}/>}
    </div>
    <div className="field"><label>Nota <span style={{fontWeight:400,color:"var(--ink2)"}}>(facoltativa)</span></label>
      <textarea className="note" value={nota} onChange={e=>setNota(e.target.value)} placeholder="Qualcosa da ricordare su questo documento…"/></div>
    <button className="btn primary" disabled={!titolo}
      onClick={()=>onSave({tipo,titolo,data,checkId:checkId||null,nota,img})}>Salva nell'archivio</button>
    <p className="btncap">Il documento resta solo su questo dispositivo.</p>
  </>;
}

/* --------------------------- Doc view --------------------------- */
function DocView({d,check,onDelete}){
  const [conferma,setConferma]=useState(false);
  return <>
    <h1 className="big">{d.titolo}</h1>
    <div className="meta" style={{margin:"8px 0 14px"}}>{d.tipo.toUpperCase()} · {fmt(d.data)}</div>
    {check && <span className="pill info">{check.nome}</span>}
    {d.img && <img src={d.img} alt={d.titolo} style={{width:"100%",borderRadius:16,border:"1px solid var(--linea)",margin:"14px 0"}}/>}
    {d.nota && <div className="card"><div className="meta" style={{marginBottom:6}}>NOTA</div><p className="sub" style={{color:"var(--ink)"}}>{d.nota}</p></div>}
    {!conferma
      ? <button className="btn ghost" onClick={()=>setConferma(true)} style={{color:"var(--terra)"}}>Elimina documento</button>
      : <button className="btn secondary" style={{borderColor:"var(--terra)",color:"var(--terra)"}} onClick={onDelete}>Confermo: elimina per sempre</button>}
  </>;
}

/* --------------------------- Fascicolo --------------------------- */
function Fascicolo({docs,onPrint}){
  const [sel,setSel]=useState([]);
  const tog=id=>setSel(s=>s.includes(id)?s.filter(x=>x!==id):[...s,id]);
  return <>
    <h1 className="big">Fascicolo per il medico</h1>
    <p className="sub" style={{margin:"6px 0 16px"}}>Spunta i documenti da mettere insieme: faro genera un PDF ordinato da stampare o condividere, ad esempio per un nuovo medico.</p>
    <div className="card" style={{padding:"2px 16px"}}>
      {docs.map(d=><div className="row" key={d.id} onClick={()=>tog(d.id)}>
        <span className={"checkbox"+(sel.includes(d.id)?" on":"")}>{sel.includes(d.id)?"✓":""}</span>
        <div className="grow"><div className="rname">{d.titolo}</div>
          <div className="rmeta">{d.tipo.toUpperCase()} · {fmt(d.data)}</div></div>
      </div>)}
    </div>
    <button className="btn primary" disabled={!sel.length} onClick={()=>onPrint(sel)}>Genera PDF ({sel.length})</button>
    <p className="btncap">Si apre la stampa del sistema: scegli "Salva come PDF" o stampa su carta.</p>
  </>;
}

/* -------------------------- Impostazioni -------------------------- */
function Impostazioni({sett,setSett,backupNow,restoreRef,onRestore}){
  return <>
    <h1 className="big">Impostazioni</h1>

    <div className="sectlabel">Dimensione del testo</div>
    <div className="seg">
      {[["1","Normale"],["2","Grande"],["3","Molto grande"]].map(([v,l])=>
        <button key={v} className={sett.scala===v?"on":""} onClick={()=>setSett(s=>({...s,scala:v}))}>{l}</button>)}
    </div>
    <p className="btncap" style={{textAlign:"left"}}>Nell'app installata il testo segue anche la dimensione impostata nel telefono.</p>

    <div className="sectlabel">Backup</div>
    <div className="card" style={{marginBottom:10}}>
      <div className="kv"><span className="k">Ultimo backup</span><span className="v">{sett.lastBackup?fmt(sett.lastBackup):"MAI"}</span></div>
      <div className="kv"><span className="k">Promemoria</span><span className="v">
        <select className="sel" style={{padding:"4px 8px",width:"auto",fontFamily:"var(--mono)",fontSize:"1em"}}
          value={sett.backupCad} onChange={e=>setSett(s=>({...s,backupCad:e.target.value}))}>
          <option value="settimana">ogni settimana</option>
          <option value="mese">ogni mese</option>
          <option value="trimestre">ogni 3 mesi</option>
        </select></span></div>
    </div>
    <button className="btn ghost" onClick={backupNow}>Scarica backup (file piccolo)</button>
    <div style={{height:8}}/>
    <input ref={restoreRef} type="file" accept="application/json" style={{display:"none"}}
      onChange={e=>{const f=e.target.files?.[0]; if(f) onRestore(f);}}/>
    <button className="btn ghost" onClick={()=>restoreRef.current?.click()}>Ripristina da backup</button>
    <p className="btncap" style={{textAlign:"left"}}>Salvalo dove vuoi tu: sul dispositivo, sul tuo cloud, o mandatelo via mail. Mai sui nostri server, perché non ne abbiamo.</p>

    <div className="sectlabel">I tuoi dati</div>
    <div className="privacy">
      <Beacon size={30}/>
      <p><b>Restano qui.</b> faro non ha account e non invia nulla a nessuno: profilo, rotta e documenti vivono solo su questo dispositivo. Per questo il backup conta davvero.</p>
    </div>

    <div className="sectlabel">Sostieni il progetto</div>
    <button className="btn ghost">Offri un caffè al guardiano ☕</button>
    <p className="btncap" style={{textAlign:"left"}}>faro è indipendente. Collegamento in arrivo.</p>

    <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:6,margin:"28px 0 6px"}}>
      <Beacon size={40}/>
      <span style={{fontFamily:"var(--marca)",fontWeight:600}}>faro</span>
      <span className="meta">BY NAUTARGO · V1 CONCEPT</span>
    </div>
  </>;
}

/* --------------------------- Sheet --------------------------- */
function Sheet({children,onClose}){
  return <div className="sheetback" onClick={e=>{if(e.target===e.currentTarget)onClose();}}>
    <div className="sheet">
      <div className="grab" onClick={onClose}/>
      {children}
      <div style={{height:10}}/>
      <button className="btn secondary" onClick={onClose}>Chiudi</button>
    </div>
  </div>;
}
