/* ============================================================
   ESCALA — Loja de Infoprodutos
   SPA (hash-based routing)
   ============================================================ */

import {
  PRODUCTS, CATEGORIES, COUPONS, TESTIMONIALS, REVIEWS, AFFILIATE, BRAND,
  getProduct, categoryName, discountPercent, installmentValue, formatBRL,
} from './data.js';

/* ----------------------------------------------------------
   Ícones SVG (estilo lucide, stroke currentColor)
   ---------------------------------------------------------- */
const svg = (inner, filled) =>
  `<svg viewBox="0 0 24 24" fill="${filled ? 'currentColor' : 'none'}" stroke="${filled ? 'none' : 'currentColor'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;

const ICONS = {
  search: svg('<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>'),
  cart: svg('<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>'),
  heart: svg('<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>'),
  heartFilled: svg('<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>', true),
  star: svg('<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>', true),
  chevronRight: svg('<polyline points="9 18 15 12 9 6"/>'),
  chevronDown: svg('<polyline points="6 9 12 15 18 9"/>'),
  zap: svg('<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>'),
  shield: svg('<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>'),
  check: svg('<polyline points="20 6 9 17 4 12"/>'),
  checkCircle: svg('<circle cx="12" cy="12" r="10"/><polyline points="8 12.5 11 15.5 16 9"/>'),
  x: svg('<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>'),
  plus: svg('<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>'),
  minus: svg('<line x1="5" y1="12" x2="19" y2="12"/>'),
  trash: svg('<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/>'),
  copy: svg('<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>'),
  sparkles: svg('<path d="M12 3l1.9 5.7L19.6 10l-5.7 1.9L12 17.6l-1.9-5.7L4.4 10l5.7-1.3z"/><path d="M19 15l.9 2.6 2.6.9-2.6.9L19 22l-.9-2.6-2.6-.9 2.6-.9z"/><path d="M5 15l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>', true),
  trending: svg('<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>'),
  wallet: svg('<path d="M19 7V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-9"/><path d="M17 15v3.5a1.5 1.5 0 0 0 3 0V15"/>'),
  globe: svg('<circle cx="12" cy="12" r="10"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/><line x1="2" y1="12" x2="22" y2="12"/>'),
  code: svg('<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>'),
  camera: svg('<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>'),
  flame: svg('<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>'),
  'heart-pulse': svg('<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.23"/>'),
  mountain: svg('<path d="m8 3 4 8 5-5 5 15H2L8 3z"/>'),
  users: svg('<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>'),
  percent: svg('<line x1="19" y1="5" x2="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>'),
  gift: svg('<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5"/>'),
  tag: svg('<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r="1"/>'),
  arrowRight: svg('<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>'),
  arrowUpRight: svg('<line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/>'),
  mail: svg('<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/>'),
  creditCard: svg('<rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/>'),
  pix: svg('<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6.5 12h.01"/><path d="M17.5 12h.01"/>'),
  lock: svg('<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>'),
  info: svg('<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>'),
  ticket: svg('<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2"/><path d="M13 11v2"/><path d="M13 17v2"/>'),
  clock: svg('<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>'),
  award: svg('<circle cx="12" cy="8" r="6"/><path d="M15.5 13 17 22l-5-3-5 3 1.5-9"/>'),
  package: svg('<path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>'),
  menu: svg('<line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/>'),
  link: svg('<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>'),
  refresh: svg('<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M3 21v-5h5"/>'),
  message: svg('<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>'),
  send: svg('<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>'),
  user: svg('<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>'),
  instagram: svg('<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4.5"/><circle cx="17.6" cy="6.4" r="0.9" fill="currentColor" stroke="none"/>'),
  youtube: svg('<path d="M2.5 17a24 24 0 0 1 0-10 2.45 2.45 0 0 1 1.65-1.65C5.4 3.6 9 3 12 3s6.6.6 7.85 2.35A2.45 2.45 0 0 1 21.5 7a24 24 0 0 1 0 10 2.45 2.45 0 0 1-1.65 1.65C18.6 20.4 15 21 12 21s-6.6-.6-7.85-2.35A2.45 2.45 0 0 1 2.5 17z"/><polygon points="10 9 15 12 10 15 10 9"/>'),
  tiktok: svg('<path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/>'),
};

function icon(name) {
  return ICONS[name] || '';
}

function categoryIcon(id) {
  const c = CATEGORIES.find((c) => c.id === id);
  return c ? c.icon : 'sparkles';
}

/* ----------------------------------------------------------
   Estado e persistência
   ---------------------------------------------------------- */
const LS_CART = 'escala:cart';
const LS_FAVS = 'escala:favs';
const LS_COUPON = 'escala:coupon';
const LS_PROMO = 'escala:promo-end';

function loadCart() {
  try { return JSON.parse(localStorage.getItem(LS_CART) || '{}') || {}; } catch (e) { return {}; }
}
function loadFavs() {
  try { return JSON.parse(localStorage.getItem(LS_FAVS) || '[]') || []; } catch (e) { return []; }
}
function loadCoupon() {
  return localStorage.getItem(LS_COUPON) || null;
}

const state = {
  cart: loadCart(),
  favs: loadFavs(),
  coupon: loadCoupon(),
  catalogQuery: '',
  catalogSort: 'relevance',
  catalogCat: null,
};

function saveCart() { localStorage.setItem(LS_CART, JSON.stringify(state.cart)); }
function saveFavs() { localStorage.setItem(LS_FAVS, JSON.stringify(state.favs)); }
function saveCoupon() {
  if (state.coupon) localStorage.setItem(LS_COUPON, state.coupon);
  else localStorage.removeItem(LS_COUPON);
}

function cartCount() { return Object.values(state.cart).reduce((a, b) => a + b, 0); }
function cartSubtotal() {
  return Object.entries(state.cart).reduce((sum, [id, qty]) => {
    const p = getProduct(id);
    return sum + (p ? p.price * qty : 0);
  }, 0);
}
function couponPct() {
  if (!state.coupon || !COUPONS[state.coupon]) return 0;
  return COUPONS[state.coupon].percent;
}
function couponDiscount() { return cartSubtotal() * (couponPct() / 100); }
function cartTotal() { return Math.max(0, cartSubtotal() - couponDiscount()); }
function isFav(id) { return state.favs.includes(id); }

/* ----------------------------------------------------------
   Utilitários
   ---------------------------------------------------------- */
function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function starsRow(rating) {
  const pct = Math.max(0, Math.min(100, (rating / 5) * 100));
  const five = ICONS.star + ICONS.star + ICONS.star + ICONS.star + ICONS.star;
  return `<span class="stars" role="img" aria-label="${rating} de 5 estrelas"><span class="stars-bg">${five}</span><span class="stars-fg" style="width:${pct}%">${five}</span></span>`;
}

function badgeTag(badge) {
  const map = {
    'mais-vendido': { cls: 'amber', label: 'Mais vendido' },
    'oferta': { cls: 'green', label: 'Oferta' },
    'novo': { cls: 'violet', label: 'Novo' },
    'exclusivo': { cls: 'pink', label: 'Exclusivo' },
  };
  const b = map[badge] || { cls: 'amber', label: badge };
  return `<span class="badge-tag ${b.cls}">${b.label}</span>`;
}

function initials(name) {
  return name.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase();
}

function fmtSales(n) {
  if (n >= 1000) {
    const v = (n / 1000).toFixed(1).replace('.', ',');
    return (v.endsWith(',0') ? v.slice(0, -2) : v) + ' mil';
  }
  return String(n);
}

function fmtNumber(n) {
  return new Intl.NumberFormat('pt-BR').format(n);
}

function currentView() {
  const { segs } = parseHash();
  return segs[0] || 'home';
}

function safeImg(src, alt) {
  return `<img src="${src}" alt="${esc(alt)}" loading="lazy" onerror="this.style.display='none'">`;
}

/* ----------------------------------------------------------
   Toasts
   ---------------------------------------------------------- */
function toast(type, message) {
  const wrap = document.getElementById('toasts');
  if (!wrap) return;
  const el = document.createElement('div');
  el.className = `toast ${type || 'info'}`;
  const ic = type === 'success' ? 'checkCircle' : type === 'error' ? 'x' : 'info';
  el.innerHTML = `${icon(ic)}<span>${esc(message)}</span>`;
  wrap.appendChild(el);
  setTimeout(() => {
    el.classList.add('out');
    setTimeout(() => el.remove(), 320);
  }, 3200);
}

/* ----------------------------------------------------------
   Confetti
   ---------------------------------------------------------- */
function fireConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  canvas.style.width = window.innerWidth + 'px';
  canvas.style.height = window.innerHeight + 'px';
  ctx.scale(dpr, dpr);
  const colors = ['#ffc24b', '#ff8a3c', '#8b5cf6', '#4ade80', '#ff5fa2', '#ffffff'];
  const W = window.innerWidth, H = window.innerHeight;
  const parts = Array.from({ length: 160 }, () => ({
    x: Math.random() * W,
    y: -20 - Math.random() * H * 0.4,
    vx: (Math.random() - 0.5) * 3,
    vy: 2.2 + Math.random() * 3.4,
    w: 6 + Math.random() * 7,
    h: 8 + Math.random() * 8,
    rot: Math.random() * Math.PI * 2,
    vr: (Math.random() - 0.5) * 0.22,
    color: colors[Math.floor(Math.random() * colors.length)],
  }));
  const start = performance.now();
  const duration = 2800;
  function frame(now) {
    const t = now - start;
    ctx.clearRect(0, 0, W, H);
    let alive = 0;
    for (const p of parts) {
      p.x += p.vx + Math.sin((t + p.rot * 1000) / 300) * 0.6;
      p.y += p.vy;
      p.vy += 0.045;
      p.rot += p.vr;
      if (p.y < H + 40) alive++;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = Math.max(0, 1 - t / duration);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    }
    if (t < duration && alive > 0) requestAnimationFrame(frame);
    else ctx.clearRect(0, 0, W, H);
  }
  requestAnimationFrame(frame);
}

/* ----------------------------------------------------------
   Parser de rota + renderização
   ---------------------------------------------------------- */
let cleanupFn = null;

function parseHash() {
  const raw = location.hash.replace(/^#\/?/, '');
  const [pathPart, qs] = raw.split('?');
  return { segs: pathPart.split('/').filter(Boolean), params: new URLSearchParams(qs || '') };
}

let lastView = 'home';

function render() {
  if (cleanupFn) { cleanupFn(); cleanupFn = null; }
  const { segs, params } = parseHash();
  const view = segs[0] || 'home';
  lastView = view;
  const app = document.getElementById('app');

  if (view === 'loja') {
    state.catalogCat = params.get('cat') || null;
    state.catalogSort = params.get('sort') || 'relevance';
    state.catalogQuery = params.get('q') || '';
  }

  let html = '';
  if (view === 'loja') html = renderCatalog();
  else if (view === 'produto') html = renderDetail(segs[1]);
  else if (view === 'favoritos') html = renderFavorites();
  else if (view === 'afiliados') html = renderAffiliate();
  else if (view === 'checkout') html = renderCheckout();
  else if (view === 'obrigado') html = renderThanks();
  else if (view === 'home' || view === '') html = renderHome();
  else html = renderNotFound();

  app.innerHTML = `<div class="page-enter">${html}</div>`;
  try { window.scrollTo(0, 0); } catch (e) {}
  afterRender(view);
}

function afterRender(view) {
  if (view === 'home') startCountdown();
  if (view === 'obrigado') fireConfetti();
  if (view === 'loja') updateCatalogGrid();
  if (view === 'checkout') wireCheckoutForm();
  updateCartUI();
  updateHeader(view);
}

function updateCartUI() {
  renderCartDrawer();
  updateHeader(lastView);
}

function updateHeader(view) {
  const navMap = { home: 'home', loja: 'loja', favoritos: 'favoritos', afiliados: 'afiliados' };
  const active = navMap[view] || (view === 'produto' || view === 'checkout' || view === 'obrigado' ? 'loja' : null);
  document.querySelectorAll('.main-nav a[data-nav]').forEach((a) => {
    a.classList.toggle('active', a.dataset.nav === active);
  });
  const cartBadge = document.getElementById('cart-badge');
  const favBadge = document.getElementById('fav-badge');
  const cc = cartCount();
  const fc = state.favs.length;
  if (cartBadge) cartBadge.textContent = cc > 0 ? String(cc) : '';
  if (favBadge) favBadge.textContent = fc > 0 ? String(fc) : '';
}

/* ----------------------------------------------------------
   Cards / componentes
   ---------------------------------------------------------- */
function productCard(p) {
  const disc = discountPercent(p);
  const inst = installmentValue(p);
  const fav = isFav(p.id);
  return `
  <article class="product-card">
    <div class="thumb">
      <a href="#/produto/${p.id}" aria-label="${esc(p.title)}">${safeImg(p.image, p.title)}</a>
      ${badgeTag(p.badge)}
      <button class="fav-btn ${fav ? 'active' : ''}" data-action="toggle-fav" data-id="${p.id}" aria-label="${fav ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}" aria-pressed="${fav}">
        ${fav ? icon('heartFilled') : icon('heart')}
      </button>
    </div>
    <div class="body">
      <div class="kicker-top">
        <span class="cat">${esc(categoryName(p.category))}</span>
        <span class="sales-mini">${fmtSales(p.sales)} vendidos</span>
      </div>
      <a href="#/produto/${p.id}"><h3 class="title">${esc(p.title)}</h3></a>
      <div class="rating-row">${starsRow(p.rating)}<strong>${p.rating.toFixed(1).replace('.', ',')}</strong><span>(${fmtNumber(p.reviews)})</span></div>
      <div class="spacer"></div>
      <div class="price-row">
        <span class="now">${formatBRL(p.price)}</span>
        <span class="old">${formatBRL(p.oldPrice)}</span>
        <span class="cut">-${disc}%</span>
      </div>
      <div class="installments">em ${p.installments}x ${formatBRL(inst)} sem juros</div>
      <div class="actions">
        <button class="btn btn-primary btn-sm" data-action="add-to-cart" data-id="${p.id}">${icon('cart')} Comprar</button>
        <a class="btn btn-ghost btn-sm" href="#/produto/${p.id}">Ver mais ${icon('arrowRight')}</a>
      </div>
    </div>
  </article>`;
}

function couponBlockHTML(formId) {
  const ok = state.coupon && COUPONS[state.coupon];
  return `
    <div data-coupon-root>
      ${ok ? `
        <div class="coupon-ok">
          ${icon('check')}
          <span>Cupom ${esc(state.coupon)} aplicado — ${COUPONS[state.coupon].label}</span>
          <button type="button" data-action="remove-coupon">${icon('x')} Remover</button>
        </div>
      ` : `
        <form id="${formId}" data-coupon-form style="margin-top:1rem" novalidate>
          <div class="coupon-box">
            <input type="text" name="coupon" placeholder="CÓDIGO DE DESCONTO" aria-label="Código do cupom" autocomplete="off" spellcheck="false">
            <button class="btn btn-ghost btn-sm" type="submit">${icon('tag')} Aplicar</button>
          </div>
          <p class="coupon-hint">Cupons de teste: <button type="button" data-action="fill-coupon" data-code="PROMO10">PROMO10</button> · <button type="button" data-action="fill-coupon" data-code="DESC20">DESC20</button> · <button type="button" data-action="fill-coupon" data-code="VIVAA25">VIVAA25</button></p>
        </form>
      `}
      <div data-coupon-msg></div>
    </div>`;
}

function emptyCartHTML() {
  return `
    <div class="drawer-empty">
      ${icon('cart')}
      <h3>Seu carrinho está vazio</h3>
      <p>Adicione infoprodutos e volte aqui para finalizar a compra.</p>
      <button class="btn btn-primary btn-sm" data-action="close-cart-and-go-shop">Explorar a loja ${icon('arrowRight')}</button>
    </div>`;
}

function emptyFavsHTML() {
  return `
    <div class="empty-state">
      ${icon('heart')}
      <h3>Nenhum favorito ainda</h3>
      <p>Curta os infoprodutos que te interessam e eles aparecerão aqui.</p>
      <a class="btn btn-primary" href="#/loja">${icon('search')} Explorar a loja</a>
    </div>`;
}

function affiliateBannerHTML() {
  return `
  <div class="affiliate-banner">
    <div class="banner-ic">${icon('gift')}</div>
    <div>
      <h3>Ganhe comissões com seu link de afiliado</h3>
      <p>Copie seu link exclusivo, compartilhe nas redes e receba <strong>${AFFILIATE.commission}% por cada venda</strong> que você gerar. Sem limites.</p>
    </div>
    <a class="btn btn-violet" href="#/afiliados">Ver programa ${icon('arrowUpRight')}</a>
  </div>`;
}

function testimonialCard(t) {
  return `
  <figure class="testimonial">
    <div style="margin-bottom:.2rem">${starsRow(t.stars)}</div>
    <p>“${esc(t.text)}”</p>
    <figcaption class="who">
      <span class="avatar">${esc(t.initials)}</span>
      <span><strong>${esc(t.name)}</strong><span>${esc(t.role)}</span></span>
    </figcaption>
  </figure>`;
}

function heroHTML() {
  const topProduct = PRODUCTS[0];
  const disc = discountPercent(topProduct);
  return `
  <section class="hero">
    <div class="container">
      <div class="hero-grid">
        <div class="hero-copy">
          <span class="eyebrow"><span class="dot"></span> Mais de 120 mil alunos ativos</span>
          <h1>Domine o conhecimento.<br><span class="grad">Escale</span> seus resultados.</h1>
          <p class="hero-sub">Infoprodutos completos em marketing digital, IA, finanças e desenvolvimento — construídos por quem vive a prática, para quem quer resultados de verdade.</p>
          <div class="hero-cta">
            <a class="btn btn-primary" href="#/loja">Explorar infoprodutos ${icon('arrowRight')}</a>
            <a class="btn btn-ghost" href="#/afiliados">${icon('gift')} Ser afiliado</a>
          </div>
          <div class="countdown" role="timer" aria-label="Contagem regressiva da oferta">
            <span class="countdown-label">Oferta de lançamento<br>termina em</span>
            <span class="countdown-digits" id="countdown">—</span>
          </div>
          <div class="social-proof">
            <div class="avatars" aria-hidden="true"><span>CR</span><span>RM</span><span>BL</span><span>JS</span></div>
            <p><strong>4,8/5</strong> em mais de 12 mil avaliações reais</p>
          </div>
        </div>
        <div class="hero-visual">
          <div class="glow-orb"></div>
          <div class="hero-card">
            <figure>
              ${safeImg(topProduct.image, topProduct.title)}
              <span class="badge-tag amber overlay-badge">Mais vendido</span>
            </figure>
            <p class="kicker">IA + Marketing Digital</p>
            <h3 class="title">${esc(topProduct.short)}</h3>
            <div class="prices">
              <span class="now">${formatBRL(topProduct.price)}</span>
              <span class="old">${formatBRL(topProduct.oldPrice)}</span>
              <span class="cut">-${disc}%</span>
            </div>
          </div>
          <div class="hero-float-card">
            <span class="ic">${icon('shield')}</span>
            <span><strong>Garantia de 7 dias</strong><span>Reembolso total se não gostar</span></span>
          </div>
          <div class="hero-float-stars">
            ${starsRow(4.9)}
            <strong>4,9/5</strong>
            avaliações reais
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

