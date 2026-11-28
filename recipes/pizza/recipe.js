/* Pizza: knead, stretch, toss, sauce, spread, cheese, toppings (pepperoni, mushrooms,
   peppers, olives), bake, slice into triangles, eat a slice.
   The pie board itself lives in shared/equipment.js (the quiche uses it too). */

Object.assign(ITEMS, {
  sauce: `<svg viewBox="0 0 100 100"><rect x="24" y="30" width="52" height="62" rx="10" fill="#d1382c" stroke="#3b2a22" stroke-width="3"/><rect x="20" y="16" width="60" height="16" rx="5" fill="#f2f2f2" stroke="#3b2a22" stroke-width="3"/><rect x="29" y="48" width="42" height="26" rx="5" fill="#fff6e0"/><text x="50" y="66" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="11" fill="#d1382c">SAUCE</text><path d="M30,40 Q32,34 38,33" stroke="#ffffff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".5"/></svg>`,
  pepperoni: `<svg viewBox="0 0 100 100"><g stroke="#3b2a22" stroke-width="3"><circle cx="36" cy="62" r="22" fill="#c0392b"/><circle cx="64" cy="42" r="22" fill="#c94434"/></g><g fill="#8e2418"><circle cx="30" cy="58" r="3"/><circle cx="42" cy="68" r="3.5"/><circle cx="34" cy="72" r="2.5"/><circle cx="60" cy="36" r="3"/><circle cx="70" cy="46" r="3.5"/><circle cx="62" cy="50" r="2.5"/></g></svg>`,
  mushrooms: `<svg viewBox="0 0 100 100"><g stroke="#3b2a22" stroke-width="3" stroke-linejoin="round"><rect x="38" y="52" width="22" height="34" rx="8" fill="#f3e6d2"/><path d="M14,58 Q14,20 49,20 Q84,20 84,58 Z" fill="#c9a27e"/></g><g fill="#ead8bf"><circle cx="34" cy="40" r="5"/><circle cx="56" cy="32" r="4"/><circle cx="66" cy="46" r="5"/></g></svg>`,
  peppers: `<svg viewBox="0 0 100 100"><path d="M50,28 C30,20 14,34 17,58 C20,82 34,93 50,86 C66,93 80,82 83,58 C86,34 70,20 50,28 Z" fill="#3aa346" stroke="#3b2a22" stroke-width="3" stroke-linejoin="round"/><path d="M50,28 Q48,14 58,8" stroke="#2d6a2f" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M50,32 Q46,58 50,84" stroke="#2f8a3a" stroke-width="3" fill="none"/><path d="M29,42 Q26,54 29,66" stroke="#9bdca5" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`,
  olives: `<svg viewBox="0 0 100 100"><g stroke="#3b2a22" stroke-width="2.5"><circle cx="30" cy="62" r="16" fill="#2b2b2b"/><circle cx="66" cy="66" r="16" fill="#2b2b2b"/><circle cx="48" cy="34" r="16" fill="#2b2b2b"/></g><g fill="#fdf6e8"><circle cx="30" cy="62" r="6"/><circle cx="66" cy="66" r="6"/><circle cx="48" cy="34" r="6"/></g></svg>`
});
const PIZZA_TOPPINGS = [
  { id: 'pepperoni', reply: 'Pepperoni!' },
  { id: 'mushrooms', reply: 'Mushrooms!' },
  { id: 'peppers', reply: 'Peppers!' },
  { id: 'olives', reply: 'Olives!' }
];

