#!/usr/bin/env node
/**
 * Verification Suite for ActsOne Studio Hub (/ & /sop/)
 * Checks zero-JS static endpoints, 56/28px STUDIO.DS shell geometry, 5-app switcher,
 * Daylight/Midnight & VI/EN/KR storage sync, SOP hashchange & checklist persistence,
 * and 0px overflow across 1440 / 1200 / 1080 / 720 / 375px.
 */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PORT = Number(process.env.VERIFY_PORT || 4399);
const BASE = `http://127.0.0.1:${PORT}`;

let fails = 0;
function check(ok, msg) {
  if (!ok) { fails++; console.error(`  [FAIL] ${msg}`); }
  else console.log(`  [PASS] ${msg}`);
}

const MIME = {
  '.html': 'text/html;charset=utf-8',
  '.js': 'application/javascript;charset=utf-8',
  '.css': 'text/css;charset=utf-8',
  '.json': 'application/json;charset=utf-8',
  '.txt': 'text/plain;charset=utf-8',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
};

const server = http.createServer((req, res) => {
  const clean = decodeURIComponent((req.url || '/').split('?')[0]).replace(/^\/+/, '');
  let fp = path.join(DIST_DIR, clean || 'index.html');
  if (fs.existsSync(fp) && fs.statSync(fp).isDirectory()) fp = path.join(fp, 'index.html');
  if (!fs.existsSync(fp)) { res.statusCode = 404; res.end('404'); return; }
  res.setHeader('Content-Type', MIME[path.extname(fp).toLowerCase()] || 'application/octet-stream');
  fs.createReadStream(fp).pipe(res);
});
await new Promise(r => server.listen(PORT, '127.0.0.1', r));

console.log('=== 1. ZERO-JS STATIC ENDPOINTS ===');
for (const ep of ['/', '/sop/', '/studio-registry.json', '/llms.txt']) {
  const r = await fetch(`${BASE}${ep}`);
  const txt = await r.text();
  check(r.ok && txt.length > 100, `HTTP ${r.status} ${ep} (${txt.length} B)`);
}

console.log('\n=== 2. HEADLESS CHROME CDP AUDIT ===');
const CDP_PORT = 9244;
const ud = `/tmp/studio-hub-verify-${Date.now()}`;
const proc = spawn(CHROME, ['--headless=new', '--disable-gpu', '--no-sandbox', `--remote-debugging-port=${CDP_PORT}`, `--user-data-dir=${ud}`, 'about:blank'], { stdio: 'ignore' });

let wsUrl = null;
for (let i = 0; i < 40; i++) {
  try {
    const list = await fetch(`http://127.0.0.1:${CDP_PORT}/json/list`).then(r => r.json());
    wsUrl = list.find(x => x.type === 'page')?.webSocketDebuggerUrl;
    if (wsUrl) break;
  } catch {}
  await new Promise(r => setTimeout(r, 150));
}

const ws = new WebSocket(wsUrl);
let id = 0;
const pend = new Map();
const listeners = new Map();
await new Promise(r => { ws.onopen = r; });
ws.onmessage = (ev) => {
  const m = JSON.parse(String(ev.data));
  if (m.id && pend.has(m.id)) {
    const { resolve, reject } = pend.get(m.id);
    pend.delete(m.id);
    if (m.error) reject(new Error(m.error.message));
    else resolve(m.result);
  } else if (m.method) {
    for (const fn of (listeners.get(m.method) || [])) fn(m.params);
  }
};
const send = (method, params = {}) => new Promise((resolve, reject) => {
  const k = ++id; pend.set(k, { resolve, reject });
  ws.send(JSON.stringify({ id: k, method, params }));
});
const on = (method, fn) => {
  const arr = listeners.get(method) || [];
  arr.push(fn);
  listeners.set(method, arr);
};
const ev = async (expression) => {
  const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.text || JSON.stringify(r.exceptionDetails));
  return r.result?.value;
};

await send('Page.enable');
await send('Network.enable');
await send('Runtime.enable');
const jsErrs = [];
const netErrs = [];
on('Runtime.exceptionThrown', p => jsErrs.push(p.exceptionDetails?.exception?.description || p.exceptionDetails?.text));
on('Network.responseReceived', p => { if (p.response.status >= 400) netErrs.push(`HTTP ${p.response.status} ${p.response.url}`); });

