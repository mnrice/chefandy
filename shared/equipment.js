/* Chef Grandpa Andy: kitchen equipment several recipes share.
   The mixing bowl (stir), the oven (bake), the frying pan, the cutting board (chop),
   and the round pie board / pie dish (pizza and quiche: add, slice, eat a slice). */

addMarkup(`
<div id="bowlWrap" class="thing" data-tap="bowl" aria-label="Mixing bowl">
  <svg id="bowl" viewBox="0 0 200 150">
    <defs><clipPath id="surfClip"><ellipse cx="100" cy="46" rx="84" ry="19"/></clipPath></defs>
    <ellipse cx="100" cy="140" rx="44" ry="8" fill="#2f74ad" stroke="#3b2a22" stroke-width="3"/>
    <path d="M8,44 Q12,136 100,138 Q188,136 192,44 Z" fill="#5aa9e6" stroke="#3b2a22" stroke-width="3.5" stroke-linejoin="round"/>
    <g fill="#ffffff" opacity=".85">
      <circle cx="40" cy="78" r="6"/><circle cx="70" cy="104" r="6"/><circle cx="100" cy="80" r="6"/><circle cx="130" cy="104" r="6"/><circle cx="160" cy="78" r="6"/><circle cx="100" cy="122" r="5"/>
    </g>
    <ellipse cx="100" cy="44" rx="92" ry="24" fill="#3d8fd1" stroke="#3b2a22" stroke-width="3.5"/>
    <ellipse cx="100" cy="46" rx="84" ry="19" fill="#eaf4fb"/>
    <g clip-path="url(#surfClip)">
      <ellipse id="batter" cx="100" cy="46" rx="84" ry="19" fill="#f5cf63" opacity="0"/>
      <g id="blobs"></g>
      <g id="bowlChips"></g>
    </g>
    <g id="spoonG">
      <g id="spoonInner">
        <g id="spoonShape"><rect x="95" y="-46" width="11" height="96" rx="5.5" fill="#c98b55" stroke="#3b2a22" stroke-width="3" transform="rotate(16 100 48)"/></g>
        <g id="whiskShape" transform="rotate(16 100 48)" fill="none" stroke-linecap="round">
          <rect x="95" y="-48" width="10" height="44" rx="5" fill="#e2463f" stroke="#3b2a22" stroke-width="3"/>
          <path d="M100,-4 C84,8 84,40 100,50 C116,40 116,8 100,-4 Z" stroke="#3b2a22" stroke-width="5"/>
          <path d="M100,-4 C84,8 84,40 100,50 C116,40 116,8 100,-4 Z M100,-4 C92,10 92,38 100,50 C108,38 108,10 100,-4 Z M100,-4 L100,50" stroke="#c7ced6" stroke-width="2.6"/>
        </g>
        <ellipse id="spoonRing" cx="100" cy="49" rx="13" ry="4.5" fill="#f5cf63"/>
      </g>
    </g>
  </svg>
</div>
<div id="ovenWrap" class="thing" data-tap="oven" aria-label="Oven">
  <svg id="oven" viewBox="0 0 240 236">
    <rect x="24" y="212" width="28" height="20" rx="5" fill="#3b2a22"/><rect x="188" y="212" width="28" height="20" rx="5" fill="#3b2a22"/>
    <rect x="10" y="10" width="220" height="210" rx="20" fill="#e2463f"/>
    <path d="M10,58 L10,30 Q10,10 30,10 L210,10 Q230,10 230,30 L230,58 Z" fill="#c43831"/>
    <circle cx="42" cy="34" r="11" fill="#ffffff" stroke="#3b2a22" stroke-width="2.5"/><line x1="42" y1="34" x2="42" y2="25" stroke="#3b2a22" stroke-width="3" stroke-linecap="round"/>
    <circle cx="76" cy="34" r="11" fill="#ffffff" stroke="#3b2a22" stroke-width="2.5"/><line x1="76" y1="34" x2="83" y2="28" stroke="#3b2a22" stroke-width="3" stroke-linecap="round"/>
    <g id="timer">
      <circle class="tdot" cx="118" cy="34" r="7"/><circle class="tdot" cx="140" cy="34" r="7"/><circle class="tdot" cx="162" cy="34" r="7"/><circle class="tdot" cx="184" cy="34" r="7"/><circle class="tdot" cx="206" cy="34" r="7"/>
    </g>
    <rect x="26" y="70" width="188" height="136" rx="14" fill="#f4efe9" stroke="#3b2a22" stroke-width="3"/>
    <rect x="60" y="78" width="120" height="10" rx="5" fill="#a9b1ba" stroke="#3b2a22" stroke-width="2.5"/>
    <rect x="46" y="98" width="148" height="92" rx="10" fill="#3a3340" stroke="#3b2a22" stroke-width="3"/>
    <line x1="52" y1="172" x2="188" y2="172" stroke="#77707d" stroke-width="3"/>
    <rect id="ovenPan" x="72" y="152" width="96" height="20" rx="5" fill="#6a3519" opacity="0"/>
    <rect id="glow" x="46" y="98" width="148" height="92" rx="10" fill="#ff9a3c"/>
    <rect x="10" y="10" width="220" height="210" rx="20" fill="none" stroke="#3b2a22" stroke-width="4"/>
  </svg>
</div>
<div id="skilletWrap" class="thing" data-tap="skillet" aria-label="Frying pan">
  <svg id="skillet" viewBox="0 0 320 200">
    <ellipse cx="130" cy="150" rx="122" ry="42" fill="#ff8a3c" opacity=".35"/>
    <rect x="236" y="92" width="82" height="22" rx="11" fill="#3b2a22" transform="rotate(-8 236 103)"/>
    <ellipse cx="130" cy="110" rx="122" ry="72" fill="#2d2f36" stroke="#3b2a22" stroke-width="4"/>
    <ellipse cx="130" cy="106" rx="106" ry="60" fill="#4a4d57"/>
    <path d="M60,80 Q90,62 130,60" stroke="#6b6f7b" stroke-width="5" fill="none" stroke-linecap="round"/>
    <g id="skPan"></g>
  </svg>
</div>
<div id="chopWrap" class="thing" data-tap="chop" data-glow aria-label="Cutting board">
  <svg id="chop" viewBox="0 0 320 230">
    <rect x="14" y="34" width="292" height="176" rx="18" fill="#c98b55"/>
    <rect x="14" y="26" width="292" height="176" rx="18" fill="#ecc28f" stroke="#3b2a22" stroke-width="3.5"/>
    <circle cx="284" cy="50" r="8" fill="#c98b55" stroke="#3b2a22" stroke-width="2.5"/>
    <g id="vegWhole"></g>
    <g id="vegPile"></g>
    <g id="knife"><g id="knifeInner">
      <path d="M58,34 L164,34 L164,62 Q110,74 58,62 Z" fill="#e3e8ec" stroke="#3b2a22" stroke-width="3" stroke-linejoin="round"/>
      <path d="M64,44 L156,44" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity=".8"/>
      <rect x="162" y="38" width="64" height="18" rx="7" fill="#6b3a1f" stroke="#3b2a22" stroke-width="3"/>
      <circle cx="182" cy="47" r="2.5" fill="#e3e8ec"/><circle cx="206" cy="47" r="2.5" fill="#e3e8ec"/>
    </g></g>
  </svg>
</div>
<div id="pizzaWrap" class="thing" data-tap="pie" data-glow aria-label="Pizza">
  <svg id="pizza" viewBox="0 0 300 230">
    <defs>
      <mask id="eatMask" maskUnits="userSpaceOnUse" x="-60" y="-60" width="420" height="350">
        <rect x="-60" y="-60" width="420" height="350" fill="#ffffff"/><polygon id="eatHole" points="" fill="#000000"/>
      </mask>
      <clipPath id="sliceClip"><polygon id="sliceShape" points=""/></clipPath>
      <clipPath id="crustClip"><ellipse cx="150" cy="116" rx="124" ry="85"/></clipPath>
    </defs>
    <g id="boardG">
    <ellipse cx="150" cy="124" rx="146" ry="100" fill="#a8703f"/>
    <ellipse cx="150" cy="116" rx="146" ry="100" fill="#dba36a" stroke="#3b2a22" stroke-width="3.5"/>
    <path d="M40,90 Q150,40 262,92 M30,130 Q150,170 270,132" stroke="#c98b55" stroke-width="2.5" fill="none" opacity=".6"/>
    </g>
    <g id="dishG">
      <ellipse cx="150" cy="126" rx="148" ry="100" fill="#3d8fd1"/>
      <ellipse cx="150" cy="118" rx="148" ry="100" fill="#ffffff" stroke="#3b2a22" stroke-width="3.5"/>
      <ellipse cx="150" cy="118" rx="140" ry="94" fill="none" stroke="#5aa9e6" stroke-width="5"/>
    </g>
    <g id="doughToss">
      <g id="ball">
        <ellipse cx="150" cy="116" rx="64" ry="50" fill="#f3dfb0" stroke="#3b2a22" stroke-width="3"/>
        <g id="lumps">
          <ellipse cx="128" cy="124" rx="16" ry="9" fill="#e6c98e"/><ellipse cx="170" cy="104" rx="14" ry="8" fill="#e6c98e"/>
          <ellipse cx="160" cy="134" rx="12" ry="7" fill="#e6c98e"/><ellipse cx="136" cy="100" rx="10" ry="6" fill="#e6c98e"/>
        </g>
        <ellipse cx="132" cy="98" rx="22" ry="11" fill="#fff6e0" opacity=".85"/>
      </g>
      <g id="discScale">
        <g id="pizzaBody">
          <ellipse id="crust" cx="150" cy="116" rx="134" ry="93" fill="#f0d29a" stroke="#3b2a22" stroke-width="3"/>
          <ellipse id="doughTop" cx="150" cy="116" rx="118" ry="81" fill="#f6e2b6"/>
          <g id="sauceG">
            <ellipse cx="150" cy="116" rx="112" ry="76" fill="#cf3b2b"/>
            <ellipse cx="146" cy="112" rx="96" ry="62" fill="#dc4a38" opacity=".7"/>
          </g>
          <g id="custardG"><ellipse cx="150" cy="116" rx="114" ry="78" fill="#ffe38a"/><g id="custardSpots"></g></g>
          <g id="fillBits"></g>
          <g id="meltG" opacity="0">
            <ellipse cx="150" cy="116" rx="108" ry="73" fill="#f7d774"/>
            <circle cx="110" cy="96" r="7" fill="#e7a93a"/><circle cx="182" cy="132" r="9" fill="#e7a93a"/><circle cx="160" cy="88" r="5" fill="#e7a93a"/><circle cx="120" cy="144" r="6" fill="#e7a93a"/>
          </g>
          <g id="cheeseG"></g>
          <g id="topsG"></g>
          <g id="cutsG" clip-path="url(#crustClip)"></g>
        </g>
      </g>
    </g>
    <g id="sliceG"></g>
    <g id="pizzaSpoon">
      <g id="pizzaSpoonInner">
        <rect x="146" y="40" width="11" height="78" rx="5.5" fill="#c98b55" stroke="#3b2a22" stroke-width="3" transform="rotate(20 150 116)"/>
        <ellipse cx="150" cy="118" rx="16" ry="10" fill="#b47744" stroke="#3b2a22" stroke-width="3"/>
      </g>
    </g>
  </svg>
</div>
`);

