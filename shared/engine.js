/* Chef Grandpa Andy: the engine.
   Shared helpers, sounds, Grandpa's voice, and the step-by-step flow.
   Recipes plug in with addRecipe(); see recipe.js in each recipes folder.
   All game scripts share one scope (plain <script> tags), so names must be unique across files. */

const NS = 'http://www.w3.org/2000/svg';
const $ = s => document.querySelector(s);
const R = (a, b) => a + Math.random() * (b - a);
const pick = a => a[Math.floor(Math.random() * a.length)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const COLORS = ['#ff5d8f', '#ffd23f', '#3ec1d3', '#9b5de5', '#43b77a', '#ff8a3c'];

const stage = $('#stage'), items = $('#items'), bubble = $('#bubble'), grandpa = $('#grandpa');
const doneBtn = $('#doneBtn'), start = $('#start'), progress = $('#progress'), choices = $('#choices');

function el(tag, attrs, parent) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
}
const drop = (x, y, s) => `M${x},${y - 6 * s} Q${x + 5 * s},${y + 4 * s} ${x},${y + 4 * s} Q${x - 5 * s},${y + 4 * s} ${x},${y - 6 * s}Z`;
// Equipment and recipes add their pictures to the counter with this.
function addMarkup(html) { doneBtn.insertAdjacentHTML('beforebegin', html); }

/* ---------- plug-in points ---------- */
const ITEMS = {};        // ingredient pictures by name (tapped into a bowl, pie, plate, bag…)
const BOWL_ADD = {};     // what each ingredient looks like once it lands in the mixing bowl
const DESTS = {};        // where an "add" step's ingredient flies to: bowl, pizza, plate, bag
const KINDS = {};        // step kinds several recipes share; a recipe's own kinds override these
const BEFORE_STEP = [];  // run before every step (clear per-step looks)
const PICK_HOOKS = [];   // run when a recipe is chosen
const RESETS = [];       // run on reset: each file puts its own pieces back
const RECIPE_LIST = [], RECIPES = {};
function addRecipe(r) { RECIPES[r.id] = r; RECIPE_LIST.push(r); }
function kindFor(s) { return (recipe && recipe.kinds && recipe.kinds[s.kind]) || KINDS[s.kind]; }

/* ---------- sound ---------- */
let actx = null;
function ac() {
  if (!actx) { try { actx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { actx = null; } }
  return actx;
}
function tone(freq, dur, type = 'sine', vol = .2, slideTo) {
  const a = ac(); if (!a) return;
  const t = a.currentTime, o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur);
  o.connect(g).connect(a.destination); o.start(t); o.stop(t + dur + .05);
}
function noise(dur, vol = .2, freq = 1200, type = 'bandpass') {
  const a = ac(); if (!a) return;
  const n = Math.floor(a.sampleRate * dur), b = a.createBuffer(1, n, a.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
  const s = a.createBufferSource(); s.buffer = b;
  const f = a.createBiquadFilter(); f.type = type; f.frequency.value = freq;
  const g = a.createGain(); g.gain.value = vol;
  s.connect(f).connect(g).connect(a.destination); s.start();
}
const sfx = {
  plop() { tone(520, .2, 'sine', .28, 110); },
  crack() { noise(.07, .6, 2600, 'highpass'); setTimeout(() => tone(320, .15, 'sine', .2, 90), 60); },
  pour() { noise(.7, .3, 800); },
  swish() { noise(.25, .3, 550); },
  tick() { tone(1250, .06, 'square', .06); },
  ding() { tone(1318, 1.4, 'sine', .3); tone(1976, .9, 'sine', .12); },
  pop() { tone(650 + Math.random() * 500, .12, 'triangle', .16, 1500); },
  nom() { tone(230, .09, 'square', .1, 170); setTimeout(() => tone(200, .09, 'square', .1, 150), 120); },
  yay() { [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => tone(f, .28, 'triangle', .18), i * 110)); }
};
const sizzle = () => noise(1.4, .1, 3200, 'highpass');

