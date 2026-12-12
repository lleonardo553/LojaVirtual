/* Smoke test — executa a SPA dentro do jsdom e exercita os fluxos principais */
import { JSDOM } from 'jsdom';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8')
  // deixa jsdom renderizar sem os <script> externos nem âncoras reais
  .replace(/<script[^>]*><\/script>/g, '');

const dom = new JSDOM(html, {
  url: 'http://localhost:8080/',
  runScripts: 'outside-only',
  pretendToBeVisual: true,
});

const { window } = dom;
for (const key of ['window', 'document', 'location', 'history', 'localStorage', 'sessionStorage', 'getComputedStyle', 'Node', 'Element', 'HTMLElement', 'MouseEvent', 'KeyboardEvent', 'Event', 'CustomEvent', 'MutationObserver', 'performance', 'requestAnimationFrame', 'cancelAnimationFrame']) {
  if (window[key] !== undefined) globalThis[key] = window[key];
}
globalThis.innerWidth = window.innerWidth;
globalThis.innerHeight = window.innerHeight;
globalThis.requestAnimationFrame = window.requestAnimationFrame?.bind(window) || ((cb) => setTimeout(() => cb(Date.now()), 0));
globalThis.cancelAnimationFrame = window.cancelAnimationFrame?.bind(window) || clearTimeout;

const assert = (cond, msg) => {
  if (!cond) {
    console.error('  ❌ FALHOU:', msg);
    process.exitCode = 1;
  } else {
    console.log('  ✅', msg);
  }
};

console.log('Importe js/app.js ...');
await import('../js/app.js');

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const doc = window.document;

function click(sel) {
  const el = doc.querySelector(sel);
  if (!el) throw new Error(`Elemento não encontrado: ${sel}`);
  el.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true, composed: true }));
  return el;
}
function setHash(h) {
  window.location.hash = h;
}

console.log('\n[1] Render Home');
await sleep(50);
assert(doc.getElementById('app').textContent.includes('Escale'), 'página inicial renderizada');
assert(doc.querySelector('.hero h1'), 'hero com headline');
assert(doc.querySelectorAll('.product-card').length >= 4, `featured: ${doc.querySelectorAll('.product-card').length} cards`);
assert(doc.getElementById('countdown'), 'countdown presente');
assert(doc.querySelectorAll('.chip-row a').length >= 9, `categorias: ${doc.querySelectorAll('.chip-row a').length}`);
// promo bar duplicada
assert(doc.getElementById('promo-track').innerHTML.split('span').length > 10, 'promo bar duplicada para loop');

console.log('\n[2] Header — badge de favoritos');
const favBtns = doc.querySelectorAll('.product-card .fav-btn');
assert(favBtns.length >= 4, 'botões de favorito presentes');
click('.product-card .fav-btn');
await sleep(30);
assert(doc.getElementById('fav-badge').textContent.trim() === '1', `favoritos badge=${doc.getElementById('fav-badge').textContent}`);

console.log('\n[3] Favoritos página');
setHash('#/favoritos');
await sleep(30);
assert(doc.querySelector('.page-head h1').textContent.includes('favoritos'), 'página de favoritos');
assert(doc.querySelectorAll('.product-card').length === 1, '1 produto nos favoritos');

console.log('\n[4] Adicionar ao carrinho');
setHash('#/loja');
await sleep(30);
click('.product-card .btn-primary'); // Comprar
await sleep(30);
assert(doc.getElementById('cart-drawer').classList.contains('open'), 'drawer aberto após compra');
assert(doc.getElementById('cart-badge').textContent.trim() === '1', 'carrinho badge = 1');
assert(doc.getElementById('cart-drawer').textContent.includes('Seu carrinho'), 'drawer renderizado');

console.log('\n[5] Cupom válido');
const input = doc.querySelector('[data-coupon-root] input[name="coupon"]');
assert(input, 'input de cupom presente');
input.value = 'PROMO10';
doc.querySelector('[data-coupon-root] form').dispatchEvent(new window.Event('submit', { bubbles: true, cancelable: true }));
await sleep(50);
const drawerText = doc.getElementById('cart-drawer').textContent;
assert(drawerText.includes('PROMO10'), 'cupom PROMO10 aplicado');
assert(doc.getElementById('cart-drawer').textContent.includes('Desconto') || drawerText.includes('10%'), 'linha de desconto no carrinho');

console.log('\n[6] Cupom inválido');
const form2 = doc.querySelector('[data-coupon-root] form');
if (form2) {
  const inp = form2.querySelector('input[name="coupon"]');
  inp.value = 'INVALIDO999';
  form2.dispatchEvent(new window.Event('submit', { bubbles: true, cancelable: true }));
  await sleep(30);
  assert(doc.getElementById('cart-drawer').textContent.includes('inválido'), 'cupom inválido com feedback');
} else {
  // após cupom aplicado, o form é substituído pelo coupon-ok
  const removeBtn = doc.querySelector('[data-coupon-root] [data-action="remove-coupon"]');
  if (removeBtn) { click('[data-coupon-root] [data-action="remove-coupon"]'); await sleep(50); }
  const form3 = doc.querySelector('[data-coupon-root] form');
  if (form3) {
    form3.querySelector('input[name="coupon"]').value = 'INVALIDO999';
    form3.dispatchEvent(new window.Event('submit', { bubbles: true, cancelable: true }));
    await sleep(30);
    assert(doc.getElementById('cart-drawer').textContent.includes('inválido'), 'cupom inválido após remoção');
  } else {
    throw new Error('carrinho não renderiza form de cupom');
  }
}

console.log('\n[7] Checkout');
// fecha drawer e navega
click('[data-action="close-cart"]');
await sleep(30);
setHash('#/checkout');
await sleep(60);
assert(doc.querySelector('.checkout-card'), 'checkout renderizado');
assert(doc.getElementById('checkout-summary'), 'resumo do pedido renderizado');
const submitBtn = doc.getElementById('checkout-submit');
assert(submitBtn, 'botão de finalizar presente');
// preenche formulário
doc.getElementById('input-name').value = 'Teste Arena';
doc.getElementById('input-email').value = 'teste@arena.app';
doc.getElementById('checkout-form').dispatchEvent(new window.Event('submit', { bubbles: true, cancelable: true }));
await sleep(2100);
assert(doc.querySelector('.thanks-check'), 'página de confirmação renderizada');
assert(doc.getElementById('app').textContent.includes('Pedido confirmado'), 'confirmação presente');
assert(doc.getElementById('app').textContent.includes('ESC-'), 'código de pedido exibido');

console.log('\n[8] Home após checkout (carrinho zerado)');
setHash('#/');
await sleep(60);
assert(doc.getElementById('cart-badge').textContent.trim() === '', 'carrinho zerado após checkout');

console.log('\n[9] Páginas auxiliares');
setHash('#/afiliados');
await sleep(50);
assert(doc.getElementById('app').textContent.includes('afiliado'), 'página de afiliados renderizada');
assert(doc.querySelector('[data-action="copy-affiliate-link"]'), 'botão de copiar link afiliado presente');

setHash('#/produto/codelab');
await sleep(50);
assert(doc.querySelector('.detail-grid'), 'página de detalhe renderizada');
assert(doc.getElementById('app').textContent.includes('CodeLab'), 'título do produto');

setHash('#/');
await sleep(50);

console.log('\n[10] 404');
setHash('#/rota-inexistente');
await sleep(50);
assert(doc.getElementById('app').textContent.includes('Página não encontrada'), '404 renderizado');

console.log('\nSmoke test concluído.');
process.exit(process.exitCode || 0);
