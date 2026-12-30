import { readFileSync, writeFileSync } from 'node:fs';
import { validate, render } from './lib.mjs';

const root = new URL('../', import.meta.url);
const entries = JSON.parse(readFileSync(new URL('data/domains.json', root), 'utf8'));
const errors = validate(entries);
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}

const check = process.argv.includes('--check');
let stale = false;
for (const [path, contents] of Object.entries(render(entries))) {
  const url = new URL(path, root);
  if (!check) {
    writeFileSync(url, contents);
  } else if (readFileSync(url, 'utf8') !== contents) {
    console.error(`${path} is out of date. Run: npm run build`);
    stale = true;
  }
}
if (stale) process.exit(1);
console.log(`${entries.length} domains ${check ? 'checked' : 'built'}`);