/* ---------- Grandpa's voice ---------- */
let voice = null, voiceIsMale = false;
// Natural-sounding male English voices (Apple, Microsoft, Google). Robotic novelty voices are skipped.
const ROBOTIC = /grandpa|grandma|rocko|reed|eddy|flo|shelley|sandy|fred|ralph|bruce|albert|junior|zarvox|trinoids|whisper|boing|bubbles|cellos|bad news|good news|bahh|bells|jester|organ|superstar|wobble|hysterical|deranged|kathy|vicki|victoria|agnes|princess/i;
// American male voices only (Apple + Microsoft). No British, Australian or Indian voices.
const MALE_US = /\b(aaron|evan|nathan|tom|alex|guy|andrew|brian|christopher|eric|roger|davis|steffan|mark|david|jason|tony|male)\b/i;
const NOT_US = /\b(uk|british|daniel|arthur|oliver|george|rishi|gordon|lee|ryan|thomas|william|liam)\b/i;
const isUS = v => /en[-_]US/i.test(v.lang);
function scoreVoice(v) {
  let s = 0;
  if (/premium|enhanced|natural|neural|online/i.test(v.name)) s += 50;
  if (/\b(evan|nathan|aaron|tom|andrew|guy|christopher|brian)\b/i.test(v.name)) s += 8;
  if (v.localService === false) s += 5;
  return s;
}
function pickVoice() {
  try {
    const us = speechSynthesis.getVoices().filter(v => isUS(v) && !ROBOTIC.test(v.name) && !NOT_US.test(v.name));
    const males = us.filter(v => !/female/i.test(v.name) && MALE_US.test(v.name)).sort((a, b) => scoreVoice(b) - scoreVoice(a));
    if (males.length) { voice = males[0]; voiceIsMale = true; }
    else { voice = us.sort((a, b) => scoreVoice(b) - scoreVoice(a))[0] || null; voiceIsMale = false; }
  } catch (e) { voice = null; voiceIsMale = false; }
}
try { speechSynthesis.onvoiceschanged = pickVoice; } catch (e) {}
setTimeout(pickVoice, 0);

let gen = 0, sayId = 0, hintsGiven = 0;
const later = (fn, ms) => { const g = gen; setTimeout(() => { if (g === gen) fn(); }, ms); };

/* Grandpa's recorded lines: shared/voice.json plus one voice.json per recipe folder
   (each maps a line's exact text to an m4a clip), played with Web Audio.
   If a clip is missing, the device's own speech voice is used instead. */
