const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const regions = vm.runInNewContext(
  fs.readFileSync(path.join(__dirname, 'catalog.js'), 'utf8') + '\nJSON.stringify(regions)'
);
const catalog = JSON.parse(regions);
const dishes = catalog.flatMap(region => region.items);
assert.equal(catalog.length, 12);
assert.equal(dishes.length, 150);
assert.equal(new Set(dishes.map(d => d.id)).size, dishes.length);
for (const dish of dishes) {
  assert.ok(dish.id && dish.name && dish.description && dish.photoTitle);
  assert.ok(['V','E','N'].includes(dish.diet), dish.id);
  assert.ok(['light','spicy','creamy','rich'].includes(dish.flavor), dish.id);
  assert.ok(!dish.embeddedPhoto);
}
console.log('PASS: 150 dishes, 12 collections, unique IDs, valid filters and no embedded photographs.');