function trustStrip() {
  const items = [
    { ic: 'package', label: 'Acesso imediato após compra' },
    { ic: 'shield', label: 'Garantia de 7 dias' },
    { ic: 'refresh', label: 'Atualizações vitalícias' },
    { ic: 'message', label: 'Suporte dedicado 24/7' },
  ];
  return `
  <section class="trust-strip">
    <div class="container">
      ${items.map((i) => `<div class="trust-item">${icon(i.ic)}<span>${i.label}</span></div>`).join('')}
    </div>
  </section>`;
}

/* ----------------------------------------------------------
   Página: Home
   ---------------------------------------------------------- */
function renderHome() {
  const featured = [...PRODUCTS].sort((a, b) => b.sales - a.sales).slice(0, 4);
  return `
  ${heroHTML()}
  ${trustStrip()}
  <section class="section">
    <div class="container">
      <div class="section-head">
        <div>
          <h2>Categorias <span>em alta</span></h2>
          <p>Explore por área de conhecimento — de vendas a culinária, tudo com método.</p>
        </div>
        <a class="link-arrow" href="#/loja">Ver tudo ${icon('arrowRight')}</a>
      </div>
      <div class="chip-row">
        ${CATEGORIES.map((c) => `<a class="chip" href="#/loja?cat=${c.id}">${icon(categoryIcon(c.id))}<span>${esc(c.name)}</span></a>`).join('')}
      </div>
    </div>
  </section>

  <section class="section" style="padding-top:.4rem">
    <div class="container">
      <div class="section-head">
        <div>
          <h2>Mais <span>vendidos</span> da loja</h2>
          <p>Os infoprodutos que mais geram resultado para quem já comprou.</p>
        </div>
        <a class="link-arrow" href="#/loja">Ver todos ${icon('arrowRight')}</a>
      </div>
      <div class="product-grid cols-4">${featured.map(productCard).join('')}</div>
    </div>
  </section>

  <section class="section" style="padding-top:.4rem">
    <div class="container">${affiliateBannerHTML()}</div>
  </section>

  <section class="section" style="padding-top:.4rem">
    <div class="container">
      <div class="section-head">
        <div>
          <h2>O que quem comprou <span>diz</span></h2>
          <p>Acredite no que nosso público já viu na prática.</p>
        </div>
      </div>
      <div class="testimonials-grid">${TESTIMONIALS.map(testimonialCard).join('')}</div>
    </div>
  </section>

  <section class="section" style="padding-top:.2rem">
    <div class="container">
      <div class="final-cta">
        <h2>Pronto para acelerar seu <span style="color:var(--gold)">nível de jogo</span>?</h2>
        <p>Garantia de 7 dias, acesso imediato e suporte dedicado. Seu próximo grande passo começa agora.</p>
        <div class="cta-buttons">
          <a class="btn btn-primary" href="#/loja">${icon('sparkles')} Explorar agora</a>
          <a class="btn btn-ghost" href="#/afiliados">${icon('gift')} Ser afiliado</a>
        </div>
      </div>
    </div>
  </section>`;
}

