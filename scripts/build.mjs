// Costruisce dist/index.html: un unico file con React e l'app già dentro.
// Uso: npm run build
import { build } from "esbuild";
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

const pkg = JSON.parse(readFileSync("package.json", "utf8"));

const r = await build({
  entryPoints: ["src/main.jsx"],
  bundle: true,
  minify: true,
  write: false,
  format: "iife",
  target: "es2019",
  jsx: "automatic",
  define: { "process.env.NODE_ENV": '"production"' },
});
const js = r.outputFiles[0].text.replace(/<\/script/gi, "<\\/script");

const html = `<!doctype html>
<html lang="it">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#F7F0E1">
<meta name="description" content="faro: una luce sulla tua prevenzione. Consigli di prevenzione per età e sesso, archivio documenti, tutto sul tuo dispositivo.">
<title>faro</title>
<link rel="icon" href="favicon.svg" type="image/svg+xml">
</head>
<body>
<div id="root"></div>
<script>${js}</script>
</body>
</html>
`;

rmSync("dist", { recursive: true, force: true });
mkdirSync("dist");
cpSync("public", "dist", { recursive: true });
writeFileSync("dist/index.html", html);
console.log(`faro ${pkg.version}: dist/index.html (${(html.length / 1024).toFixed(0)} KB)`);