const bowlWrap = $('#bowlWrap'), ovenWrap = $('#ovenWrap');
const batter = $('#batter'), blobs = $('#blobs'), bowlChips = $('#bowlChips'), spoon = $('#spoonInner'), spoonRing = $('#spoonRing');
const oven = $('#oven'), ovenPan = $('#ovenPan'), tdots = [...document.querySelectorAll('.tdot')];
const skilletWrap = $('#skilletWrap'), skPan = $('#skPan');
const chopWrap = $('#chopWrap'), vegWhole = $('#vegWhole'), vegPile = $('#vegPile'), knifeInner = $('#knifeInner');
const pizzaWrap = $('#pizzaWrap'), pizzaSvg = $('#pizza'), doughToss = $('#doughToss'), ball = $('#ball'), lumps = $('#lumps');
const discScale = $('#discScale'), pizzaBody = $('#pizzaBody'), crust = $('#crust'), sauceG = $('#sauceG'), meltG = $('#meltG');
const cheeseG = $('#cheeseG'), topsG = $('#topsG'), cutsG = $('#cutsG'), sliceG = $('#sliceG'), pizzaSpoon = $('#pizzaSpoonInner');
const eatHole = $('#eatHole'), sliceShape = $('#sliceShape');
const doughTopEl = $('#doughTop'), custardG = $('#custardG'), custardSpots = $('#custardSpots'), fillBits = $('#fillBits');

