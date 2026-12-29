// Prova di fumo: apre dist/index.html in un browser simulato (jsdom),
// completa l'avvio e controlla consigli, segnatura di un controllo e salvataggio.
import { JSDOM } from "jsdom";
import { readFileSync } from "node:fs";

const html = readFileSync("dist/index.html", "utf8");
const dom = new JSDOM(html, { runScripts: "dangerously", pretendToBeVisual: true, url: "https://faro.local/" });
const { window } = dom;
const doc = window.document;
const attesa = ms => new Promise(r => setTimeout(r, ms));
const premi = async el => { el.dispatchEvent(new window.MouseEvent("click", { bubbles: true })); await attesa(100); };
const clic = async testo => {
  const b = [...doc.querySelectorAll("button")].find(x => x.textContent.trim() === testo);
  if (!b) throw new Error(`pulsante non trovato: ${testo}`);
  await premi(b);
};
const ok = (cond, msg) => { if (!cond) { console.error("KO", msg); process.exit(1); } console.log("ok", msg); };
const dati = () => JSON.parse(window.localStorage.getItem("faro:v1") || "null");

await attesa(300);
ok(doc.querySelector(".splash"), "splash visibile");
await premi(doc.querySelector(".splash"));
ok(doc.body.textContent.includes("Per chi accendiamo la luce?"), "avvio, passo 1");
await clic("Per me"); await clic("Avanti");
ok(doc.body.textContent.includes("Il tuo anno di nascita"), "avvio, passo 2");
await clic("Avanti"); await clic("Femminile"); await clic("Accendi il faro");
ok(doc.body.textContent.includes("PARTI DA QUI"), "rotta vuota");
await clic("Consigli");
const nomi = [...doc.querySelectorAll(".rname")].map(e => e.textContent);
ok(nomi.includes("Screening cervice · HPV-DNA test"), "consiglio per donna di 40 anni");
ok(!nomi.includes("Autopalpazione dei testicoli"), "filtro per sesso");
ok(dati()?.profilo?.sesso === "F", "profilo salvato");
await premi([...doc.querySelectorAll(".rname")].find(e => e.textContent === "Pressione arteriosa"));
await clic("L'ho fatto"); await clic("Segna sulla rotta");
ok(dati()?.stati?.A03?.ultima, "controllo segnato e salvato");
await clic("Chiudi"); await clic("Rotta");
ok(doc.querySelector(".wp.done")?.textContent.includes("Pressione arteriosa"), "controllo visibile nella rotta");
console.log("prova superata");
process.exit(0);