async function goto(rel, waitMs = 300) {
  let done;
  const p = new Promise(r => { done = r; });
  const h = () => done();
  on('Page.loadEventFired', h);
  await send('Page.navigate', { url: `${BASE}${rel}` });
  await Promise.race([p, new Promise(r => setTimeout(r, 8000))]);
  listeners.set('Page.loadEventFired', (listeners.get('Page.loadEventFired') || []).filter(x => x !== h));
  await new Promise(r => setTimeout(r, waitMs));
}

// Geometry, switcher, theme/lang sync
await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 960, deviceScaleFactor: 1, mobile: false });
await goto('/', 350);
const shell = await ev(`(() => {
  const tb = document.querySelector('.ds-topbar');
  const sb = document.querySelector('.ds-statusbar');
  const apps = Array.from(document.querySelectorAll('.ds-topbar .ds-app-btn')).map(a => a.textContent.trim());
  const cards = document.querySelectorAll('.hub-card').length;
  return { tbH: Math.round(tb.getBoundingClientRect().height), sbH: Math.round(sb.getBoundingClientRect().height), apps, cards, skin: document.documentElement.dataset.skin };
})()`);
check(shell.tbH === 56 && shell.sbH === 28 && shell.skin === 'neutral', `Shell geometry & neutral skin exact (${shell.tbH}/${shell.sbH}px, skin=${shell.skin})`);
check(shell.apps.join('|') === '~/|kv|bcpp|studio|sop' && shell.cards === 4, `5-app switcher & 4 module cards rendered`);

// Theme + lang sync writes canonical STUDIO.DS keys
await ev(`document.getElementById('theme-toggle').click()`);
await ev(`document.getElementById('lang-trigger').click()`);
await new Promise(r => setTimeout(r, 100));
await ev(`document.querySelector('[data-lang-opt="en"]').click()`);
await new Promise(r => setTimeout(r, 150));
const synced = await ev(`({ theme: localStorage.getItem('actsone_studio_theme'), lang: localStorage.getItem('actsone_studio_lang'), htmlLang: document.documentElement.lang })`);
check(synced.theme === 'dark' && synced.lang === 'en' && synced.htmlLang === 'en', `Shared storage sync works (theme=${synced.theme}, lang=${synced.lang})`);

// SOP hashchange + checklist persistence + reset
await goto('/sop/#qc', 350);
const sopHash = await ev(`document.querySelector('.ds-sb-item.is-active')?.getAttribute('href')`);
check(sopHash === '#qc', `SOP activates hash chapter on load (${sopHash})`);
await ev(`location.hash = '#design'`);
await new Promise(r => setTimeout(r, 120));
const sopHash2 = await ev(`document.querySelector('.ds-sb-item.is-active')?.getAttribute('href')`);
check(sopHash2 === '#design', `SOP updates active chapter on hashchange (${sopHash2})`);

await ev(`document.querySelector('.sop-check-row input[type="checkbox"]').click()`);
await goto('/sop/', 300);
const kept = await ev(`document.querySelector('.sop-check-row input[type="checkbox"]').checked === true`);
await ev(`document.querySelector('.sop-sb-foot button').click()`);
const cleared = await ev(`document.querySelector('.sop-check-row input[type="checkbox"]').checked === false`);
check(kept && cleared, `SOP checklist persists across reload and resets cleanly`);

// Responsive breakpoints
for (const [w, mob] of [[1440, false], [1200, false], [1080, false], [720, false], [375, true]]) {
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: 900, deviceScaleFactor: 1, mobile: mob });
  for (const r of ['/', '/sop/']) {
    await goto(r, 220);
    const ov = await ev(`Math.max(0, document.documentElement.scrollWidth - document.documentElement.clientWidth)`);
    check(ov === 0, `Overflow ${w}px on ${r}: ${ov}px`);
  }
}

check(jsErrs.length === 0, `Zero JS runtime errors (${jsErrs.length})`);
check(netErrs.length === 0, `Zero HTTP >=400 errors (${netErrs.length})`);

ws.close();
proc.kill();
server.close();
await new Promise(r => setTimeout(r, 250));
try { fs.rmSync(ud, { recursive: true, force: true }); } catch {}

console.log(`\n=== SUMMARY: ${fails === 0 ? 'ALL CHECKS PASSED' : `${fails} FAILURE(S)`} ===`);
process.exit(fails === 0 ? 0 : 1);