const clipData = {}, clipBuf = {};
function loadVoices() {
  ['shared/voice.json', ...RECIPE_LIST.map(r => `recipes/${r.id}/voice.json`)].forEach(path => {
    fetch(path).then(r => r.ok ? r.json() : null).then(j => { if (j) { Object.assign(clipData, j); decodeAll(); } }).catch(() => {});
  });
}
function decodeAll() {
  const a = ac(); if (!a) return;
  for (const t in clipData) {
    if (clipBuf[t]) continue;
    clipBuf[t] = 'pending';
    const bin = atob(clipData[t]), u = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    a.decodeAudioData(u.buffer).then(b => { clipBuf[t] = b; }).catch(() => { delete clipBuf[t]; });
  }
}
let curSrc = null;
function stopVoice() {
  if (curSrc) { try { curSrc.onended = null; curSrc.stop(); } catch (e) {} curSrc = null; }
  try { speechSynthesis.cancel(); } catch (e) {}
}
// Grandpa (and every sound) goes quiet whenever nobody is on the page: another tab, another app or
// window, or the screen turned off. He carries on when the player comes back.
let away = document.hidden;
function setAway(v) {
  if (away === v) return;
  away = v;
  const a = actx;
  if (v) {
    try { a && a.suspend(); } catch (e) {}
    try { speechSynthesis.cancel(); } catch (e) {}
  } else {
    try { a && a.resume(); } catch (e) {}
    lastAct = Date.now();
  }
}
document.addEventListener('visibilitychange', () => setAway(document.hidden));
window.addEventListener('blur', () => setAway(true));
window.addEventListener('focus', () => setAway(false));
window.addEventListener('pagehide', () => setAway(true));
window.addEventListener('pageshow', () => setAway(document.hidden));
document.addEventListener('pointerdown', () => setAway(false), true);
function say(text, after) {
  const parts = (Array.isArray(text) ? text : [text]).filter(Boolean);
  const full = parts.join(' ');
  const id = ++sayId, g = gen;
  bubble.textContent = full;
  bubble.classList.remove('pop'); void bubble.offsetWidth; bubble.classList.add('pop');
  grandpa.classList.add('talking');
  let ended = false;
  const end = () => {
    if (ended) return; ended = true;
    if (id !== sayId) return;
    grandpa.classList.remove('talking');
    if (after && g === gen) after();
  };
  stopVoice();
  const a = ac(), bufs = parts.map(p => clipBuf[p]);
  if (a && bufs.length && bufs.every(b => b && b !== 'pending')) {
    let i = 0;
    const playNext = () => {
      if (id !== sayId) return;
      if (i >= bufs.length) { curSrc = null; setTimeout(end, 60); return; }
      const src = a.createBufferSource(), gain = a.createGain();
      src.buffer = bufs[i++]; gain.gain.value = 1.3;
      src.connect(gain).connect(a.destination);
      src.onended = playNext; curSrc = src; src.start();
    };
    playNext();
    setTimeout(end, bufs.reduce((t, b) => t + b.duration, 0) * 1000 + 1500);
    return;
  }
  let spoke = false;
  try {
    if (!away && window.speechSynthesis && window.SpeechSynthesisUtterance) {
      const u = new SpeechSynthesisUtterance(full);
      if (voice) u.voice = voice;
      u.lang = voice ? voice.lang : 'en-US';
      u.rate = .95; u.pitch = voiceIsMale ? 1 : .75;
      u.onend = () => setTimeout(end, 120);
      u.onerror = () => setTimeout(end, 120);
      speechSynthesis.speak(u);
      spoke = true;
    }
  } catch (e) {}
  setTimeout(end, spoke ? 2200 + full.length * 90 : 900 + full.length * 55);
}