/* ----------------------------------------------------------
   Página: Loja (catálogo)
   ---------------------------------------------------------- */
function renderCatalog() {
  const preserved = state.catalogQuery ? `&q=${encodeURIComponent(state.catalogQuery)}` : '';
  return `
  <div class="page-head catalog-head">
    <div class="container">
      <h1>Loja de <span style="color:var(--gold)">infoprodutos</span></h1>
      <p>${PRODUCTS.length} cursos completos — explore, adicione ao carrinho e comece a escalar.</p>
    </div>
    <div class="container">
      <div class="catalog-controls">
        <form class="catalog-search" id="search-form" role="search">
          ${icon('search')}
          <input type="search" name="q" id="catalog-search" placeholder="Buscar cursos, temas, resultados..." value="${esc(state.catalogQuery)}" aria-label="Buscar produtos">
        </form>
        <div class="select-wrap">
          <select id="sort-select" aria-label="Ordenar produtos">
            <option value="relevance" ${state.catalogSort === 'relevance' ? 'selected' : ''}>Relevância</option>
            <option value="price-asc" ${state.catalogSort === 'price-asc' ? 'selected' : ''}>Menor preço</option>
            <option value="price-desc" ${state.catalogSort === 'price-desc' ? 'selected' : ''}>Maior preço</option>
            <option value="rating" ${state.catalogSort === 'rating' ? 'selected' : ''}>Melhor avaliados</option>
          </select>
          ${icon('chevronDown')}
        </div>
      </div>
      <div class="chip-row" style="margin-bottom:1.4rem">
        <a href="#/loja${preserved ? '?' + preserved.slice(1) : ''}" class="chip ${!state.catalogCat ? 'active' : ''}">Todos <span class="count">${PRODUCTS.length}</span></a>
        ${CATEGORIES.map((c) => {
          const n = PRODUCTS.filter((p) => p.category === c.id).length;
          const href = `#/loja?cat=${c.id}${preserved}`;
          return `<a href="${href}" class="chip ${state.catalogCat === c.id ? 'active' : ''}">${icon(categoryIcon(c.id))}<span>${esc(c.name)}</span> <span class="count">${n}</span></a>`;
        }).join('')}
      </div>
      <p id="catalog-count" class="text-muted" style="margin-bottom:1rem;font-size:.82rem;"></p>
      <div id="catalog-grid" class="product-grid"></div>
    </div>
  </div>`;
}

function filteredProducts() {
  let list = [...PRODUCTS];
  if (state.catalogCat) list = list.filter((p) => p.category === state.catalogCat);
  const q = state.catalogQuery.trim().toLowerCase();
  if (q) {
    list = list.filter((p) =>
      (p.title + ' ' + p.short + ' ' + categoryName(p.category) + ' ' + p.description + ' ' + p.features.join(' ')).toLowerCase().includes(q)
    );
  }
  switch (state.catalogSort) {
    case 'price-asc': list.sort((a, b) => a.price - b.price); break;
    case 'price-desc': list.sort((a, b) => b.price - a.price); break;
    case 'rating': list.sort((a, b) => b.rating - a.rating); break;
    default: list.sort((a, b) => b.sales - a.sales);
  }
  return list;
}

function updateCatalogGrid() {
  const grid = document.getElementById('catalog-grid');
  const count = document.getElementById('catalog-count');
  if (!grid) return;
  const list = filteredProducts();
  if (count) count.textContent = `${list.length} ${list.length === 1 ? 'produto encontrado' : 'produtos encontrados'}`;
  if (list.length === 0) {
    grid.innerHTML = `
      <div class="empty-state" style="grid-column:1/-1">
        ${icon('search')}
        <h3>Nenhum resultado encontrado</h3>
        <p>Tente buscar por um termo diferente ou navegue pelas categorias.</p>
        <a class="btn btn-ghost" href="#/loja">Limpar filtros</a>
      </div>`;
    return;
  }
  grid.innerHTML = list.map(productCard).join('');
}

/* ----------------------------------------------------------
   Página: Detalhe do produto
   ---------------------------------------------------------- */
function renderDetail(id) {
  const p = getProduct(id);
  if (!p) return renderNotFound();
  const disc = discountPercent(p);
  const inst = installmentValue(p);
  const reviews = REVIEWS[p.id] || [];
  const fav = isFav(p.id);
  const related = PRODUCTS.filter((x) => x.category === p.category && x.id !== p.id)
    .concat(PRODUCTS.filter((x) => x.category !== p.category))
    .slice(0, 3);

  return `
  <div class="page-head">
    <div class="container">
      <nav class="breadcrumbs" aria-label="Caminho">
        <a href="#/">Início</a> ${icon('chevronRight')}
        <a href="#/loja">Loja</a> ${icon('chevronRight')}
        <a href="#/loja?cat=${p.category}">${esc(categoryName(p.category))}</a> ${icon('chevronRight')}
        <span>${esc(p.short)}</span>
      </nav>
      <div class="detail-grid">
        <div class="detail-media">
          <figure>
            ${safeImg(p.image, p.title)}
            ${badgeTag(p.badge)}
          </figure>
        </div>
        <div class="detail-info">
          <span class="cat">${esc(categoryName(p.category))}</span>
          <h1>${esc(p.title)}</h1>
          <div class="rating-row-detail">
            ${starsRow(p.rating)}
            <strong style="color:var(--text)">${p.rating.toFixed(1).replace('.', ',')}</strong>
            <span class="count">${fmtNumber(p.reviews)} avaliações</span>
            <span class="sales">· <strong>${fmtSales(p.sales)}</strong> vendidos</span>
          </div>
          <p class="desc">${esc(p.description)}</p>
          <ul class="features">
            ${p.features.map((f) => `<li>${icon('check')}<span>${esc(f)}</span></li>`).join('')}
          </ul>
          <div class="price-panel">
            <div class="old-line">
              <span class="old">${formatBRL(p.oldPrice)}</span>
              <span class="cut" style="color:var(--green);background:rgba(74,222,128,.12);padding:.2rem .55rem;border-radius:8px;font-weight:800;font-size:.76rem;">-${disc}% OFF</span>
            </div>
            <div class="now">${formatBRL(p.price)} <small>/ único pagamento</small></div>
            <div class="inst">ou em ${p.installments}x ${formatBRL(inst)} sem juros</div>
            <div class="actions">
              <button class="btn btn-primary" data-action="add-to-cart" data-id="${p.id}">${icon('cart')} Adicionar ao carrinho</button>
              <button class="btn btn-ghost" data-action="buy-now" data-id="${p.id}">Comprar agora</button>
            </div>
            <button class="fav-btn-text ${fav ? 'active' : ''}" data-action="toggle-fav" data-id="${p.id}" aria-pressed="${fav}">
              ${fav ? icon('heartFilled') : icon('heart')} <span>${fav ? 'Nos favoritos — remover' : 'Salvar nos favoritos'}</span>
            </button>
            <div class="guarantee">
              <span>${icon('refresh')} Garantia de 7 dias</span>
              <span>${icon('package')} Acesso imediato</span>
              <span>${icon('shield')} Compra 100% segura</span>
            </div>
          </div>
        </div>
      </div>
      <div class="reviews-section">
        <div class="reviews-head">
          <h2>Avaliações reais</h2>
          <div class="avg"><strong>${p.rating.toFixed(1).replace('.', ',')}</strong> ${starsRow(p.rating)} <span>${fmtNumber(p.reviews)} avaliações</span></div>
        </div>
        <div class="review-grid">
          ${reviews.map((r) => `
            <article class="review-card">
              <div class="meta">
                <span class="avatar">${esc(initials(r.name))}</span>
                <span><strong>${esc(r.name)}</strong><span>${esc(r.role)}</span></span>
                <span style="margin-left:auto">${starsRow(r.rating)}</span>
              </div>
              <p>${esc(r.text)}</p>
            </article>`).join('')}
        </div>
      </div>
      <div class="section-head" style="padding-top:1rem">
        <div><h2>Você também <span>pode gostar</span></h2></div>
      </div>
      <div class="related-grid">${related.map(productCard).join('')}</div>
    </div>
  </div>`;
}

/* ----------------------------------------------------------
   Página: Favoritos
   ---------------------------------------------------------- */
function renderFavorites() {
  const favs = state.favs.map(getProduct).filter(Boolean);
  return `
  <div class="page-head">
    <div class="container">
      <h1>Meus <span style="color:var(--pink)">favoritos</span></h1>
      <p>${favs.length ? `${favs.length} ${favs.length === 1 ? 'produto' : 'produtos'} guardado(s) para você.` : 'Seus favoritos aparecerão aqui.'}</p>
      <div style="margin-top:1.6rem">
        ${favs.length
          ? `<div class="product-grid">${favs.map(productCard).join('')}</div>`
          : emptyFavsHTML()}
      </div>
    </div>
  </div>`;
}

/* ----------------------------------------------------------
   Página: Afiliados
   ---------------------------------------------------------- */
function renderAffiliate() {
  return `
  <div class="container page-head">
    <div class="aff-hero">
      <span class="eyebrow" style="background:rgba(139,92,246,.12);border-color:rgba(139,92,246,.4);color:#c4b0ff">${icon('gift')} Programa de afiliados</span>
      <h1>Ganhe <span style="color:#c4b0ff">${AFFILIATE.commission}%</span> por cada venda</h1>
      <p>Compartilhe seu link exclusivo, receba comissão e crie uma renda passiva online com os infoprodutos da ${BRAND.name}.</p>
      <div class="link-card">
        <span class="link-ic">${icon('link')}</span>
        <div class="link-url">
          <small>Seu link de afiliado · Código ${esc(AFFILIATE.code)}</small>
          ${esc(AFFILIATE.url)}
        </div>
        <button class="btn btn-primary btn-sm" data-action="copy-affiliate-link">${icon('copy')} Copiar link</button>
      </div>
      <p class="demo-note">${icon('info')} Link de demonstração — programa ilustrativo da loja.</p>
    </div>
    <div class="aff-stats">
      ${AFFILIATE.stats.map((s) => `<div class="aff-stat"><strong>${s.value}</strong><span>${esc(s.label)}</span></div>`).join('')}
    </div>
    <div class="section-head">
      <div>
        <h2>Como <span>funciona</span></h2>
        <p>Três passos simples para começar a ganhar.</p>
      </div>
    </div>
    <div class="aff-steps">
      ${AFFILIATE.steps.map((s, i) => `
        <div class="aff-step">
          <span class="num">0${i + 1}</span>
          <h3>${esc(s.title)}</h3>
          <p>${esc(s.text)}</p>
        </div>`).join('')}
    </div>
    <div class="section-head">
      <div><h2>Perguntas <span>frequentes</span></h2></div>
    </div>
    <div class="faq">
      ${AFFILIATE.faqs.map((f, i) => `
        <div class="faq-item" data-faq="${i}">
          <button class="faq-q" data-action="faq-toggle" aria-expanded="false">${esc(f.q)} ${icon('chevronDown')}</button>
          <div class="faq-a"><p>${esc(f.a)}</p></div>
        </div>`).join('')}
    </div>
    <div class="demo-note" style="margin-top:1.8rem">${icon('info')} Programa de afiliados de demonstração. Links e comissões são fictícios e servem apenas para apresentar a interface.</div>
  </div>`;
}

/* ----------------------------------------------------------
   Página: Checkout
   ---------------------------------------------------------- */
function cartItemsList() {
  return Object.entries(state.cart)
    .map(([id, qty]) => ({ p: getProduct(id), qty }))
    .filter((x) => x.p);
}

function summaryHTML(items) {
  const subtotal = cartSubtotal();
  const discount = couponDiscount();
  const total = cartTotal();
  return `
    <h2>${icon('cart')} Resumo do pedido</h2>
    ${items.map(({ p, qty }) => `
      <div class="summary-item">
        <div class="thumb">${safeImg(p.image, p.short)}</div>
        <div class="info"><strong>${esc(p.short)}</strong><span>${qty}x · ${formatBRL(p.price)}</span></div>
        <span class="line">${formatBRL(p.price * qty)}</span>
      </div>`).join('')}
    ${couponBlockHTML('coupon-form-checkout')}
    <div class="totals">
      <div class="line"><span>Subtotal</span><span>${formatBRL(subtotal)}</span></div>
      ${discount > 0 ? `<div class="line disc"><span>Desconto (${esc(state.coupon)})</span><span>-${formatBRL(discount)}</span></div>` : ''}
      <div class="line"><span>Entrega</span><span style="color:var(--green);font-weight:700">Grátis</span></div>
      <div class="grand"><span>Total</span><strong>${formatBRL(total)}</strong></div>
    </div>
    <button class="btn btn-primary btn-block" id="checkout-submit" form="checkout-form" style="margin-top:1rem">
      ${icon('lock')} Finalizar pedido
    </button>
    <div class="secure-note" style="margin-top:.6rem">${icon('info')} Pagamento simulado — este é um ambiente de demonstração.</div>`;
}

function renderCheckout() {
  const items = cartItemsList();
  if (items.length === 0) {
    return `
    <div class="page-head"><div class="container">
      <h1>Finalizar <span style="color:var(--gold)">compra</span></h1>
      <div style="margin-top:1.6rem">
        <div class="empty-state">
          ${icon('cart')}
          <h3>Seu carrinho está vazio</h3>
          <p>Adicione produtos à loja antes de finalizar a compra.</p>
          <a class="btn btn-primary" href="#/loja">${icon('sparkles')} Explorar a loja</a>
        </div>
      </div>
    </div></div>`;
  }
  const first = items[0].p;
  const pixCode = '00020126580014br.gov.bcb.pix0136escala-pix-code5204000053039865802BR5920Loja ESCALA Demo6009Saopaulo62070503***6304BE6B';
  return `
  <div class="page-head"><div class="container">
    <h1>Finalizar <span style="color:var(--gold)">compra</span></h1>
    <p>Garanta seus infoprodutos — acesso imediato após a confirmação.</p>
  </div></div>
  <div class="container">
    <div class="checkout-grid">
      <form class="checkout-card" id="checkout-form" novalidate>
        <h2>${icon('user')} Dados pessoais</h2>
        <div class="field-row">
          <div class="field">
            <label for="input-name">Nome completo</label>
            <input type="text" id="input-name" name="name" placeholder="Seu nome" autocomplete="name" required>
            <span class="err" data-err="name">Informe seu nome completo.</span>
          </div>
          <div class="field">
            <label for="input-email">E-mail</label>
            <input type="email" id="input-email" name="email" placeholder="voce@email.com" autocomplete="email" required>
            <span class="err" data-err="email">Informe um e-mail válido.</span>
          </div>
        </div>
        <div class="field">
          <label for="input-phone">WhatsApp <span style="color:var(--muted-2);font-weight:500">(opcional)</span></label>
          <input type="tel" id="input-phone" name="phone" placeholder="(11) 99999-9999" autocomplete="tel">
        </div>
        <h2 style="margin-top:1.6rem">${icon('lock')} Pagamento</h2>
        <div class="pay-methods" style="margin-bottom:1rem">
          <label class="pay-method">
            <input type="radio" name="payment" value="pix" checked>
            <span class="pay-label">${icon('pix')}<span class="txt">Pix<small>Aprovação imediata</small></span></span>
          </label>
          <label class="pay-method">
            <input type="radio" name="payment" value="cartao">
            <span class="pay-label">${icon('creditCard')}<span class="txt">Cartão de crédito<small>Até ${first.installments}x sem juros</small></span></span>
          </label>
        </div>
        <div class="pix-area" id="pix-area">
          <strong style="font-size:.82rem">Copia e cola (Pix)</strong>
          <code id="pix-code">${pixCode}</code>
          <button type="button" class="btn btn-ghost btn-sm" data-action="copy-pix">${icon('copy')} Copiar código Pix</button>
        </div>
        <div class="secure-note">${icon('shield')} Transação 100% protegida com criptografia de ponta a ponta</div>
      </form>
      <aside class="checkout-card" id="checkout-summary" style="position:sticky;top:calc(var(--promo-h) + var(--header-h) + 14px)">
        ${summaryHTML(items)}
      </aside>
    </div>
  </div>`;
}

function refreshCheckoutSummary() {
  const aside = document.getElementById('checkout-summary');
  if (!aside) return;
  aside.innerHTML = summaryHTML(cartItemsList());
}

/* ----------------------------------------------------------
   Página: Obrigado
   ---------------------------------------------------------- */
function renderThanks() {
  let order = null;
  try { order = JSON.parse(sessionStorage.getItem('escala:last-order') || 'null'); } catch (e) { order = null; }
  return `
  <div class="thanks-wrap">
    <div class="container">
      <div class="thanks-check">${icon('check')}</div>
      <h1>Pedido confirmado!</h1>
      <p class="sub">Recebemos seu pagamento com sucesso. Seu acesso aos infoprodutos já está liberado e você receberá tudo por e-mail.</p>
      ${order ? `
        <div class="order-code">
          ${esc(order.id)}
          <button type="button" data-action="copy-order" data-order="${esc(order.id)}">${icon('copy')} Copiar</button>
        </div>
        <p class="text-muted" style="margin-top:.2rem">Pagamento <strong style="color:var(--text)">${esc(order.method)}</strong> de <strong style="color:var(--gold)">${formatBRL(order.total)}</strong>${order.items ? ` · ${order.items} ${order.items === 1 ? 'item' : 'itens'}` : ''}</p>
      ` : `<p class="text-muted">Seu recibo foi gerado com sucesso.</p>`}
      <div class="cta-buttons" style="justify-content:center">
        <button class="btn btn-primary" data-action="access-products">${icon('sparkles')} Acessar meus produtos</button>
        <a class="btn btn-ghost" href="#/loja">Voltar à loja</a>
      </div>
    </div>
  </div>`;
}

/* ----------------------------------------------------------
   Página: 404
   ---------------------------------------------------------- */
function renderNotFound() {
  return `
  <div class="page-head"><div class="container">
    <div class="empty-state" style="margin-top:1rem">
      ${icon('search')}
      <h3>Página não encontrada</h3>
      <p>A página que você procura não existe ou foi movida.</p>
      <a class="btn btn-primary" href="#/">Voltar para a Home</a>
    </div>
  </div></div>`;
}

/* ----------------------------------------------------------
   Drawer do carrinho
   ---------------------------------------------------------- */
function renderCartDrawer() {
  const drawer = document.getElementById('cart-drawer');
  if (!drawer) return;
  const items = cartItemsList();
  const subtotal = cartSubtotal();
  const discount = couponDiscount();
  const total = cartTotal();

  drawer.innerHTML = `
    <div class="drawer-head">
      <h2>${icon('cart')} Seu carrinho <span style="color:var(--muted);font-weight:600;font-size:.8rem">(${cartCount()})</span></h2>
      <button class="drawer-close" data-action="close-cart" aria-label="Fechar carrinho">${icon('x')}</button>
    </div>
    <div class="drawer-body">
      ${items.length === 0 ? emptyCartHTML() : items.map(({ p, qty }) => `
        <div class="drawer-item">
          ${safeImg(p.image, p.short)}
          <div class="info">
            <strong>${esc(p.short)}</strong>
            <span>${formatBRL(p.price)} /un</span>
            <div class="row">
              <div class="qty-stepper" role="group" aria-label="Quantidade de ${esc(p.short)}">
                <button data-action="dec-qty" data-id="${p.id}" aria-label="Diminuir quantidade">${icon('minus')}</button>
                <span class="q">${qty}</span>
                <button data-action="inc-qty" data-id="${p.id}" aria-label="Aumentar quantidade">${icon('plus')}</button>
              </div>
              <span class="price-line">${formatBRL(p.price * qty)}</span>
              <button class="remove-item" data-action="remove-item" data-id="${p.id}" aria-label="Remover ${esc(p.short)}">${icon('trash')}</button>
            </div>
          </div>
        </div>`).join('')}
    </div>
    <div class="drawer-foot">
      ${couponBlockHTML('coupon-form-drawer')}
      <div class="totals">
        <div class="line"><span>Subtotal</span><span>${formatBRL(subtotal)}</span></div>
        ${discount > 0 ? `<div class="line disc"><span>Cupom ${esc(state.coupon)}</span><span>-${formatBRL(discount)}</span></div>` : ''}
        <div class="line"><span>Entrega</span><span style="color:var(--green);font-weight:700">Grátis</span></div>
        <div class="grand"><span>Total</span><strong>${formatBRL(total)}</strong></div>
      </div>
      <button class="btn btn-primary btn-block" style="margin-top:.9rem" data-action="checkout" ${items.length === 0 ? 'disabled' : ''}>Finalizar compra ${icon('arrowRight')}</button>
      <p class="secure-note" style="margin-top:.55rem">${icon('lock')} Ambiente 100% seguro — demonstração</p>
    </div>`;
}

function openCart() {
  document.getElementById('cart-overlay').classList.add('open');
  document.getElementById('cart-drawer').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeCart() {
  document.getElementById('cart-overlay').classList.remove('open');
  document.getElementById('cart-drawer').classList.remove('open');
  document.body.style.overflow = '';
}

/* ----------------------------------------------------------
   Ações
   ---------------------------------------------------------- */
function addToCart(id, openDrawer = true) {
  const p = getProduct(id);
  if (!p) return;
  state.cart[id] = (state.cart[id] || 0) + 1;
  saveCart();
  renderCartDrawer();
  updateHeader(lastView);
  if (openDrawer) {
    openCart();
    toast('success', `${p.short} adicionado ao carrinho`);
  }
}

function toggleFav(id, btn) {
  const p = getProduct(id);
  if (!p) return;
  const idx = state.favs.indexOf(id);
  if (idx >= 0) {
    state.favs.splice(idx, 1);
    toast('info', `${p.short} removido dos favoritos`);
  } else {
    state.favs.push(id);
    toast('success', `${p.short} adicionado aos favoritos`);
    if (btn) { btn.classList.add('pop'); setTimeout(() => btn.classList.remove('pop'), 450); }
  }
  saveFavs();
  updateHeader(lastView);
  document.querySelectorAll(`[data-action="toggle-fav"][data-id="${id}"]`).forEach((b) => {
    const fav = isFav(id);
    b.classList.toggle('active', fav);
    b.setAttribute('aria-pressed', String(fav));
    b.setAttribute('aria-label', fav ? 'Remover dos favoritos' : 'Adicionar aos favoritos');
    b.innerHTML = b.classList.contains('fav-btn')
      ? (fav ? icon('heartFilled') : icon('heart'))
      : `${fav ? icon('heartFilled') : icon('heart')} <span>${fav ? 'Nos favoritos — remover' : 'Salvar nos favoritos'}</span>`;
  });
  if (lastView === 'favoritos') render();
}

function removeCartItem(id) {
  delete state.cart[id];
  saveCart();
  renderCartDrawer();
  updateHeader(lastView);
  toast('info', 'Item removido do carrinho');
  if (lastView === 'checkout') refreshCheckoutSummary();
}

function changeQty(id, delta) {
  if (!state.cart[id]) return;
  state.cart[id] += delta;
  if (state.cart[id] <= 0) delete state.cart[id];
  saveCart();
  renderCartDrawer();
  updateHeader(lastView);
  if (lastView === 'checkout') refreshCheckoutSummary();
}

function applyCoupon(rawCode) {
  const code = (rawCode || '').trim().toUpperCase();
  if (!code) { showCouponMessage('info', 'Digite um cupom para aplicar.'); return false; }
  if (COUPONS[code]) {
    state.coupon = code;
    saveCoupon();
    renderCartDrawer();
    updateHeader(lastView);
    if (lastView === 'checkout') refreshCheckoutSummary();
    showCouponMessage('success', `Cupom ${code} aplicado — ${COUPONS[code].label}.`);
    toast('success', `Cupom ${code} aplicado — ${COUPONS[code].label}`);
    return true;
  }
  showCouponMessage('error', 'Cupom inválido — tente novamente.');
  toast('error', 'Cupom inválido');
  return false;
}

function showCouponMessage(type, text) {
  document.querySelectorAll('[data-coupon-msg]').forEach((el) => {
    el.innerHTML = type === 'error'
      ? `<div class="coupon-err">${esc(text)}</div>`
      : `<div class="coupon-note ${type}">${esc(text)}</div>`;
  });
}

function removeCoupon() {
  state.coupon = null;
  saveCoupon();
  renderCartDrawer();
  updateHeader(lastView);
  if (lastView === 'checkout') refreshCheckoutSummary();
  toast('info', 'Cupom removido');
}

/* ----------------------------------------------------------
   Wire-ups por view
   ---------------------------------------------------------- */
function startCountdown() {
  const el = document.getElementById('countdown');
  if (!el) return;
  const tick = () => {
    const end = getPromoEnd();
    const diff = Math.max(0, end - Date.now());
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    const pad = (n) => String(n).padStart(2, '0');
    el.textContent = `${pad(h)}:${pad(m)}:${pad(s)}`;
  };
  tick();
  const timer = setInterval(tick, 1000);
  cleanupFn = () => clearInterval(timer);
}

function getPromoEnd() {
  let end = localStorage.getItem(LS_PROMO);
  if (!end || +end < Date.now()) {
    end = String(Date.now() + 1000 * 60 * 60 * 34 + 1000 * 60 * 23);
    localStorage.setItem(LS_PROMO, end);
  }
  return +end;
}

function wireCheckoutForm() {
  const form = document.getElementById('checkout-form');
  if (!form) return;
  const pixArea = document.getElementById('pix-area');
  const radios = form.querySelectorAll('input[name="payment"]');
  const syncPayment = () => {
    if (!pixArea) return;
    const checked = form.querySelector('input[name="payment"]:checked');
    pixArea.style.display = checked && checked.value === 'pix' ? '' : 'none';
  };
  radios.forEach((r) => r.addEventListener('change', syncPayment));
  syncPayment();
}

/* ----------------------------------------------------------
   Copiar para clipboard
   ---------------------------------------------------------- */
async function copyText(text, msg) {
  try {
    await navigator.clipboard.writeText(text);
    toast('success', msg || 'Copiado para a área de transferência');
  } catch (e) {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); toast('success', msg || 'Copiado'); }
    catch (err) { toast('error', 'Não foi possível copiar'); }
    ta.remove();
  }
}

/* ----------------------------------------------------------
   Evento de clique (delegação)
   ---------------------------------------------------------- */
document.addEventListener('click', (e) => {
  const t = e.target.closest('[data-action]');
  if (t) {
    const action = t.dataset.action;
    const id = t.dataset.id;
    switch (action) {
      case 'open-cart': e.preventDefault(); openCart(); break;
      case 'close-cart': e.preventDefault(); closeCart(); break;
      case 'open-mobile-nav': e.preventDefault(); openMobileNav(); break;
      case 'close-mobile-nav': e.preventDefault(); closeMobileNav(); break;
      case 'add-to-cart': e.preventDefault(); addToCart(id); break;
      case 'buy-now':
        e.preventDefault();
        addToCart(id, false);
        closeCart();
        location.hash = '#/checkout';
        break;
      case 'toggle-fav': e.preventDefault(); toggleFav(id, t); break;
      case 'inc-qty': changeQty(id, 1); break;
      case 'dec-qty': changeQty(id, -1); break;
      case 'remove-item': removeCartItem(id); break;
      case 'checkout':
        e.preventDefault();
        if (cartCount() === 0) { toast('error', 'Seu carrinho está vazio'); return; }
        closeCart();
        location.hash = '#/checkout';
        break;
      case 'close-cart-and-go-shop':
        e.preventDefault();
        closeCart();
        location.hash = '#/loja';
        break;
      case 'remove-coupon': e.preventDefault(); removeCoupon(); break;
      case 'fill-coupon': {
        e.preventDefault();
        const form = t.closest('form');
        const input = form ? form.querySelector('input[name="coupon"]') : null;
        if (input) { input.value = t.dataset.code; input.focus(); input.select(); }
        toast('info', `Cupom ${t.dataset.code} inserido — clique em "Aplicar"`);
        break;
      }
      case 'copy-affiliate-link':
        e.preventDefault();
        copyText(AFFILIATE.url, 'Link de afiliado copiado');
        break;
      case 'copy-pix':
        e.preventDefault();
        copyText(document.getElementById('pix-code').textContent.trim(), 'Código Pix copiado');
        break;
      case 'copy-order':
        e.preventDefault();
        copyText(t.dataset.order, 'Código do pedido copiado');
        break;
      case 'access-products':
        e.preventDefault();
        toast('info', 'Demonstração — acesso simulado à sua área de alunos');
        break;
      case 'faq-toggle': {
        e.preventDefault();
        const item = t.closest('.faq-item');
        const isOpen = item.classList.contains('open');
        document.querySelectorAll('.faq-item.open').forEach((x) => {
          x.classList.remove('open');
          x.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
        });
        if (!isOpen) { item.classList.add('open'); t.setAttribute('aria-expanded', 'true'); }
        break;
      }
      case 'social':
        e.preventDefault();
        toast('info', 'Redes sociais de demonstração');
        break;
    }
  }
  // fechar drawer/navegação ao clicar nos overlays
  if (e.target.id === 'cart-overlay') closeCart();
  if (e.target.id === 'mobile-nav-overlay') closeMobileNav();
});

/* ----------------------------------------------------------
   Eventos de submit / mudança
   ---------------------------------------------------------- */
document.addEventListener('submit', (e) => {
  const form = e.target;
  if (form.id === 'search-form') {
    e.preventDefault();
    const q = (form.querySelector('input[name="q"]').value || '').trim();
    location.hash = q ? `#/loja?q=${encodeURIComponent(q)}` : '#/loja';
  }
  if (form.id === 'newsletter-form') {
    e.preventDefault();
    const email = form.querySelector('input').value.trim();
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast('success', 'Inscrição confirmada! Volte semanalmente.');
      form.reset();
    } else {
      toast('error', 'Informe um e-mail válido');
    }
  }
  if (form.id && form.id.startsWith('coupon-form')) {
    e.preventDefault();
    const input = form.querySelector('input[name="coupon"]');
    applyCoupon(input ? input.value : '');
  }
  if (form.id === 'checkout-form') {
    e.preventDefault();
    submitCheckout(form);
  }
});

