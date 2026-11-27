// SIMULATION LOCALE : fait exactement ce que GitHub ferait avec pipeline.yml,
// mais sur ton PC, pour voir chaque étape s'afficher.
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const ici = __dirname;
const prod = path.join(ici, 'serveur-prod'); // fait semblant d'être le serveur en ligne

function etape(nom, action) {
  process.stdout.write(`\n▶ ${nom}\n`);
  try {
    action();
    console.log(`   ✅ OK`);
  } catch (e) {
    console.log(`   ❌ ÉCHEC`);
    if (e.stdout) console.log(e.stdout.toString().split('\n').filter(l => /not ok|expected|actual/.test(l)).map(l => '   ' + l.trim()).join('\n'));
    console.log('\n⛔ PIPELINE ARRÊTÉE — rien n\'a été mis en ligne. Le site actuel reste intact.\n');
    process.exit(1);
  }
}

console.log('═══ PIPELINE déclenchée (comme après un git push) ═══');

etape('1. Récupérer le code', () => {});
etape('2. Vérifier les outils (Node.js)', () => execSync('node --version'));
etape('3. Lancer les tests automatiques', () => execSync('node --test test/facture.test.js', { cwd: ici, stdio: 'pipe' }));
etape('4. Build : fabriquer la version livrable', () => console.log(execSync('node build.js', { cwd: ici }).toString().trimEnd()));
etape('5. Déployer sur le "serveur"', () => {
  fs.mkdirSync(prod, { recursive: true });
  fs.copyFileSync(path.join(ici, 'dist', 'index.html'), path.join(prod, 'index.html'));
});

console.log('\n🚀 PIPELINE VERTE — nouvelle version en ligne : serveur-prod/index.html\n');
