// ATINGERE — importul progresului: fișiere uriașe/stricate refuzate, intrări invalide ignorate, cele valide păstrate.
// Rulare: node tests/progress-import.test.mjs   (PW_ROOT=<director cu node_modules/playwright> dacă playwright nu e instalat local)
import {createRequire} from 'module'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import {fileURLToPath} from 'node:url';
const require = createRequire(process.env.PW_ROOT || import.meta.url);
const {chromium} = require('playwright');
const APP = 'file://' + path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'atg-')); let fail = 0;
const ok = (c, n, i) => { if (c) console.log('  ok   ' + n); else { fail++; console.log('  FAIL ' + n + ' ' + (i === undefined ? '' : JSON.stringify(i))); } };
const b = await chromium.launch(); const p = await (await b.newContext({viewport: {width: 1200, height: 900}})).newPage(); const errs = []; p.on('pageerror', (e) => errs.push(String(e)));
await p.goto(APP); await p.waitForTimeout(800);
const keys = () => p.evaluate(() => Object.keys(localStorage).filter((k) => k.startsWith('atingere.p.')));
const put = (name, data) => { const f = path.join(tmp, name); fs.writeFileSync(f, data); return f; };
await p.setInputFiles('#progImpF', put('big.json', Buffer.alloc(5 * 1048576 + 10, 32))); await p.waitForTimeout(400);
ok((await keys()).length === 0, 'fișier de peste 5 MB refuzat');
await p.setInputFiles('#progImpF', put('rupt.json', '{nu e json')); await p.waitForTimeout(300);
ok((await keys()).length === 0, 'JSON stricat refuzat');
await p.setInputFiles('#progImpF', put('arr.json', JSON.stringify({app: 'ATINGERE', v: 1, progress: []}))); await p.waitForTimeout(300);
ok((await keys()).length === 0, 'progress-listă refuzat');
await p.setInputFiles('#progImpF', put('ok.json', JSON.stringify({app: 'ATINGERE', v: 1, progress: {'atingere.p.abc1': {a: 5, b: {w: 2, o: 3}, m: [{p: 1, t: 'x', d: 0}]}, 'alta.cheie': {a: 1}, 'atingere.p.zz': {a: -4}}})));
await p.waitForTimeout(400);
const k = await keys(); ok(k.includes('atingere.p.abc1') && !k.includes('alta.cheie'), 'intrarea validă păstrată, cheia străină ignorată', k);
ok(await p.evaluate(() => JSON.parse(localStorage.getItem('atingere.p.zz')).a === undefined), 'valoare negativă eliminată');
ok(errs.length === 0, 'fără erori JS', errs);
await b.close(); process.exit(fail ? 1 : 0);
