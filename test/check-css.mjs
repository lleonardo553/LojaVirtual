import { JSDOM } from 'jsdom';
import { readFileSync } from 'node:fs';
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8').replace(/<script[^>]*><\/script>/g, '');
const dom = new JSDOM(html, { url: 'http://localhost:8080/#/', runScripts: 'outside-only', pretendToBeVisual: true });
const { window } = dom;
for (const key of ['window','document','location','history','localStorage','sessionStorage','getComputedStyle','Node','Element','HTMLElement','MouseEvent','Event','CustomEvent','MutationObserver','performance','requestAnimationFrame','cancelAnimationFrame']) {
  if (window[key] !== undefined && globalThis[key] === undefined) globalThis[key] = window[key];
}
globalThis.innerWidth = window.innerWidth; globalThis.innerHeight = window.innerHeight;
globalThis.requestAnimationFrame = window.requestAnimationFrame?.bind(window) || ((cb) => setTimeout(() => cb(Date.now()), 0));
await import('../js/app.js');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const doc = window.document;
const css = readFileSync(new URL('../css/main.css', import.meta.url), 'utf8');
const liveClasses = new Set();
const collect = (html, src) => {
  const re = /class="([^"]+)"/g; let m;
  while ((m = re.exec(html))) m[1].split(/\s+/).filter(Boolean).forEach((c) => liveClasses.add(c));
};
for (const hash of ['#/','#/loja','#/favoritos','#/produto/marketing-master','#/afiliados','#/checkout']) {
  window.location.hash = hash;
  await sleep(60);
  collect(doc.getElementById('app').innerHTML, hash);
  collect(doc.getElementById('cart-drawer').innerHTML, hash + '::drawer');
  collect(doc.querySelector('.mobile-nav').innerHTML, hash + '::nav');
}
// header
collect(doc.querySelector('.site-header').innerHTML, 'header');
collect(doc.querySelector('.footer').innerHTML, 'footer');
collect(doc.body.innerHTML, 'body');
const unusedCss = new Set();
for (const m of css.matchAll(/\.([a-z][\w-]*)/g)) unusedCss.add(m[1]);
const missing = [...liveClasses].filter((c) => !unusedCss.has(c) && !['active','open','pop','spin','out','invalid','show','error','success','info','open'].includes(c));
const stale = [...unusedCss].filter((c) => !liveClasses.has(c) && !['rating-row','active','open'].includes(c));
console.log('Classes usadas no HTML mas SEM CSS:', missing.length ? missing.join(', ') : 'nenhuma');
console.log('\nClasses no CSS mas não usadas em HTML (amostra):', stale.slice(0, 40).join(', '));
process.exit(0);
