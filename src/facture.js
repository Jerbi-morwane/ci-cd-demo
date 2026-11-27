// LE CODE DE L'APPLI : calcule le total d'une facture (exemple Chantya)
// Total TTC = HT + TVA 19 % + timbre fiscal 1 DT

const TVA = 0.19;
const TIMBRE = 1;

function totalFacture(montantHT) {
  const tva = montantHT * TVA;
  const total = montantHT + tva + TIMBRE;
  return Math.round(total * 1000) / 1000; // arrondi au millime
}

module.exports = { totalFacture };
