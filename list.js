// The shop page: collection header, category bar, cards, filter, help band and questions.
const CATS = { all: ['Shop all', 'Our entire collection, from playmats to lamps, rugs and everything in between.', 'shop-hero'],
  playmats: ['Playmats', 'Memory foam that looks like a rug, in ten patterns and four sizes.', 'shop-hero'],
  kids: ['Kids', 'Soft landings and good climbing, made to live in the living room.', 'p-solana'],
  pets: ['Pets', 'Mini mats for the corner they were going to claim anyway.', 'p-mini'],
  living: ['Living', 'Rugs, lamps, tables and pots that suit the rest of the room.', 'p-tangelo'],
  storage: ['Storage', 'Handmade rattan that hides the toys.', 'p-boxes'] };
const TYPES = { playmats: 'Playmats', rugs: 'Rugs', lighting: 'Lighting', tables: 'Tables', seating: 'Seating', pots: 'Pots', storage: 'Storage', kids: 'Kids' };
const SORTS = { featured: 'Featured', low: 'Price, low to high', high: 'Price, high to low' };
const FIRST = 16;
const list = { cat: 'all', type: '', sort: 'featured', more: false };

const ASK = [
  ['Can I get help styling new pieces into my home?', 'Yes, that is what we are here for. Send us a photo of your space on WhatsApp and we will help you figure out sizing, placement and what works together. No obligation, just good advice.'],
  ['How do bundles work?', `Pick a playmat, then add a multi-play${boxesOut() ? '' : ' or a pair of rattan boxes'}. The set price shows straight away, on the product page and in your cart.`],
  ['How fast is delivery?', 'About 3–5 working days, in Singapore. Delivery is free over $100, and $4.95 under.'],
  ['What is your returns policy?', 'Most pieces can come back within 7 days, unused and in the original packaging. Opened playmats can’t be returned. If something arrives faulty, tell us within 48 hours.'],
  ['Is it safe for babies?', 'Yes. Our playmats are non-toxic, and tested to EN71 and REACH.'],
];

const found = () => {
  let l = Object.keys(ITEMS).filter(k => (list.cat === 'all' || ITEMS[k].cat.includes(list.cat)) && (!list.type || ITEMS[k].type === list.type));
  if (list.sort !== 'featured') l = l.map(k => [k, priceFrom(ITEMS[k]).low]).sort((a, b) => list.sort === 'low' ? a[1] - b[1] : b[1] - a[1]).map(([k]) => k);
  return l;
};
const plain = () => list.cat === 'all' && !list.type && list.sort === 'featured';

function drawGrid() {
  const all = found(), show = list.more ? all : all.slice(0, FIRST), cards = show.map(card);
  if (plain()) cards.splice(4, 0, `<aside class="tile"><div class="pic">${img('shop-tile', 'A child reading in the Solana multi-play, on a round Cypress playmat')}</div><div class="say">
    <p class="eyebrow on-dark">Better together</p><h2>Make it a set, save 22%</h2><p>Pair a playmat with a multi-play${boxesOut() ? '' : ' or rattan boxes'}.</p><a class="btn light" href="#shop-playmats">Shop playmats</a></div></aside>`);
  $('.grid').innerHTML = cards.join('');
  $('.found').innerHTML = `<p class="small soft">Showing ${show.length} of ${all.length}</p><div class="meter"><i style="width:${show.length / all.length * 100}%"></i></div>${show.length < all.length ? '<button class="btn line" data-more>Load more</button>' : ''}`;
  const on = (list.type ? 1 : 0) + (list.sort !== 'featured' ? 1 : 0);
  $('.filter-b').innerHTML = `Filter and sort${on ? `<i>${on}</i>` : ''}`;
  $('.picked').innerHTML = (list.type ? `<button data-drop="type">${TYPES[list.type]}<span aria-hidden="true">×</span></button>` : '') + (list.sort !== 'featured' ? `<button data-drop="sort">${SORTS[list.sort]}<span aria-hidden="true">×</span></button>` : '');
}
function renderShop(cat) {
  Object.assign(list, { cat: CATS[cat] ? cat : 'all', type: '', sort: 'featured', more: false });
  const [name, text, photo] = CATS[list.cat];
  $('#main').innerHTML = `
  <section class="s-hero"><div class="s-words"><p class="small soft">Shop${list.cat === 'all' ? '' : ' / ' + name}</p><h1>${name}</h1><p class="muted">${text}</p></div><div class="pic ${photo}">${img(photo, '', false)}</div></section>
  <div class="s-bar"><nav aria-label="Categories">${Object.keys(CATS).map(k => `<a href="#shop${k === 'all' ? '' : '-' + k}"${k === list.cat ? ' aria-current="page"' : ''}>${k === 'all' ? 'All' : CATS[k][0]}</a>`).join('')}</nav><button class="filter-b" data-filter></button></div>
  <section class="s-list"><div class="wrap"><div class="picked"></div><div class="grid"></div><div class="found"></div></div></section>
  <section class="s-help">${img('shop-band', '')}<div><h2>Not sure where to start?</h2><p class="muted">Send us a photo of your space on WhatsApp and we’ll help with size, placement and what works together.</p><a class="btn line" href="https://wa.me/6588407500" target="_blank" rel="noopener">WhatsApp us</a></div></section>
  <section class="a s-ask"><div class="wrap"><div><p class="eyebrow">Before you buy</p><h2>The questions everyone asks.</h2></div>
    <div>${ASK.map(([h, t], i) => `<details name="ask"${i ? '' : ' open'}><summary>${h}</summary><p class="muted">${t}</p></details>`).join('')}</div></div></section>`;
  drawGrid();
  const now = $('.s-bar [aria-current]'), nav = $('.s-bar nav'); nav.scrollLeft = now.offsetLeft - 24;
}
function openFilter() { drawFilter(); openDrawer('filter'); }
function drawFilter() {
  const base = Object.keys(ITEMS).filter(k => list.cat === 'all' || ITEMS[k].cat.includes(list.cat)), n = found().length;
  const types = Object.keys(TYPES).filter(t => base.some(k => ITEMS[k].type === t));
  const chips = (what, all) => `<div class="chips" role="group">${all.map(([v, t, c]) => `<button data-pick="${what}" data-v="${v}" aria-pressed="${list[what] === v}">${t}${c ? `<span>${c}</span>` : ''}</button>`).join('')}</div>`;
  drawer.innerHTML = top_('Filter and sort') + `<div class="dbody">
    <div class="stack16"><h3>Type</h3>${chips('type', [['', 'Everything', base.length], ...types.map(t => [t, TYPES[t], base.filter(k => ITEMS[k].type === t).length])])}</div>
    <div class="stack16"><h3>Sort by</h3>${chips('sort', Object.entries(SORTS))}</div></div>
    <footer><button class="btn" data-close>Show ${n} ${n === 1 ? 'piece' : 'pieces'}</button></footer>`;
}
drawer.addEventListener('click', e => {
  const t = e.target.closest('[data-pick]'); if (!t) return;
  const { pick: what, v } = t.dataset; list[what] = v; list.more = what === 'type' || list.more; drawFilter(); drawGrid();
  $(`[data-pick="${what}"][data-v="${v}"]`, drawer).focus();
});
