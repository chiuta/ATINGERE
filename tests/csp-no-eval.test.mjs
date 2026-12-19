// Test 2026-12-19: CSP fără 'unsafe-eval'. Braille grad 2 (liblouis) trebuie să ruleze fără violații CSP: motorul se încarcă dintr-un <script src="blob:">,
// nu cu new Function. Playwright, Chromium, din file://, rețeaua blocată (nu e nevoie de ea).
// Rulare: node tests/csp-no-eval.test.mjs   (PW_ROOT=<director cu node_modules/playwright> dacă playwright nu e instalat local; CHROMIUM_PATH pentru alt Chrome)
import {createRequire} from 'module';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const require = createRequire(process.env.PW_ROOT || import.meta.url);
const {chromium} = require('playwright');
const HERE = path.dirname(fileURLToPath(import.meta.url));
const INDEX = path.join(HERE, '..', 'index.html');
const APP = 'file://' + INDEX;
let fail = 0;
const ok = (c, n, i) => { if (c) console.log('  ok   ' + n); else { fail++; console.log('  FAIL ' + n + ' ' + (i === undefined ? '' : JSON.stringify(i).slice(0, 400))); } };

/* 1) politica din pagină */
const html = fs.readFileSync(INDEX, 'utf8');
const csp = (html.match(/<meta http-equiv="Content-Security-Policy" content="([^"]*)"/) || [])[1] || '';
const scriptSrc = (csp.match(/(?:^|;)\s*script-src([^;]*)/) || [])[1] || '';
ok(!!scriptSrc, 'există script-src în CSP');
ok(!/'unsafe-eval'/.test(scriptSrc), "script-src fără 'unsafe-eval'", scriptSrc.slice(0, 80));
ok(/'wasm-unsafe-eval'/.test(scriptSrc), "script-src păstrează 'wasm-unsafe-eval' (WebAssembly pentru OCR și traducere)");
const louStart = html.indexOf('function louLoad');
ok(louStart > 0 && !/new\s+Function\s*\(/.test(html.slice(louStart, louStart + 1800)), 'louLoad nu mai folosește new Function');

/* 2) comportament în Chromium */
const EN = 'The quick brown fox jumps over the lazy dog. Reading braille is a wonderful skill, and knowledge opens every door. Through the night, the children were walking together.';
const DE = 'Das Lesen von Blindenschrift ist eine wertvolle Fähigkeit. Die Kinder gingen gemeinsam durch den Wald, obwohl es regnete.';
const b = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--no-sandbox']});
const ctx = await b.newContext({viewport: {width: 1280, height: 900}, locale: 'ro-RO'});
await ctx.route(/^https?:/, (r) => r.abort());
await ctx.addInitScript(() => {
  window.__v = [];
  document.addEventListener('securitypolicyviolation', (e) => window.__v.push(e.effectiveDirective + ' ' + e.blockedURI), true);
});
const p = await ctx.newPage();
const errs = [];
p.on('pageerror', (e) => errs.push(String(e)));
p.on('console', (m) => { if (/Refused to (evaluate|execute|load)|Content Security Policy/i.test(m.text())) errs.push('console: ' + m.text().slice(0, 200)); });
await p.goto(APP);
await p.waitForSelector('#vHome.on');

/* Sonda rulează ca script al paginii (<script src="blob:">, ca încărcătorul liblouis), nu direct în page.evaluate: evaluările din CDP sunt scutite de blocarea eval. */
const probe = await p.evaluate(() => new Promise((res) => {
  const code = 'window.__probe={};' +
    'try{(0,eval)("1");__probe.eval="allowed"}catch(e){__probe.eval=e instanceof EvalError?"blocked":"other:"+e}' +
    'try{new Function("return 1")();__probe.fn="allowed"}catch(e){__probe.fn=e instanceof EvalError?"blocked":"other:"+e}' +
    '__probe.wasm="pending";WebAssembly.compile(new Uint8Array([0,97,115,109,1,0,0,0])).then(function(){__probe.wasm="ok"},function(e){__probe.wasm="blocked:"+e.name});';
  const s = document.createElement('script');
  s.src = URL.createObjectURL(new Blob([code], {type: 'text/javascript'}));
  s.onload = () => { URL.revokeObjectURL(s.src); res('loaded'); };
  s.onerror = () => res('script-not-loaded');
  document.head.appendChild(s);
}));
ok(probe === 'loaded', 'un script blob: se poate încărca (calea folosită de liblouis și pdf.js)', probe);
await p.waitForFunction(() => window.__probe && window.__probe.wasm !== 'pending');
const pr = await p.evaluate(() => window.__probe);
ok(pr.eval === 'blocked', 'eval este blocat de politică (politica se aplică în acest browser)', pr);
ok(pr.fn === 'blocked', 'new Function este blocat de politică', pr);
ok(pr.wasm === 'ok', "WebAssembly se compilează (merge 'wasm-unsafe-eval': OCR și traducere)", pr);
await p.waitForTimeout(150);
await p.evaluate(() => { window.__v.length = 0; });   // violațiile de mai sus sunt intenționate
errs.length = 0;

async function paste(text, lang) {
  await p.evaluate(() => { document.querySelector('#paste').closest('details').open = true; document.querySelector('#status').textContent = ''; });
  await p.fill('#paste', text);
  await p.click('#btnPaste');
  await p.waitForFunction(() => /Carte încărcată/.test(document.querySelector('#status').textContent));
  await p.selectOption('#selLang', lang);
}
const cells = () => p.evaluate(() => Array.from(br.cells).join(','));
const built = () => p.waitForFunction(() => mode === 'braille' && br && br.cells && br.cells.length > 0 && br.sig);

await paste(EN, 'en');
await p.click('#goBraille'); await built();
const g1 = await cells();
await p.click('#brSet'); await p.waitForSelector('#dlgSet[open]');
await p.selectOption('#gradeSel', '2'); await p.selectOption('#g2v', 'ueb');
await p.click('#setClose');
await p.waitForFunction(() => br && br.sig && br.sig.includes('Gueb'));
const g2 = await cells();
ok(await p.evaluate(() => !!LOU && typeof LOU.FS === 'object'), 'liblouis încărcat (LOU pornit)');
ok(g1 !== g2, 'grad 2 produce alte celule decât grad 1 (engleză, UEB)');
const raw = await p.evaluate(() => ({the: louTr('en-ueb-g2.ctb', 'the'), and: louTr('en-ueb-g2.ctb', 'and'), of: louTr('en-ueb-g2.ctb', 'of'), with: louTr('en-ueb-g2.ctb', 'with')}));
ok(raw.the === '\u282e' && raw.and === '\u282f' && raw.of === '\u2837' && raw.with === '\u283e', 'contracțiile UEB: the ⠮, and ⠯, of ⠷, with ⠾', raw);

await p.click('#brBack');
await p.waitForFunction(() => mode === 'home');
await paste(DE, 'de');
await p.click('#goBraille'); await built();
const de = await p.evaluate(() => louTr('de-de-g2.ctb', 'und') || '');
ok(/^[\u2800-\u28ff]+$/.test(de), 'tabelul german de grad 2 răspunde (liblouis)', de);
ok(await p.evaluate(() => br.cells.length > 20), 'germana, grad 2: celule construite');

ok((await p.evaluate(() => window.__v)).length === 0, 'fără violații securitypolicyviolation', await p.evaluate(() => window.__v));
ok(errs.length === 0, 'fără pageerror / erori CSP în consolă', errs);
await b.close();
console.log(fail ? fail + ' eșuate' : 'toate trec');
process.exit(fail ? 1 : 0);