let batterFrom = '#f5cf63', batterTo = '#6a3519', stirDist = 0, saidKeep = false;
let bits = [], sliceTaps = 0, sliceInner = null;

/* ---------- ingredients most recipes use ---------- */
Object.assign(ITEMS, {
  egg: `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="56" rx="28" ry="36" fill="#fff4e2" stroke="#3b2a22" stroke-width="3"/><ellipse cx="40" cy="42" rx="7" ry="11" fill="#ffffff"/></svg>`,
  sugar: `<svg viewBox="0 0 100 100"><path d="M24,26 L76,26 L82,94 L18,94 Z" fill="#ff9fb8" stroke="#3b2a22" stroke-width="3" stroke-linejoin="round"/><path d="M24,26 L30,12 L70,12 L76,26" fill="#ffc4d3" stroke="#3b2a22" stroke-width="3" stroke-linejoin="round"/><rect x="28" y="48" width="44" height="26" rx="6" fill="#ffffff" stroke="#3b2a22" stroke-width="2.5"/><text x="50" y="66" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="12" fill="#e2463f">SUGAR</text></svg>`,
  butter: `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="76" rx="44" ry="13" fill="#bfe3f7" stroke="#3b2a22" stroke-width="3"/><polygon points="22,52 66,52 66,74 22,74" fill="#ffd84d" stroke="#3b2a22" stroke-width="3" stroke-linejoin="round"/><polygon points="22,52 36,40 80,40 66,52" fill="#ffe98a" stroke="#3b2a22" stroke-width="3" stroke-linejoin="round"/><polygon points="66,52 80,40 80,62 66,74" fill="#f2c53a" stroke="#3b2a22" stroke-width="3" stroke-linejoin="round"/><path d="M30,74 Q32,82 36,80 Q38,76 38,74" fill="#ffd84d" stroke="#3b2a22" stroke-width="2"/></svg>`,
  flour: `<svg viewBox="0 0 100 100"><path d="M22,30 Q18,94 28,94 L72,94 Q82,94 78,30 Z" fill="#f7f3ea" stroke="#3b2a22" stroke-width="3" stroke-linejoin="round"/><path d="M22,30 Q30,14 38,24 Q46,10 54,24 Q62,10 70,22 Q80,16 78,30 Z" fill="#efe6d4" stroke="#3b2a22" stroke-width="3" stroke-linejoin="round"/><text x="50" y="62" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="13" fill="#c07a3e">FLOUR</text><path d="M50,84 L50,70 M50,74 L44,70 M50,78 L44,74 M50,74 L56,70 M50,78 L56,74" stroke="#d6a25a" stroke-width="2.5" stroke-linecap="round"/></svg>`,
  cheese: `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="56" rx="38" ry="9" fill="#2f74ad" stroke="#3b2a22" stroke-width="3"/><path d="M15,57 Q50,28 85,57 Z" fill="#ffd54a"/>${
    [[26,54,20],[34,46,-30],[46,40,10],[58,44,40],[70,50,-15],[40,52,60],[54,50,-50],[64,40,25],[30,56,-10],[74,55,30],[48,46,80],[60,54,5]].map(([x,y,r]) => `<rect x="${x - 7}" y="${y - 2}" width="14" height="4" rx="2" fill="#ffe27a" stroke="#d9a520" stroke-width="1" transform="rotate(${r} ${x} ${y})"/>`).join('')
  }<path d="M12,56 Q16,92 50,92 Q84,92 88,56 Q50,74 12,56 Z" fill="#5aa9e6" stroke="#3b2a22" stroke-width="3" stroke-linejoin="round"/></svg>`
});

