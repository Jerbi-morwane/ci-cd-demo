// LES TESTS : des vérifications automatiques "si je donne X, je dois obtenir Y"
const test = require('node:test');
const assert = require('node:assert');
const { totalFacture } = require('../src/facture.js');

test('Facture de 1000 DT HT => 1191 DT (1000 + 190 TVA + 1 timbre)', () => {
  assert.strictEqual(totalFacture(1000), 1191);
});

test('Facture de 0 DT => seulement le timbre, 1 DT', () => {
  assert.strictEqual(totalFacture(0), 1);
});

test('Facture de 250,5 DT HT => 299,095 DT', () => {
  assert.strictEqual(totalFacture(250.5), 299.095);
});
