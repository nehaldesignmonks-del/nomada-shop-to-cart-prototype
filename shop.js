// Everything that can go in the cart: the four full product pages (PRODUCTS, in data.js) and simpler goods below.
const SETS = { small: { boxes: [528, 677], solana: [583, 748] }, large: { boxes: [621, 797], solana: [677, 868] } };
const SET_NAMES = { boxes: 'Addax rattan boxes', solana: 'Solana multi-play' };
const GOODS = {
  solana:   { name: 'Solana Multi-Play', img: 'p-solana', optionLabel: 'Colour', options: [{ id: 'birch', name: 'Raw Timber', hue: '#d6be98' }, { id: 'cream', name: 'Cream', hue: '#f0e8d6' }], price: 399 },
  palma:    { name: 'Palma Recliner', img: 'p-palma', optionLabel: 'Colour', options: [{ id: 'bone', name: 'Bone' }, { id: 'cacao', name: 'Cacao' }], price: 299 },
  moss:     { name: 'Moss Glass Table', img: 'p-moss', sizes: [{ id: 'coffee', name: 'Coffee table', price: 499 }, { id: 'side', name: 'Side table', price: 399 }] },
  tangelo:  { name: 'Tangelo Glass Table', img: 'p-tangelo', sizes: [{ id: 'coffee', name: 'Coffee table', price: 499 }, { id: 'side', name: 'Side table', price: 399 }] },
  calypso:  { name: 'Calypso Floor Pot', img: 'p-calypso', sizes: [{ id: 'small', name: 'Small', price: 199 }, { id: 'large', name: 'Large', price: 299, out: true }] },
  mini:     { name: 'Mini Playmat', img: 'p-mini', optionLabel: 'Pattern', options: [{ id: 'mint', name: 'Mint Slice', img: 'p-mint' }, { id: 'wave', name: 'Tama Wave' }], price: 79 },
  talai:    { name: 'Talai Lamp', img: 'p-talai', price: 239 },
  tote:     { name: 'Canvas Leather Tote', img: 'p-tote', price: 49.95 },
  pots:     { name: '3D Large Pots × 3', img: 'p-pots', price: 67, was: 89 },
  underlay: { name: 'Non-slip Rug Underlay', img: 'p-underlay', sizes: [{ id: 'small', name: 'Small', price: 9.95 }, { id: 'large', name: 'Large', price: 19.95 }] },
};

