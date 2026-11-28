/* London broil: slice onion, chop garlic, olive oil, red wine vinegar, oregano, salt, pepper,
   stir, steak into the bag, pour in the marinade, marinate, oven 7 minutes, flip, 7 more,
   meat thermometer, slice, serve. */

addMarkup(`
<div id="steakWrap" class="thing" data-tap="steak" data-glow data-mode="bag" aria-label="Steak">
  <svg id="steak" viewBox="0 0 320 230">
    <defs><clipPath id="steakClip"><path d="M70,110 Q80,70 150,72 Q230,70 254,100 Q270,140 230,160 Q170,180 110,168 Q64,156 70,110 Z"/></clipPath></defs>
    <g data-m="pan"><rect x="20" y="40" width="280" height="160" rx="14" fill="#9aa3ad" stroke="#3b2a22" stroke-width="4"/><rect x="34" y="54" width="252" height="132" rx="8" fill="#7f8893"/></g>
    <g data-m="board"><rect x="14" y="34" width="292" height="176" rx="18" fill="#c98b55"/><rect x="14" y="26" width="292" height="176" rx="18" fill="#ecc28f" stroke="#3b2a22" stroke-width="3.5"/></g>
    <g data-m="plate"><ellipse cx="160" cy="132" rx="150" ry="90" fill="#3d8fd1"/><ellipse cx="160" cy="126" rx="150" ry="90" fill="#ffffff" stroke="#3b2a22" stroke-width="4"/><ellipse cx="160" cy="124" rx="116" ry="66" fill="#eef3f7"/></g>
    <g data-m="bag pan board" id="steakFlip"><g id="steakBody">
      <path id="steakMeat" d="M70,110 Q80,70 150,72 Q230,70 254,100 Q270,140 230,160 Q170,180 110,168 Q64,156 70,110 Z" fill="#c2414b" stroke="#3b2a22" stroke-width="3.5"/>
      <g id="steakFat" clip-path="url(#steakClip)"><path d="M90,100 Q130,120 170,96 M120,150 Q170,130 230,146 M200,88 Q220,110 248,104" stroke="#eaa6ac" stroke-width="5" fill="none" stroke-linecap="round"/></g>
      <g id="steakCrust" opacity="0" clip-path="url(#steakClip)"><path d="M80,96 L260,96 M70,124 L270,124 M80,152 L250,152" stroke="#4a2212" stroke-width="6" opacity=".45"/><circle cx="120" cy="110" r="8" fill="#5a2a16" opacity=".4"/><circle cx="200" cy="138" r="10" fill="#5a2a16" opacity=".4"/></g>
      <g id="steakCuts" clip-path="url(#steakClip)"></g>
    </g></g>
    <g data-m="plate" id="platedSlices"></g>
    <g data-m="bag" id="bagG">
      <path id="marinade" d="M44,146 Q160,126 276,146 L276,196 Q276,206 266,206 L54,206 Q44,206 44,196 Z" fill="#8a3b2e" opacity="0"/>
      <g id="marSpecks"></g>
      <rect x="40" y="26" width="240" height="184" rx="18" fill="#ffffff" fill-opacity=".28" stroke="#3b2a22" stroke-width="3.5"/>
      <rect x="40" y="26" width="240" height="18" rx="8" fill="#5aa9e6" stroke="#3b2a22" stroke-width="3"/>
      <path d="M60,62 L60,188" stroke="#ffffff" stroke-width="6" opacity=".5" stroke-linecap="round"/>
    </g>
    <g id="thermo" opacity="0">
      <rect x="188" y="40" width="6" height="82" rx="3" fill="#cfd6dc" stroke="#3b2a22" stroke-width="2"/>
      <circle cx="191" cy="34" r="26" fill="#ffffff" stroke="#3b2a22" stroke-width="3.5"/>
      <path d="M172,42 A21,21 0 0,1 180,18" stroke="#5aa9e6" stroke-width="5" fill="none"/>
      <path d="M182,16 A21,21 0 0,1 200,16" stroke="#ffd23f" stroke-width="5" fill="none"/>
      <path d="M202,18 A21,21 0 0,1 210,42" stroke="#43b77a" stroke-width="5" fill="none"/>
      <g id="needle"><line x1="191" y1="34" x2="191" y2="15" stroke="#e2463f" stroke-width="3.5" stroke-linecap="round"/></g>
      <circle cx="191" cy="34" r="3.5" fill="#3b2a22"/>
    </g>
  </svg>
</div>
`);
const steakWrap = $('#steakWrap'), steakSvg = $('#steak'), steakFlip = $('#steakFlip'), steakBody = $('#steakBody'), steakMeat = $('#steakMeat');
const steakFat = $('#steakFat'), steakCrust = $('#steakCrust'), steakCuts = $('#steakCuts'), platedSlices = $('#platedSlices');
const marinade = $('#marinade'), marSpecks = $('#marSpecks'), thermo = $('#thermo'), needle = $('#needle');

