import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { mealBill } from '../web/js/model.js';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'web/data/study.json'), 'utf8'));
const rows = data.regimes.map(r=>({ ...r, ...mealBill(100, r.infl, r.tip, r.tax) }));
const jumpTip = (rows[3].tip / rows[1].tip - 1) * 100;
fs.writeFileSync(path.join(root, 'results/results.csv'), ['regime,subtotal,tax,tip,total', ...rows.map(r=>`${r.id},${r.sub.toFixed(2)},${r.tax.toFixed(2)},${r.tip.toFixed(2)},${r.total.toFixed(2)}`)].join('\n') + '\n');
fs.writeFileSync(path.join(root, 'results/RESULTS.md'), [
  '# Results — Tipping Inflation Compounding Math', '',
  `Moving from a **2015 $100 meal (15% tip)** to **+25% menu inflation + 22% tablet preset** lifts the tip from **$15.00 to $${rows[3].tip.toFixed(2)} (+${jumpTip.toFixed(1)}%)** and pushes the checkout bill from **$123.00 to $${rows[3].total.toFixed(2)} (+${((rows[3].total/123-1)*100).toFixed(1)}%)**.`, '',
  '## What This Calculation Cannot Say',
  '- Tablet screens that calculate tip *on top of sales tax* add another ~1–2 pp hidden surcharge.',
  '- Real tip wages and employer cost pressures vary sharply by US state / Canadian province.', ''
].join('\n'));
console.log('Wrote tipping inflation results');