// Cards. b = what it adds, o / s = choice already made, x = sold as a set with that piece.
const mat = (o, name, img = 'card-' + o) => ({ b: 'teda-playmat', o, name: name + ' Playmat', label: 'Playmat', img, cat: ['playmats'], type: 'playmats' });
const ITEMS = {
  teda: mat('teda', 'Teda'),
  lamp: { b: 'vela-lamp', o: 'sienna', name: 'Vela Mushroom Lamp', label: 'Lighting', img: 'p-sienna', cat: ['living'], type: 'lighting' },
  solana: { b: 'solana', name: 'Solana Multi-Play', label: 'Kids', img: 'p-solana', cat: ['kids'], type: 'kids' },
  set: { b: 'teda-playmat', o: 'teda', x: 'solana', name: 'Playmat + Multi-Play Set', label: 'Bundle', img: 'p-set', tag: 'Save 22%', was: 748, cat: ['playmats', 'kids'], type: 'playmats' },
  rug: { b: 'tenere-rug', o: 'tenere', name: 'Tropical Rug', label: 'Rug', img: 'p-rug', cat: ['living'], type: 'rugs' },
  palma: { b: 'palma', name: 'Palma Recliner', label: 'Seating', img: 'p-palma', cat: ['living'], type: 'seating' },
  cypress: mat('cypress', 'Cypress'),
  boxes: { b: 'addax-box', o: 'addax', s: 'both', name: 'Addax Rattan Boxes', label: 'Bundle', img: 'p-boxes', tag: 'Save $29', was: 328, cat: ['storage', 'living'], type: 'storage' },
  moss: { b: 'moss', name: 'Moss Glass Table', label: 'Table', img: 'p-moss', cat: ['living'], type: 'tables' },
  talai: { b: 'talai', name: 'Talai Lamp', label: 'Lighting', img: 'p-talai', cat: ['living'], type: 'lighting' },
  wave: mat('wave', 'Tama Wave'),
  mint: { b: 'mini', o: 'mint', name: 'Mint Slice Mini Playmat', label: 'Mini playmat', img: 'p-mint', cat: ['playmats', 'pets'], type: 'playmats' },
  round: { b: 'teda-playmat', o: 'teda', s: 'round', name: 'Teda Round Playmat', label: 'Round playmat', img: 'p-round', cat: ['playmats', 'kids'], type: 'playmats' },
  calypso: { b: 'calypso', name: 'Calypso Floor Pot', label: 'Planter', img: 'p-calypso', cat: ['living'], type: 'pots', note: 'Large sold out' },
  tote: { b: 'tote', name: 'Canvas Leather Tote', label: 'Accessories', img: 'p-tote', cat: [], type: 'accessories' },
  dune: mat('dune', 'Tama Dune'),
  tangelo: { b: 'tangelo', name: 'Tangelo Glass Table', label: 'Table', img: 'p-tangelo', cat: ['living'], type: 'tables' },
  box: { b: 'addax-box', o: 'addax', name: 'Addax Rattan Box', label: 'Storage', img: 'p-box', cat: ['storage', 'living'], type: 'storage' },
  atlas: mat('atlas', 'Atlas'), barbary: mat('barbary', 'Barbary'), green: mat('moss', 'Tama Moss'),
  kibo: mat('kibo', 'Kibo'), terra: mat('terra', 'Terra Mist'), nilo: mat('nilo', 'Nilo Clay'),
  mini: { b: 'mini', name: 'Mini Playmats', label: 'Pets', img: 'p-mini', cat: ['pets', 'playmats'], type: 'playmats' },
  pots: { b: 'pots', name: '3D Large Pots, set of 3', label: 'Planter', img: 'p-pots', tag: 'Save 25%', was: 89, cat: ['living'], type: 'pots' },
  underlay: { b: 'underlay', name: 'Non-slip Rug Underlay', label: 'Rug', img: 'p-underlay', cat: ['living'], type: 'rugs' },
};

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const phone = matchMedia('(max-width: 899px)'), calm = matchMedia('(prefers-reduced-motion: reduce)');
const smooth = () => calm.matches ? 'auto' : 'smooth';
const img = (n, alt = '', lazy = true) => `<img src="img/${n}.jpg" alt="${alt}"${lazy ? ' loading="lazy"' : ''}>`;
const money = n => '$' + (Number.isInteger(n) ? n.toLocaleString('en') : n.toLocaleString('en', { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
const pay4 = n => `4 × $${(n / 4).toFixed(2)}`;
const five = ICONS.star.repeat(5);
const stars = n => `<span class="stars" role="img" aria-label="${n} out of 5 stars"><span class="off">${five}</span><span class="got" style="width:${n * 20}%">${five}</span></span>`;
const arrow = (d, label) => `<button class="round" data-step="${d}" aria-label="${label}"><svg viewBox="0 0 17 17"><path d="${d < 0 ? 'M14 8.5H3M7.5 4L3 8.5L7.5 13' : 'M3 8.5H14M9.5 4L14 8.5L9.5 13'}"/></svg></button>`;
const arrows = what => `<div class="arrows">${arrow(-1, `Previous ${what}`)}${arrow(1, `Next ${what}`)}</div>`;
let toastTimer;
function toast(text) {
  const t = $('#toast'); t.textContent = text; t.classList.add('on');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('on'), 2400);
}

/* ---------- one way to read any product ---------- */
const optionsOf = b => (PRODUCTS[b] || GOODS[b]).options || [{ id: '' }];
const sizesOf = b => (PRODUCTS[b] || GOODS[b]).sizes || [{ id: '' }];
const pick = (list, id) => list.find(v => v.id === id) || list[0];
const canBe = (b, o, s, x) => !s.out && (!s.only || s.only.includes(o.id)) && (!x || (!!SETS[s.id] && PATTERNS_SETS.includes(o.id)));
const sold = (b, o, s) => !!pick(sizesOf(b), s).out || (SOLD[b] || []).includes(`${o}/${s}`);
const canBuy = (b, o, s, x) => canBe(b, o, s, x) && !sold(b, o.id, s.id);
const gone = it => (it.o ? [pick(optionsOf(it.b), it.o)] : optionsOf(it.b)).every(o => (it.s ? [pick(sizesOf(it.b), it.s)] : sizesOf(it.b)).every(s => !canBuy(it.b, o, s, it.x)));
const boxesOut = () => gone({ b: 'addax-box', s: 'both' });
const setFor = (b, o, s) => b === 'teda-playmat' && PATTERNS_SETS.includes(o) && SETS[s];
const SOLANA = c => pick(GOODS.solana.options, c);
function describe({ b, o: oid, s: sid, x, c }) {
  const P = PRODUCTS[b], G = GOODS[b], o = pick(optionsOf(b), oid), s = pick(sizesOf(b), sid), set = x && SETS[s.id][x], mat = b === 'teda-playmat', pair = s.id === 'both';
  const photo = !P ? o.img || G.img : b === 'addax-box' ? (pair ? 'p-boxes' : 'p-box') : s.id === 'round' && o.id === 'teda' ? 'p-round' : 'card-' + o.id;
  const full = s.price || o.price || (G && G.price), size = s.name && (pair ? 'Small and Large' : [s.name, s.dims].filter(Boolean).join(', '));
  return { img: photo, page: P && `#${b}-${o.id}`, price: set ? set[0] : full, was: set ? set[1] : pair ? 328 : G && G.was,
    name: set ? `${s.name} Playmat + ${x === 'solana' ? 'Multi‑play' : 'Rattan Boxes'} Set` : mat ? `${o.name} Playmat` : b === 'addax-box' ? `Addax Rattan ${pair ? 'Boxes' : 'Box'}` : P ? P.title(o, s) : G.name,
    save: set ? 'Save 22%' : pair ? 'Save $29' : G && G.was ? 'Save 25%' : '',
    meta: set ? [`${o.name}, ${s.dims}`, x === 'solana' ? `${SOLANA(c).name} multi-play` : 'Small and Large boxes'] : [G && o.name, size].filter(Boolean) };
}
function priceFrom(it) {
  const all = [];
  for (const o of it.o && it.b === 'teda-playmat' ? [pick(optionsOf(it.b), it.o)] : optionsOf(it.b))
    for (const s of it.s ? [pick(sizesOf(it.b), it.s)] : sizesOf(it.b)) if (canBe(it.b, o, s, it.x)) all.push(describe({ b: it.b, o: o.id, s: s.id, x: it.x }).price);
  const low = Math.min(...all); return { low, from: all.some(p => p !== low) };
}
const itemLink = it => PRODUCTS[it.b] && !it.x ? `href="#${it.b}${it.o && it.b !== 'addax-box' ? '-' + it.o : ''}"` : `href="#" data-quick="${Object.keys(ITEMS).find(k => ITEMS[k] === it)}"`;
function card(k) {
  const it = ITEMS[k], p = priceFrom(it);
  return `<article class="item" data-item="${k}"><div class="pic">${img(it.img, it.name)}${gone(it) ? '<span class="save">Sold out</span>' : `${it.tag ? `<span class="save">${it.tag}</span>` : ''}<button class="quick" data-quick="${k}" aria-label="Quick add ${it.name}"></button>`}</div>
    <small>${it.label}</small><h3><a ${itemLink(it)}>${it.name}</a></h3><p>${p.from ? 'from ' : ''}${money(p.low)}${it.was ? `<s>${money(it.was)}</s>` : ''}</p>${it.note ? `<em>${it.note}</em>` : ''}</article>`;
}

/* ---------- cart ---------- */
let cart = [];
try { cart = (JSON.parse(sessionStorage.getItem('nomada-cart')) || []).filter(l => PRODUCTS[l.b] || GOODS[l.b]); } catch { cart = []; }
const same = (a, c) => a.b === c.b && a.o === c.o && a.s === c.s && a.x === c.x && a.c === c.c;
const pieces = () => cart.reduce((n, l) => n + l.q, 0);
const total = () => Math.round(cart.reduce((n, l) => n + l.q * describe(l).price, 0) * 100) / 100;
function saveCart() {
  try { sessionStorage.setItem('nomada-cart', JSON.stringify(cart)); } catch { /* private window: the cart just lasts until reload */ }
  $('#count').textContent = pieces();
}
function add({ b, o, s, x, c }) {
  const line = { b, o: pick(optionsOf(b), o).id, s: pick(sizesOf(b), s).id }; if (x) line.x = x; if (x === 'solana') line.c = SOLANA(c).id;
  const had = cart.find(l => same(l, line));
  if (had) had.q++; else cart.push({ ...line, q: 1 });
  saveCart();
}
// Turning a mat into a set swaps the mat already in the cart, so it is never charged twice.
function addSet(o, s, x, c) {
  const i = cart.findIndex(l => same(l, { b: 'teda-playmat', o, s }));
  if (i > -1 && !--cart[i].q) cart.splice(i, 1);
  add({ b: 'teda-playmat', o, s, x, c });
}
// Three things that go with what is in the cart. Next to a playmat they cost the set price.
function pairs() {
  const out = [], has = b => cart.some(l => l.b === b || l.x === (b === 'addax-box' ? 'boxes' : b)), matLine = cart.find(l => !l.x && setFor(l.b, l.o, l.s));
  if (matLine) { const alone = describe(matLine).price, sets = SETS[matLine.s];
    if (!has('solana')) out.push({ set: 'solana', of: matLine, name: 'Solana Multi-play', img: 'p-solana', price: sets.solana[0] - alone });
    if (!has('addax-box') && !boxesOut()) out.push({ set: 'boxes', of: matLine, name: 'Addax Rattan Boxes', img: 'p-boxes', price: sets.boxes[0] - alone }); }
  const rug = cart.find(l => l.b === 'tenere-rug');
  if (rug && !has('underlay')) out.push({ to: { b: 'underlay', s: rug.s } });
  if (!matLine && !has('addax-box') && !boxesOut()) out.push({ to: { b: 'addax-box', s: 'both' } });
  [['pots', {}], ['calypso', { s: 'small' }], ['palma', { o: 'bone' }], ['talai', {}]].forEach(([b, v]) => { if (!has(b) && !(b === 'pots' && total() >= 400)) out.push({ to: { b, ...v } }); });
  return out.slice(0, 3).map(p => p.to ? { ...describe(p.to), ...p } : p);
}

/* ---------- side panel: cart, quick add, filter ---------- */
const drawer = $('#drawer'), scrim = $('#scrim'), behind = ['.nav', '#main', '.foot', '#menu', '.strip-m', '#strip'];
let opener, offers = [], q = null, noted = false;
const SIGN = plus => `<svg width="12" height="12" viewBox="0 0 12 12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M1 6H11${plus ? 'M6 1V11' : ''}"/></svg>`;
const X = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M6 6L18 18M18 6L6 18"/></svg>';
const top_ = (title, extra = '') => `<header><h2 id="dtitle" tabindex="-1">${title}</h2>${extra}<button class="x" data-close aria-label="Close">${X}</button></header>`;
function openDrawer(kind) {
  if (!drawer.classList.contains('on')) opener = document.activeElement;
  drawer.dataset.kind = kind; drawer.hidden = false; scrim.hidden = false; void drawer.offsetWidth;
  drawer.classList.add('on'); scrim.classList.add('on'); document.body.classList.add('held');
  behind.forEach(s => { const e = $(s); if (e) e.inert = true; }); $('#sticky').classList.add('under');
  $('#dtitle').focus({ preventScroll: true });
}
function closeDrawer() {
  if (!drawer.classList.contains('on')) return;
  drawer.classList.remove('on'); scrim.classList.remove('on'); document.body.classList.remove('held');
  behind.forEach(s => { const e = $(s); if (e) e.inert = false; }); $('#sticky').classList.remove('under');
  setTimeout(() => { if (!drawer.classList.contains('on')) { drawer.hidden = true; scrim.hidden = true; } }, calm.matches ? 0 : 420);
  if (opener && opener.isConnected) opener.focus({ preventScroll: true });
}

const LATER = (sum, free = sum >= 100) => `${free ? 'Free delivery' : `$4.95 delivery, free over $100`}${free ? `, or ${pay4(sum)} with Grab PayLater` : ''}`;
const cost = d => `<div class="cost"><p>${money(d.price)}</p>${d.save ? `<p class="small save-t">${d.save}</p>` : ''}</div>`;
function drawCart() {
  const sum = total(), n = pieces(), at = (($('.dbody', drawer) || {}).scrollTop) || 0;
  offers = pairs();
  if (!n) { drawer.innerHTML = top_('Your cart') + `<div class="dbody none"><svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true"><path d="M8 13H32L34 35H6L8 13Z" fill="currentColor"/><path d="M14 17V11A6 6 0 0 1 26 11V17" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>
      <h3>Your cart is empty</h3><p class="small muted">Free delivery on orders over $100. Not sure where to start? We can help on WhatsApp.</p><div class="two"><a class="btn" href="#shop-playmats">Shop playmats</a><a class="btn pale" href="#shop">Shop all</a></div></div>`; return; }
  const gift = sum >= 400;
  drawer.innerHTML = top_('Your cart', `<span class="small muted">${n} ${n === 1 ? 'item' : 'items'}</span>`) + `<div class="dbody">
    <ul class="lines">${cart.map((l, i) => { const d = describe(l); return `<li>${img(d.img, '', false)}<div>
      <div class="top"><div><h3>${d.page ? `<a href="${d.page}">${d.name}</a>` : d.name}</h3>${d.meta.length ? `<p class="small muted">${d.meta.join('<br>')}</p>` : ''}</div>${cost({ ...d, price: d.price * l.q })}</div>
      <div class="low"><div class="qty" role="group" aria-label="Quantity of ${d.name}"><button data-qty="-1" data-line="${i}" aria-label="One less">${SIGN()}</button><span class="small" aria-live="polite">${l.q}</span><button data-qty="1" data-line="${i}" aria-label="One more">${SIGN(1)}</button></div>
      <button class="small muted remove" data-qty="0" data-line="${i}" aria-label="Remove ${d.name}">Remove</button></div></div></li>`; }).join('')}
      ${gift ? `<li>${img('p-pots', '', false)}<div><div class="top"><div><h3>3D Large Planter</h3><p class="small muted">Zilla, 13 cm high</p></div><div class="cost"><p>Free</p></div></div></div></li>` : ''}</ul>
    <div class="pairs"><h3>Goes well with</h3><ul>${offers.map((p, i) => `<li><div class="pic">${img(p.img, '', false)}<button class="plus" data-offer="${i}" aria-label="Add ${p.name}, ${money(p.price)}"></button></div><p>${p.name}</p><p class="muted">${money(p.price)}</p></li>`).join('')}</ul></div></div>
    <footer><p class="sumline"><span>Subtotal</span><span>${money(sum)}</span></p><button class="btn" data-checkout>Checkout</button>
      <p class="small muted mid" role="status">${noted ? 'The prototype ends here. Payment happens in Nomada’s own store.' : LATER(sum)}</p></footer>`;
  $('.dbody', drawer).scrollTop = at;
}
function openCart() { noted = false; const b = $('.dbody', drawer); if (b) b.scrollTop = 0; drawCart(); openDrawer('cart'); }

function openQuick(k) {
  const it = ITEMS[k], os = optionsOf(it.b), ss = sizesOf(it.b), nothing = (it.s || ss.length === 1) && os.length === 1;
  if (nothing) { add(it); return openCart(); }
  const o = pick(os, it.o), s = it.s ? pick(ss, it.s) : ss.find(v => canBuy(it.b, o, v, it.x) && v.id === (PRODUCTS[it.b] || {}).size0) || ss.find(v => canBuy(it.b, o, v, it.x));
  q = { it, b: it.b, o: o.id, s: s.id, x: it.x, c: 'birch' }; drawQuick(); openDrawer('quick');
}
function drawQuick() {
  const { b, x } = q, P = PRODUCTS[b], G = GOODS[b], d = describe(q), o = pick(optionsOf(b), q.o), os = optionsOf(b).filter(v => !x || PATTERNS_SETS.includes(v.id)), ss = sizesOf(b).filter(v => !x || SETS[v.id]);
  const label = (k, v) => `<p class="pick"><span>${k}</span>${v}</p>`, dots = (attr, list, on, name) => `<div class="swatches" role="group" aria-label="${name}">${list.map(v =>
    `<button ${attr}="${v.id}" aria-label="${v.name}" title="${v.name}" aria-pressed="${v.id === on}">${v.hue ? `<i style="background:${v.hue}"></i>` : img('sw-' + v.id, '', false)}</button>`).join('')}</div>`;
  drawer.innerHTML = top_('Quick add') + `<div class="dbody">
    <ul class="lines"><li>${img(d.img, d.name, false)}<div><div class="top"><div><h3>${d.name}</h3><p class="small muted">In stock. Delivery in<br>3–5 working days</p></div>${cost(d)}</div>
      ${d.page ? `<div class="low"><a class="link small" href="${d.page}">View full details</a></div>` : ''}</div></li></ul>
    <div class="choices">
    ${os.length > 1 ? `<div>${label((x ? 'Mat ' : '') + (x ? (P || G).optionLabel.toLowerCase() : (P || G).optionLabel), o.name)}${P || o.hue ? dots('data-q-opt', os, q.o, (P || G).optionLabel) : `<div class="sizes">${os.map(v => `<button data-q-opt="${v.id}" aria-pressed="${v.id === q.o}">${v.name}</button>`).join('')}</div>`}</div>` : ''}
    ${ss.length > 1 ? `<div>${label(x ? 'Mat size' : 'Size', pick(ss, q.s).name)}<div class="sizes" role="group" aria-label="Size">${ss.map(v => { const can = canBuy(b, o, v, x), so = sold(b, o.id, v.id);
      return `<button data-q-size="${v.id}" aria-pressed="${v.id === q.s}"${can ? '' : ' disabled'}>${v.name}${so || v.dims ? `<span>${so ? 'Sold out' : v.dims}</span>` : ''}</button>`; }).join('')}</div></div>` : ''}
    ${x === 'solana' ? `<div>${label('Multi-play colour', SOLANA(q.c).name)}${dots('data-q-hue', GOODS.solana.options, q.c, 'Multi-play colour')}</div>` : ''}</div></div>
    <footer><button class="btn" data-q-add>Add ${x ? 'set ' : ''}to cart</button><p class="small muted mid">${LATER(d.price)}</p></footer>`;
}

drawer.addEventListener('click', e => {
  const t = e.target.closest('button, a'); if (!t) return; const d = t.dataset;
  if (d.close !== undefined) return closeDrawer();
  if (t.matches('a[href^="#"]')) { opener = null; closeDrawer(); return; }
  if (d.qty !== undefined) {
    const l = cart[d.line], step = +d.qty; if (step) l.q += step; else l.q = 0;
    const gone = l.q < 1; if (gone) cart.splice(d.line, 1);
    saveCart(); drawCart();
    (gone ? $('#dtitle') : $(`[data-qty="${step}"][data-line="${d.line}"]`, drawer)).focus({ preventScroll: true });
  }
  else if (d.offer !== undefined) { const p = offers[d.offer]; if (p.set) addSet(p.of.o, p.of.s, p.set); else add(p.to); drawCart(); $('#dtitle').focus({ preventScroll: true }); $('.dbody', drawer).scrollTo({ top: 0, behavior: smooth() }); }
  else if (d.checkout !== undefined) { noted = true; drawCart(); $('[data-checkout]', drawer).focus(); }
  else if (d.qOpt) { q.o = d.qOpt; if (!canBuy(q.b, pick(optionsOf(q.b), q.o), pick(sizesOf(q.b), q.s), q.x)) q.s = (sizesOf(q.b).find(v => canBuy(q.b, { id: q.o }, v, q.x))).id; drawQuick(); $(`[data-q-opt="${q.o}"]`, drawer).focus(); }
  else if (d.qSize) { q.s = d.qSize; drawQuick(); $(`[data-q-size="${q.s}"]`, drawer).focus(); }
  else if (d.qHue) { q.c = d.qHue; drawQuick(); $(`[data-q-hue="${q.c}"]`, drawer).focus(); }
  else if (d.qAdd !== undefined) { q.x ? addSet(q.o, q.s, q.x, q.c) : add(q); openCart(); }
});
scrim.addEventListener('click', closeDrawer);
document.addEventListener('keydown', e => {
  if (!drawer.classList.contains('on')) return;
  if (e.key === 'Escape') { e.stopPropagation(); closeDrawer(); }
  if (e.key === 'Tab') { const f = $$('button:not(:disabled), a[href], input, textarea', drawer), a = document.activeElement; if (!f.length) return;
    if (e.shiftKey && (a === f[0] || a.id === 'dtitle')) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && a === f[f.length - 1]) { e.preventDefault(); f[0].focus(); } }
});