function stirSpoon(g, r) {
  g.animate([
    { transform: 'translate(0px,0px)' }, { transform: `translate(${r}px,4px)` }, { transform: 'translate(0px,12px)' },
    { transform: `translate(${-r}px,4px)` }, { transform: 'translate(0px,0px)' }
  ], { duration: 520, easing: 'linear' });
}
function addPizzaTopping(id) {
  for (let i = 0; i < 3; i++) {
    const a = Math.random() * Math.PI * 2, r = Math.sqrt(Math.random()) * .85;
    const g = el('g', { transform: `translate(${PCX + Math.cos(a) * 98 * r} ${PCY + Math.sin(a) * 64 * r})` }, topsG);
    const p = el('g', {}, g);
    if (id === 'pepperoni') {
      el('circle', { r: 12, fill: '#c0392b', stroke: '#7a1f17', 'stroke-width': 1.5 }, p);
      [[-4, -3], [4, 2], [-1, 5]].forEach(([cx, cy]) => el('circle', { cx, cy, r: 1.8, fill: '#8e2418' }, p));
    } else if (id === 'mushrooms') {
      el('path', { d: 'M-11,2 Q-11,-11 0,-11 Q11,-11 11,2 Z', fill: '#c9a27e', stroke: '#5e4630', 'stroke-width': 1.5 }, p);
      el('rect', { x: -3.5, y: 1, width: 7, height: 9, rx: 2.5, fill: '#f3e6d2', stroke: '#5e4630', 'stroke-width': 1.5 }, p);
    } else if (id === 'peppers') {
      el('path', { d: 'M-10,5 Q-11,-9 0,-9 Q11,-9 10,5', fill: 'none', stroke: '#2f8a3a', 'stroke-width': 5.5, 'stroke-linecap': 'round' }, p);
      el('path', { d: 'M-10,5 Q-11,-9 0,-9 Q11,-9 10,5', fill: 'none', stroke: '#47b955', 'stroke-width': 3, 'stroke-linecap': 'round' }, p);
    } else {
      el('circle', { r: 7, fill: '#2b2b2b' }, p);
      el('circle', { r: 2.6, fill: '#f2c46a' }, p);
    }
    p.style.transformBox = 'fill-box'; p.style.transformOrigin = 'center';
    p.animate([{ transform: 'scale(0)' }, { transform: 'scale(1.3)' }, { transform: 'scale(1)' }], { duration: 320, delay: i * 70, fill: 'backwards' });
  }
}
function tapTopping(btn, t) {
  const s = STEPS[stepIdx];
  if (!s || s.kind !== 'toppings' || toppings >= 24) return;
  lastAct = Date.now();
  sfx.pop();
  btn.querySelector('svg').animate([{ transform: 'scale(1)' }, { transform: 'scale(.85)' }, { transform: 'scale(1)' }], { duration: 200 });
  fly(btn.querySelector('svg'), pizzaWrap, () => {
    sfx.plop(); addPizzaTopping(t.id);
    if (STEPS[stepIdx] !== s || busy) return;
    toppings++;
    if (toppings === 6) { doneBtn.hidden = false; say(s.doneSay); }
    else if (!toppingsSeen.has(t.id)) say(t.reply);
    toppingsSeen.add(t.id);
    if (toppings >= 24) { doneBtn.hidden = true; finishStep(); }
  }, { rot: 40, yFrac: .45 });
}
function bakePizza() {
  crust.setAttribute('fill', '#dfa458');
  meltG.setAttribute('opacity', '1');
  cheeseG.querySelectorAll('rect').forEach(r => { r.setAttribute('fill', '#fde08a'); r.setAttribute('stroke', '#efc75a'); });
}
function pizzaTap(e) {
  const s = STEPS[stepIdx];
  if (!s || busy) return;
  lastAct = Date.now();
  if (s.kind === 'knead') {
    count++; squish(ball); crumbs(e.clientX, e.clientY, '#fffaf0'); sfx.plop();
    lumps.style.opacity = String(Math.max(0, 1 - count / s.times));
    if (count >= s.times) { busy = true; later(finishStep, 350); }
    else if (count === Math.ceil(s.times / 2) && s.keep) say(s.keep);
  } else if (s.kind === 'stretch') {
    count++; sfx.swish(); crumbs(e.clientX, e.clientY, '#fffaf0');
    discScale.setAttribute('transform', scaleAbout(.45 + .55 * count / s.times));
    squish(pizzaBody, 220);
    if (count >= s.times) { busy = true; later(finishStep, 350); }
  } else if (s.kind === 'toss') {
    busy = true; sfx.swish();
    doughToss.style.transformBox = 'fill-box'; doughToss.style.transformOrigin = 'center';
    doughToss.animate([
      { transform: 'translateY(0px) rotate(0deg) scale(1)' },
      { transform: 'translateY(-150px) rotate(200deg) scale(.9,.75)', offset: .5 },
      { transform: 'translateY(0px) rotate(360deg) scale(1)' }
    ], { duration: reduce ? 250 : 950, easing: 'ease-in-out' });
    later(() => {
      sfx.plop(); count++;
      if (count >= s.times) finishStep();
      else { busy = false; lastAct = Date.now(); say(s.again[(count - 1) % s.again.length]); }
    }, reduce ? 260 : 960);
  } else if (s.kind === 'spread') {
    spreadTick();
  } else if (s.kind === 'slice') {
    sliceCut();
  } else if (s.kind === 'eat') {
    eatSlice(e);
  }
}
function spreadTick() {
  const s = STEPS[stepIdx];
  if (busy || !s || s.kind !== 'spread') return;
  count++; lastAct = Date.now(); sfx.swish();
  stirSpoon(pizzaSpoon, 46);
  sauceG.setAttribute('transform', scaleAbout(.3 + .7 * Math.min(1, count / s.times)));
  if (count >= s.times) { busy = true; later(finishStep, 450); }
  else if (count === 4 && s.keep) say(s.keep);
}