document.addEventListener('change', (e) => {
  if (e.target.id === 'sort-select') {
    const val = e.target.value;
    state.catalogSort = val;
    const { params } = parseHash();
    const q = params.get('q');
    const cat = params.get('cat');
    const parts = [];
    if (cat) parts.push('cat=' + cat);
    if (q) parts.push('q=' + encodeURIComponent(q));
    if (val !== 'relevance') parts.push('sort=' + val);
    location.hash = '#/loja' + (parts.length ? '?' + parts.join('&') : '');
  }
});

document.addEventListener('input', (e) => {
  if (e.target.id === 'catalog-search') {
    state.catalogQuery = e.target.value;
    updateCatalogGrid();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { closeCart(); closeMobileNav(); }
  if (e.key === 'Enter' && e.target.id === 'header-search') {
    e.preventDefault();
    const q = e.target.value.trim();
    location.hash = q ? `#/loja?q=${encodeURIComponent(q)}` : '#/loja';
  }
});

/* ----------------------------------------------------------
   Checkout
   ---------------------------------------------------------- */
function submitCheckout(form) {
  const name = form.querySelector('#input-name');
  const email = form.querySelector('#input-email');
  let valid = true;

  const mark = (input, errKey, ok) => {
    const errEl = form.querySelector(`[data-err="${errKey}"]`);
    input.classList.toggle('invalid', !ok);
    if (errEl) errEl.classList.toggle('show', !ok);
    if (!ok) valid = false;
  };

  mark(name, 'name', name.value.trim().length >= 3);
  mark(email, 'email', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()));
  if (!valid) { toast('error', 'Verifique os dados do formulário'); return; }

  const btn = document.getElementById('checkout-submit');
  if (btn) {
    btn.disabled = true;
    btn.innerHTML = `<svg class="spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" style="width:19px;height:19px"><path d="M21 12a9 9 0 1 1-6.22-8.56"/></svg> Processando pagamento...`;
  }

  setTimeout(() => {
    const orderId = 'ESC-' + Math.floor(100000 + Math.random() * 900000);
    const methodValue = form.querySelector('input[name="payment"]:checked').value;
    const methodLabel = methodValue === 'pix' ? 'Pix' : 'Cartão de crédito';
    const total = cartTotal();
    const itemsCount = cartCount();
    sessionStorage.setItem('escala:last-order', JSON.stringify({
      id: orderId, method: methodLabel, total, items: itemsCount,
    }));
    state.cart = {};
    state.coupon = null;
    saveCart(); saveCoupon();
    document.body.style.overflow = '';
    location.hash = '#/obrigado';
    toast('success', 'Pagamento confirmado — pedido ' + orderId);
  }, 1600);
}

/* ----------------------------------------------------------
   Mobile nav
   ---------------------------------------------------------- */
function openMobileNav() {
  document.getElementById('mobile-nav').classList.add('open');
  document.getElementById('mobile-nav-overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeMobileNav() {
  document.getElementById('mobile-nav').classList.remove('open');
  document.getElementById('mobile-nav-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

/* ----------------------------------------------------------
   Init
   ---------------------------------------------------------- */
// duplica o conteúdo da barra promocional para um loop contínuo
const promoTrack = document.getElementById('promo-track');
if (promoTrack) promoTrack.innerHTML += promoTrack.innerHTML;

window.addEventListener('hashchange', () => {
  // garante um reset do valor de busca no catálogo ao navegar via hash
  render();
});
render();