/* ---------- mixing bowl ---------- */
function addToBowl(item) {
  batter.setAttribute('opacity', '1');
  const f = BOWL_ADD[item];
  if (f) f(R(66, 134), R(40, 52));
}
BOWL_ADD.egg = (x, y) => {
  el('ellipse', { cx: x, cy: y, rx: 17, ry: 8, fill: '#fffaf0' }, blobs);
  el('circle', { cx: x, cy: y, r: 6, fill: '#ffad1f' }, blobs);
};
BOWL_ADD.sugar = (x, y) => {
  for (let i = 0; i < 26; i++) el('rect', { x: R(36, 162), y: R(34, 58), width: 3.5, height: 3.5, fill: '#ffffff' }, blobs);
};
BOWL_ADD.butter = (x, y) => {
  el('ellipse', { cx: x, cy: y, rx: 22, ry: 7, fill: '#ffe680', stroke: '#eec23e', 'stroke-width': 2 }, blobs);
};
BOWL_ADD.flour = (x, y) => {
  el('ellipse', { cx: R(84, 116), cy: R(40, 48), rx: 28, ry: 8, fill: '#ffffff' }, blobs);
  for (let i = 0; i < 10; i++) el('circle', { cx: R(50, 150), cy: R(36, 56), r: 1.8, fill: '#ffffff' }, blobs);
};
DESTS.bowl = { wrap: bowlWrap, scene: 'bowl', add: addToBowl, yFrac: .3 };
function stirTick() {
  const s = STEPS[stepIdx];
  if (busy || !s || s.kind !== 'stir') return;
  count++; lastAct = Date.now();
  sfx.swish();
  spoon.animate([
    { transform: 'translate(0px,0px)' },
    { transform: 'translate(38px,3px)' },
    { transform: 'translate(0px,9px)' },
    { transform: 'translate(-38px,3px)' },
    { transform: 'translate(0px,0px)' }
  ], { duration: 520, easing: 'linear' });
  const t = Math.min(1, count / s.times);
  const col = lerpColor(batterFrom, batterTo, t);
  batter.setAttribute('fill', col);
  spoonRing.setAttribute('fill', col);
  blobs.style.opacity = String(1 - t);
  if (count >= s.times) { later(finishStep, 450); busy = true; }
  else if (count === 5 && !saidKeep && s.keep) { saidKeep = true; say(s.keep); }
}
KINDS.stir = {
  enter(s) {
    stage.dataset.scene = 'bowl';
    bowlWrap.dataset.tool = s.tool || 'spoon';
    bowlWrap.classList.add('stirring');
    setTargets(bowlWrap);
  },
  tap: { bowl: stirTick },
  move: { bowl(e) { stirDist += Math.hypot(e.movementX || 0, e.movementY || 0); if (stirDist > 140) { stirDist = 0; stirTick(); } } }
};

