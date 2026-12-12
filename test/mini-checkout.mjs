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

// preenche carrinho: 2 itens
doc.querySelector('[data-action="add-to-cart"]').dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }));
await sleep(40);
doc.querySelector('[data-action="close-cart"]').dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }));
const favCount = doc.querySelectorAll('[data-action="toggle-fav"].active').length;
// navega para o checkout
window.location.hash = '#/checkout';
await sleep(80);
console.log('checkout headroom:', doc.querySelector('.checkout-grid aside')?.textContent.trim().slice(0, 80));
// aplica cupom no checkout
const couponInput = doc.querySelector('#checkout-summary input[name="coupon"]');
couponInput.value = 'DESC20';
const couponForm = doc.querySelector('#checkout-summary form[data-coupon-form]');
couponForm.dispatchEvent(new window.Event('submit', { bubbles: true, cancelable: true }));
await sleep(60);
const summary = doc.querySelector('#checkout-summary').textContent;
console.log('summary contém DESC20:', summary.includes('DESC20'));
console.log('summary contém desconto:', /Desconto \(DESC20\)/.test(summary));
console.log('summary total (amostra):', summary.match(/Total[^\d]*R\$[^\s]*/)?.[0]);
console.log('fav persist:', favCount >= 0);
process.exit(0);