let steakCooks = 0;

Object.assign(ITEMS, {
  oil: `<svg viewBox="0 0 100 100"><rect x="42" y="4" width="16" height="15" rx="3" fill="#3f7a3a" stroke="#3b2a22" stroke-width="2.5"/><path d="M44,19 L56,19 L57,31 Q72,37 72,51 L72,88 Q72,95 65,95 L35,95 Q28,95 28,88 L28,51 Q28,37 43,31 Z" fill="#c9b23a" stroke="#3b2a22" stroke-width="3" stroke-linejoin="round"/><rect x="32" y="56" width="36" height="26" rx="4" fill="#f6eed2"/><text x="50" y="67" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="8" fill="#6b5a10">OLIVE</text><text x="50" y="77" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="8" fill="#6b5a10">OIL</text><path d="M33,44 Q35,38 40,36" stroke="#ffffff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".5"/></svg>`,
  vinegar: `<svg viewBox="0 0 100 100"><rect x="42" y="4" width="16" height="15" rx="3" fill="#e2463f" stroke="#3b2a22" stroke-width="2.5"/><path d="M44,19 L56,19 L57,31 Q72,37 72,51 L72,88 Q72,95 65,95 L35,95 Q28,95 28,88 L28,51 Q28,37 43,31 Z" fill="#7a1f2b" stroke="#3b2a22" stroke-width="3" stroke-linejoin="round"/><rect x="32" y="56" width="36" height="26" rx="4" fill="#f6eed2"/><text x="50" y="67" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="8" fill="#7a1f2b">RED WINE</text><text x="50" y="77" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="8" fill="#7a1f2b">VINEGAR</text><path d="M33,44 Q35,38 40,36" stroke="#ffffff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".5"/></svg>`,
  oregano: `<svg viewBox="0 0 100 100"><rect x="28" y="30" width="44" height="62" rx="8" fill="#e9f4e4" stroke="#3b2a22" stroke-width="3"/><g fill="#4f8a3a"><rect x="34" y="74" width="4" height="3" rx="1"/><rect x="44" y="80" width="5" height="3" rx="1"/><rect x="56" y="76" width="4" height="3" rx="1"/><rect x="62" y="84" width="4" height="3" rx="1"/><rect x="38" y="85" width="4" height="3" rx="1"/><rect x="50" y="70" width="4" height="3" rx="1"/></g><rect x="31" y="46" width="38" height="18" rx="3" fill="#ffffff"/><text x="50" y="59" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="8.5" fill="#3a7a30">OREGANO</text><rect x="24" y="18" width="52" height="16" rx="5" fill="#43b77a" stroke="#3b2a22" stroke-width="3"/></svg>`,
  salt: `<svg viewBox="0 0 100 100"><path d="M32,42 L68,42 L72,90 Q72,95 66,95 L34,95 Q28,95 28,90 Z" fill="#ffffff" stroke="#3b2a22" stroke-width="3" stroke-linejoin="round"/><path d="M32,42 Q32,24 50,22 Q68,24 68,42 Z" fill="#cfd6dc" stroke="#3b2a22" stroke-width="3"/><g fill="#3b2a22"><circle cx="44" cy="32" r="1.8"/><circle cx="50" cy="29" r="1.8"/><circle cx="56" cy="32" r="1.8"/></g><text x="50" y="80" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="26" fill="#5aa9e6">S</text></svg>`,
  pepper: `<svg viewBox="0 0 100 100"><path d="M32,42 L68,42 L72,90 Q72,95 66,95 L34,95 Q28,95 28,90 Z" fill="#4a4a4a" stroke="#3b2a22" stroke-width="3" stroke-linejoin="round"/><path d="M32,42 Q32,24 50,22 Q68,24 68,42 Z" fill="#cfd6dc" stroke="#3b2a22" stroke-width="3"/><g fill="#3b2a22"><circle cx="44" cy="32" r="1.8"/><circle cx="50" cy="29" r="1.8"/><circle cx="56" cy="32" r="1.8"/></g><text x="50" y="80" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="26" fill="#ffffff">P</text></svg>`,
  steak: `<svg viewBox="0 0 100 100"><path d="M14,52 Q18,30 48,30 Q82,28 90,44 Q96,64 80,74 Q56,84 32,78 Q12,72 14,52 Z" fill="#c2414b" stroke="#3b2a22" stroke-width="3"/><path d="M26,50 Q42,58 58,46 M40,70 Q60,62 80,68" stroke="#eaa6ac" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg>`
});
BOWL_ADD.onion = (x, y) => {
  for (let i = 0; i < 9; i++) { const x = R(46, 154), y = R(36, 56); el('path', { d: `M${x - 6},${y + 2} Q${x},${y - 5} ${x + 6},${y + 2}`, fill: 'none', stroke: '#d9a3cf', 'stroke-width': 3, 'stroke-linecap': 'round' }, blobs); };
};
BOWL_ADD.garlic = (x, y) => {
  for (let i = 0; i < 10; i++) el('rect', { x: R(46, 150), y: R(36, 56), width: 4.5, height: 4.5, rx: 1, fill: '#f6efe0', stroke: '#cdbb8e', 'stroke-width': .8 }, blobs);
};
BOWL_ADD.oil = (x, y) => {
  el('ellipse', { cx: R(90, 110), cy: 46, rx: 46, ry: 12, fill: '#e6c84e', opacity: .85 }, blobs);
};
BOWL_ADD.vinegar = (x, y) => {
  el('ellipse', { cx: R(90, 110), cy: 47, rx: 38, ry: 10, fill: '#8a2b3a', opacity: .8 }, blobs);
};
BOWL_ADD.oregano = (x, y) => {
  for (let i = 0; i < 16; i++) el('rect', { x: R(44, 154), y: R(36, 56), width: 3, height: 2, fill: '#4f8a3a' }, blobs);
};
BOWL_ADD.salt = (x, y) => {
  for (let i = 0; i < 10; i++) el('circle', { cx: R(50, 150), cy: R(36, 56), r: 1.4, fill: '#ffffff' }, blobs);
};
BOWL_ADD.pepper = (x, y) => {
  for (let i = 0; i < 10; i++) el('circle', { cx: R(50, 150), cy: R(36, 56), r: 1.4, fill: '#1f1f1f' }, blobs);
};
Object.assign(VEG, {
  garlic: `<path d="M120,86 Q122,72 128,66" stroke="#3b2a22" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <path d="M120,86 C92,86 78,110 82,134 C86,158 104,168 120,168 C136,168 154,158 158,134 C162,110 148,86 120,86 Z" fill="#f6efe0" stroke="#3b2a22" stroke-width="3"/>
    <path d="M120,90 Q104,124 112,166 M120,90 Q136,124 128,166 M120,90 Q92,120 97,158 M120,90 Q148,120 143,158" stroke="#d9cfb6" stroke-width="2.5" fill="none"/>`
});
BITS.garlic = g => el('rect', { x: -3, y: -3, width: 6, height: 6, rx: 1.2, fill: '#f6efe0', stroke: '#cdbb8e', 'stroke-width': 1 }, g);