/* ---------- oven ----------
   A recipe that bakes gives a `bake` object: { scene, wrap, art, color, enter?, done }.
   Steps may set countTo (default 5), wait and ding lines. */
function bake() {
  busy = true; setTargets();
  sfx.plop();
  tdots.forEach(d => d.classList.remove('on'));
  const bk = recipe.bake;
  ovenPan.setAttribute('fill', bk.color);
  fly(bk.art, ovenWrap, () => {
    bk.wrap.style.visibility = 'hidden';
    ovenPan.setAttribute('opacity', '1');
    oven.classList.add('baking');
    say(STEPS[stepIdx].wait || recipe.wait, () => later(() => countUp(0), 300));
  }, { scale: .3, yFrac: .62 });
  later(() => { bk.wrap.style.visibility = 'hidden'; }, 50);
}
function countUp(i) {
  const n = STEPS[stepIdx].countTo || 5;
  tdots[Math.min(i, tdots.length - 1)].classList.add('on'); sfx.tick();
  say(COUNT[i], () => later(() => i < n - 1 ? countUp(i + 1) : ovenDone(), 120));
}
function ovenDone() {
  sfx.ding();
  oven.classList.remove('baking');
  ovenPan.setAttribute('opacity', '0');
  const bk = recipe.bake;
  bk.done();
  bk.wrap.style.visibility = '';
  bk.wrap.animate([{ transform: 'scale(.4) translateX(60%)', opacity: 0 }, { transform: 'scale(1.06)', offset: .7 }, { transform: 'none', opacity: 1 }], { duration: 650, easing: 'ease-out' });
  pdots[stepIdx].classList.add('done');
  confetti(30);
  later(() => nextStep(STEPS[stepIdx].ding || recipe.ding), 500);
}
KINDS.bake = {
  enter() {
    stage.dataset.scene = recipe.bake.scene;
    if (recipe.bake.enter) recipe.bake.enter();
    setTargets(ovenWrap);
  },
  tap: { oven() { if (!busy) bake(); } }
};

