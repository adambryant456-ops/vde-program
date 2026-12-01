// ================= animated simulations =================
const G = 32.174, RHO = 0.00238;
function ctrlHTML(inputs) {
  return inputs.map(([id, label, val, step, unit, extra]) => {
    if (extra && extra.options) return `<label>${label}<select data-k="${id}">${extra.options.map(o => `<option ${o == val ? 'selected' : ''}>${o}</option>`).join('')}</select></label>`;
    if (extra && extra.range) return `<label><span>${label}: <b data-show="${id}">${val}</b> ${unit || ''}</span><input type="range" data-k="${id}" value="${val}" min="${extra.range[0]}" max="${extra.range[1]}" step="${step}"></label>`;
    return `<label>${label}<span class="in"><input type="number" data-k="${id}" value="${val}" step="${step}"><i>${unit || ''}</i></span></label>`;
  }).join('');
}
function simShell(el, title, inputs, note, btns = ['▶ Run', '↺ Restart']) {
  const p = 's' + (WID++) + '_';
  el.innerHTML = `<div class="wtitle simt">${title}</div><div class="wbody"><div class="controls">${ctrlHTML(inputs)}<div class="simbtns">${btns[0] ? `<button class="play">${btns[0]}</button>` : ''}${btns[1] ? `<button class="restart">${btns[1]}</button>` : ''}</div><button class="reset">Reset values</button></div><div class="wout"><div class="status"></div><div class="pic"></div><div class="results"></div></div></div>${note ? `<div class="wnote">${note}</div>` : ''}`;
  const get = () => { const v = {}; el.querySelectorAll('[data-k]').forEach(i => { v[i.dataset.k] = i.tagName === 'SELECT' ? i.value : parseFloat(i.value); const s = el.querySelector(`[data-show="${i.dataset.k}"]`); if (s) s.textContent = i.value; }); return v; };
  const S = {p, get, el,
    status: (h, cls) => { const s = el.querySelector('.status'); s.innerHTML = h; s.className = 'status ' + (cls || ''); },
    pic: h => { el.querySelector('.pic').innerHTML = h; },
    results: h => { el.querySelector('.results').innerHTML = h; },
    on: (sel, fn) => { const b = el.querySelector(sel); if (b) b.addEventListener('click', fn); },
    change: fn => { el.querySelectorAll('[data-k]').forEach(i => i.addEventListener('input', fn)); el.querySelector('.reset').addEventListener('click', () => { inputs.forEach(([id, , val]) => { el.querySelector(`[data-k="${id}"]`).value = val; }); fn(); }); }};
  return S;
}
function animate(el, step) { let last = null; const fr = t => { if (!el.isConnected) return; const dt = last == null ? 0 : Math.min((t - last) / 1000, 0.05); last = t; step(dt); requestAnimationFrame(fr); }; requestAnimationFrame(fr); }
const mph2fts = v => v * 5280 / 3600, fts2mph = v => v * 3600 / 5280;