/* ---------- pictures and motion ---------- */
function svgBox(vb, inner = '') {
  const s = document.createElementNS(NS, 'svg');
  s.setAttribute('viewBox', vb); s.setAttribute('aria-hidden', 'true'); s.innerHTML = inner;
  return s;
}
function lerpColor(a, b, t) {
  const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join('');
}
function squish(g, dur = 260) {
  g.style.transformBox = 'fill-box'; g.style.transformOrigin = 'center';
  g.animate([{ transform: 'scale(1,1)' }, { transform: 'scale(1.16,.82)' }, { transform: 'scale(1,1)' }], { duration: dur, easing: 'ease-out' });
}
function tiltInto(wrap, target, rot) {
  const b = wrap.getBoundingClientRect(), k = target.getBoundingClientRect();
  const dx = (k.left + k.width * .35) - (b.left + b.width / 2), dy = (k.top - b.top) - b.height * .25;
  wrap.animate([
    { transform: 'none' },
    { transform: `translate(${dx * .55}px,${dy}px) rotate(${rot}deg)`, offset: .4 },
    { transform: `translate(${dx * .55}px,${dy}px) rotate(${rot + 5}deg)`, offset: .7 },
    { transform: 'none' }
  ], { duration: reduce ? 300 : 1400, easing: 'ease-in-out' });
}
// Elements marked data-glow (big things you tap on) glow; buttons bounce.
function setTargets(...els) {
  document.querySelectorAll('.target,.glowing').forEach(e => e.classList.remove('target', 'glowing'));
  els.forEach(e => e && e.classList.add(e.hasAttribute('data-glow') ? 'glowing' : 'target'));
}
function nudge() {
  document.querySelectorAll('.target, .glowing, #doneBtn:not([hidden])').forEach(e => {
    e.classList.add('nudge'); setTimeout(() => e.classList.remove('nudge'), 1500);
  });
}
function fly(fromEl, toEl, done, { rot = 0, scale = .45, yFrac = .3 } = {}) {
  const a = fromEl.getBoundingClientRect(), b = toEl.getBoundingClientRect();
  const c = fromEl.cloneNode(true);
  c.removeAttribute('id'); c.classList.add('flyer');
  Object.assign(c.style, { left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', height: a.height + 'px', margin: 0 });
  document.body.appendChild(c);
  const dx = b.left + b.width / 2 - (a.left + a.width / 2);
  const dy = b.top + b.height * yFrac - (a.top + a.height / 2);
  const anim = c.animate([
    { transform: 'translate(0,0) rotate(0deg) scale(1)' },
    { transform: `translate(${dx * .5}px,${dy * .5 - 110}px) rotate(${rot * .5}deg) scale(.85)`, offset: .5 },
    { transform: `translate(${dx}px,${dy}px) rotate(${rot}deg) scale(${scale})`, opacity: .15 }
  ], { duration: reduce ? 200 : 800, easing: 'ease-in-out' });
  anim.onfinish = () => { c.remove(); done && done(); };
}
function confetti(n) {
  const r = stage.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height * .45;
  for (let i = 0; i < n; i++) {
    const d = document.createElement('i');
    d.className = 'confetti'; d.style.background = COLORS[i % COLORS.length];
    d.style.left = cx + 'px'; d.style.top = cy + 'px';
    document.body.appendChild(d);
    const ang = Math.random() * Math.PI * 2, dist = 60 + Math.random() * Math.min(innerWidth, innerHeight) * .45;
    const x = Math.cos(ang) * dist, y = Math.sin(ang) * dist - 40;
    d.animate([
      { transform: 'translate(0,0) rotate(0deg)', opacity: 1 },
      { transform: `translate(${x}px,${y + 160}px) rotate(${Math.random() * 720}deg)`, opacity: 0 }
    ], { duration: 1200 + Math.random() * 900, easing: 'cubic-bezier(.2,.7,.4,1)' }).onfinish = () => d.remove();
  }
}
function crumbs(cx, cy, color) {
  for (let i = 0; i < 8; i++) {
    const d = document.createElement('i');
    d.className = 'confetti'; d.style.background = color; d.style.width = d.style.height = '7px'; d.style.borderRadius = '50%';
    d.style.left = cx + 'px'; d.style.top = cy + 'px';
    document.body.appendChild(d);
    d.animate([{ transform: 'translate(0,0)', opacity: 1 }, { transform: `translate(${R(-60, 60)}px,${R(30, 90)}px)`, opacity: 0 }], { duration: 600 }).onfinish = () => d.remove();
  }
}
function svgPoint(svg, e) {
  const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY;
  return p.matrixTransform(svg.getScreenCTM().inverse());
}

/* ---------- what Grandpa says between steps ---------- */
const CHOOSE = { kind: 'recipe', say: "Hi there, little chef! I'm Chef Grandpa Andy. What do you want to make today? Brownies, pancakes, pizza, cookies, quiche, or London broil?", repeatSay: 'What do you want to make today? Brownies, pancakes, pizza, cookies, quiche, or London broil?', hint: 'Tap the one you want to make!' };
const PRAISE = ['Great job!', 'Wonderful!', 'You are a super chef!', 'Perfect!', 'Way to go!', 'Ooh, yummy!', 'CATCHPHRASE', 'CATCHPHRASE'];
// Grandpa's catchphrases take turns: Candy Gram, then Land Shark, then Candy Gram...
let catchIdx = 0;
const catchphrase = () => ['Candy Gram!', 'Land Shark!'][catchIdx++ % 2];
const COUNT = ['One!', 'Two!', 'Three!', 'Four!', 'Five!', 'Six!', 'Seven!'];

/* ---------- step flow ---------- */
let pdots = [];
function buildDots(n) {
  progress.innerHTML = '';
  for (let i = 0; i < n; i++) { const d = document.createElement('span'); d.className = 'pdot'; progress.appendChild(d); }
  pdots = [...progress.children];
}

let recipe = null, STEPS = [CHOOSE];
let stepIdx = -1, count = 0, busy = true, playing = false, lastAct = Date.now(), toppings = 0, eaten = 0;
let toppingsSeen = new Set();

function renderChoices(list, onPick) {
  choices.innerHTML = ''; choices.classList.remove('done');
  list.forEach(c => {
    const b = document.createElement('button');
    b.className = 'choice target'; b.setAttribute('aria-label', c.label);
    b.appendChild(c.art());
    b.addEventListener('pointerdown', e => {
      e.preventDefault();
      if (busy) return;
      busy = true; sfx.pop();
      choices.classList.add('done'); b.classList.add('picked');
      document.querySelectorAll('.choice').forEach(x => x.classList.remove('target'));
      onPick(c);
    });
    choices.appendChild(b);
  });
}
function pickRecipe(c) {
  recipe = RECIPES[c.id]; STEPS = recipe.steps; stepIdx = -1;
  PICK_HOOKS.forEach(f => f(recipe));
  if (recipe.onPick) recipe.onPick();
  buildDots(STEPS.length);
  sfx.yay(); confetti(20);
  later(() => nextStep(c.reply), 500);
}

KINDS.recipe = {
  enter() {
    stage.dataset.scene = 'choose';
    renderChoices(RECIPE_LIST.map(r => ({ id: r.id, label: r.label, reply: r.reply, art: r.art })), pickRecipe);
  }
};
// "add" steps: tap an ingredient and it flies into the step's destination (the bowl unless s.to says otherwise).
KINDS.add = {
  enter(s) {
    const d = DESTS[s.to || 'bowl'];
    stage.dataset.scene = d.scene;
    if (d.enter) d.enter(s);
    const b = document.createElement('button');
    b.className = 'item'; b.setAttribute('aria-label', s.item); b.innerHTML = ITEMS[s.item];
    b.addEventListener('pointerdown', e => { e.preventDefault(); tapItem(b, s); });
    items.appendChild(b);
    setTargets(b);
  }
};

function nextStep(prefix) {
  stepIdx++; count = 0; hintsGiven = 0; busy = false;
  const s = STEPS[stepIdx];
  doneBtn.hidden = true;
  items.innerHTML = '';
  BEFORE_STEP.forEach(f => f());
  stage.dataset.step = s.kind;
  setTargets();
  const k = kindFor(s);
  if (k && k.enter) k.enter(s);
  lastAct = Date.now();
  say([].concat(prefix || [], s.say));
}
function finishStep(lineOverride) {
  busy = true;
  setTargets();
  if (pdots[stepIdx]) pdots[stepIdx].classList.add('done');
  sfx.yay(); confetti(26);
  const fs = STEPS[stepIdx].finishSay;
  let line = lineOverride || (fs ? [fs, catchphrase()] : pick(PRAISE));
  if (line === 'CATCHPHRASE') line = catchphrase();
  later(() => nextStep(line), 450);
}

function tapItem(btn, s) {
  if (busy || STEPS[stepIdx] !== s) return;
  busy = true;
  const art = btn.querySelector('svg'), d = DESTS[s.to || 'bowl'];
  if (s.sound === 'pour') sfx.pour();
  if (count + 1 >= s.times) { btn.classList.remove('target'); }
  fly(art, d.wrap, () => {
    if (s.sound === 'crack') sfx.crack(); else sfx.plop();
    d.add(s.item);
    count++;
    if (count >= s.times) { btn.style.visibility = 'hidden'; finishStep(); }
    else { busy = false; lastAct = Date.now(); say(s.again[(count - 1) % s.again.length]); }
  }, { rot: s.rot, yFrac: d.yFrac || .3 });
  if (count + 1 >= s.times) art.style.opacity = '.25';
}

function finale() {
  if (pdots[stepIdx]) pdots[stepIdx].classList.add('done');
  setTargets();
  grandpa.classList.add('cheer');
  sfx.yay(); confetti(70); later(() => { confetti(50); sfx.yay(); }, 800);
  say(recipe.finale, () => later(() => showStart(true), 900));
}

/* What Grandpa says when asked to repeat (say) or when she's been idle a while (hint). */
function promptFor(which) {
  const s = STEPS[stepIdx];
  if (!s) return null;
  const k = kindFor(s);
  if (k && k.decorating && toppings >= (s.doneAt || 6)) return "Tap the green check when you're all done!";
  const p = k && k.prompt && k.prompt(which, s);
  if (p) return p;
  if (which === 'say' && s.repeatSay) return s.repeatSay;
  return s[which];
}

/* ---------- start / reset ---------- */
function reset() {
  recipe = null; STEPS = [CHOOSE];
  stepIdx = -1; count = 0; toppings = 0; eaten = 0; toppingsSeen.clear();
  RESETS.forEach(f => f());
  choices.innerHTML = '';
  delete stage.dataset.step;
  buildDots(0);
  items.innerHTML = ''; doneBtn.hidden = true;
  grandpa.classList.remove('cheer', 'talking');
  stage.dataset.scene = 'bowl';
  setTargets();
}
function showStart(again) {
  playing = false; busy = true;
  $('#startTitle').textContent = again ? 'Yum! All done!' : "Let's Cook!";
  $('#startNote').textContent = again ? 'Tap to cook again' : 'Turn the sound on, then tap play';
  $('#playBtn').setAttribute('aria-label', again ? 'Play again' : 'Play');
  start.hidden = false;
}
function begin() {
  gen++;
  try { const a = ac(); a && a.resume && a.resume(); } catch (e) {}
  pickVoice(); decodeAll();
  reset();
  start.hidden = true;
  playing = true; busy = true;
  sfx.yay();
  nextStep();
}
$('#playBtn').addEventListener('click', begin);
$('#homeBtn').addEventListener('click', () => {
  gen++; stopVoice();
  reset(); bubble.textContent = "Hi! I'm Chef Grandpa Andy!";
  showStart(false);
});
$('#repeatBtn').addEventListener('click', () => {
  if (!playing) { say("Hi! I'm Chef Grandpa Andy! Tap the big red button to cook with me."); return; }
  const line = promptFor('say');
  if (line && !busy) { say(line); nudge(); }
});
doneBtn.addEventListener('click', () => {
  const s = STEPS[stepIdx], k = s && kindFor(s);
  if (busy || !k || !k.decorating) return;
  doneBtn.hidden = true; finishStep();
});

// Taps on the big things on the counter go to the current step's handler for that thing
// (data-tap="bowl", "oven", "pie"…): kind.tap[name](event, step), and kind.move for dragging.
function wireTaps() {
  document.querySelectorAll('#stage [data-tap]').forEach(w => {
    const name = w.dataset.tap;
    w.addEventListener('pointerdown', e => {
      const s = STEPS[stepIdx];
      if (!playing || !s) return;
      const k = kindFor(s), h = k && k.tap && k.tap[name];
      if (!h) return;
      e.preventDefault(); lastAct = Date.now();
      h(e, s);
    });
    w.addEventListener('pointermove', e => {
      const s = STEPS[stepIdx];
      if (!playing || !s) return;
      const k = kindFor(s), h = k && k.move && k.move[name];
      if (h && (e.buttons || e.pointerType === 'touch')) h(e, s);
    });
  });
}
document.addEventListener('pointerdown', () => { lastAct = Date.now(); });
setInterval(() => {
  if (!playing || busy || start.hidden === false || away) return;
  // At most two gentle reminders per step: after 15s, then 30s more. Then Grandpa waits quietly.
  if (hintsGiven < 2 && Date.now() - lastAct > (hintsGiven ? 30000 : 15000)) {
    hintsGiven++;
    lastAct = Date.now();
    const line = promptFor('hint');
    if (line) { say(line); nudge(); }
  }
}, 1000);

// Every recipe script has loaded by now.
document.addEventListener('DOMContentLoaded', () => {
  wireTaps();
  loadVoices();
  reset();
  showStart(false);
});