/* ---------- cutting board ----------
   VEG holds the whole vegetable pictures, BITS draws one chopped piece. */
const VEG = {};
const BITS = {};
Object.assign(VEG, {
  onion: `<ellipse cx="120" cy="130" rx="46" ry="40" fill="#b0559a" stroke="#3b2a22" stroke-width="3"/>
    <path d="M98,104 Q90,130 100,160 M142,104 Q150,130 140,160 M120,92 L120,168" stroke="#d58cc4" stroke-width="3" fill="none"/>
    <path d="M120,92 Q110,72 120,60 Q130,72 120,92 Z" fill="#7fbf5a" stroke="#3b2a22" stroke-width="2.5"/>`
});
function drawBit(parent, kind, x, y, cooked) {
  const g = el('g', { transform: `translate(${x} ${y}) rotate(${R(0, 360)})` }, parent);
  BITS[kind](g, cooked);
}
BITS.onion = (g, cooked) => el('path', { d: 'M-6,2 Q0,-5 6,2', fill: 'none', stroke: cooked ? '#e8c48a' : '#d9a3cf', 'stroke-width': 3.4, 'stroke-linecap': 'round' }, g);
function chopTap() {
  const s = STEPS[stepIdx];
  if (busy || !s || s.kind !== 'chop') return;
  busy = true; lastAct = Date.now();
  knifeInner.animate([{ transform: 'translateY(0px)' }, { transform: 'translateY(48px)' }, { transform: 'translateY(0px)' }], { duration: reduce ? 120 : 320, easing: 'ease-in' });
  later(() => {
    tone(180, .08, 'square', .12, 90); noise(.05, .3, 2000, 'highpass');
    count++;
    const left = 1 - count / s.times;
    if (left <= 0) vegWhole.style.display = 'none';
    else vegWhole.setAttribute('transform', `translate(120 128) scale(${.4 + .6 * left}) translate(-120 -128)`);
    for (let i = 0; i < 6; i++) { const a = Math.random() * Math.PI * 2, r = Math.sqrt(Math.random()); drawBit(vegPile, s.veg, 238 + Math.cos(a) * 42 * r, 130 + Math.sin(a) * 36 * r, false); }
    if (count >= s.times) { bits.push(s.veg); if (s.toBowl) addToBowl(s.veg); finishStep(); }
    else { busy = false; say(s.again[(count - 1) % s.again.length]); }
  }, reduce ? 60 : 160);
}
KINDS.chop = {
  enter(s) {
    stage.dataset.scene = 'chop';
    vegWhole.innerHTML = VEG[s.veg]; vegWhole.removeAttribute('transform'); vegWhole.style.display = '';
    vegPile.innerHTML = '';
    setTargets(chopWrap);
  },
  tap: { chop: chopTap }
};

