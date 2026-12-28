{
  const main = $('#main'), sticky = $('#sticky'), menu = $('#menu'), menuBtn = $('.nav-menu');

  let id, P, opt, size, here, seen = 3, pop = '', open = [0];
  const option = () => P.options.find(o => o.id === opt), chosen = () => P.sizes.find(s => s.id === size), base = () => P.options[0].id === opt;
  const price = () => describe({ b: id, o: opt, s: size }).price;
  // Two suggestions at most, never one that is sold out.
  const extras = () => { const x = P.extras(option(), chosen()); x.items = x.items.filter(e => !(boxesOut() && (e.set === 'boxes' || e.to && e.to.b === 'addax-box'))); return x; };
  const out = () => sold(id, opt, size), ask = text => `https://wa.me/6588407500?text=${encodeURIComponent(text)}`;
  const restock = () => ask(`Hi Nomada, when will the ${P.title(option(), chosen())}${size === 'large' || size === 'small' ? ` (${chosen().name})` : ''} be back in stock?`);
  const fits = (o, s) => !s.only || s.only.includes(o.id);
  // Keep the shopper on a size they can buy, if this colour has one.
  const inStock = () => { if (fits(option(), chosen()) && !out()) return; const s = P.sizes.find(v => fits(option(), v) && !sold(id, opt, v.id)); if (s) size = s.id; else if (!fits(option(), chosen())) size = P.size0; };
  // The gallery of the chosen option, and whose photo it is when it had to be borrowed.
  const shots = () => option().photos || P.gallery.map(n => `${P.key}-g${n}`);
  const thumb = k => /-g\d$/.test(k) ? k.replace('-g', '-t') : /^big-\w+-\d$/.test(k) ? k + 't' : /^big-/.test(k) ? k.replace('big', 'card') : k;
  const from = k => { const who = P.options.find(o => k.split('-').includes(o.id)) || P.options[0]; return who.id === opt || P.options.length < 2 ? '' : `Shown in ${who.name}`; };
  const tagged = k => from(k) ? `<span class="chip shown small">${from(k)}</span>` : '';
  const level = n => `<span class="lv" role="img" aria-label="${n} out of 5">${[1, 2, 3, 4, 5].map(i => `<i${i > n ? '' : ' class="on"'}></i>`).join('')}</span>`;
  const PLAY = s => `<svg width="${s}" height="${s}" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><path d="M2.5 1L10.5 6L2.5 11Z"/></svg>`;
  const CHEV = '<svg class="chev" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6L8 10L12 6"/></svg>';

  /* ---------- the photos: a wall on desktop, a swipe on phones ---------- */
  function gallery() {
    const name = P.title(option(), chosen()), of = shots(), own = option().photos;
    const shape = i => own ? (!i || (i === of.length - 1 && of.length % 2 === 0) ? '880/760' : '436/500') : P.wall[i];
    $('.gallery').innerHTML = `<div class="thumbs"><div>${of.map((n, i) => `<button data-shot="${i}" aria-label="Photo ${i + 1}" aria-current="${!i}">${img(thumb(n), '', false)}</button>`).join('')}</div></div>
      <div class="wall" aria-label="Photos of ${name}">${of.map((n, i) => `<div class="shot${shape(i).startsWith('880') ? ' full' : ''}" style="--shape:${shape(i)}">${img(n, `${name}, photo ${i + 1} of ${of.length}`, i > 1)}${tagged(n)}${!own && i === P.video ? `<button class="vid" data-vid aria-label="Play the video">${PLAY(18)}</button>` : ''}</div>`).join('')}</div>`;
    $('.wall').addEventListener('scroll', spot, { passive: true });
    at = 0;
  }
  let at = 0, held = 0;
  function spot(e, to) {
    const w = $('.wall'); if (!w) return;
    const all = [...w.children];
    if (to === undefined) {
      if (Date.now() < held) return;
      if (phone.matches) to = Math.round(w.scrollLeft / w.clientWidth);
      else { const line = innerHeight * .45; to = Math.max(0, all.findLastIndex(x => x.getBoundingClientRect().top < line)); const row = all[to].offsetTop; if (all[at] && all[at].offsetTop === row) to = at; else to = all.findIndex(x => x.offsetTop === row); }
    }
    if (to === at) return; at = to;
    $$('.thumbs button').forEach((b, i) => b.setAttribute('aria-current', i === at));
  }
  function jump(i) {
    const w = $('.wall'); spot(null, i); held = Date.now() + 900;
    if (phone.matches) return w.scrollTo({ left: i * w.clientWidth, behavior: smooth() });
    scrollTo({ top: i ? w.children[i].getBoundingClientRect().top + scrollY - 76 : 0, behavior: smooth() });
  }

  /* ---------- the panel ---------- */
  const swatches = (attr, label) => `<div class="swatches" role="group" aria-label="${label}">${P.options.map(v =>
    `<button data-opt="${v.id}" ${attr} aria-label="${v.name}" aria-pressed="${v.id === opt}" title="${v.name}${fits(v, chosen()) ? '' : ' isn’t made in this size'}"${fits(v, chosen()) ? '' : ' disabled'}>${img('sw-' + v.id, '', false)}</button>`).join('')}</div>`;
  const sizes = () => `<div class="sizes" role="group" aria-label="Size">${P.sizes.map(s =>
    `<button data-size="${s.id}" aria-pressed="${s.id === size}"${fits(option(), s) ? '' : ` disabled title="${option().name} isn’t made in this size"`}>${s.name}<span>${sold(id, opt, s.id) ? 'Sold out' : s.dims}</span></button>`).join('')}</div>`;
  function panel() {
    const o = option(), s = chosen(), p = price(), x = extras(), [avg, n] = score(id), like = P.like;
    $('.panel').innerHTML = `
      <div class="who"><a class="rating small muted" data-to=".reviews" href="#${id}">${stars(avg)} <span>${avg.toFixed(1)} from ${n} reviews</span></a>
        <div class="name"><h1>${P.title(o, s)}</h1><p class="price">${money(p)}</p></div><p class="muted line">${P.line}</p></div>
      ${P.optionLabel || s.name ? `<div class="choices">
        ${P.optionLabel ? `<div><p class="pick"><span>${P.optionLabel}</span>${o.name}</p>${swatches('', P.optionLabel)}</div>` : ''}
        ${s.name ? `<div><p class="pick"><span>Size</span>${s.name}</p>${sizes()}</div>` : ''}</div>` : ''}
      <div class="get">${out() ? `<p class="stock out small muted">Sold out for now</p><button class="btn" id="buy" disabled>Sold out</button><a class="btn line" href="${restock()}" target="_blank" rel="noopener">Ask about restock</a>`
        : `<p class="stock small muted">In stock. Delivery in 3–5 working days</p><button class="btn" id="buy">Add to cart</button><p class="small muted mid">or ${pay4(p)} with Grab PayLater</p>`}</div>
      <ul class="trust small">${P.trust.map(([i, a, b]) => `<li>${ICONS[i]}<span>${a}<br>${b}</span></li>`).join('')}</ul>
      <div class="like"><p class="pick"><span>Feels like</span>${like[0]}</p>${level(like[1])}<p class="ends small muted"><span>${like[2]}</span><span>${like[3]}</span></p></div><hr>
      <div class="extras"><p class="extras-head">${x.head}${x.save ? `<span class="save-t">${x.save}</span>` : ''}</p>
        ${x.items.map((e, i) => `<div class="extra">${img(e.img, '', false)}<div><p>${e.name}</p><p class="small muted">${e.price}</p></div>
          <button class="add label" data-extra="${i}" aria-label="Add ${e.name}">Add</button></div>`).join('')}</div>
      <div class="acc">${[['Key features', P.features], ['Product details', P.details(o, s)], ['Made from', P.from(o, s)], ['Styling consult', P.styling]].map(([t, l], i) =>
        `<details name="acc" data-acc="${i}"${open.includes(i) ? ' open' : ''}><summary>${t}</summary><ul class="muted">${l.map(v => `<li>${/on WhatsApp\.$/.test(v) ? `<a href="${ask('Hi Nomada, could you help me with styling?')}" target="_blank" rel="noopener">${v}</a>` : v}</li>`).join('')}</ul></details>`).join('')}</div>`;
    $$('.acc details').forEach(d => d.addEventListener('toggle', () => { const i = +d.dataset.acc; open = open.filter(v => v !== i); if (d.open) open.push(i); }));
    $('#pay').textContent = pay4(p); watchBuy(); settle();
  }
  // A panel taller than the window sticks by its bottom edge, so all of it can be read while the photos pass.
  const settle = () => { const p = $('.panel'); if (p) p.style.setProperty('--top', Math.min(76, innerHeight - p.offsetHeight - 56) + 'px'); };
  const panelSize = new ResizeObserver(settle);

  /* ---------- the floating bar: change pattern or size without scrolling back ---------- */
  function bar() {
    const o = option(), s = chosen(), p = money(price()), name = P.title(o, s), many = P.options.length > 1, some = P.sizes.length > 1, short = many ? o.name.replace('Tama ', '') : s.name;
    const sw = img(many ? 'sw-' + o.id : 'addax-t1', '', false), buy = (a, b) => out() ? `<a class="btn" href="${restock()}" target="_blank" rel="noopener">${b}</a>` : `<button class="btn" data-buy>${a}</button>`;
    const pats = !many ? '' : `<div class="pats" style="--n:${Math.min(5, P.options.length)}">${P.options.map(v => `<button data-opt="${v.id}" data-bar aria-pressed="${v.id === opt}"${fits(v, s) ? '' : ' disabled'}><i>${img('sw-' + v.id, '', false)}</i><span class="dd">${v.name}</span><span class="dm">${v.name.replace('Tama ', '').replace(' Bone', '').replace(' Bark', '').replace(' Sepia', '')}</span></button>`).join('')}</div>`;
    const pk = (k, inner, box) => `<div class="pk"><button data-pop="${k}" aria-expanded="${pop === k}">${inner}${CHEV}</button><div class="pop ${k}"${pop === k ? '' : ' hidden'}>${box}</div></div>`;
    sticky.innerHTML = `<div class="pill d"><p class="bar-name">${name}</p>
        ${many ? pk('opt', `<i>${sw}</i><span>${o.name}</span>`, pats) : ''}
        ${some ? pk('size', `<span>${s.name}</span>`, P.sizes.map(v => `<button data-size="${v.id}" data-bar aria-pressed="${v.id === size}"${fits(o, v) ? '' : ' disabled'}><span>${v.name}</span><span class="small muted">${sold(id, opt, v.id) ? 'Sold out' : v.dims}</span><span>${money(v.price)}</span></button>`).join('')) : ''}
        ${buy(`Add to cart, ${p}`, 'Ask about restock')}</div>
      <div class="pill m"><div class="pk"><button data-pop="all" aria-expanded="${pop === 'all'}" aria-label="Change ${[many && P.optionLabel.toLowerCase(), some && 'size'].filter(Boolean).join(' and ')}"><i>${sw}</i><span><b>${short}</b><small>${many && some ? s.name + ', ' : ''}${p}</small></span>${CHEV}</button></div>
        ${buy('Add to cart', 'Ask us')}</div>
      <div class="pop all m"${pop === 'all' ? '' : ' hidden'}>${many ? `<div><p>${P.optionLabel}</p>${pats}</div>` : ''}${some ? `<div><p>Size</p>${sizes().replace(/data-size=/g, 'data-bar data-size=')}</div>` : ''}</div>`;
  }
  function openPop(k) { pop = pop === k ? '' : k; bar(); const b = $$(`[data-pop="${k}"]`, sticky).find(x => x.offsetParent); if (b) b.focus({ preventScroll: true }); }
  const shutPop = () => { if (pop) { pop = ''; bar(); } };

  function cards() {
    $$('.card').forEach(c => { const on = c.dataset.opt === opt; c.setAttribute('aria-pressed', on); $('.chip', c).hidden = !on; });
  }
  function choose(next, again, keep) {
    const was = opt;
    if (next.opt) opt = next.opt;
    if (next.size) size = next.size; else inStock();
    if (opt !== was) { gallery(); cards(); quotes(); lower(); }
    if (!keep) pop = '';
    panel(); bar(); document.title = `${P.title(option(), chosen())} · Nomada`;
    if (again) { const b = $$(again).find(x => x.offsetParent); if (b) b.focus({ preventScroll: true }); }
  }
  // The lower sections follow the chosen option too.
  function lower() {
    const o = option(), put = (sel, k, alt, tag = true) => { $(sel).innerHTML = img(k, alt) + (tag ? tagged(k) : ''); };
    put('.feel .photo', o.feel || P.feel.photo, 'Close-up of the surface');
    put('.made .photo', o.made || P.made.photo, 'Close-up of the materials');
    put('.care .photo', base() ? P.care.photo : 'card-' + o.id, `${P.title(o, chosen())} at home`);
    put('.banner .pic', o.wa || P.wa, '', false);
    $('.facts').innerHTML = P.made.facts(o).map(([i, t, d]) => `<div>${ICONS[i]}<div><h3>${t}</h3><p class="muted">${d}</p></div></div>`).join('');
  }

  /* ---------- the page ---------- */
  function render() {
    const f = P.feel, m = P.made, c = P.care, [avg, n] = score(id), many = P.options.length > 4, insta = 'href="https://www.instagram.com/nomadahomesg" target="_blank" rel="noopener"';
    main.innerHTML = `
    <section class="buy a"><div class="gallery"></div><div class="side"><div class="panel"></div></div></section>
    <section class="facts4 b"><ul class="wrap">${[['truck-s', 'Free delivery', '3–5 working days across Singapore.'], ['ret-s', ...P.returns], ['security', '3-month warranty', 'Tell us within 48 hours if it arrives faulty.'], ['card', 'Pay in 4', '<span id="pay"></span> with Grab PayLater.']]
        .map(([i, t, d]) => `<li>${ICONS[i]}<div><h3>${t}</h3><p class="small muted">${d}</p></div></li>`).join('')}</ul></section>
    ${P.choose ? `<section class="choose a"><div class="wrap">
      <div class="head"><div><h2><span>${P.choose[0]}</span> <span>${P.choose[1]}</span></h2><p class="soft">${P.choose[2]}</p></div>${many ? arrows('patterns') : ''}</div>
      <div class="row bleed${many ? '' : ' three'}" data-progress>${(P.cardOrder || P.options.map(o => o.id)).map(k => { const o = P.options.find(v => v.id === k);
        return `<button class="card" data-opt="${k}" data-top>${img('card-' + k)}<span class="chip label">You’re viewing</span><span class="cap"><h3>${o.name}</h3><span class="small">${o.text}</span></span></button>`; }).join('')}</div>
      <div class="bar${many ? '' : ' only-m'}"><i></i></div></div></section>` : ''}
    <section class="feel b"><div class="wrap split">
      <div class="rise"><p class="eyebrow">How it feels</p><h2>${f.title.join('<br>')}</h2><p class="lead">${f.text}</p>
        <div class="levels">${f.rows.map(([k, v, t]) => `<div><span>${k}</span>${level(v)}<span class="muted">${t}</span></div>`).join('')}</div></div>
      <div class="photo"></div></div></section>
    <section class="made a"><div class="wrap split">
      <div class="photo"></div>
      <div class="rise"><p class="eyebrow">What it’s made of</p><h2>${m.title.join('<br>')}</h2><p class="lead">${m.text}</p><div class="facts"></div></div></div></section>
    <section class="care"><div class="wrap split">
      <div class="rise"><h2>${c.title.join('<br>')}</h2><p class="lead">${c.text}</p>
        <dl>${c.rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></div>
      <div class="photo"></div></div></section>
    <section class="reviews b"><div class="wrap">
      <div class="head"><div><h2><span>What people</span> <span>say at home.</span></h2><p class="sum muted">${stars(avg)}<span>${avg.toFixed(1)} from ${n} reviews<span class="dd">, ${P.across}</span></span></p></div></div>
      <div class="quotes"></div><div class="said"></div></div></section>
    ${P.reels ? `<section class="reels-s a"><div class="wrap">
      <div class="head"><div><h2><span>At home</span> <span>with Nomada.</span></h2><p class="soft">Short clips of the mat in everyday family life.</p></div>
        <div class="follow"><a class="label" ${insta}>Follow @nomadahomesg →</a><div class="arrows"><button class="round" data-hold><svg viewBox="0 0 17 17"><path/></svg></button>${arrow(-1, 'Previous clip')}${arrow(1, 'Next clip')}</div></div></div>
      <div class="row reels" role="group" aria-label="Clips from Instagram">${[0, 1, 2].map(k => P.reels.map(([i, d, t, w]) => `<a class="reel" ${insta} ${k === 1 ? `aria-label="${t}, on Instagram"` : 'aria-hidden="true" tabindex="-1"'}>${img(i)}<span class="dur">${d}</span><span class="play">${PLAY(12)}</span><p class="label">@ ${t}<small>${w}</small></p></a>`).join('')).join('')}</div></div></section>` : ''}
    <section class="wa a"><div class="wrap banner">
      <div><p class="eyebrow on-dark">No showroom</p><div><h2>Can’t feel it first?<br>We’ll show you.</h2><p class="lead">Message us and we’ll send close-up videos and photos.</p>
        <a class="btn light" href="https://wa.me/6588407500" target="_blank" rel="noopener">WhatsApp us</a></div></div>
      <div class="pic"></div></div></section>
    <section class="faq a"><div class="wrap"><div><h2><span>Questions,</span> <span>answered.</span></h2><p class="lead">The things people ask us most.</p></div>
      <div>${P.faq.map(([q, t], i) => `<details name="faq"${i ? '' : ' open'}><summary>${q}</summary><p class="muted">${t}</p></details>`).join('')}</div></div></section>
    <section class="more c"><div class="wrap">
      <div class="head"><h2>More from Nomada.</h2></div>
      <div class="row bleed">${P.more.map(card).join('')}</div>
      <div class="more-foot"><a class="btn line" href="#shop"><span class="dd">Shop the full range</span><span class="dm">Shop all</span></a>${arrows('products')}</div></div></section>`;
    seen = 3; pop = ''; open = [0];
    gallery(); panel(); bar(); cards(); quotes(); lower(); scrollers(); drift(); reveal();
    panelSize.disconnect(); panelSize.observe($('.panel'));
    // First photo first, then fetch the rest early so no card is ever seen empty.
    const first = $('.shot img'), rest = () => $$('img[loading=lazy]', main).forEach(i => { i.loading = 'eager'; });
    if (first.complete) rest(); else { first.addEventListener('load', rest); first.addEventListener('error', rest); }
  }

  /* ---------- reviews: three first, the rest open underneath on the same page ---------- */
  const safe = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;'), STEP = 15;
  const score = k => { const l = REVIEWS[k]; return [l.reduce((a, r) => a + r[2], 0) / l.length, l.length]; };
  const bought = ([o, s]) => { const v = P.options.find(x => x.id === o), z = P.sizes.find(x => x.id === s); return s === 'both' ? 'both sizes' : [v.name, z.name].filter(Boolean).join(', '); };
  const pictured = ([o, s]) => o === 'addax' ? { small: 'addax-t3', large: 'addax-t1', both: 'addax-t4' }[s] : o === 'teda' && s === 'round' ? 'p-round' : { teda: 'teda-g2', dune: 'feel-dune', cypress: 'feel-cypress', wave: 'feel-wave' }[o] || 'card-' + o;
  const review = r => { const [, , n, d, v, who, t, more = {}] = r;
    return `<figure class="review" tabindex="-1"><div class="when">${stars(n)}<time class="small muted" datetime="${d}">${new Date(d + 'T12:00').toLocaleDateString('en-SG', { month: 'short', year: 'numeric' })}</time></div>
      ${t ? `<blockquote>${safe(t)}</blockquote>` : ''}
      <figcaption>${img(more.photo || pictured(r), '', false)}<div>${who}<span class="small muted">Bought ${bought(r)}${v ? ' · Verified buyer' : ''}</span></div></figcaption></figure>`; };
  // Picked reviews first. On another pattern or colour, its own reviews come before the rest.
  function ordered() {
    const rank = r => { const i = P.picks.indexOf(r[5]); return (r[6] ? 0 : 200) + (i < 0 ? 99 : i) - (!base() && r[0] === opt && r[6] ? 100 : 0); };
    return REVIEWS[id].map((r, i) => [rank(r), i, r]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(x => x[2]);
  }
  function quotes() {
    const all = ordered(), n = all.length, now = Math.min(seen, n), write = '<button class="link" data-write>Write a review</button>';
    $('.quotes').innerHTML = all.slice(0, now).map(review).join('');
    $('.said').innerHTML = `<button class="btn line" data-all="${seen === 3 ? 'open' : now < n ? 'more' : 'less'}" aria-expanded="${seen > 3}">${seen === 3 ? `See all ${n} reviews` : now < n ? 'Show more reviews' : 'Show fewer reviews'}</button>${write}<p class="small muted" role="status">${seen > 3 && now < n ? `Showing ${now} of ${n}` : ''}</p>`;
  }
  function more(what) {
    const had = Math.min(seen, REVIEWS[id].length);
    seen = what === 'less' ? 3 : what === 'open' ? STEP : seen + STEP; quotes();
    if (what === 'less') { $('.reviews').scrollIntoView({ behavior: smooth() }); $('.said button').focus({ preventScroll: true }); } else $('.quotes').children[had].focus({ preventScroll: true });
  }
  let rate = 0;
  function openWrite() {
    rate = 0;
    drawer.innerHTML = top_('Write a review') + `<form class="dbody write" id="write" novalidate><p class="muted">${P.title(option(), chosen())}</p>
      <div><p class="small" id="rl">Your rating</p><div class="rate" role="group" aria-labelledby="rl">${[1, 2, 3, 4, 5].map(i => `<button type="button" data-rate="${i}" aria-pressed="false" aria-label="${i} ${i === 1 ? 'star' : 'stars'}">${ICONS.star}</button>`).join('')}</div></div>
      <label class="small">Your review<textarea rows="4" placeholder="What do you like about it?"></textarea></label>
      <label class="small">Name<input placeholder="Shown with your review" autocomplete="off"></label>
      <label class="small">Email<input type="email" placeholder="Not shown publicly" autocomplete="off"></label>
      <button type="button" class="link" data-photo>Add a photo</button></form>
      <footer><button class="btn" data-send>Send review</button><p class="small muted mid" role="status" id="told"></p></footer>`;
    openDrawer('write');
  }
  drawer.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return; const d = t.dataset;
    if (d.rate) { rate = +d.rate; $$('[data-rate]', drawer).forEach(b => { b.classList.toggle('on', +b.dataset.rate <= rate); b.setAttribute('aria-pressed', +b.dataset.rate === rate); }); $('#told').textContent = ''; }
    else if (d.photo !== undefined) $('#told').textContent = 'Photo upload isn’t connected in this prototype.';
    else if (d.send !== undefined) { if (!rate) { $('#told').textContent = 'Tap a star to rate it first.'; $('[data-rate]', drawer).focus(); } else { closeDrawer(); toast('Thank you. This prototype doesn’t send reviews.'); } }
  });
  drawer.addEventListener('submit', e => e.preventDefault());

  /* ---------- behaviour ---------- */
  function scrollers() {
    $$('.choose .row, .more .row').forEach(r => {
      const sec = r.closest('section'), btns = $$('.round', sec), fill = $('.bar i', sec);
      const sync = () => {
        const max = r.scrollWidth - r.clientWidth, at = max > 0 ? r.scrollLeft / max : 0;
        if (btns.length) { btns[0].disabled = r.scrollLeft < 4; btns[1].disabled = r.scrollLeft > max - 4; }
        if (fill) fill.style.transform = `translateX(${at * 900}%)`;
      };
      btns.forEach(b => b.addEventListener('click', () => r.scrollBy({ left: b.dataset.step * (r.children[1].offsetLeft - r.children[0].offsetLeft) * (phone.matches ? 1 : 2), behavior: smooth() })));
      r.addEventListener('scroll', sync, { passive: true }); sync();
    });
  }
  // Clips drift left to right without end. The row holds three copies, and we stay inside the middle one.
  // They wait while you point at, swipe or tab through them, and the button stops them for good.
  function drift() {
    const row = $('.reels'); if (!row) return;
    const btn = $('[data-hold]'), n = row.children.length / 3;
    let x = 0, last = 0, near = false, over = false, paused = calm.matches, until = 0;
    const set = () => row.children[n].offsetLeft - row.children[0].offsetLeft, step = () => row.children[1].offsetLeft - row.children[0].offsetLeft;
    const wait = ms => { until = performance.now() + ms; };
    const label = () => { btn.setAttribute('aria-label', paused ? 'Play the clips' : 'Pause the clips'); $('path', btn).setAttribute('d', paused ? 'M6 3.5L13.5 8.5L6 13.5Z' : 'M6 4V13M11 4V13'); };
    function tick(t) {
      if (!row.isConnected) return; requestAnimationFrame(tick);
      const s = Math.min(.05, (t - last) / 1000), w = set(); last = t;
      if (!near || over || paused || t < until || !w) { x = row.scrollLeft; return; }
      if (Math.abs(x - row.scrollLeft) > 2) x = row.scrollLeft;
      x -= s * 38; if (x < w * .5) x += w; else if (x > w * 1.5) x -= w;
      row.scrollLeft = x;
    }
    row.scrollLeft = set();
    new IntersectionObserver(([e]) => { near = e.isIntersecting; }).observe(row);
    row.addEventListener('pointerenter', e => { over = e.pointerType === 'mouse'; }); row.addEventListener('pointerleave', () => { over = false; });
    row.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) over = true; }); row.addEventListener('focusout', () => { over = false; });
    ['wheel', 'touchstart', 'touchmove', 'touchend'].forEach(k => row.addEventListener(k, () => wait(2500), { passive: true }));
    $$('.reels-s [data-step]').forEach(b => b.addEventListener('click', () => {
      const w = set(); if (row.scrollLeft < w * .5) row.scrollLeft += w; else if (row.scrollLeft > w * 1.5) row.scrollLeft -= w;
      wait(3000); row.scrollBy({ left: b.dataset.step * step(), behavior: smooth() });
    }));
    btn.addEventListener('click', () => { paused = !paused; until = 0; label(); });
    label(); requestAnimationFrame(tick);
  }
  // The bar shows only while the real Add to cart button is off screen, and steps aside for the footer.
  let buyWatch, revealWatch, buyAway = false, atFoot = false;
  function showBar() { const show = buyAway && !atFoot; sticky.classList.toggle('on', show); sticky.inert = !show; if (!show) shutPop(); }
  function watchBuy() {
    if (buyWatch) buyWatch.disconnect();
    buyWatch = new IntersectionObserver(([e]) => { buyAway = !e.isIntersecting && (phone.matches || e.boundingClientRect.top < 0); showBar(); }, { rootMargin: '-76px 0px 0px 0px' });
    buyWatch.observe($('#buy'));
  }
  const footWatch = new IntersectionObserver(([e]) => { atFoot = e.isIntersecting; showBar(); }, { rootMargin: '0px 0px -80px 0px' });
  footWatch.observe($('.foot'));
  function reveal() {
    if (revealWatch) revealWatch.disconnect();
    if (calm.matches) return;
    revealWatch = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.remove('wait'); revealWatch.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px' });
    $$('.rise', main).forEach(e => { e.classList.add('wait'); revealWatch.observe(e); });
  }
  function closeMenu() { menu.hidden = true; menuBtn.setAttribute('aria-expanded', 'false'); menuBtn.textContent = 'menu'; document.body.style.overflow = ''; }

  // Links open at the top; the browser's back button returns to where you were.
  const spots = {}; let clicked = false;
  history.scrollRestoration = 'manual';
  addEventListener('scroll', () => { if (here !== undefined) spots[here] = scrollY; if (id && !phone.matches) spot(); }, { passive: true });
  function route() {
    const h = location.hash.slice(1), key = Object.keys(PRODUCTS).find(k => h === k || h.startsWith(k + '-')), to = key ? h : h.startsWith('shop') ? h : 'shop';
    const back = !clicked && here !== undefined ? spots[to] || 0 : 0; clicked = false;
    closeMenu(); closeDrawer();
    here = undefined;
    if (key) {
      id = key; P = PRODUCTS[id]; const want = h.slice(key.length + 1);
      opt = (P.options.find(o => o.id === want) || P.options[0]).id; size = P.size0; inStock();
      render(); document.title = `${P.title(option(), chosen())} · Nomada`;
    } else {
      if (buyWatch) buyWatch.disconnect(); id = null; buyAway = false; showBar();
      renderShop(to.slice(5)); document.title = `${CATS[list.cat][0]} · Nomada`;
    }
    document.body.dataset.page = key ? 'product' : 'shop';
    $$('.nav-links a').forEach(a => a.hash && a.hash === (key ? '#shop-' + P.home : '#' + to) ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    scrollTo(0, back); here = to; spots[to] = back;
  }

  document.addEventListener('click', e => {
    const t = e.target.closest('button, a'); if (!t || t.closest('#drawer') && !t.matches('a[href^="#"]')) return;
    const d = t.dataset;
    if (t.matches('a[href^="#"]') && t.getAttribute('href') !== '#' && !d.to) { clicked = true; if (t.hash === location.hash) { clicked = false; closeMenu(); scrollTo({ top: 0, behavior: smooth() }); } }
    if (d.soon !== undefined) { e.preventDefault(); closeMenu(); toast('This page isn’t part of the prototype yet'); }
    else if (d.write !== undefined) openWrite();
    else if (d.vid !== undefined) toast('The video isn’t in this prototype yet');
    else if (d.to) { e.preventDefault(); $(d.to).scrollIntoView({ behavior: smooth() }); }
    else if (d.shot) jump(+d.shot);
    else if (d.pop) openPop(d.pop);
    else if (d.all) more(d.all);
    else if (d.opt) { const top = d.top !== undefined; choose({ opt: d.opt }, top ? '' : d.bar !== undefined ? (phone.matches ? `#sticky [data-opt="${d.opt}"]` : '#sticky [data-pop="opt"]') : `.panel [data-opt="${d.opt}"]`, d.bar !== undefined && phone.matches); if (top) scrollTo({ top: 0, behavior: smooth() }); }
    else if (d.size) choose({ size: d.size }, d.bar !== undefined ? (phone.matches ? `#sticky [data-size="${d.size}"]` : '#sticky [data-pop="size"]') : `.panel [data-size="${d.size}"]`, d.bar !== undefined && phone.matches);
    else if (t.id === 'buy' || d.buy !== undefined) { shutPop(); add({ b: id, o: opt, s: size }); openCart(); }
    else if (d.extra) { const x = extras().items[d.extra]; if (x.set) addSet(opt, size, x.set); else add(x.to); openCart(); }
    else if (d.quick) { e.preventDefault(); openQuick(d.quick); }
    else if (d.cart !== undefined) { e.preventDefault(); closeMenu(); openCart(); }
    else if (d.filter !== undefined) openFilter();
    else if (d.more !== undefined) { list.more = true; drawGrid(); const n = $$('.grid .item h3 a')[FIRST]; if (n) n.focus({ preventScroll: true }); }
    else if (d.drop) { list[d.drop] = d.drop === 'type' ? '' : 'featured'; drawGrid(); $('.filter-b').focus({ preventScroll: true }); }
    else if (t === menuBtn) { const open = menu.hidden; if (!open) return closeMenu(); menu.hidden = false; menu.style.top = $('.nav').getBoundingClientRect().bottom + 'px'; menuBtn.setAttribute('aria-expanded', 'true'); menuBtn.textContent = 'close'; document.body.style.overflow = 'hidden'; }
    else if (t.closest('#menu') || t.closest('.nav')) closeMenu();
  });
  document.addEventListener('click', e => { if (pop && e.isTrusted && e.target.isConnected && !e.target.closest('#sticky')) shutPop(); });
  // One row open at a time. Browsers do this from the shared name; this covers the older ones.
  document.addEventListener('toggle', e => { const d = e.target; if (d.open && d.matches("details[name]")) $$(`details[name="${d.getAttribute('name')}"]`).forEach(o => { if (o !== d) o.open = false; }); }, true);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeMenu(); if (pop) { const k = pop; openPop(k); } }
    if (e.key === 'Enter' && e.target.matches('a[data-soon]')) e.target.click();
  });
  $('#news').addEventListener('submit', e => { e.preventDefault(); toast('Sign-up isn’t connected in this prototype'); });
  phone.addEventListener('change', () => { closeMenu(); if (id) { pop = ''; bar(); watchBuy(); } });
  addEventListener('resize', settle);
  addEventListener('hashchange', route);
  const mark = $('.wordmark');
  addEventListener('scroll', () => { const r = mark.getBoundingClientRect(); if (r.top < innerHeight + 200 && !calm.matches) mark.style.setProperty('--sink', Math.min(60, Math.max(0, (r.bottom - innerHeight) / 3)) + '%'); }, { passive: true });

  $('#strip').innerHTML = [['offer0', 'Free delivery over $100'], ['offer1', 'Pay in 4 with Grab PayLater'], ['offer2', 'Free 3D planter on orders over $400']].map(([i, t]) => `<span>${ICONS[i]}${t}</span>`).join('');
  $('#ticker').textContent = 'bondi beach 18° · cape town 16° · tulum 29° · byron bay 19° · mykonos 21° · hoi an 26° · seychelles 28° · singapore 31° · '.repeat(4);
  saveCart();
  route();
}
