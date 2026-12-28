// Everything that differs between products. The page template in app.js is the same for all of them.
const PATTERNS_ROUND = ['teda', 'cypress', 'dune', 'wave'];
const PATTERNS_SETS = ['teda', 'cypress', 'atlas', 'barbary', 'dune', 'wave'];

// Sold out on nomada.sg (28 Dec 2026), as option/size. Everything that sells reads this list.
// The lamp and the boxes are shown in stock, as in the Figma pages.
const SOLD = { 'tenere-rug': ['olea/large', 'halo/large'] };

const RETURNS_7 = ['7-day returns', 'Unused, in the original packaging.'];
const SEE_IT = ['Can I see it before I buy?', 'We’re online only for now. Ask us and we’ll send close-up videos and photos.'];
const STYLING = what => [`Free help with ${what}.`, 'Send us a photo of your room on WhatsApp.'];

// photos: the gallery of an option. feel, made, wa: its own close-ups.
// A photo borrowed from another option is labelled with that option's name on the page.
// wall: the shape of each photo in the base gallery. 880 wide fills the column, 436 is half of it.
const PRODUCTS = {
  'teda-playmat': {
    key: 'teda', home: 'playmats', across: 'across all ten patterns',
    gallery: [1, 5, 7, 2, 3, 4, 6], wall: ['880/760', '436/500', '436/500', '436/500', '436/500', '436/500', '436/500'], video: 1,
    picks: ['Julie', 'Steven', 'Wei Y.', 'Rachel C.', 'Lauren', 'Morgan I.', 'Charlotte F.', 'Esther M.', 'Nick D.', 'J L.', 'Bec'],
    title: (v, s) => `${v.name} ${s.name} Playmat`,
    line: 'A memory-foam playmat that looks like a rug, for homes with little ones.',
    optionLabel: 'Pattern',
    options: [
      { id: 'teda', name: 'Teda', tone: 'Speckled tan on cream', text: 'Speckled tan dots on cream. Warm, calm and forgiving of crumbs.' },
      { id: 'cypress', name: 'Cypress', tone: 'Caramel squiggles on cream', text: 'Bold caramel squiggles on cream. A statement piece.',
        photos: ['big-cypress', 'big-cypress-2', 'big-cypress-3', 'big-cypress-4'], wa: 'wa-cypress', feel: 'feel-cypress' },
      { id: 'atlas', name: 'Atlas', tone: 'Brown dotted circle on cream', text: 'A big dotted circle in brown on cream. A rug-like centrepiece.', photos: ['big-atlas', 'big-atlas-2', 'teda-g4', 'teda-g7'] },
      { id: 'barbary', name: 'Barbary', tone: 'Fine diamond lines on cream', text: 'Fine diamond lines on soft cream. Quiet and grown-up.', photos: ['big-barbary', 'teda-g4', 'teda-g7'] },
      { id: 'dune', name: 'Tama Dune', tone: 'Cream waves on terracotta', text: 'Soft cream waves on warm terracotta. Earthy and cosy.',
        photos: ['big-dune', 'big-dune-2', 'big-dune-3', 'big-dune-4'], wa: 'wa-dune', feel: 'feel-dune' },
      { id: 'wave', name: 'Tama Wave', tone: 'Black waves on cream', text: 'Playful black waves on cream. Graphic and easy to style.',
        photos: ['big-wave', 'big-wave-2', 'big-wave-3', 'big-wave-4'], wa: 'wa-wave', feel: 'feel-wave' },
      { id: 'moss', name: 'Tama Moss', tone: 'Cream waves on forest green', text: 'Cream waves on deep forest green. Rich and grounding.', photos: ['big-moss', 'teda-g4', 'teda-g7'] },
      { id: 'kibo', name: 'Kibo', tone: 'Sky-blue waves on caramel', text: 'Sky-blue waves on warm caramel. Bright and cheerful.', photos: ['big-kibo', 'teda-g4', 'teda-g7'] },
      { id: 'terra', name: 'Terra Mist', tone: 'A fine check on terracotta', text: 'A fine check on terracotta. Warm, textured, hides wear.', photos: ['big-terra', 'teda-g4', 'teda-g7'] },
      { id: 'nilo', name: 'Nilo Clay', tone: 'Clay pebbles on soft peach', text: 'Clay pebbles on soft peach. Gentle and organic.', photos: ['big-nilo', 'teda-g4', 'teda-g7'] },
    ],
    cardOrder: ['teda', 'cypress', 'wave', 'dune', 'atlas', 'barbary', 'moss', 'kibo', 'terra', 'nilo'],
    sizes: [
      { id: 'small', name: 'Small', dims: '150 × 200 cm', price: 349, about: '30 mm thick, 5 kg' },
      { id: 'large', name: 'Large', dims: '200 × 300 cm', price: 469, about: '30 mm thick, 9.5 kg' },
      { id: 'round', name: 'Round', dims: '150 cm', price: 289, only: PATTERNS_ROUND, about: '30 mm thick' },
    ],
    size0: 'large',
    trust: [['security', 'EN71 + REACH', 'safety tested'], ['layers', '30 mm of', 'memory foam'], ['anchor', 'Non-slip base', 'stays put']],
    like: ['Soft flannel over memory foam', 4, 'Firm', 'Very soft'],
    features: ['Safe for babies, kids and pets', 'Cushions a fall, then slowly springs back', 'Spills blot away with a damp cloth', 'Looks like a rug, not a playmat'],
    details: (v, s) => [`${s.name}, ${s.dims}`, s.about, v.tone, 'Designed in Singapore'],
    from: () => ['Top: soft flannel', 'Middle: 30 mm slow-rebound memory foam', 'Base: non-woven, anti-slip'],
    styling: STYLING('size, pattern and placement'),
    returns: ['Unopened returns', 'Opened playmats can’t be returned.'],
    extras: (v, s) => {
      const set = PATTERNS_SETS.includes(v.id) && SETS[s.id];
      return set
        ? { head: 'Make it a set', save: 'Save 22%', items: ['solana', 'boxes'].map(x => ({ img: 'add-' + x, name: SET_NAMES[x], price: `$${set[x][0] - s.price}`, set: x })) }
        : { head: 'Goes well with', items: [
            { img: 'add-solana', name: 'Solana multi-play', price: '$399', to: { b: 'solana' } },
            { img: 'add-boxes', name: 'Addax rattan boxes', price: '$299', to: { b: 'addax-box', s: 'both' } }] };
    },
    choose: ['Ten patterns.', 'One soft mat.', 'Every design comes in the same memory-foam build. Tap a pattern to see it in a real home.'],
    feel: { title: ['Sinks in, then slowly', 'bounces back.'], text: 'Smooth flannel on top, slow-rebound memory foam underneath.', photo: 'feel-teda', rows: [
      ['Softness', 4, 'Smooth flannel'], ['Cushioning', 5, '30 mm foam'], ['Bounce back', 2, 'Slow'], ['Grip', 5, 'Stays put'], ['Smell', 0, 'No factory smell']] },
    made: { title: ['Soft on top.', 'Steady underneath.'], text: 'One solid piece of memory foam, finished like a rug.', photo: 'made-teda', facts: () => [
      ['feather', 'Soft flannel top', 'Smooth to sit on. Resists water and stains.'],
      ['layers', '30 mm memory foam', 'Sinks in, then slowly springs back.'],
      ['anchor', 'Anti-slip base', 'Keeps the mat where you put it.'],
      ['weight', '9.5 kg in Large', 'The Small weighs 5 kg.']] },
    care: { title: ['How to care', 'for your playmat.'], text: 'Treat it with love.', photo: 'teda-g3', rows: [
      ['Creases', 'Wrinkles and creases will smooth out in 72 hours, promise.'],
      ['Spills', 'Blot and scrub gently in a circular motion, and it’s like it never happened.'],
      ['Stains', 'Stubborn stains? A sprinkle of baking soda works wonders.'],
      ['Every week', 'Light vacuum, or use a lint roller for pet fluff and crumbs.'],
      ['Best avoided', 'Harsh chemicals, markers, crayons and paints.']] },
    wa: 'wa-teda',
    faq: [['Which size is right for my space?', 'Small is 150 × 200 cm. Large is 200 × 300 cm.'],
      ['Why does it arrive creased?', 'We roll and vacuum-seal every mat. It smooths out in 48–72 hours.'],
      ['Is it safe for babies and pets?', 'Yes. Every playmat is non-toxic, and tested to EN71 and REACH.'], SEE_IT],
    reels: [['reel1', '0:24', 'balcony play', 'Teda Large Playmat'], ['reel2', '0:18', 'first steps', 'Teda Large Playmat'], ['reel3', '0:31', 'garden play', 'Teda Large Playmat'], ['reel4', '0:15', 'snack time', 'Teda Large Playmat'], ['card-wave', '0:22', 'fruit break', 'Tama Wave Large Playmat']],
    more: ['lamp', 'calypso', 'rug', 'tangelo', 'solana'],
  },

  'vela-lamp': {
    key: 'vela', home: 'living', across: 'across all three colours',
    gallery: [1, 2, 3], wall: ['880/860', '436/504', '436/504'],
    picks: ['Yasmin', 'Kat', 'Matt', 'Ryan', 'Sarah B.', 'Simon O.', 'Lizzy', 'Amy'],
    title: v => `Vela ${v.name} Mushroom Lamp`,
    line: 'A cordless marble lamp you can carry from room to room.',
    optionLabel: 'Colour',
    options: [
      { id: 'verde', name: 'Verde', price: 199, text: 'Deep green marble.', base: 'solid verde green marble', glass: 'Yellow' },
      { id: 'sienna', name: 'Sienna', price: 189, text: 'Rich red-brown marble.', base: 'solid red-brown marble', glass: 'White',
        photos: ['big-sienna', 'big-sienna-2', 'big-sienna-3', 'big-sienna-4'], feel: 'feel-sienna', made: 'made-sienna', wa: 'wa-sienna' },
      { id: 'alabaster', name: 'Alabaster', price: 189, text: 'Pale, soft-toned marble.', base: 'solid, soft-toned marble', glass: 'White',
        photos: ['big-alabaster', 'feel-alabaster', 'big-sienna-3'], feel: 'feel-alabaster', made: 'made-alabaster', wa: 'wa-alabaster' },
    ],
    sizes: [{ id: 'one' }], size0: 'one',
    trust: [['weight', 'Solid', 'marble base'], ['battery', '7 hours', 'cordless'], ['sun', 'Three', 'light levels']],
    like: ['Cool, polished marble', 3, 'Light', 'Weighty'],
    features: ['7 hours of light on a full charge', 'Solid, weighted marble base', 'Three light levels, changed by touch', 'Magnetic USB charging, non-slip base'],
    details: () => ['24 cm tall, 17 cm wide, 1.5 kg', '3 W LED, 210 lumens', 'Full charge in 4–6 hours', 'LED lasts 12,000 hours'],
    from: v => [`Base: ${v.base}`, `Shade: ${v.glass.toLowerCase()} tempered glass`, 'Inside: built-in rechargeable battery'],
    styling: STYLING('colour and placement'),
    returns: RETURNS_7,
    extras: () => ({ head: 'Goes well with', items: [
      { img: 'add-moss', name: 'Moss glass coffee table', price: '$499', to: { b: 'moss', s: 'coffee' } },
      { img: 'add-palma', name: 'Palma Bone recliner', price: '$299', to: { b: 'palma', o: 'bone' } }] }),
    choose: ['Three stones.', 'One soft light.', 'Same lamp, same glow. Pick the marble that suits your room.'],
    feel: { title: ['Cool, smooth marble', 'with real weight.'], text: 'Solid stone in the hand, and a soft glow at a touch.', photo: 'feel-vela', rows: [
      ['Smoothness', 4, 'Solid marble'], ['Weight', 3, '1.5 kg'], ['Brightness', 2, '210 lumens'], ['Grip', 4, 'Non-slip base']] },
    made: { title: ['Solid marble.', 'Soft, warm light.'], text: 'Cordless, so it goes wherever the evening does.', photo: 'made-vela', facts: v => [
      ['sun', 'Tempered glass shade', `${v.glass} glass, for a warm glow.`],
      ['battery', 'Magnetic charging', 'A full charge takes 4–6 hours.'],
      ['bulb', 'Long-life LED', 'Made to last 12,000 hours.'],
      ['weight', '1.5 kg', '24 cm tall and 17 cm wide.']] },
    care: { title: ['How to care', 'for your lamp.'], text: 'Keep it dust free, and charge it with its own cable.', photo: 'vela-g1', rows: [
      ['Dust', 'Just wipe it down with a dry cloth.'],
      ['Charging', 'A full charge takes 4–6 hours.'],
      ['Charger', 'Only use the nomada charger that comes with it.'],
      ['Best avoided', 'Other chargers. They may not fully charge the light, or may damage it.']] },
    wa: 'wa-alabaster',
    faq: [['How long does it take to charge?', '4–6 hours for a full charge. That gives you around 7 hours of light.'],
      ['Can I use any charger?', 'Only the one that comes with it. Others may not fully charge the light, or may damage it.'],
      ['Can I replace the glass shade?', 'Yes. Replacement shades start at $44.95.'], SEE_IT],
    more: ['calypso', 'rug', 'tangelo', 'solana', 'wave'],
  },

  'tenere-rug': {
    key: 'tenere', home: 'living', across: 'across all three colours',
    gallery: [3, 2, 5, 4, 1, 6], wall: ['880/760', '436/365', '436/365', '880/587', '436/545', '436/545'],
    picks: ['Yeo', 'Lauren', 'Cyndi', 'Peter F.', 'Damian S.', 'hannahbron', 'Lisa T.', 'Ellen W.', 'Marcus', 'Felix'],
    title: v => `${v.name} Tropical Rug`,
    line: 'Handwoven organic cotton with a natural raffia edge.',
    optionLabel: 'Colour',
    options: [
      { id: 'tenere', name: 'Tenere Bone', text: 'Soft, sun-bleached white.' },
      { id: 'olea', name: 'Olea Bark', text: 'Warm, earthy terracotta.', photos: ['big-olea', 'feel-olea-2', 'big-olea-2'], feel: 'feel-olea', made: 'made-olea', wa: 'wa-olea' },
      { id: 'halo', name: 'Halo Sepia', text: 'Pale, sandy gold.', photos: ['big-halo', 'big-halo-3', 'big-halo-2'], feel: 'feel-halo', made: 'made-halo', wa: 'wa-halo' },
    ],
    sizes: [
      { id: 'small', name: 'Small', dims: '160 × 260 cm', price: 499, about: '1.25 cm thick' },
      { id: 'large', name: 'Large', dims: '240 × 340 cm', price: 699, about: '1.25 cm thick, 15 kg' },
    ],
    size0: 'large',
    trust: [['leaf', 'Organic', 'cotton'], ['weave', 'Handwoven in', 'North India'], ['tag', 'Fair trade', 'practices']],
    like: ['Plush, a little fluffy', 4, 'Flat', 'Fluffy'],
    features: ['Sustainably sourced organic cotton', 'Natural raffia, brass and leather details', 'Desert-inspired colours for any interior', 'Handwoven using fair trade practices'],
    details: (v, s) => [`${s.name}, ${s.dims}, raffia included`, s.about, v.text.slice(0, -1), 'Sizes vary slightly, as it’s made by hand'],
    from: () => ['Body: 100% organic cotton', 'Edges: hand-knotted natural raffia', 'Label: genuine leather, solid brass screws'],
    styling: STYLING('size, colour and placement'),
    returns: RETURNS_7,
    extras: (v, s) => ({ head: 'Goes well with', items: [
      { img: 'add-underlay', name: 'Non-slip rug underlay', price: s.id === 'small' ? '$9.95' : '$19.95', to: { b: 'underlay', s: s.id } },
      { img: 'add-palma', name: 'Palma Bone recliner', price: '$299', to: { b: 'palma', o: 'bone' } }] }),
    choose: ['Three colours.', 'One island edge.', 'The same cotton and raffia, in three desert tones.'],
    feel: { title: ['Designed to be felt,', 'not just seen.'], text: 'Soft organic cotton with a textured finish, edged in natural raffia.', photo: 'feel-tenere', rows: [
      ['Softness', 4, 'Plush cotton'], ['Texture', 4, 'Handwoven'], ['Thickness', 2, '1.25 cm'], ['Weight', 5, '15 kg']] },
    made: { title: ['Cotton, raffia', 'and leather.'], text: 'Handwoven in North India using fair trade practices.', photo: 'made-tenere', facts: () => [
      ['leaf', '100% organic cotton', 'Soft underfoot, and sustainably sourced.'],
      ['weave', 'Raffia tassels', 'Natural, and knotted by hand.'],
      ['tag', 'Leather label', 'Real leather, held with solid brass.'],
      ['weight', '15 kg in Large', 'Sizes include the raffia edge.']] },
    care: { title: ['How to care', 'for your rug.'], text: 'No scrubbing, no harsh chemicals required.', photo: 'tenere-g2', rows: [
      ['Every week', 'Give it a good shake to clear dust, or use a soft vacuum setting.'],
      ['Spills', 'Gently dab with a dry towel and mild detergent.'],
      ['Sunlight', 'Keep it out of direct sunlight to preserve its natural colour.'],
      ['Raffia', 'Be gentle. No tugging or exposure to moisture.'],
      ['Best avoided', 'Machine washing, and aggressive vacuum rollers.']] },
    wa: 'tenere-g4',
    faq: [['Which size is right for my space?', 'Small is 160 × 260 cm. Large is 240 × 340 cm, raffia included.'],
      ['Can I machine wash it?', 'No, because of the raffia and leather. Shake it out, or vacuum on a gentle setting.'],
      ['Can I use it outdoors?', 'It’s best kept indoors. Heat and moisture can fade and wear the cotton.'], SEE_IT],
    more: ['lamp', 'calypso', 'tangelo', 'solana', 'wave'],
  },

  'addax-box': {
    key: 'addax', home: 'storage', across: 'across both sizes',
    gallery: [1, 3, 5, 2, 4], wall: ['880/760', '436/365', '436/365', '436/545', '436/545'],
    picks: ['Frances', 'Gwen L.', 'Sarah M.', 'J S.', 'Ashley', 'Wayne', 'Amelia S.', 'Jason D.', 'Jess P.'],
    title: (v, s) => s.id === 'both' ? 'Addax Rattan Boxes' : `Addax ${s.name} Rattan Box`,
    line: 'Handmade rattan storage that hides the toys and suits the room.',
    options: [{ id: 'addax' }],
    sizes: [
      { id: 'small', name: 'Small', dims: '41 × 31 × 31 cm', price: 129 },
      { id: 'large', name: 'Large', dims: '61 × 41 × 41 cm', price: 199 },
      { id: 'both', name: 'Both', dims: 'Save $29', price: 299 },
    ],
    size0: 'large',
    trust: [['leaf', 'Natural', 'rattan'], ['layers', 'Solid brass', 'hinges'], ['weave', 'Handmade', 'by artisans']],
    like: ['An open, natural weave', 4, 'Smooth', 'Textured'],
    features: ['Tidies away toys, blankets and linens', 'Lightweight and easy to move around', 'Open weave prevents moisture buildup', 'Handmade, with natural variations'],
    details: (v, s) => [...(s.id === 'both' ? ['Small, 41 × 31 × 31 cm', 'Large, 61 × 41 × 41 cm'] : [`${s.name}, ${s.dims}`]), 'Natural rattan colour', 'Hinged lid with solid brass fittings', 'Best kept indoors'],
    from: () => ['Body: 100% natural, handwoven rattan', 'Hinges: reinforced solid brass'],
    styling: STYLING('size and placement'),
    returns: RETURNS_7,
    extras: () => ({ head: 'Goes well with', items: [
      { img: 'add-teda', name: 'Teda Large playmat', price: '$469', to: { b: 'teda-playmat', o: 'teda', s: 'large' } },
      { img: 'add-solana', name: 'Solana multi-play', price: '$399', to: { b: 'solana' } }] }),
    feel: { title: ['An open weave', 'you can feel.'], text: 'Natural rattan, light enough to lift and move around.', photo: 'feel-addax-2', rows: [
      ['Texture', 4, 'Open weave'], ['Weight', 2, 'Easy to move'], ['Airflow', 5, 'Lets air through'], ['Variation', 4, 'No two alike']] },
    made: { title: ['Natural rattan.', 'Solid brass.'], text: 'Handmade by artisans, so no two are quite the same.', photo: 'made-addax', facts: () => [
      ['wind', 'Lets air through', 'Helps stop moisture building up.'],
      ['feather', 'Easy to move', 'Light enough to carry between rooms.'],
      ['layers', 'Reinforced hinges', 'Solid brass, for a lid that opens often.'],
      ['leaf', 'Natural markings', 'They add character over time.']] },
    care: { title: ['How to care', 'for your rattan box.'], text: 'Keep your rattan looking its best.', photo: 'addax-g3', rows: [
      ['Cleaning', 'A simple wipe with a damp cloth.'],
      ['Placement', 'It thrives in dry spaces. Humidity, not a fan.'],
      ['Hinges', 'A touch of oil on the brass now and then keeps them gliding smoothly.'],
      ['Best avoided', 'Open flames, soaking and harsh chemicals.']] },
    wa: 'wa-addax',
    faq: [['Which size is right for my space?', 'Small is 41 × 31 × 31 cm. Large is 61 × 41 × 41 cm.'],
      ['Can I use it outdoors?', 'It’s best kept indoors. Moisture and direct sunlight can wear it down over time.'],
      ['Why does the colour vary?', 'It’s natural rattan, so every box has its own markings. No two are exactly alike.'], SEE_IT],
    more: ['lamp', 'calypso', 'rug', 'tangelo', 'solana', 'wave'],
  },
};