/* ---------- pie board / pie dish (pizza and quiche) ---------- */
const PCX = 150, PCY = 116;
const scaleAbout = s => `translate(${PCX} ${PCY}) scale(${s}) translate(${-PCX} ${-PCY})`;
function pizzaAdd(item) {
  if (item === 'sauce') {
    sauceG.style.display = ''; sauceG.setAttribute('transform', scaleAbout(.3));
  } else if (item === 'cheese') {
    for (let i = 0; i < 26; i++) {
      const a = Math.random() * Math.PI * 2, r = Math.sqrt(Math.random()) * .95;
      const x = PCX + Math.cos(a) * 100 * r, y = PCY + Math.sin(a) * 66 * r;
      el('rect', { x: x - 6, y: y - 1.6, width: 12, height: 3.2, rx: 1.6, fill: '#ffd54a', stroke: '#d9a520', 'stroke-width': .8, transform: `rotate(${R(0, 180)} ${x} ${y})` }, cheeseG);
    }
  }
}
DESTS.pizza = { wrap: pizzaWrap, scene: 'pizza', add: pizzaAdd, yFrac: .45 };
const CUT_ANGLES = [0, 60, 120];
function sliceCut() {
  const s = STEPS[stepIdx];
  busy = true;
  const a = CUT_ANGLES[count] * Math.PI / 180, dx = Math.cos(a) * 138, dy = Math.sin(a) * 96, len = Math.hypot(dx, dy) * 2;
  const ln = el('line', { x1: PCX - dx, y1: PCY - dy, x2: PCX + dx, y2: PCY + dy, stroke: '#6b2d14', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, cutsG);
  ln.style.strokeDasharray = len; ln.style.strokeDashoffset = len;
  ln.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: reduce ? 100 : 450, fill: 'forwards' });
  noise(.35, .25, 4000, 'highpass');
  later(() => {
    count++;
    if (count >= s.times) finishStep();
    else { busy = false; lastAct = Date.now(); say(s.again[0]); }
  }, reduce ? 150 : 500);
}
function wedgePoints(k) {
  const pts = [[PCX, PCY]];
  for (const deg of [k * 60, k * 60 + 30, k * 60 + 60]) {
    const a = deg * Math.PI / 180;
    pts.push([PCX + Math.cos(a) * 134 * 1.7, PCY + Math.sin(a) * 93 * 1.7]);
  }
  return pts.map(p => p.join(',')).join(' ');
}
function eatSlice(e) {
  sliceTaps++;
  sfx.nom(); crumbs(e.clientX, e.clientY, '#e9b56a');
  if (!sliceInner) {
    const p = svgPoint(pizzaSvg, e);
    let deg = Math.atan2((p.y - PCY) / 93, (p.x - PCX) / 134) * 180 / Math.PI;
    if (deg < 0) deg += 360;
    const k = Math.floor(deg / 60) % 6, pts = wedgePoints(k);
    eatHole.setAttribute('points', pts); sliceShape.setAttribute('points', pts);
    pizzaBody.setAttribute('mask', 'url(#eatMask)');
    const clone = pizzaBody.cloneNode(true);
    clone.removeAttribute('mask'); clone.removeAttribute('id');
    clone.querySelectorAll('[id]').forEach(n => n.removeAttribute('id'));
    sliceInner = el('g', { 'clip-path': 'url(#sliceClip)' }, sliceG);
    sliceInner.appendChild(clone);
    const mid = (k * 60 + 30) * Math.PI / 180;
    sliceG.animate([{ transform: 'translate(0px,0px)' }, { transform: `translate(${Math.cos(mid) * 34}px,${Math.sin(mid) * 24 - 26}px)` }], { duration: 500, easing: 'ease-out', fill: 'forwards' });
    say(pick(recipe.bites));
  } else if (sliceTaps === 2) {
    sliceInner.style.transformBox = 'fill-box'; sliceInner.style.transformOrigin = 'center';
    sliceInner.animate([{ transform: 'scale(1)' }, { transform: 'scale(.6)' }], { duration: 250, fill: 'forwards' });
    if (Math.random() < .7) say(pick(recipe.bites));
  } else {
    busy = true;
    sliceInner.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: 'forwards' });
    later(finale, 600);
  }
}
KINDS.slice = {
  enter() { stage.dataset.scene = 'pizzaonly'; setTargets(pizzaWrap); },
  tap: { pie() { if (!busy) sliceCut(); } }
};
// Eating one slice; pizza and quiche use this as their "eat" step.
const PIE_EAT = {
  enter() { eaten = 0; stage.dataset.scene = 'pizzaonly'; sliceTaps = 0; sliceInner = null; setTargets(pizzaWrap); },
  tap: { pie(e) { if (!busy) eatSlice(e); } }
};