// ---------- 1. Cornering load transfer ----------
W.sim_corner = el => {
  const S = simShell(el, 'Simulation: cornering load transfer', [
    ['W', 'Car weight', 3000, 50, 'lb'], ['fp', 'Front weight', 55, 0.5, '%'], ['h', 'CG height', 18, 0.5, 'in'], ['t', 'Track width', 60, 0.5, 'in'],
    ['R', 'Corner radius', 150, 5, 'ft'], ['mu0', 'Tire μ at zero load', 1.4, 0.01, ''], ['k', 'μ drop per 1000 lb', 0.333, 0.01, ''],
    ['lt', 'Front share of load transfer', 55, 1, '%', {range: [20, 80]}], ['v', 'Speed', 40, 0.5, 'mph', {range: [5, 120]}]],
    'Left-hand corner, steady state. ▶ Run raises the speed until a pair of tires runs out of grip. The front-share slider stands in for roll stiffness, which you will learn to tune in VDE 213: moving it changes which axle gives up first.', ['▶ Find the limit', '↺ Restart']);
  let st = {theta: 0, ramp: false, slide: 0, yaw: 0, done: false};
  const grip = (z, v) => Math.max(0, z * (v.mu0 - v.k * z / 1000));
  const state = (v, ay) => {
    const Wf = v.W * v.fp / 100, Wr = v.W - Wf, dW = v.W * ay * v.h / v.t, dWf = dW * v.lt / 100, dWr = dW - dWf;
    const z = {FL: Math.max(0, Wf / 2 - dWf), FR: Wf / 2 + dWf, RL: Math.max(0, Wr / 2 - dWr), RR: Wr / 2 + dWr};
    const capF = grip(z.FL, v) + grip(z.FR, v), capR = grip(z.RL, v) + grip(z.RR, v);
    return {Wf, Wr, dW, dWf, dWr, z, capF, capR, uf: Wf * ay / capF, ur: Wr * ay / capR};
  };
  let limKey = '', limVal = null;
  const limit = v => { const key = JSON.stringify({...v, v: 0}); if (key === limKey) return limVal; limKey = key; limVal = limitCalc(v); return limVal; };
  const limitCalc = v => { let af = null, ar = null; for (let a = 0.001; a < 3.5; a += 0.001) { const s = state(v, a); if (af == null && s.uf >= 1) af = a; if (ar == null && s.ur >= 1) ar = a; if (af != null && ar != null) break; } return {af: af ?? 3.5, ar: ar ?? 3.5}; };
  const draw = () => {
    const v = S.get(), ay = mph2fts(v.v) ** 2 / (v.R * G), s = state(v, ay), lim = limit(v), sat = s.uf >= 1 || s.ur >= 1;
    const vLim = a => fts2mph(Math.sqrt(a * G * v.R));
    // track panel
    const cx = 170, cy = 175, Rt = 120 + st.slide;
    const carX = cx + Rt * Math.cos(st.theta), carY = cy + Rt * Math.sin(st.theta), head = deg(st.theta) + st.yaw;
    const track = `${CIRC(cx, cy, 120, {c: C.grid, sw: 22})}${CIRC(cx, cy, 120, {c: C.bgline || C.grid, sw: 1})}${T(cx, cy - 6, 'left-hand', {a: 'middle', fs: 12, c: C.quiet})}${T(cx, cy + 10, 'corner', {a: 'middle', fs: 12, c: C.quiet})}<g transform="translate(${carX} ${carY}) rotate(${head})">${R(-10, -18, 20, 36, {rx: 6, fill: sat ? C.acc2 : C.acc, fo: 0.9, c: 'none'})}${R(-8, -14, 16, 8, {rx: 2, fill: 'var(--bg)', c: 'none'})}</g>`;
    // tire panel
    const ox = 380, tires = [['FL', 440, 70, s.uf], ['FR', 640, 70, s.uf], ['RL', 440, 250, s.ur], ['RR', 640, 250, s.ur]];
    const maxCap = Math.max(...Object.values(s.z).map(z => grip(z, v)), 1);
    const tdraw = tires.map(([n, x, y, u]) => { const cap = grip(s.z[n], v), rr = 14 + 36 * cap / maxCap, used = rr * Math.min(u, 1), bad = u >= 1;
      return `${CIRC(x, y, rr, {c: bad ? C.acc2 : C.edge, sw: 1.5})}<circle cx="${x}" cy="${y}" r="${used}" fill="${bad ? C.acc2 : C.acc}" fill-opacity="0.35"/>${T(x, y + 4, n, {a: 'middle', w: 600, fs: 12})}${T(x, y + rr + 16, f(s.z[n], 0) + ' lb', {a: 'middle', fs: 12})}`; }).join('');
    const tp = `${R(470, 60, 140, 200, {rx: 22, c: C.grid})}${T(540, 40, 'front ↑   outside →', {a: 'middle', fs: 11.5, c: C.quiet})}${tdraw}${T(ox, 330, 'Ring = grip available · fill = grip being used', {fs: 11.5, c: C.quiet})}`;
    S.pic(svg(720, 340, S.p, track + tp));
    const verdict = lim.af < lim.ar ? 'front gives up first: <b>understeer</b> (pushes wide)' : lim.ar < lim.af ? 'rear gives up first: <b>oversteer</b> (spins)' : 'both axles give up together: <b>neutral</b>';
    S.status(s.uf >= 1 ? 'Front tires saturated: the car pushes wide (understeer)' : s.ur >= 1 ? 'Rear tires saturated: the rear steps out (oversteer)' : `Grip in hand: front using ${f(s.uf * 100, 0)}%, rear using ${f(s.ur * 100, 0)}%`, sat ? 'bad' : 'good');
    S.results(res([['Lateral acceleration', f(ay, 2) + ' g', 1], ['Load moved to outside tires', f(s.dW, 0) + ' lb (front ' + f(s.dWf, 0) + ', rear ' + f(s.dWr, 0) + ')'], ['Front axle: needed / available', f(s.Wf * ay, 0) + ' / ' + f(s.capF, 0) + ' lb'], ['Rear axle: needed / available', f(s.Wr * ay, 0) + ' / ' + f(s.capR, 0) + ' lb'], ['Front axle limit', f(lim.af, 2) + ' g at ' + f(vLim(lim.af), 1) + ' mph'], ['Rear axle limit', f(lim.ar, 2) + ' g at ' + f(vLim(lim.ar), 1) + ' mph'], ['Balance at the limit', verdict, 1]]));
    return {ay, s, sat};
  };
  const setSpeed = mph => { const i = el.querySelector('[data-k="v"]'); i.value = Math.min(120, mph).toFixed(1); };
  S.on('.play', () => { st.ramp = true; st.done = false; st.vr = S.get().v; });
  S.on('.restart', () => { st = {theta: 0, ramp: false, slide: 0, yaw: 0, done: false}; setSpeed(40); draw(); });
  S.change(() => { st.slide = 0; st.yaw = 0; draw(); });
  let cur = draw();
  animate(el, dt => {
    const v = S.get();
    if (st.ramp) { if (!cur.sat && st.vr < 120) { st.vr += 6 * dt; setSpeed(st.vr); } else st.ramp = false; }
    st.theta -= (mph2fts(v.v) / v.R) * dt * 0.6;
    if (cur.sat) { if (cur.s.uf >= 1) st.slide = Math.min(st.slide + 40 * dt, 60); else st.yaw = Math.max(st.yaw - 120 * dt, -150); } else { st.slide = Math.max(0, st.slide - 30 * dt); st.yaw = Math.min(0, st.yaw + 120 * dt); }
    cur = draw();
  });
};

