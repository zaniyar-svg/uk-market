/* Run with: node validate-products.js */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const source = fs.readFileSync(path.join(__dirname, 'local.js'), 'utf8');
const context = {};
vm.runInNewContext(source + '\nthis.__products = localProducts;', context);
const products = context.__products;
const allowed = new Set(['snacks','biscuits','cakes','sweets','drinks','soda','energy','water','juice','wafers','tea','fruit','fresh','pantry']);
const seen = new Set();
const issues = [];
for (const [index, p] of products.entries()) {
  const label = `#${index + 1} ${p.en || p.name || '(unnamed)'}`;
  if (!p.id) issues.push(`${label}: missing id`);
  else if (seen.has(p.id)) issues.push(`${label}: duplicate id ${p.id}`);
  else seen.add(p.id);
  if (!p.en && !p.name) issues.push(`${label}: missing product name`);
  if (!allowed.has(p.category)) issues.push(`${label}: unsupported category ${p.category}`);
  if (p.price !== null && (!Number.isFinite(p.price) || p.price < 0)) issues.push(`${label}: price must be a non-negative number or null`);
  if (!p.img) issues.push(`${label}: missing image path`);
  else if (!fs.existsSync(path.join(__dirname, p.img))) issues.push(`${label}: image file not found (${p.img})`);
}
console.log(`Checked ${products.length} products.`);
if (issues.length) {
  console.log(`Found ${issues.length} issue(s):`);
  for (const issue of issues) console.log(`- ${issue}`);
  process.exitCode = 1;
} else {
  console.log('All product records passed validation.');
}