/* ---------- per step / per recipe / reset ---------- */
BEFORE_STEP.push(() => {
  bowlWrap.classList.remove('stirring');
  pizzaWrap.classList.remove('spreading');
  stirDist = 0; saidKeep = false;
});
PICK_HOOKS.push(r => {
  batterFrom = r.from || batterFrom; batterTo = r.to || batterTo;
  batter.setAttribute('fill', batterFrom); spoonRing.setAttribute('fill', batterFrom);
});
RESETS.push(() => {
  batterFrom = '#f5cf63'; batterTo = '#6a3519';
  blobs.innerHTML = ''; blobs.style.opacity = '1'; bowlChips.innerHTML = '';
  batter.setAttribute('opacity', '0'); batter.setAttribute('fill', batterFrom); spoonRing.setAttribute('fill', batterFrom);
  bowlWrap.getAnimations().forEach(a => a.cancel());
  bowlWrap.classList.remove('stirring'); bowlWrap.dataset.tool = 'spoon';
  ovenPan.setAttribute('opacity', '0');
  oven.classList.remove('baking'); tdots.forEach(d => d.classList.remove('on'));
  skPan.innerHTML = ''; skilletWrap.getAnimations().forEach(a => a.cancel());
  bits = []; vegWhole.innerHTML = ''; vegPile.innerHTML = '';
  ball.style.display = ''; lumps.style.opacity = '1'; discScale.style.display = 'none';
  sauceG.style.display = 'none'; meltG.setAttribute('opacity', '0'); crust.setAttribute('fill', '#f0d29a');
  cheeseG.innerHTML = ''; topsG.innerHTML = ''; cutsG.innerHTML = ''; sliceG.innerHTML = '';
  sliceG.getAnimations().forEach(a => a.cancel()); doughToss.getAnimations().forEach(a => a.cancel());
  pizzaBody.removeAttribute('mask'); eatHole.setAttribute('points', ''); sliceShape.setAttribute('points', '');
  pizzaWrap.style.visibility = ''; pizzaWrap.classList.remove('spreading');
  sliceInner = null; sliceTaps = 0;
});