// ---------- 2. Acceleration and braking run ----------
W.sim_straight = el => {
  const S = simShell(el, 'Simulation: acceleration and braking run', [
    ['W', 'Car weight', 3000, 50, 'lb'], ['fp', 'Front weight', 55, 0.5, '%'], ['h', 'CG height', 18, 0.5, 'in'], ['L', 'Wheelbase', 100, 0.5, 'in'],
    ['mu', 'Tire μ', 1.2, 0.01, ''], ['hp', 'Power at the wheels', 300, 5, 'hp'], ['drive', 'Driven wheels', 'Rear', 1, '', {options: ['Rear', 'Front', 'All four']}],
    ['bias', 'Brake bias to front', 78, 1, '%', {range: [40, 90]}], ['cda', 'Drag area C_D·A', 8, 0.1, 'ft²'], ['vt', 'Brake at', 100, 5, 'mph']],
    'Full throttle from a stop to the braking speed, then maximum braking until the first axle reaches its grip limit. Weight shifts rearward under acceleration (helping rear-drive traction) and forward under braking.');
  let st;
  const reset = () => { st = {t: 0, x: 0, v: 0, ph: 'ready', tr: [], t60: null, xb: null, tb: null, tl: 0, msg: '', a: 0}; };
  reset();
  const step = (v, dt) => {
    const Wf = v.W * v.fp / 100, Wr = v.W - Wf, hl = v.h / v.L, drag = 0.5 * RHO * st.v ** 2 * v.cda;
    if (st.ph === 'accel') {
      let a = 0, cap = 0, Fp = 0;
      for (let i = 0; i < 4; i++) { const Nf = Wf - v.W * a * hl, Nr = Wr + v.W * a * hl; cap = v.mu * (v.drive === 'Rear' ? Nr : v.drive === 'Front' ? Nf : Nf + Nr); Fp = v.hp * 550 / Math.max(st.v, 4); a = (Math.min(Fp, cap) - drag) / v.W; }
      if (Fp > cap) st.tl += dt;
      st.msg = Fp > cap ? `Traction-limited: the ${v.drive === 'All four' ? '' : v.drive.toLowerCase() + ' '}tires are at the edge of wheelspin` : 'Power-limited: the engine sets the acceleration';
      st.a = a; st.v += a * G * dt; st.x += st.v * dt; st.t += dt;
      if (st.t60 == null && st.v >= mph2fts(60)) st.t60 = st.t;
      if (st.v >= mph2fts(v.vt) || st.t > 60) { st.ph = 'brake'; st.xb = st.x; st.tb = st.t; st.vb = st.v; }
    } else if (st.ph === 'brake') {
      const b = v.bias / 100, af = b > v.mu * hl ? v.mu * Wf / (v.W * (b - v.mu * hl)) : Infinity, ar = v.mu * Wr / (v.W * (1 - b + v.mu * hl)), dec = Math.min(af, ar);
      st.lock = af <= ar ? 'front' : 'rear';
      st.msg = st.lock === 'front' ? 'Front axle at its limit first: stable, but the car cannot steer if the fronts lock' : 'Rear axle at its limit first: unstable, the rear wants to come around';
      st.a = -(dec + drag / v.W); st.dec = dec; st.v = Math.max(0, st.v + st.a * G * dt); st.x += st.v * dt; st.t += dt;
      if (st.v <= 0) { st.ph = 'done'; }
    }
    st.tr.push([st.t, fts2mph(st.v)]);
  };
  const draw = () => {
    const v = S.get(), Wf = v.W * v.fp / 100, Wr = v.W - Wf, hl = v.h / v.L, Nf = Wf - v.W * st.a * hl, Nr = Wr + v.W * st.a * hl;
    const pitch = Math.max(-4, Math.min(4, -st.a * 3));
    // road strip, side view, car fixed while road moves
    let road = `${R(10, 40, 700, 120, {rx: 10, fill: C.tint, c: 'none'})}${L(10, 140, 710, 140, {c: C.edge})}`;
    const off = (st.x * 6) % 80; for (let i = -1; i < 10; i++) road += L(10 + i * 80 - off, 150, 50 + i * 80 - off, 150, {c: C.quiet, sw: 3});
    const car = `<g transform="rotate(${pitch} 360 120)"><path d="M290 118L294 96L340 92L356 72L404 72L420 92L452 98L456 118Z" fill="${C.acc}" fill-opacity="0.85"/></g>${CIRC(318, 124, 15, {fill: C.ink, c: C.ink})}${CIRC(430, 124, 15, {fill: C.ink, c: C.ink})}`;
    const bars = `${R(300, 56 - Nr / v.W * 60, 36, Nr / v.W * 60, {rx: 3, fill: C.acc2, fo: 0.7, c: 'none'})}${T(318, 30, 'rear ' + f(Nr, 0), {a: 'middle', fs: 11.5, w: 600})}${R(412, 56 - Nf / v.W * 60, 36, Nf / v.W * 60, {rx: 3, fill: C.acc2, fo: 0.7, c: 'none'})}${T(430, 30, 'front ' + f(Nf, 0), {a: 'middle', fs: 11.5, w: 600})}`;
    // speed trace
    const tMax = Math.max(10, st.t * 1.1), vMax = v.vt + 10, X = tt => 60 + tt / tMax * 630, Y = mm => 330 - mm / vMax * 140;
    let ax = `${L(60, 330, 690, 330)}${L(60, 330, 60, 185)}${T(66, 196, 'speed (mph)', {fs: 11.5, c: C.quiet})}${T(690, 348, 'time (s)', {a: 'end', fs: 11.5, c: C.quiet})}`;
    for (let s = 0; s <= vMax; s += 20) ax += `${T(54, Y(s) + 4, s, {a: 'end', fs: 11, c: C.quiet})}${L(60, Y(s), 690, Y(s), {c: C.grid, sw: 0.6})}`;
    const path = st.tr.filter((_, i) => i % 3 === 0).map(([tt, mm], i) => `${i ? 'L' : 'M'}${X(tt).toFixed(1)} ${Y(mm).toFixed(1)}`).join('');
    S.pic(svg(720, 356, S.p, road + bars + car + ax + `<path d="${path}" fill="none" stroke="${C.acc}" stroke-width="2.5"/>${T(X(tMax) , 196, f(tMax, 0) + ' s', {a: 'end', fs: 11, c: C.quiet})}`));
    S.status(st.ph === 'ready' ? 'Press ▶ Run' : st.ph === 'done' ? 'Stopped' : st.msg, st.ph === 'brake' && st.lock === 'rear' ? 'bad' : st.ph === 'accel' && st.msg.startsWith('Traction') ? 'warn' : '');
    const ideal = v.fp + v.mu * hl * 100;
    S.results(res([['Speed', f(fts2mph(st.v), 1) + ' mph'], ['Acceleration', f(st.a, 2) + ' g', 1], ['Front / rear axle load', f(Nf, 0) + ' / ' + f(Nr, 0) + ' lb'], ['0–60 mph', st.t60 ? f(st.t60, 2) + ' s' : '—', 1], ['Time traction-limited', f(st.tl, 1) + ' s'], ['Braking decel (no lockup)', st.dec ? f(st.dec, 2) + ' g' : '—'], ['Braking distance from ' + v.vt + ' mph', st.ph === 'done' ? f(st.x - st.xb, 0) + ' ft' : '—', 1], ['Ideal front bias for this car', f(ideal, 1) + '% (you set ' + v.bias + '%)']]));
  };
  let speedUp = 1;
  S.on('.play', () => { if (st.ph === 'ready' || st.ph === 'done') { reset(); st.ph = 'accel'; } });
  S.on('.restart', () => { reset(); draw(); });
  S.change(() => { reset(); draw(); });
  draw();
  animate(el, dt => { if (st.ph === 'accel' || st.ph === 'brake') { const v = S.get(); const n = Math.ceil(dt * speedUp / 0.005); for (let i = 0; i < n && (st.ph === 'accel' || st.ph === 'brake'); i++) step(v, dt * speedUp / n); draw(); } });
};

