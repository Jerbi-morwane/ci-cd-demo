// LE BUILD : fabrique la version "prête à livrer" de l'appli dans le dossier dist/
const fs = require('fs');
const path = require('path');

const dist = path.join(__dirname, 'dist');
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist);

const code = fs.readFileSync(path.join(__dirname, 'src', 'facture.js'), 'utf8')
  .replace('module.exports = { totalFacture };', '');

const page = `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><title>Calcul facture</title>
<style>body{font-family:system-ui;background:#0d0e1a;color:#eee;display:grid;place-items:center;height:100vh;margin:0}
.c{background:#1a1b2e;padding:32px;border-radius:16px;width:320px}input{width:100%;padding:10px;font-size:18px;margin:8px 0;box-sizing:border-box}
#r{font-size:28px;color:#8b7cff;margin-top:12px}small{opacity:.6}</style></head>
<body><div class="c"><h2>Calcul facture — v2 🚀</h2><label>Montant HT (DT)</label>
<input id="ht" type="number" value="1000"><div id="r"></div>
<small>Version construite le ${new Date().toLocaleString('fr-FR')}</small></div>
<script>${code}
const ht=document.getElementById('ht'),r=document.getElementById('r');
function maj(){r.textContent='Total TTC : '+totalFacture(Number(ht.value)||0)+' DT'}
ht.oninput=maj;maj();</script></body></html>`;

fs.writeFileSync(path.join(dist, 'index.html'), page);
console.log('   dist/index.html fabriqué');