function setSteakMode(mode) { steakWrap.dataset.mode = mode; }
function putSteakInBag() {
  steakFlip.style.visibility = '';
  steakFlip.style.transformBox = 'fill-box'; steakFlip.style.transformOrigin = 'center';
  steakFlip.animate([{ transform: 'translateY(-60px) scale(.7)', opacity: 0 }, { transform: 'translateY(4px) scale(1)', opacity: 1, offset: .8 }, { transform: 'none' }], { duration: 450 });
}
function pourBag() {
  if (busy) return;
  busy = true; setTargets(); sfx.pour();
  tiltInto(bowlWrap, steakWrap, 60);
  later(() => {
    marinade.setAttribute('opacity', '.55');
    marinade.animate([{ opacity: 0 }, { opacity: .55 }], { duration: 600 });
    for (let i = 0; i < 18; i++) el('rect', { x: R(56, 264), y: R(150, 200), width: 3, height: 2, fill: pick(['#4f8a3a', '#f6efe0', '#1f1f1f', '#d9a3cf']) }, marSpecks);
    batter.setAttribute('opacity', '0'); blobs.innerHTML = ''; sfx.plop();
  }, reduce ? 150 : 700);
  later(finishStep, reduce ? 400 : 1500);
}
function steakTap(e) {
  const s = STEPS[stepIdx];
  if (!s || busy) return;
  lastAct = Date.now();
  if (s.kind === 'marinate') {
    count++; squish(steakBody, 300); sfx.swish();
    marinade.animate([{ transform: 'translateX(0px)' }, { transform: 'translateX(14px)' }, { transform: 'translateX(-10px)' }, { transform: 'translateX(0px)' }], { duration: 450 });
    if (count >= s.times) { busy = true; later(finishStep, 400); }
    else say(s.again[0]);
  } else if (s.kind === 'flipsteak') {
    busy = true; sfx.swish();
    steakFlip.style.transformBox = 'fill-box'; steakFlip.style.transformOrigin = 'center';
    steakFlip.animate([{ transform: 'translateY(0px) scaleY(1)' }, { transform: 'translateY(-70px) scaleY(0)', offset: .5 }, { transform: 'translateY(0px) scaleY(1)' }], { duration: reduce ? 200 : 700, easing: 'ease-in-out' });
    later(() => { steakMeat.setAttribute('fill', '#b5535a'); steakCrust.setAttribute('opacity', '0'); }, reduce ? 100 : 350);
    later(() => { sfx.plop(); finishStep(pick(['Flip!', 'Nice flip!', 'Wow, what a flip!'])); }, reduce ? 250 : 750);
  } else if (s.kind === 'thermo') {
    busy = true;
    thermo.animate([{ transform: 'translateY(-70px)', opacity: 0 }, { transform: 'translateY(0px)', opacity: 1 }], { duration: 400, fill: 'forwards' });
    thermo.setAttribute('opacity', '1');
    later(() => {
      needle.animate([{ transform: 'rotate(-70deg)' }, { transform: 'rotate(62deg)' }], { duration: reduce ? 200 : 1600, easing: 'ease-out', fill: 'forwards' });
      for (let i = 0; i < 6; i++) later(sfx.tick, i * 250);
    }, 450);
    later(() => { sfx.ding(); finishStep(s.doneSay); }, reduce ? 800 : 2300);
  } else if (s.kind === 'slicesteak') {
    busy = true;
    const x = 98 + count * 32;
    el('line', { x1: x, y1: 50, x2: x + 12, y2: 196, stroke: '#4a2212', 'stroke-width': 9, 'stroke-linecap': 'round' }, steakCuts);
    const ln = el('line', { x1: x, y1: 50, x2: x + 12, y2: 196, stroke: '#e48a8c', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, steakCuts);
    ln.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250 });
    noise(.3, .25, 4000, 'highpass');
    later(() => {
      count++;
      if (count >= s.times) finishStep();
      else { busy = false; lastAct = Date.now(); say(s.again[0]); }
    }, reduce ? 150 : 400);
  } else if (s.kind === 'serve') {
    busy = true; setTargets();
    setSteakMode('plate');
    for (let i = 0; i < 6; i++) {
      const g = el('g', { transform: `translate(${160 + (i - 2.5) * 30} 124) rotate(${(i - 2.5) * 7})` }, platedSlices);
      const p = el('g', {}, g);
      el('rect', { x: -12, y: -46, width: 24, height: 92, rx: 10, fill: '#8a4427', stroke: '#3b2a22', 'stroke-width': 2.5 }, p);
      el('rect', { x: -7, y: -40, width: 14, height: 80, rx: 6, fill: '#e48a8c' }, p);
      p.style.transformBox = 'fill-box'; p.style.transformOrigin = 'center';
      p.animate([{ transform: 'translateY(-40px) scale(.6)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 350, delay: i * 120, fill: 'backwards' });
      later(sfx.plop, i * 120);
    }
    later(finale, 1500);
  }
}
function cookSteak() {
  steakCooks++;
  steakMeat.setAttribute('fill', steakCooks === 1 ? '#a3492f' : '#874427');
  steakCrust.setAttribute('opacity', steakCooks === 1 ? '.5' : '.9');
  steakFat.setAttribute('opacity', '.5');
}
DESTS.bag = { wrap: steakWrap, scene: 'bag', enter() { setSteakMode('bag'); }, add: putSteakInBag, yFrac: .45 };

const STEAK_ON_PAN = {
  enter() { stage.dataset.scene = 'steakonly'; setSteakMode('pan'); setTargets(steakWrap); },
  tap: { steak: steakTap }
};
const STEAK_ON_BOARD = {
  enter() {
    stage.dataset.scene = 'steakonly'; setSteakMode('board');
    thermo.setAttribute('opacity', '0'); thermo.getAnimations().forEach(a => a.cancel());
    setTargets(steakWrap);
  },
  tap: { steak: steakTap }
};
RESETS.push(() => {
  setSteakMode('bag'); steakFlip.style.visibility = 'hidden'; steakCooks = 0;
  steakMeat.setAttribute('fill', '#c2414b'); steakCrust.setAttribute('opacity', '0'); steakFat.removeAttribute('opacity');
  steakCuts.innerHTML = ''; platedSlices.innerHTML = ''; marSpecks.innerHTML = ''; marinade.setAttribute('opacity', '0');
  thermo.setAttribute('opacity', '0'); [thermo, needle, steakFlip, steakWrap].forEach(x => x.getAnimations().forEach(a => a.cancel()));
});

addRecipe({
  id: 'londonbroil', from: '#e0c050', to: '#8a4a2e', ding: 'Ding!',
  wait: "Now we wait. Let's count together!",
  bites: ['Mmm!', 'Yummy!'],
  finale: 'You did it! You are the best little chef. I love cooking with you!',
  steps: [
    { kind: 'chop', veg: 'onion', toBowl: true, times: 3, say: "First, let's slice the onion for the marinade! Tap the onion!", hint: 'Tap the onion to slice it!', again: ['Chop!'] },
    { kind: 'chop', veg: 'garlic', toBowl: true, times: 3, say: 'Now chop three cloves of garlic! Tap the garlic!', hint: 'Tap the garlic to chop it!', again: ['One clove!', 'Two cloves!'], finishSay: 'Three cloves!' },
    { kind: 'add', item: 'oil', times: 1, rot: -100, say: 'Pour in the olive oil. Tap the olive oil!', hint: 'Tap the olive oil!', sound: 'pour' },
    { kind: 'add', item: 'vinegar', times: 1, rot: -100, say: 'Now some red wine vinegar. Tap the vinegar!', hint: 'Tap the vinegar!', sound: 'pour' },
    { kind: 'add', item: 'oregano', times: 1, rot: -120, say: 'Sprinkle in the oregano. Tap the oregano!', hint: 'Tap the oregano!' },
    { kind: 'add', item: 'salt', times: 2, rot: -140, say: 'A little bit of salt. Tap the salt!', hint: 'Tap the salt!', again: ['Shake!'] },
    { kind: 'add', item: 'pepper', times: 2, rot: -140, say: 'And some pepper. Tap the pepper!', hint: 'Tap the pepper!', again: ['Shake!'] },
    { kind: 'stir', tool: 'spoon', times: 6, say: 'Stir up the marinade! Tap the bowl!', hint: 'Stir, stir, stir! Tap the bowl!', keep: 'Keep stirring! Round and round!' },
    { kind: 'add', item: 'steak', to: 'bag', times: 1, rot: 20, say: 'Now put the steak in the bag. Tap the steak!', hint: 'Tap the steak!' },
    { kind: 'pourbag', say: 'Pour the marinade into the bag. Tap the bowl!', hint: 'Tap the bowl!' },
    { kind: 'marinate', times: 4, say: 'Zip it up and let it marinate! Squish the bag to soak in the flavor. Tap the bag!', hint: 'Tap the bag to squish it!', again: ['Squish!'] },
    { kind: 'bake', countTo: 7, say: 'Time to cook! Into the oven it goes! Tap the oven!', hint: 'Tap the red oven!', wait: "Seven minutes on this side. Let's count to seven!", ding: 'Ding! Time to flip the steak!' },
    { kind: 'flipsteak', say: 'Tap the steak to flip it over!', hint: 'Tap the steak to flip it over!' },
    { kind: 'bake', countTo: 7, say: 'Back in the oven! Tap the oven!', hint: 'Tap the red oven!', wait: 'Seven more minutes on the other side. Count with me!', ding: 'Ding! The steak is cooked!' },
    { kind: 'thermo', say: "Let's check it with the meat thermometer. Tap the steak!", hint: 'Tap the steak to check it!', doneSay: "It's ready! Perfect!" },
    { kind: 'slicesteak', times: 5, say: 'Now slice the steak into strips. Tap the steak!', hint: 'Tap the steak to slice it!', again: ['Slice!'] },
    { kind: 'serve', say: "Let's serve it on a plate! Tap the steak!", hint: 'Tap the steak to serve it!' }
  ],
  label: 'London broil', reply: 'London broil! Yum!',
  art: () => {
      const s = svgBox('0 0 120 100', `<ellipse cx="60" cy="60" rx="56" ry="34" fill="#3d8fd1"/><ellipse cx="60" cy="56" rx="56" ry="34" fill="#ffffff" stroke="#3b2a22" stroke-width="3"/><ellipse cx="60" cy="55" rx="42" ry="23" fill="#eef3f7"/>`);
      for (let i = -2; i <= 2; i++) s.insertAdjacentHTML('beforeend', `<g transform="translate(${60 + i * 13} 54) rotate(${i * 8})"><rect x="-6" y="-21" width="12" height="42" rx="5" fill="#8a4427" stroke="#3b2a22" stroke-width="2"/><rect x="-3" y="-17" width="6" height="34" rx="3" fill="#e48a8c"/></g>`);
      s.insertAdjacentHTML('beforeend', `<g fill="#43b77a"><circle cx="30" cy="66" r="4"/><circle cx="35" cy="70" r="3.5"/><circle cx="27" cy="71" r="3"/></g>`);
      return s;
    },
  bake: { scene: 'steakbake', wrap: steakWrap, art: steakSvg, color: '#a3492f', enter() { setSteakMode('pan'); }, done: cookSteak },
  kinds: {
    pourbag: {
      enter() { stage.dataset.scene = 'bagpour'; setSteakMode('bag'); setTargets(bowlWrap); },
      tap: { bowl: pourBag }
    },
    marinate: {
      enter() { stage.dataset.scene = 'steakonly'; setSteakMode('bag'); setTargets(steakWrap); },
      tap: { steak: steakTap }
    },
    flipsteak: STEAK_ON_PAN,
    thermo: STEAK_ON_PAN,
    slicesteak: STEAK_ON_BOARD,
    serve: STEAK_ON_BOARD
  }
});