// ---------- 3. Virtual corner-weight scales ----------
W.sim_scales = el => {
  const S = simShell(el, 'Simulation: virtual corner-weight scales', [
    ['LF', 'LF starting weight', 820, 5, 'lb'], ['RF', 'RF starting weight', 830, 5, 'lb'], ['LR', 'LR starting weight', 690, 5, 'lb'], ['RR', 'RR starting weight', 660, 5, 'lb'],
    ['kf', 'Front wheel rate', 400, 10, 'lb/in'], ['kr', 'Rear wheel rate', 300, 10, 'lb/in'], ['dpt', 'Height change per perch turn', 0.1, 0.01, 'in'], ['tg', 'Target cross', 50, 0.1, '%']],
    'Raising a perch pushes that corner down harder, so it and its diagonal partner gain weight while the other diagonal loses the same amount. Weight moved = perch change × kf·kr / (2(kf + kr)). Front % and left % never change: try it.', [null, '↺ Zero all perches']);
  const corners = ['LF', 'RF', 'LR', 'RR'], sign = {LF: 1, RR: 1, RF: -1, LR: -1};
  let turns = {LF: 0, RF: 0, LR: 0, RR: 0}, shim = {LF: 0, RF: 0, LR: 0, RR: 0}, shown = null;
  const wrap = document.createElement('div'); wrap.className = 'scalegrid';
  wrap.innerHTML = corners.map(c => `<div class="scale" data-c="${c}"><div class="sn">${c}</div><div class="sd">0</div><div class="st">perch: <b>0</b> turns</div><div class="sb"><button data-d="0.5">Raise ½ turn</button><button data-d="-0.5">Lower ½ turn</button></div><label class="sh"><input type="checkbox"> ⅛ in shim under this pad</label></div>`).join('');
  el.querySelector('.pic').before(wrap);
  const calc = () => { const v = S.get(), kw = v.kf * v.kr / (2 * (v.kf + v.kr)); let w = 0; corners.forEach(c => { w += sign[c] * (turns[c] * v.dpt + shim[c]); }); const d = kw * w; const now = {LF: v.LF + d, RR: v.RR + d, RF: v.RF - d, LR: v.LR - d}; return {v, kw, now}; };
  const draw = () => {
    const {v, kw, now} = calc(), T0 = corners.reduce((a, c) => a + now[c], 0), cr = (now.RF + now.LR) / T0 * 100, need = v.tg / 100 * T0 - (now.RF + now.LR), tn = need / (kw * v.dpt);
    if (!shown) shown = {...now};
    corners.forEach(c => { const card = wrap.querySelector(`[data-c="${c}"]`); card.querySelector('.st b').textContent = turns[c] > 0 ? '+' + turns[c] : turns[c]; card.classList.toggle('diag', c === 'RF' || c === 'LR'); });
    S.status(Math.abs(cr - v.tg) <= 0.1 ? `On target: cross weight ${f(cr, 2)}%` : `Cross weight ${f(cr, 2)}%. Target ${f(v.tg, 1)}%.`, Math.abs(cr - v.tg) <= 0.1 ? 'good' : '');
    S.results(res([['Total', f(T0, 0) + ' lb'], ['Front %', f((now.LF + now.RF) / T0 * 100, 2) + '% (never changes)'], ['Left %', f((now.LF + now.LR) / T0 * 100, 2) + '% (never changes)'], ['Cross % (RF + LR)', f(cr, 2) + '%', 1], ['Weight moved per full perch turn', f(kw * v.dpt, 1) + ' lb'], ['To hit target', Math.abs(need) < 0.5 ? 'nothing to do' : `${need > 0 ? 'raise' : 'lower'} the RF or LR perch ${f(Math.abs(tn), 2)} turns (or ${need > 0 ? 'lower' : 'raise'} the LF or RR)`, 1]]));
    S.pic(svg(720, 70, S.p, `${R(10, 10, 700, 50, {rx: 10, fill: C.tint, c: 'none'})}<rect x="10" y="10" width="${700 * Math.min(Math.max(cr - 45, 0), 10) / 10}" height="50" rx="10" fill="${C.acc}" fill-opacity="0.35"/>${L(10 + 700 * (v.tg - 45) / 10, 6, 10 + 700 * (v.tg - 45) / 10, 64, {c: C.ink, sw: 2})}${T(18, 40, '45%', {fs: 12, c: C.quiet})}${T(702, 40, '55%', {a: 'end', fs: 12, c: C.quiet})}${T(14 + 700 * (v.tg - 45) / 10, 76, '', {})}${T(360, 40, 'cross weight ' + f(cr, 2) + '%', {a: 'middle', w: 600})}`));
  };
  wrap.querySelectorAll('.sb button').forEach(b => b.addEventListener('click', () => { const c = b.closest('.scale').dataset.c; turns[c] += parseFloat(b.dataset.d); draw(); }));
  wrap.querySelectorAll('.sh input').forEach(i => i.addEventListener('change', () => { shim[i.closest('.scale').dataset.c] = i.checked ? 0.125 : 0; draw(); }));
  S.on('.restart', () => { turns = {LF: 0, RF: 0, LR: 0, RR: 0}; draw(); });
  S.change(draw); draw();
  animate(el, dt => { const {now} = calc(); corners.forEach(c => { shown[c] += (now[c] - shown[c]) * Math.min(1, dt * 6); if (Math.abs(now[c] - shown[c]) < 0.05) shown[c] = now[c]; wrap.querySelector(`[data-c="${c}"] .sd`).textContent = f(shown[c], 0); }); });
};