addRecipe({
  id: 'pizza', from: '#f5cf63', to: '#6a3519', ding: 'Ding! The pizza is ready!',
  wait: "Now we wait while it bakes. Let's count together!",
  bites: ['Mmm!', 'Yummy!', 'Nom nom nom!', 'So cheesy!'],
  finale: 'You did it! You are the best little chef. I love cooking with you!',
  steps: [
    { kind: 'knead', times: 4, say: "First, let's knead the dough! Push, push, push! Tap the dough lots of times!", hint: 'Tap the dough to knead it!', keep: 'Squish! Keep kneading!' },
    { kind: 'stretch', times: 4, say: "Now let's stretch it out flat. Tap the dough!", hint: 'Tap the dough to stretch it!' },
    { kind: 'toss', times: 3, say: "Let's toss it up in the air like a real pizza chef! Tap the dough!", hint: 'Tap the dough to toss it!', again: ['Wheee!', 'Up, up, up!'], finishSay: 'Whoa, so high!' },
    { kind: 'add', item: 'sauce', to: 'pizza', times: 1, rot: -100, say: 'Time for tomato sauce! Tap the sauce!', hint: 'Tap the sauce!', sound: 'pour' },
    { kind: 'spread', times: 8, say: 'Spread the sauce around with the spoon. Tap the pizza lots and lots!', hint: 'Tap the pizza to spread the sauce!', keep: 'Round and round! Keep spreading!' },
    { kind: 'add', item: 'cheese', to: 'pizza', times: 3, rot: -110, say: 'Sprinkle on the cheese! Tap the cheese three times!', hint: 'Tap the cheese!', again: ['One!', 'Two!'], finishSay: 'Three!' },
    { kind: 'toppings', say: 'Now pick your toppings! Pepperoni, mushrooms, peppers, or olives. Tap the ones you like!', hint: 'Tap a topping for your pizza!', doneSay: "Looks delicious! Tap the green check when you're all done." },
    { kind: 'bake', say: 'Into the oven it goes! Tap the oven!', hint: 'Tap the red oven!' },
    { kind: 'slice', times: 3, say: "Let's cut it into slices! Tap the pizza to slice it!", hint: 'Tap the pizza to cut a slice!', again: ['Slice!'], finishSay: 'Slice!' },
    { kind: 'eat', say: 'Time to eat! Tap a slice to take a big bite!', hint: 'Tap a slice of pizza! Yum!' }
  ],
  label: 'Pizza', reply: 'Pizza! Yum!',
  art: () => svgBox('0 0 120 100', `
      <ellipse cx="60" cy="58" rx="56" ry="38" fill="#dba36a" stroke="#3b2a22" stroke-width="3"/>
      <ellipse cx="60" cy="54" rx="48" ry="32" fill="#e9bf72" stroke="#3b2a22" stroke-width="2.5"/>
      <ellipse cx="60" cy="54" rx="40" ry="26" fill="#cf3b2b"/>
      <ellipse cx="60" cy="54" rx="37" ry="23" fill="#f7d774"/>
      <g stroke="#7a1f17" stroke-width="1.2"><circle cx="44" cy="48" r="6.5" fill="#c0392b"/><circle cx="72" cy="46" r="6.5" fill="#c0392b"/><circle cx="58" cy="64" r="6.5" fill="#c0392b"/><circle cx="80" cy="62" r="5.5" fill="#c0392b"/></g>
      <g fill="#2b2b2b"><circle cx="60" cy="42" r="3"/><circle cx="40" cy="62" r="3"/></g>`),
  bake: { scene: 'pizzabake', wrap: pizzaWrap, art: pizzaSvg, color: '#e9b56a', done: bakePizza },
  kinds: {
    knead: {
      enter() { stage.dataset.scene = 'pizzaonly'; setTargets(pizzaWrap); },
      tap: { pie: pizzaTap }
    },
    stretch: {
      enter() {
        stage.dataset.scene = 'pizzaonly';
        ball.style.display = 'none'; discScale.style.display = ''; discScale.setAttribute('transform', scaleAbout(.45));
        setTargets(pizzaWrap);
      },
      tap: { pie: pizzaTap }
    },
    toss: {
      enter() { stage.dataset.scene = 'pizzaonly'; setTargets(pizzaWrap); },
      tap: { pie: pizzaTap }
    },
    spread: {
      enter() { stage.dataset.scene = 'pizzaonly'; pizzaWrap.classList.add('spreading'); setTargets(pizzaWrap); },
      tap: { pie: pizzaTap },
      move: { pie(e) { stirDist += Math.hypot(e.movementX || 0, e.movementY || 0); if (stirDist > 140) { stirDist = 0; spreadTick(); } } }
    },
    toppings: {
      decorating: true,
      enter() {
        stage.dataset.scene = 'pizza'; toppings = 0; toppingsSeen.clear();
        const btns = PIZZA_TOPPINGS.map(t => {
          const b = document.createElement('button');
          b.className = 'item'; b.setAttribute('aria-label', t.id); b.innerHTML = ITEMS[t.id];
          b.addEventListener('pointerdown', e => { e.preventDefault(); tapTopping(b, t); });
          items.appendChild(b);
          return b;
        });
        setTargets(...btns);
      }
    },
    eat: PIE_EAT
  }
});