// ---------- 4. Bump and damper ----------
W.sim_bump = el => {
  const S = simShell(el, 'Simulation: one corner over a bump (spring and damper)', [
    ['Wc', 'Corner weight (sprung)', 700, 10, 'lb'], ['k', 'Wheel rate', 250, 5, 'lb/in'], ['z', 'Damping ratio ζ', 0.3, 0.05, '', {range: [0, 1.2]}],
    ['type', 'Road input', 'Half-sine bump', 1, '', {options: ['Half-sine bump', 'Step up (curb)', 'Pothole']}], ['H', 'Bump height', 2, 0.25, 'in'], ['v', 'Speed', 20, 1, 'mph'], ['len', 'Bump length', 2, 0.25, 'ft']],
    'A single corner treated as a mass on a spring and damper, with the tire following the road exactly. ζ = 0 has no damping, ζ = 1 is critically damped. Most cars run well under 1; you will learn why in VDE 211 and 212.');
  let res0, tNow = 0, playing = false;
  const solve = v => {
    const m = v.Wc / G, k = v.k * 12, c = 2 * v.z * Math.sqrt(k * m), wn = Math.sqrt(k / m), t0 = 0.4, Tb = (v.len) / Math.max(mph2fts(v.v), 0.5), Hf = v.H / 12, dt = 0.0005, tEnd = 4;
    const road = t => { const s = t - t0; if (v.type === 'Step up (curb)') return s < 0 ? 0 : Hf * Math.min(1, s / Math.min(Tb, 0.05)); if (s < 0 || s > Tb) return 0; return (v.type === 'Pothole' ? -1 : 1) * Hf * Math.sin(Math.PI * s / Tb); };
    let x = 0, xd = 0, yPrev = 0; const out = [];
    for (let t = 0; t <= tEnd; t += dt) { const y = road(t), yd = (y - yPrev) / dt; yPrev = y; const a = (-k * (x - y) - c * (xd - yd)) / m; xd += a * dt; x += xd * dt; if (Math.round(t / dt) % 20 === 0) out.push([t, y * 12, x * 12]); }
    const fin = v.type === 'Step up (curb)' ? v.H : 0, peak = out.reduce((p, r) => Math.abs(r[2]) > Math.abs(p) ? r[2] : p, 0);
    let settle = null; const tAfter = t0 + (v.type === 'Step up (curb)' ? 0 : Tb);
    for (let i = out.length - 1; i >= 0; i--) { if (Math.abs(out[i][2] - fin) > 0.05 * Math.max(v.H, 0.01)) { settle = out[i][0] - tAfter; break; } }
    return {out, wn, fn: wn / (2 * Math.PI), c: c / 12, peak, fin, settle, t0, Tb, tEnd};
  };
  const draw = () => {
    const v = S.get(); const r = res0, idx = Math.min(r.out.length - 1, Math.floor(tNow / (r.tEnd / (r.out.length - 1)))), [tt, yy, xx] = r.out[idx];
    // side view: wheel fixed in x; road scrolls
    const sc = 10, base = 200, wy = base - yy * sc, by = 110 - xx * sc;
    let roadP = ''; for (let px = 0; px <= 360; px += 4) { const tq = tt + (px - 180) / (mph2fts(v.v) * 12 * 1) ; const i2 = Math.max(0, Math.min(r.out.length - 1, Math.round(tq / (r.tEnd / (r.out.length - 1))))); roadP += `${px ? 'L' : 'M'}${px + 10} ${base + 22 - r.out[i2][1] * sc}`; }
    let spring = `M180 ${by + 30}`; const n = 8, top = by + 30, bot = wy - 26; for (let i = 1; i <= n; i++) spring += `L${i % 2 ? 168 : 192} ${top + (bot - top) * i / (n + 1)}`; spring += `L180 ${bot}`;
    const side = `<path d="${roadP}L370 260L10 260Z" fill="${C.tint}" stroke="${C.edge}"/>${CIRC(180, wy, 22, {fill: C.ink, c: C.ink})}${CIRC(180, wy, 8, {fill: 'var(--bg)', c: 'none'})}<path d="${spring}" fill="none" stroke="${C.edge}" stroke-width="2"/>${R(206, top, 12, (bot - top) * 0.55, {rx: 2, fill: C.acc2, fo: 0.6, c: C.acc2})}${L(212, top + (bot - top) * 0.55, 212, bot, {c: C.acc2, sw: 3})}${R(120, by, 120, 30, {rx: 6, fill: C.acc, fo: 0.85, c: 'none'})}${T(180, by + 20, 'body', {a: 'middle', fs: 12, c: '#fff', w: 600})}`;
    // plot
    const X = t => 400 + t / r.tEnd * 300, rng = Math.max(Math.abs(v.H) * 2, 0.5), Y = d => 140 - d / rng * 100;
    const pts = k => r.out.filter((_, i) => i <= idx && i % 2 === 0).map((q, i) => `${i ? 'L' : 'M'}${X(q[0]).toFixed(1)} ${Y(q[k]).toFixed(1)}`).join('');
    const plot = `${L(400, 140, 700, 140, {c: C.grid})}${L(400, 30, 400, 250)}${T(404, 26, 'motion (in)', {fs: 11.5, c: C.quiet})}${T(700, 262, 'time (s), ' + r.tEnd + ' s shown', {a: 'end', fs: 11.5, c: C.quiet})}${T(394, Y(rng / 2) + 4, f(rng / 2, 1), {a: 'end', fs: 11, c: C.quiet})}${T(394, Y(-rng / 2) + 4, f(-rng / 2, 1), {a: 'end', fs: 11, c: C.quiet})}<path d="${pts(1)}" fill="none" stroke="${C.quiet}" stroke-width="1.5" stroke-dasharray="4 3"/><path d="${pts(2)}" fill="none" stroke="${C.acc}" stroke-width="2.5"/>${T(560, 280, '— body', {fs: 12, c: C.acc, w: 600})}${T(630, 280, '- - road', {fs: 12, c: C.quiet})}`;
    S.pic(svg(720, 290, S.p, side + plot));
  };
  const recalc = () => { const v = S.get(); res0 = solve(v); tNow = 0; playing = false; draw();
    const z = v.z, ov = v.type === 'Step up (curb)' && z < 1 ? Math.exp(-Math.PI * z / Math.sqrt(1 - z * z)) * 100 : null;
    S.status(z < 0.15 ? 'Very lightly damped: the body keeps bouncing' : z < 0.6 ? 'Typical range: one or two overshoots, then settles' : z < 1 ? 'Heavily damped: little overshoot, but harsh over sharp bumps' : 'Overdamped: no bounce, slow to return', z < 0.15 ? 'bad' : '');
    S.results(res([['Natural (ride) frequency', f(res0.fn, 2) + ' Hz', 1], ['Damping coefficient', f(res0.c, 1) + ' lb per in/s'], ['Peak body motion', f(res0.peak, 2) + ' in'], ['Overshoot (step input, formula)', ov == null ? '—' : f(ov, 0) + '%'], ['Settles within 5% after the input', res0.settle == null ? 'immediately' : res0.settle > 3 ? 'not within the time shown' : f(Math.max(res0.settle, 0), 2) + ' s', 1]]));
  };
  S.on('.play', () => { tNow = 0; playing = true; });
  S.on('.restart', () => { tNow = 0; playing = false; draw(); });
  S.change(recalc); recalc();
  animate(el, dt => { if (playing) { tNow += dt * 0.5; if (tNow >= res0.tEnd) { tNow = res0.tEnd; playing = false; } draw(); } });
};

const SIMS = [['Cornering load transfer', 'sim_corner'], ['Acceleration and braking run', 'sim_straight'], ['Virtual corner-weight scales', 'sim_scales'], ['Bump and damper', 'sim_bump']];
