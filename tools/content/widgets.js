// ---------- helpers ----------
const C = {ink:'var(--ink)',quiet:'var(--quiet)',edge:'var(--edge)',grid:'var(--grid)',acc:'var(--accent)',acc2:'var(--accent2)',tint:'var(--tint)'};
let WID = 0;
const f = (x, d = 1) => (isFinite(x) ? Number(x).toLocaleString('en-US', {minimumFractionDigits: d, maximumFractionDigits: d}) : '—');
const rad = d => d * Math.PI / 180, deg = r => r * 180 / Math.PI;
function defs(p) {
  const m = (id, col) => `<marker id="${p}${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${col}"/></marker>`;
  return `<defs>${m('e', C.edge)}${m('a', C.acc)}${m('b', C.acc2)}${m('i', C.ink)}</defs>`;
}
const T = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-size="${o.fs || 13}" fill="${o.c || C.ink}" font-weight="${o.w || 400}" text-anchor="${o.a || 'start'}">${s}</text>`;
const L = (x1, y1, x2, y2, o = {}) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.c || C.edge}" stroke-width="${o.sw || 1.25}" ${o.dash ? `stroke-dasharray="${o.dash}"` : ''} ${o.me ? `marker-end="url(#${o.me})"` : ''} ${o.ms ? `marker-start="url(#${o.ms})"` : ''}/>`;
const R = (x, y, w, h, o = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx ?? 8}" fill="${o.fill || 'none'}" fill-opacity="${o.fo ?? 1}" stroke="${o.c || C.edge}" stroke-width="${o.sw || 1.25}" ${o.tr ? `transform="${o.tr}"` : ''}/>`;
const CIRC = (x, y, r, o = {}) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${o.fill || 'none'}" fill-opacity="${o.fo ?? 1}" stroke="${o.c || C.edge}" stroke-width="${o.sw || 1.25}"/>`;
const CG = (x, y) => `<circle cx="${x}" cy="${y}" r="8" fill="var(--bg)" stroke="${C.ink}" stroke-width="1.25"/><path d="M${x} ${y}L${x + 8} ${y}A8 8 0 0 1 ${x} ${y + 8}Z" fill="${C.ink}"/><path d="M${x} ${y}L${x - 8} ${y}A8 8 0 0 1 ${x} ${y - 8}Z" fill="${C.ink}"/>`;
const svg = (w, h, p, inner) => `<svg viewBox="0 0 ${w} ${h}" class="wsvg">${defs(p)}${inner}</svg>`;

function widget(el, title, inputs, compute, note) {
  const p = 'w' + (WID++) + '_';
  const ins = inputs.map(([id, label, val, step, unit, extra]) => {
    if (extra && extra.options) return `<label>${label}<select data-k="${id}">${extra.options.map(o => `<option ${o == val ? 'selected' : ''}>${o}</option>`).join('')}</select></label>`;
    if (extra && extra.range) return `<label><span>${label}: <b data-show="${id}">${val}</b> ${unit || ''}</span><input type="range" data-k="${id}" value="${val}" min="${extra.range[0]}" max="${extra.range[1]}" step="${step}"></label>`;
    return `<label>${label}<span class="in"><input type="number" data-k="${id}" value="${val}" step="${step}"><i>${unit || ''}</i></span></label>`;
  }).join('');
  el.innerHTML = `<div class="wtitle">${title}</div><div class="wbody"><div class="controls">${ins}<button class="reset">Reset values</button></div><div class="wout"><div class="results"></div><div class="pic"></div></div></div>${note ? `<div class="wnote">${note}</div>` : ''}`;
  const get = () => { const v = {}; el.querySelectorAll('[data-k]').forEach(i => { v[i.dataset.k] = i.tagName === 'SELECT' ? i.value : parseFloat(i.value); const s = el.querySelector(`[data-show="${i.dataset.k}"]`); if (s) s.textContent = i.value; }); return v; };
  const run = () => { const out = compute(get(), p); el.querySelector('.results').innerHTML = out.r || ''; el.querySelector('.pic').innerHTML = out.s || ''; };
  el.querySelectorAll('[data-k]').forEach(i => i.addEventListener('input', run));
  el.querySelector('.reset').addEventListener('click', () => { inputs.forEach(([id, , val]) => { const i = el.querySelector(`[data-k="${id}"]`); i.value = val; }); run(); });
  run();
}
const res = rows => `<table class="rt">${rows.map(([k, v, hl]) => `<tr class="${hl ? 'hl' : ''}"><td>${k}</td><td>${v}</td></tr>`).join('')}</table>`;

const W = {};

// ---------- VDE 101 ----------
W.axes = el => widget(el, 'SAE axes: x forward, y right, z down', [['turn', 'Car is', 'turning right', 1, '', {options: ['going straight', 'turning right', 'turning left']}]], (v, p) => {
  const ang = v.turn === 'turning right' ? 14 : v.turn === 'turning left' ? -14 : 0;
  const roll = v.turn === 'turning right' ? -6 : v.turn === 'turning left' ? 6 : 0;
  const yawS = ang > 0 ? 'positive (nose turns right)' : ang < 0 ? 'negative (nose turns left)' : 'zero';
  const rollS = roll < 0 ? 'negative (body leans left, right side rises)' : roll > 0 ? 'positive (body leans right, right side drops)' : 'zero';
  const cx = 180, cy = 170, sx = 540, sy = 190;
  const top = `<g transform="rotate(${ang} ${cx} ${cy})">${R(90, 130, 180, 80, {rx: 16})}${L(215, 138, 215, 202, {c: C.grid})}${R(107, 116, 36, 14, {rx: 3, fill: C.edge})}${R(217, 116, 36, 14, {rx: 3, fill: C.edge})}${R(107, 210, 36, 14, {rx: 3, fill: C.edge})}${R(217, 210, 36, 14, {rx: 3, fill: C.edge})}
   ${L(cx, cy, 330, cy, {c: C.acc, sw: 2, me: p + 'a'})}${L(cx, cy, cx, 280, {c: C.acc, sw: 2, me: p + 'a'})}${T(336, cy + 4, '+x', {w: 600})}${T(cx + 8, 282, '+y', {w: 600})}</g>
   <path d="M${cx - 29} ${cy - 17}A34 34 0 0 1 ${cx + 29} ${cy - 17}" fill="none" stroke="${C.acc}" stroke-width="2" marker-end="url(#${p}a)"/>${T(cx, 110, '+yaw', {a: 'middle', w: 600})}
   <circle cx="${cx}" cy="${cy}" r="7" fill="var(--bg)" stroke="${C.acc}" stroke-width="2"/><path d="M${cx - 5} ${cy - 5}L${cx + 5} ${cy + 5}M${cx + 5} ${cy - 5}L${cx - 5} ${cy + 5}" stroke="${C.acc}" stroke-width="2"/>${T(cx - 14, cy - 12, '+z (into page)', {fs: 11.5, c: C.quiet, a: 'end'})}`;
  const rear = `<g transform="rotate(${roll} ${sx} 250)">${R(sx - 90, 150, 180, 70, {rx: 14})}${L(sx - 60, 150, sx - 40, 120, {c: C.edge})}${L(sx + 60, 150, sx + 40, 120, {c: C.edge})}${L(sx - 40, 120, sx + 40, 120)}${CIRC(sx, sy, 7, {c: C.acc, sw: 2})}<path d="M${sx - 5} ${sy - 5}L${sx + 5} ${sy + 5}M${sx + 5} ${sy - 5}L${sx - 5} ${sy + 5}" stroke="${C.acc}" stroke-width="2"/>${L(sx, sy, sx + 120, sy, {c: C.acc, sw: 2, me: p + 'a'})}${L(sx, sy, sx, 262, {c: C.acc, sw: 2, me: p + 'a'})}${T(sx + 124, sy + 4, '+y', {w: 600})}${T(sx + 8, 262, '+z', {w: 600})}</g>${R(sx - 98, 222, 26, 50, {rx: 4, fill: C.edge})}${R(sx + 72, 222, 26, 50, {rx: 4, fill: C.edge})}${L(400, 274, 690, 274, {c: C.grid})}${T(sx, 294, '⊗ at the CG = +x, pointing forward into the page', {fs: 11.5, c: C.quiet, a: 'middle'})}`;
  return {r: res([['Yaw', yawS, 1], ['Roll', rollS, 1]]) + '<p class="small">Right-hand rule: thumb along the positive axis, fingers curl the positive way.</p>',
    s: svg(720, 306, p, `${T(24, 40, 'Top view (looking down)', {w: 600})}${T(400, 40, 'Rear view (looking forward)', {w: 600})}${top}${rear}`)};
});

W.dims = el => widget(el, 'Load transfer and rake calculator', [['W', 'Car weight W', 3000, 50, 'lb'], ['ay', 'Cornering accel', 1.0, 0.05, 'g'], ['h', 'CG height h', 18, 0.5, 'in'], ['t', 'Track width t', 60, 0.5, 'in'], ['fh', 'Front ride height', 100, 1, 'mm'], ['rh', 'Rear ride height', 130, 1, 'mm'], ['wb', 'Wheelbase', 2500, 10, 'mm']], (v, p) => {
  const dW = v.W * v.ay * v.h / v.t, side = v.W / 2, out = side + dW, inn = side - dW;
  const rake = v.rh - v.fh, ang = deg(Math.atan(rake / v.wb));
  const sc = 120 / Math.max(out, 1), bx = 120, by = 250;
  const bar = (x, val, lbl) => `${R(x - 30, by - Math.max(val, 0) * sc, 60, Math.max(val, 0) * sc, {rx: 4, fill: C.acc, fo: 0.25, c: C.acc})}${T(x, by + 18, lbl, {a: 'middle', fs: 12, c: C.quiet})}${T(x, by - Math.max(val, 0) * sc - 8, f(val, 0) + ' lb', {a: 'middle', w: 600})}`;
  const s = `${T(24, 30, 'Front view, cornering: tire loads on one side vs the other', {w: 600})}${L(40, by, 420, by, {c: C.grid})}${bar(bx, inn, 'inside tires')}${bar(bx + 220, out, 'outside tires')}${L(60, by - side * sc, 400, by - side * sc, {c: C.quiet, dash: '4 4'})}${T(404, by - side * sc + 4, 'level: ' + f(side, 0), {fs: 11.5, c: C.quiet})}`;
  return {r: res([['Load moved to outside tires ΔW', f(dW, 0) + ' lb', 1], ['Outside tires total', f(out, 0) + ' lb'], ['Inside tires total', f(inn, 0) + ' lb'], ['Rake', f(rake, 0) + ' mm'], ['Rake angle', f(ang, 2) + '°']]) + (inn < 0 ? '<p class="warn">Inside load below zero: the inside wheels would lift.</p>' : ''), s: svg(520, 280, p, s)};
}, 'ΔW = W · a<sub>y</sub> · h / t. Try lowering h by 2 in, then instead widening t by 4 in, and compare.');

W.align = el => widget(el, 'Alignment angles (drawn 3× larger than real so you can see them)', [['cam', 'Camber', -2.5, 0.1, '°', {range: [-6, 6]}], ['cas', 'Caster', 6, 0.1, '°', {range: [0, 12]}], ['toe', 'Toe per wheel (+ = in)', 0.2, 0.05, '°', {range: [-2, 2]}], ['rr', 'Tire radius', 12, 0.5, 'in']], (v, p) => {
  const k = 3, cm = v.cam * k, cs = v.cas * k, to = v.toe * k;
  const trail = v.rr * Math.tan(rad(v.cas));
  const camber = `${T(24, 30, 'Camber (front view, left front)', {w: 600})}${L(30, 250, 220, 250, {c: C.grid})}${R(105, 150, 30, 100, {rx: 6, fill: C.edge, fo: 0.3, tr: `rotate(${-cm} 120 250)`})}${L(120, 250, 120, 120, {c: C.quiet, dash: '4 4'})}${L(120, 250, 120 - 120 * Math.sin(rad(cm)), 250 - 120 * Math.cos(rad(cm)), {c: C.acc, sw: 2})}${L(160, 130, 215, 130, {me: p + 'e'})}${T(160, 120, 'car center', {fs: 11.5, c: C.quiet})}`;
  const ox = 260, caster = `${T(ox + 10, 30, 'Caster (side view, front →)', {w: 600})}${L(ox + 10, 250, ox + 220, 250, {c: C.grid})}${CIRC(ox + 110, 200, 50, {fill: C.edge, fo: 0.15})}${L(ox + 110, 250, ox + 110, 110, {c: C.quiet, dash: '4 4'})}${L(ox + 110 - 90 * Math.tan(rad(cs)), 110, ox + 110 + 50 * Math.tan(rad(cs)), 250, {c: C.acc, sw: 2})}${L(ox + 110, 262, ox + 110 + 50 * Math.tan(rad(cs)), 262, {c: C.acc, sw: 2})}${T(ox + 116 + 50 * Math.tan(rad(cs)), 266, 'trail', {fs: 11.5, c: C.acc})}`;
  const tx = 520, toe = `${T(tx + 10, 30, 'Toe (top view, front ↑)', {w: 600})}${L(tx + 50, 110, tx + 50, 250, {c: C.quiet, dash: '4 4'})}${L(tx + 170, 110, tx + 170, 250, {c: C.quiet, dash: '4 4'})}${R(tx + 40, 145, 20, 70, {rx: 5, fill: C.edge, fo: 0.3, c: C.acc, sw: 2, tr: `rotate(${to} ${tx + 50} 180)`})}${R(tx + 160, 145, 20, 70, {rx: 5, fill: C.edge, fo: 0.3, c: C.acc, sw: 2, tr: `rotate(${-to} ${tx + 170} 180)`})}${L(tx + 110, 240, tx + 110, 130, {me: p + 'e'})}`;
  return {r: res([['Camber', (v.cam < 0 ? 'negative: top leans in' : v.cam > 0 ? 'positive: top leans out' : 'zero'), 1], ['Caster', v.cas > 0 ? 'positive: axis top leans back' : 'zero'], ['Mechanical trail (axis through wheel center)', f(trail, 2) + ' in', 1], ['Toe', v.toe > 0 ? 'toe-in (fronts point inward)' : v.toe < 0 ? 'toe-out (fronts point outward)' : 'zero']]), s: svg(740, 280, p, camber + caster + toe)};
}, 'Trail ≈ tire radius × tan(caster) when the steering axis passes through the wheel center. Real cars add a kingpin offset.');

W.ackermann = el => widget(el, 'Ackermann steering calculator (right turn)', [['L', 'Wheelbase L', 100, 1, 'in'], ['t', 'Front track t', 60, 1, 'in'], ['R', 'Turn radius to rear axle center', 500, 10, 'in'], ['sr', 'Steering ratio', 15, 0.5, ':1']], (v, p) => {
  const inn = deg(Math.atan(v.L / (v.R - v.t / 2))), out = deg(Math.atan(v.L / (v.R + v.t / 2)));
  const s = 560 / (v.R + v.t / 2 + 20), x0 = 40, yr = 250, yf = yr - v.L * s, lx = x0, rx = x0 + v.t * s, tcx = x0 + (v.t / 2 + v.R) * s;
  const wheel = (x, y, a) => R(x - 5, y - 16, 10, 32, {rx: 3, fill: C.edge, c: C.acc, sw: 1.5, tr: `rotate(${a} ${x} ${y})`});
  const pic = `${T(24, 26, 'Top view, front up. Both front wheels point at 90° to lines from the turn center.', {fs: 12, c: C.quiet})}${R(lx, yf - 10, rx - lx, yr - yf + 20, {rx: 10, c: C.grid})}${L(lx, yr, tcx, yr, {c: C.quiet, dash: '4 4'})}${L(lx, yf, tcx, yr, {c: C.grid, dash: '3 4'})}${L(rx, yf, tcx, yr, {c: C.grid, dash: '3 4'})}<circle cx="${tcx}" cy="${yr}" r="4" fill="${C.ink}"/>${T(tcx, yr + 20, 'turn center', {a: 'middle', fs: 11.5, c: C.quiet})}${wheel(lx, yr, 0)}${wheel(rx, yr, 0)}${wheel(lx, yf, out)}${wheel(rx, yf, inn)}${T(lx - 6, yf - 22, 'outside ' + f(out, 1) + '°', {fs: 11.5})}${T(rx + 10, yf - 22, 'inside ' + f(inn, 1) + '°', {fs: 11.5, w: 600})}`;
  return {r: res([['Inside wheel angle', f(inn, 2) + '°', 1], ['Outside wheel angle', f(out, 2) + '°', 1], ['Difference', f(inn - out, 2) + '°'], ['Steering wheel angle (average road wheel × ratio)', f((inn + out) / 2 * v.sr, 0) + '°']]), s: svg(640, 290, p, pic)};
});

W.tire = el => widget(el, 'Tire size decoder: compare two sizes', [['w1', 'Size A width', 245, 5, 'mm'], ['a1', 'Size A aspect', 40, 5, '%'], ['r1', 'Size A rim', 17, 1, 'in'], ['w2', 'Size B width', 275, 5, 'mm'], ['a2', 'Size B aspect', 35, 5, '%'], ['r2', 'Size B rim', 18, 1, 'in']], (v, p) => {
  const g = (w, a, r) => { const sw = w * a / 100, d = r * 25.4 + 2 * sw, c = Math.PI * d; return {sw, d, c, rev: 1609344 / c}; };
  const A = g(v.w1, v.a1, v.r1), B = g(v.w2, v.a2, v.r2), dd = (B.d / A.d - 1) * 100;
  const sc = 220 / Math.max(A.d, B.d);
  const pic = `${CIRC(140, 140, A.d * sc / 2, {fill: C.edge, fo: 0.25})}${CIRC(140, 140, v.r1 * 25.4 * sc / 2)}${T(140, 270, `A: ${v.w1}/${v.a1}R${v.r1}`, {a: 'middle', w: 600})}${CIRC(400, 140, B.d * sc / 2, {fill: C.acc, fo: 0.2, c: C.acc})}${CIRC(400, 140, v.r2 * 25.4 * sc / 2, {c: C.acc})}${T(400, 270, `B: ${v.w2}/${v.a2}R${v.r2}`, {a: 'middle', w: 600})}`;
  return {r: res([['A sidewall / diameter', f(A.sw, 1) + ' mm / ' + f(A.d, 1) + ' mm'], ['A revolutions per mile', f(A.rev, 0), 1], ['B sidewall / diameter', f(B.sw, 1) + ' mm / ' + f(B.d, 1) + ' mm'], ['B revolutions per mile', f(B.rev, 0), 1], ['Diameter change A → B', f(dd, 2) + '%', 1], ['Speedometer reads (if set for A) at a true 60 mph on B', f(60 / (1 + dd / 100), 1) + ' mph']]), s: svg(540, 290, p, pic)};
}, 'Diameter = rim × 25.4 + 2 × width × aspect / 100. A bigger diameter acts like a taller gear and raises the car.');

W.loadsens = el => widget(el, 'Load sensitivity: what load transfer costs one axle', [['Fz', 'Static load per tire', 600, 10, 'lb'], ['dW', 'Load transferred', 300, 10, 'lb', {range: [0, 600]}], ['mu0', 'μ at zero load', 1.4, 0.01, ''], ['k', 'μ drop per 1000 lb', 0.333, 0.01, '']], (v, p) => {
  const mu = z => v.mu0 - v.k * z / 1000, inn = Math.max(v.Fz - v.dW, 0), out = v.Fz + v.dW;
  const g0 = 2 * v.Fz * mu(v.Fz), gi = inn * mu(inn), go = out * mu(out), gt = gi + go;
  const sc = 160 / Math.max(g0, go, 1), by = 240;
  const bar = (x, val, lbl, col) => `${R(x, by - val * sc, 70, val * sc, {rx: 4, fill: col, fo: 0.3, c: col})}${T(x + 35, by - val * sc - 6, f(val, 0), {a: 'middle', w: 600, fs: 12})}${T(x + 35, by + 18, lbl, {a: 'middle', fs: 11.5, c: C.quiet})}`;
  const pic = `${L(20, by, 520, by, {c: C.grid})}${bar(30, g0, 'axle, no transfer', C.edge)}${bar(150, gi, 'inside tire', C.acc)}${bar(240, go, 'outside tire', C.acc)}${bar(360, gt, 'axle, with transfer', C.acc2)}${T(24, 24, 'Grip in lb', {w: 600})}`;
  return {r: res([['μ inside / outside', f(mu(inn), 3) + ' / ' + f(mu(out), 3)], ['Axle grip, no transfer', f(g0, 0) + ' lb'], ['Axle grip, with transfer', f(gt, 0) + ' lb', 1], ['Grip lost', f(g0 - gt, 0) + ' lb (' + f((g0 - gt) / g0 * 100, 1) + '%)', 1]]), s: svg(540, 270, p, pic)};
}, 'Default numbers give μ = 1.3 at 300 lb, 1.2 at 600 lb, 1.1 at 900 lb, the study guide example.');

W.brake = el => widget(el, 'Brake chain: from the driver\'s foot to the road', [['F', 'Pedal force', 100, 5, 'lb'], ['pr', 'Pedal ratio', 5, 0.1, ':1'], ['mc', 'Master cylinder bore', 0.75, 0.0625, 'in'], ['pd', 'Caliper piston dia (each side)', 1.75, 0.0625, 'in'], ['mu', 'Pad friction μ', 0.4, 0.01, ''], ['rr', 'Effective rotor radius', 5, 0.1, 'in'], ['tr', 'Tire radius', 12, 0.1, 'in']], (v, p) => {
  const Fm = v.F * v.pr, Am = Math.PI / 4 * v.mc ** 2, P = Fm / Am, Ap = Math.PI / 4 * v.pd ** 2, cl = P * Ap, fr = 2 * v.mu * cl, Tq = fr * v.rr, Ft = Tq / v.tr;
  const st = [['Foot', f(v.F, 0) + ' lb'], ['Pedal × ' + v.pr, f(Fm, 0) + ' lb'], ['Line pressure', f(P, 0) + ' psi'], ['Clamp force', f(cl, 0) + ' lb'], ['Brake torque', f(Tq, 0) + ' lb·in'], ['At the tire', f(Ft, 0) + ' lb']];
  const bw = 104, pic = st.map(([a, b], i) => { const x = 10 + i * 120; return `${R(x, 40, bw, 60, {fill: i == 5 ? C.acc : 'none', fo: i == 5 ? 0.12 : 1, c: i == 5 ? C.acc : C.edge, sw: i == 5 ? 2 : 1.25})}${T(x + bw / 2, 64, a, {a: 'middle', fs: 11.5, c: C.quiet})}${T(x + bw / 2, 86, b, {a: 'middle', w: 600, fs: 12.5})}${i < 5 ? L(x + bw, 70, x + 120, 70, {me: p + 'e'}) : ''}`; }).join('');
  return {r: res([['Master cylinder area', f(Am, 3) + ' in²'], ['Line pressure (same everywhere)', f(P, 0) + ' psi', 1], ['Caliper piston area', f(Ap, 3) + ' in²'], ['Friction force on rotor (2 faces)', f(fr, 0) + ' lb'], ['Braking force at this tire', f(Ft, 0) + ' lb', 1], ['Overall multiplication', '× ' + f(Ft / v.F, 2)]]), s: svg(730, 120, p, pic)};
}, 'Try a smaller master cylinder: pressure rises, the pedal feels lighter, but it travels farther.');

W.power = el => widget(el, 'Powertrain: torque flow and traction check', [['T', 'Engine torque', 300, 5, 'lb·ft'], ['rpm', 'Engine speed', 6000, 100, 'rpm'], ['g', 'Gear ratio', 2.0, 0.01, ':1'], ['fd', 'Final drive', 3.5, 0.01, ':1'], ['r', 'Tire radius', 12.5, 0.1, 'in'], ['ax', 'Load on driven axle', 1500, 10, 'lb'], ['mu', 'Tire μ', 1.2, 0.01, '']], (v, p) => {
  const Tg = v.T * v.g, rg = v.rpm / v.g, Ta = Tg * v.fd, ra = rg / v.fd, rf = v.r / 12, F = Ta / rf, vfs = ra * 2 * Math.PI * rf / 60, mph = vfs * 3600 / 5280, hp = v.T * v.rpm / 5252, grip = v.ax * v.mu, lim = F > grip;
  const rows = [['Engine', v.T, v.rpm + ' rpm', 0], ['Gearbox ' + v.g + ':1', Tg, f(rg, 0) + ' rpm', 1], ['Differential ' + v.fd + ':1', Ta, f(ra, 0) + ' rpm', 1], ['Tires, ' + v.r + ' in', F, f(mph, 1) + ' mph', 2]];
  const pic = rows.map(([n, tq, sp, k], i) => { const y = 20 + i * 70; return `${R(10, y, 230, 48, {fill: k == 1 ? C.acc : 'none', fo: k == 1 ? 0.12 : 1, c: k == 1 ? C.acc : C.edge, sw: k == 1 ? 2 : 1.25})}${T(24, y + 29, n, {w: 600})}${T(270, y + 29, k == 2 ? f(tq, 0) + ' lb of push' : f(tq, 0) + ' lb·ft', {w: 600})}${T(450, y + 29, sp)}${i < 3 ? L(125, y + 48, 125, y + 70, {me: p + 'e'}) : ''}`; }).join('');
  return {r: res([['Engine power', f(hp, 0) + ' hp'], ['Push at the tires', f(F, 0) + ' lb', 1], ['Grip available (axle load × μ)', f(grip, 0) + ' lb'], ['Result', lim ? '<b class="bad">Traction-limited: the tires spin</b>' : '<b class="good">Power-limited: the engine sets acceleration</b>', 1], ['Road speed', f(mph, 1) + ' mph'], ['Power check at the road', f(F * vfs / 550, 0) + ' hp']]), s: svg(560, 300, p, pic)};
}, 'Change the gear ratio from 2.00 to 0.80 to see the car go from traction-limited to power-limited.');

W.aero = el => widget(el, 'Aero forces grow with speed squared', [['cda', 'Drag area C_D·A', 8, 0.1, 'ft²'], ['cla', 'Downforce area C_L·A', 10, 0.1, 'ft²'], ['v', 'Speed', 100, 1, 'mph', {range: [0, 200]}]], (v, p) => {
  const q = s => 0.5 * 0.00238 * (s * 5280 / 3600) ** 2, Q = q(v.v), D = Q * v.cda, Lf = Q * v.cla, hp = D * v.v * 5280 / 3600 / 550;
  const maxF = q(200) * Math.max(v.cda, v.cla, 0.1), X = s => 60 + s * 2.4, Y = F => 250 - F / maxF * 200;
  const curve = k => Array.from({length: 41}, (_, i) => { const s = i * 5; return `${i ? 'L' : 'M'}${X(s)} ${Y(q(s) * k)}`; }).join('');
  let ticks = ''; for (let s = 0; s <= 200; s += 50) ticks += `${L(X(s), 250, X(s), 254, {c: C.edge})}${T(X(s), 270, s, {a: 'middle', fs: 11.5, c: C.quiet})}`;
  for (let i = 0; i <= 4; i++) { const F = maxF * i / 4; ticks += `${L(60, Y(F), 540, Y(F), {c: C.grid, sw: 1})}${T(54, Y(F) + 4, f(F, 0), {a: 'end', fs: 11, c: C.quiet})}`; }
  const pic = `${ticks}${L(60, 250, 540, 250)}<path d="${curve(v.cda)}" fill="none" stroke="${C.acc2}" stroke-width="2.5"/><path d="${curve(v.cla)}" fill="none" stroke="${C.acc}" stroke-width="2.5"/>${L(X(v.v), 50, X(v.v), 250, {c: C.ink, dash: '4 4'})}<circle cx="${X(v.v)}" cy="${Y(D)}" r="5" fill="${C.acc2}"/><circle cx="${X(v.v)}" cy="${Y(Lf)}" r="5" fill="${C.acc}"/>${T(300, 290, 'Speed (mph)', {a: 'middle', fs: 12, c: C.quiet})}${T(64, 30, 'Force (lb)', {fs: 12, c: C.quiet})}${T(400, 30, '— downforce', {c: C.acc, w: 600, fs: 12})}${T(500, 30, '— drag', {c: C.acc2, w: 600, fs: 12})}`;
  return {r: res([['Dynamic pressure q', f(Q, 1) + ' lb/ft²'], ['Drag', f(D, 0) + ' lb', 1], ['Power lost to drag', f(hp, 0) + ' hp'], ['Downforce', f(Lf, 0) + ' lb', 1]]), s: svg(560, 300, p, pic)};
}, 'F = ½ ρ v² C A with ρ = 0.00238 slug/ft³ and v in ft/s.');

// ---------- VDE 102 ----------
W.units = el => {
  const U = {'Length': [['in', 25.4], ['mm', 1], ['ft', 304.8], ['m', 1000]], 'Force': [['lb', 4.448], ['N', 1], ['kN', 1000]], 'Speed': [['mph', 0.44704], ['ft/s', 0.3048], ['m/s', 1], ['km/h', 1 / 3.6]], 'Acceleration': [['g', 9.80665], ['ft/s²', 0.3048], ['m/s²', 1]], 'Torque': [['lb·ft', 1.35582], ['N·m', 1], ['lb·in', 0.112985]], 'Pressure': [['psi', 6.89476], ['kPa', 1], ['bar', 100]], 'Mass': [['slug', 14.5939], ['kg', 1], ['lb (mass)', 0.453592]]};
  el.innerHTML = `<div class="wtitle">Unit converter</div><div class="wbody"><div class="controls"><label>Quantity<select class="uq">${Object.keys(U).map(k => `<option>${k}</option>`).join('')}</select></label><label>Value<span class="in"><input type="number" class="uv" value="60" step="any"></span></label><label>From<select class="uf"></select></label></div><div class="wout"><div class="results"></div></div></div>`;
  const q = el.querySelector('.uq'), val = el.querySelector('.uv'), fr = el.querySelector('.uf');
  const fill = () => { fr.innerHTML = U[q.value].map(([n]) => `<option>${n}</option>`).join(''); };
  const run = () => { const list = U[q.value], base = parseFloat(val.value) * list.find(u => u[0] === fr.value)[1]; el.querySelector('.results').innerHTML = res(list.map(([n, k]) => [n, f(base / k, 4), n === fr.value])); };
  q.addEventListener('change', () => { fill(); if (q.value === 'Speed') fr.value = 'mph'; run(); }); fr.addEventListener('change', run); val.addEventListener('input', run); fill(); q.value = 'Speed'; fill(); fr.value = 'mph'; run();
};

W.slope = el => widget(el, 'Weight on a slope or bank', [['W', 'Weight', 3000, 50, 'lb'], ['grade', 'Grade (rise/run)', 6, 0.5, '%']], (v, p) => {
  const th = Math.atan(v.grade / 100), dn = v.W * Math.sin(th), nn = v.W * Math.cos(th), a = deg(th);
  const k = rad(Math.min(Math.max(a, 20), 40)), sk = Math.sin(k), ck = Math.cos(k), x0 = 40, y0 = 270, len = 480;
  const Px = x0 + 250 * ck, Py = y0 - 250 * sk, cx = Px - 24 * sk, cy = Py - 24 * ck, Wl = 110;
  const dx = cx - ck * Wl * sk, dy = cy + sk * Wl * sk, nx = cx + sk * Wl * ck, ny = cy + ck * Wl * ck;
  const pic = `<path d="M${x0} ${y0}L${x0 + len * ck} ${y0 - len * sk}L${x0 + len * ck} ${y0}Z" fill="${C.tint}" stroke="${C.edge}"/>${R(cx - 44, cy - 20, 88, 40, {rx: 8, tr: `rotate(${-deg(k)} ${cx} ${cy})`})}${L(dx, dy, cx, cy + Wl, {c: C.quiet, dash: '3 4', sw: 1})}${L(nx, ny, cx, cy + Wl, {c: C.quiet, dash: '3 4', sw: 1})}${L(cx, cy, cx, cy + Wl, {c: C.ink, sw: 2.5, me: p + 'i'})}${L(cx, cy, dx, dy, {c: C.acc2, sw: 2.5, me: p + 'b'})}${L(cx, cy, nx, ny, {c: C.acc, sw: 2.5, me: p + 'a'})}${T(cx + 6, cy + Wl + 18, 'W = ' + f(v.W, 0), {w: 600})}${T(dx - 8, dy - 6, f(dn, 0) + ' lb down the slope', {a: 'end', c: C.acc2, w: 600, fs: 12})}${T(nx + 8, ny + 4, f(nn, 0) + ' lb into the surface', {c: C.acc, w: 600, fs: 12})}${T(x0 + 70, y0 - 8, 'θ = ' + f(a, 2) + '°' + (a < 20 ? ' (drawn steeper)' : ''), {fs: 12})}`;
  return {r: res([['Angle', f(a, 2) + '°'], ['Force down the slope (W sin θ)', f(dn, 0) + ' lb', 1], ['Force into the surface (W cos θ)', f(nn, 0) + ' lb', 1]]), s: svg(560, 300, p, pic)};
}, 'For a banked turn given in degrees, grade % = tan(angle) × 100. A 10° bank is 17.6%.');

W.triangle = el => widget(el, 'Law of cosines and sines: two links and the angle between', [['a', 'Link a', 12, 0.1, 'in'], ['b', 'Link b', 15, 0.1, 'in'], ['Cang', 'Angle C between them', 70, 1, '°']], (v, p) => {
  const c = Math.sqrt(v.a ** 2 + v.b ** 2 - 2 * v.a * v.b * Math.cos(rad(v.Cang))), A = deg(Math.asin(v.a * Math.sin(rad(v.Cang)) / c));
  const Aok = (v.a ** 2 <= v.b ** 2 + c ** 2) ? A : 180 - A, B = 180 - v.Cang - Aok;
  const s = 200 / Math.max(v.a, v.b, c), Cx = 100, Cy = 250, Bx = Cx + v.a * s, By = Cy, Ax = Cx + v.b * s * Math.cos(rad(v.Cang)), Ay = Cy - v.b * s * Math.sin(rad(v.Cang));
  const pic = `<path d="M${Cx} ${Cy}L${Bx} ${By}L${Ax} ${Ay}Z" fill="${C.tint}" stroke="${C.edge}" stroke-width="1.5"/>${L(Bx, By, Ax, Ay, {c: C.acc, sw: 3})}${T((Cx + Bx) / 2, Cy + 20, 'a = ' + v.a, {a: 'middle'})}${T((Cx + Ax) / 2 - 10, (Cy + Ay) / 2, 'b = ' + v.b, {a: 'end'})}${T((Bx + Ax) / 2 + 10, (By + Ay) / 2, 'c = ' + f(c, 2), {c: C.acc, w: 600})}${T(Cx - 8, Cy + 4, 'C', {a: 'end', w: 600})}${T(Ax, Ay - 8, 'A', {a: 'middle', w: 600})}${T(Bx + 8, By + 4, 'B', {w: 600})}`;
  return {r: res([['c (distance between free ends)', f(c, 2) + ' in', 1], ['Angle A (opposite a)', f(Aok, 1) + '°'], ['Angle B (opposite b)', f(B, 1) + '°'], ['Check: A + B + C', f(Aok + B + v.Cang, 1) + '°']]), s: svg(560, 280, p, pic)};
});

W.vector = el => widget(el, 'Resolve a steered tire\'s side force into car axes', [['F', 'Side force F', 800, 10, 'lb'], ['d', 'Steer angle δ (right turn)', 10, 0.5, '°', {range: [0, 30]}]], (v, p) => {
  const Fx = -v.F * Math.sin(rad(v.d)), Fy = v.F * Math.cos(rad(v.d)), cx = 260, cy = 150, s = 200 / Math.max(v.F, 1), ex = cx + Fy * s, ey = cy - Fx * s;
  const pic = `${L(cx, 40, cx, 280, {c: C.grid, dash: '4 4'})}${R(cx - 14, cy - 55, 28, 110, {fill: C.edge, fo: 0.3, tr: `rotate(${v.d} ${cx} ${cy})`})}${L(cx, cy, ex, ey, {c: C.acc, sw: 2.5, me: p + 'a'})}${L(cx, cy, ex, cy, {c: C.acc2, sw: 1.75, dash: '6 4', me: p + 'b'})}${L(ex, cy, ex, ey, {c: C.acc2, sw: 1.75, dash: '6 4', me: p + 'b'})}${T((cx + ex) / 2, cy - 10, 'Fy = ' + f(Fy, 0), {a: 'middle', w: 600})}${T(ex + 8, (cy + ey) / 2 + 4, 'Fx = ' + f(Fx, 0), {w: 600})}${T(ex, ey + 24, 'F', {c: C.acc, w: 600})}${L(60, 260, 60, 200, {me: p + 'e'})}${L(60, 260, 120, 260, {me: p + 'e'})}${T(66, 204, '+x forward', {fs: 11.5})}${T(126, 264, '+y', {fs: 11.5})}`;
  return {r: res([['Fy (into the turn)', f(Fy, 0) + ' lb', 1], ['Fx (rearward: slows the car)', f(Fx, 0) + ' lb', 1], ['Check: √(Fx² + Fy²)', f(Math.hypot(Fx, Fy), 0) + ' lb']]), s: svg(620, 300, p, pic)};
});

W.yaw = el => widget(el, 'Yaw moment from uneven braking', [['RF', 'Right front braking', 600, 10, 'lb'], ['LF', 'Left front braking', 400, 10, 'lb'], ['a', 'Front axle ahead of CG', 40, 1, 'in'], ['ht', 'Half track', 30, 0.5, 'in']], (v, p) => {
  const Mr = v.a * 0 - v.ht * (-v.RF), Ml = v.a * 0 - (-v.ht) * (-v.LF), M = Mr + Ml;
  const cx = 300, cy = 190, s = 2, k = 0.12;
  const pic = `${R(cx - v.ht * s - 20, cy - v.a * s - 30, 2 * v.ht * s + 40, 2 * v.a * s + 60, {rx: 18, c: C.grid})}${CG(cx, cy)}${R(cx - v.ht * s - 8, cy - v.a * s - 16, 16, 32, {rx: 3, fill: C.edge})}${R(cx + v.ht * s - 8, cy - v.a * s - 16, 16, 32, {rx: 3, fill: C.edge})}${L(cx - v.ht * s, cy - v.a * s, cx - v.ht * s, cy - v.a * s + v.LF * k, {c: C.acc2, sw: 2.5, me: p + 'b'})}${L(cx + v.ht * s, cy - v.a * s, cx + v.ht * s, cy - v.a * s + v.RF * k, {c: C.acc2, sw: 2.5, me: p + 'b'})}${T(cx - v.ht * s - 14, cy - v.a * s, 'LF ' + v.LF, {a: 'end', fs: 12})}${T(cx + v.ht * s + 14, cy - v.a * s, 'RF ' + v.RF, {fs: 12})}${M !== 0 ? `<path d="${M > 0 ? `M${cx - 40} ${cy - v.a * s - 44}A50 50 0 0 1 ${cx + 40} ${cy - v.a * s - 44}` : `M${cx + 40} ${cy - v.a * s - 44}A50 50 0 0 0 ${cx - 40} ${cy - v.a * s - 44}`}" fill="none" stroke="${C.acc}" stroke-width="2" marker-end="url(#${p}a)"/>` : ''}${T(cx, cy + 112, M > 0 ? 'nose pulls right' : M < 0 ? 'nose pulls left' : 'balanced', {a: 'middle', w: 600, c: C.acc})}${T(cx, 30, 'front ↑', {a: 'middle', fs: 11.5, c: C.quiet})}`;
  return {r: res([['Right front Mz', f(Mr, 0) + ' lb·in'], ['Left front Mz', f(Ml, 0) + ' lb·in'], ['Total yaw moment', f(M, 0) + ' lb·in (' + f(M / 12, 0) + ' lb·ft)', 1], ['Direction', M > 0 ? 'positive yaw: nose right' : M < 0 ? 'negative yaw: nose left' : 'none', 1]]), s: svg(600, 320, p, pic)};
}, 'M<sub>z</sub> = r<sub>x</sub>F<sub>y</sub> − r<sub>y</sub>F<sub>x</sub>, with braking forces as negative F<sub>x</sub>.');

W.trace = el => {
  const sp0 = [120, 106, 94, 83, 72, 61, 50];
  el.innerHTML = `<div class="wtitle">Speed trace: slopes (acceleration) and area (distance)</div><div class="wbody"><div class="controls"><label>Time step<span class="in"><input type="number" class="dt" value="0.5" step="0.1"><i>s</i></span></label>${sp0.map((s, i) => `<label>Speed at sample ${i}<span class="in"><input type="number" class="sp" value="${s}" step="1"><i>mph</i></span></label>`).join('')}<button class="reset">Reset values</button></div><div class="wout"><div class="results"></div><div class="pic"></div></div></div>`;
  const p = 'w' + (WID++) + '_';
  const run = () => {
    const dt = parseFloat(el.querySelector('.dt').value), sp = [...el.querySelectorAll('.sp')].map(i => parseFloat(i.value)), v = sp.map(s => s * 5280 / 3600);
    let rows = `<table class="rt"><tr><th>t (s)</th><th>mph</th><th>ft/s</th><th>ft/s²</th><th>g</th></tr>`, dist = 0;
    v.forEach((x, i) => { const a = i ? (x - v[i - 1]) / dt : NaN; if (i) dist += (x + v[i - 1]) / 2 * dt; rows += `<tr><td>${f(i * dt, 1)}</td><td>${sp[i]}</td><td>${f(x, 1)}</td><td>${i ? f(a, 1) : '—'}</td><td>${i ? f(a / 32.174, 2) : '—'}</td></tr>`; });
    rows += '</table>';
    const tot = (v[v.length - 1] - v[0]) / (dt * (v.length - 1)), straight = (v[0] + v[v.length - 1]) / 2 * dt * (v.length - 1);
    const mx = Math.max(...sp, 1), X = i => 60 + i * (460 / (sp.length - 1)), Y = s => 250 - s / mx * 200;
    const path = sp.map((s, i) => `${i ? 'L' : 'M'}${X(i)} ${Y(s)}`).join('');
    const area = `M${X(0)} 250 ` + sp.map((s, i) => `L${X(i)} ${Y(s)}`).join(' ') + ` L${X(sp.length - 1)} 250Z`;
    const pic = `<path d="${area}" fill="${C.tint}"/>${L(60, 250, 540, 250)}${L(60, 250, 60, 40)}${L(X(0), Y(sp[0]), X(sp.length - 1), Y(sp[sp.length - 1]), {c: C.acc2, dash: '7 5', sw: 2})}<path d="${path}" fill="none" stroke="${C.ink}" stroke-width="2.5"/>${sp.map((s, i) => `<circle cx="${X(i)}" cy="${Y(s)}" r="4" fill="${C.acc}"/>`).join('')}${T(300, 280, 'time', {a: 'middle', fs: 12, c: C.quiet})}${T(66, 40, 'speed', {fs: 12, c: C.quiet})}${T(300, 236, 'shaded area = distance', {a: 'middle', fs: 12})}${T(540, Y(sp[0]) + 4, 'dashed: average slope', {a: 'end', fs: 11.5, c: C.acc2})}`;
    el.querySelector('.results').innerHTML = rows + res([['Average acceleration', f(tot, 1) + ' ft/s² (' + f(tot / 32.174, 2) + ' g)', 1], ['Distance (trapezoids)', f(dist, 1) + ' ft', 1], ['Distance if speed fell in a straight line', f(straight, 1) + ' ft']]);
    el.querySelector('.pic').innerHTML = svg(560, 290, p, pic);
  };
  el.querySelectorAll('input').forEach(i => i.addEventListener('input', run));
  el.querySelector('.reset').addEventListener('click', () => { el.querySelector('.dt').value = 0.5; el.querySelectorAll('.sp').forEach((i, k) => i.value = sp0[k]); run(); });
  run();
};

// ---------- VDE 103 ----------
W.pushrod = el => widget(el, 'Two-force member: pushrod load', [['Fv', 'Vertical wheel load', 800, 10, 'lb'], ['th', 'Pushrod angle from vertical', 30, 1, '°', {range: [0, 70]}]], (v, p) => {
  const P = v.Fv / Math.cos(rad(v.th)), H = v.Fv * Math.tan(rad(v.th)), bx = 200, by = 250, len = 200, tx = bx + len * Math.sin(rad(v.th)), ty = by - len * Math.cos(rad(v.th));
  const pic = `${R(bx - 40, by - 10, 30, 80, {rx: 6, fill: C.edge, fo: 0.3})}${L(bx - 25, by + 30, bx + 140, by + 40, {c: C.edge, sw: 3})}${T(bx + 150, by + 44, 'lower A-arm', {fs: 11.5, c: C.quiet})}${L(bx, by, tx, ty, {c: C.acc, sw: 5})}<circle cx="${bx}" cy="${by}" r="6" fill="${C.ink}"/><circle cx="${tx}" cy="${ty}" r="6" fill="${C.ink}"/>${T(tx + 10, ty, 'rocker', {fs: 11.5, c: C.quiet})}${L(bx - 25, by + 120, bx - 25, by + 74, {c: C.acc2, sw: 2.5, me: p + 'b'})}${T(bx - 18, by + 116, 'wheel load ' + f(v.Fv, 0) + ' lb', {fs: 12})}${T((bx + tx) / 2 + 12, (by + ty) / 2, 'P = ' + f(P, 0) + ' lb', {c: C.acc, w: 600})}`;
  return {r: res([['Pushrod force P = F / cos θ', f(P, 0) + ' lb (compression)', 1], ['Horizontal load into A-arm = F tan θ', f(H, 0) + ' lb', 1], ['P is bigger than the wheel load by', f((P / v.Fv - 1) * 100, 1) + '%']]), s: svg(560, 390, p, pic)};
});

W.fbd = el => widget(el, 'Axle loads and CG location (side-view free-body diagram)', [['Wf', 'Front axle scales', 1650, 5, 'lb'], ['Wr', 'Rear axle scales', 1350, 5, 'lb'], ['L', 'Wheelbase L', 100, 0.5, 'in'], ['dw', 'Added item weight', 180, 5, 'lb'], ['dx', 'Item position behind front axle', 60, 1, 'in']], (v, p) => {
  const W0 = v.Wf + v.Wr, a = v.L * v.Wr / W0, b = v.L - a, W1 = W0 + v.dw, a1 = (W0 * a + v.dw * v.dx) / W1, Wf1 = W1 * (v.L - a1) / v.L;
  const xr = 120, xf = 520, s = (xf - xr) / v.L, xc = xf - a * s, xc1 = xf - a1 * s, gy = 250;
  const pic = `${L(60, gy, 600, gy, {c: C.grid})}<path d="M90 222L96 190L190 182L220 150L390 150L420 180L550 188L556 222Z" fill="none" stroke="${C.grid}" stroke-width="1.25"/>${CIRC(xr, 226, 24)}${CIRC(xf, 226, 24)}${L(xr, 60, xr, 226, {c: C.grid, sw: 1})}${L(xf, 60, xf, 226, {c: C.grid, sw: 1})}${L(xr, 70, xf, 70, {ms: p + 'e', me: p + 'e'})}${T((xr + xf) / 2, 62, 'L = ' + v.L + ' in', {a: 'middle', w: 600})}${L(xr, 100, xc, 100, {ms: p + 'e', me: p + 'e'})}${T((xr + xc) / 2, 94, 'b = ' + f(b, 1), {a: 'middle'})}${L(xc, 100, xf, 100, {ms: p + 'e', me: p + 'e'})}${T((xc + xf) / 2, 94, 'a = ' + f(a, 1), {a: 'middle'})}${L(xc, 100, xc, 200, {c: C.grid, sw: 1})}${CG(xc, 200)}${L(xc, 210, xc, gy - 4, {c: C.acc, sw: 2.5, me: p + 'a'})}${T(xc + 10, 240, 'W = ' + f(W0, 0), {c: C.acc, w: 600})}${v.dw ? `<circle cx="${xc1}" cy="170" r="5" fill="${C.acc2}"/>${T(xc1, 160, 'new CG', {a: 'middle', fs: 11.5, c: C.acc2})}` : ''}${L(xr, 310, xr, gy + 4, {c: C.acc2, sw: 2.5, me: p + 'b'})}${L(xf, 310, xf, gy + 4, {c: C.acc2, sw: 2.5, me: p + 'b'})}${T(xr, 328, 'Wr = ' + f(v.Wr, 0), {a: 'middle', w: 600, c: C.acc2})}${T(xf, 328, 'Wf = ' + f(v.Wf, 0), {a: 'middle', w: 600, c: C.acc2})}`;
  return {r: res([['Total weight', f(W0, 0) + ' lb'], ['Front %', f(v.Wf / W0 * 100, 1) + '%', 1], ['a (front axle to CG) = L·Wr/W', f(a, 2) + ' in', 1], ['b (CG to rear axle)', f(b, 2) + ' in'], ['With added item: CG', f(a1, 2) + ' in behind front axle'], ['With added item: front axle', f(Wf1, 0) + ' lb (' + f((v.L - a1) / v.L * 100, 1) + '%)', 1]]), s: svg(640, 340, p, pic)};
}, 'Set the added item to 0 lb to see the bare car. A negative weight removes an item; move an item by removing it at one position and adding it at another.');

W.corners = el => widget(el, 'Corner weights, cross weight and lateral CG', [['LF', 'LF', 820, 5, 'lb'], ['RF', 'RF', 830, 5, 'lb'], ['LR', 'LR', 690, 5, 'lb'], ['RR', 'RR', 660, 5, 'lb'], ['t', 'Track (avg)', 60, 0.5, 'in'], ['tg', 'Target cross', 50, 0.1, '%']], (v, p) => {
  const T0 = v.LF + v.RF + v.LR + v.RR, fr = (v.LF + v.RF) / T0 * 100, le = (v.LF + v.LR) / T0 * 100, cr = (v.RF + v.LR) / T0 * 100, y = ((v.RF + v.RR) - (v.LF + v.LR)) / T0 * v.t / 2, mv = (v.RF + v.LR) - v.tg / 100 * T0;
  const box = (x, yy, n, val, hot) => `${R(x, yy, 100, 52, {fill: hot ? C.acc : 'none', fo: hot ? 0.12 : 1, c: hot ? C.acc : C.edge, sw: hot ? 2 : 1.25})}${T(x + 50, yy + 22, n, {a: 'middle', w: 600})}${T(x + 50, yy + 42, f(val, 0) + ' lb', {a: 'middle'})}`;
  const pic = `${R(150, 40, 180, 240, {rx: 24, c: C.grid})}${R(140, 50, 20, 44, {rx: 4, fill: C.edge})}${R(320, 50, 20, 44, {rx: 4, fill: C.edge})}${R(140, 226, 20, 44, {rx: 4, fill: C.edge})}${R(320, 226, 20, 44, {rx: 4, fill: C.edge})}${L(330, 72, 150, 248, {c: C.acc, sw: 2.5})}${L(150, 72, 330, 248, {c: C.edge, dash: '5 5'})}${box(24, 46, 'LF', v.LF, 0)}${box(356, 46, 'RF', v.RF, 1)}${box(24, 222, 'LR', v.LR, 1)}${box(356, 222, 'RR', v.RR, 0)}${T(240, 30, 'front ↑', {a: 'middle', fs: 11.5, c: C.quiet})}<circle cx="${240 + y * 3}" cy="160" r="6" fill="${C.ink}"/>${T(240 + y * 3, 186, 'CG (lateral, ×3)', {a: 'middle', fs: 11, c: C.quiet})}`;
  return {r: res([['Total', f(T0, 0) + ' lb'], ['Front %', f(fr, 1) + '%'], ['Left %', f(le, 1) + '%'], ['Cross % (RF + LR)', f(cr, 2) + '%', 1], ['Lateral CG (+ = right of center)', f(y, 2) + ' in'], ['To reach target cross', Math.abs(mv) < 0.5 ? 'on target' : (mv > 0 ? `move ${f(mv, 0)} lb off RF+LR: lower the RF or LR perch` : `move ${f(-mv, 0)} lb onto RF+LR: raise the RF or LR perch`), 1]]), s: svg(480, 300, p, pic)};
});

W.tilt = el => widget(el, 'CG height by the tilt method', [['W', 'Total weight W', 3000, 10, 'lb'], ['L', 'Wheelbase L', 100, 0.5, 'in'], ['r', 'Loaded tire radius r', 12, 0.1, 'in'], ['H', 'Rear raised H', 20, 0.5, 'in'], ['f0', 'Front reading, level', 1650, 1, 'lb'], ['f1', 'Front reading, tilted', 1701, 1, 'lb'], ['e', 'Scale repeatability ±', 2, 0.5, 'lb']], (v, p) => {
  const st = v.H / v.L, th = Math.asin(Math.min(st, 0.99)), tn = Math.tan(th), dW = v.f1 - v.f0, hr = v.L * dW / (v.W * tn), h = v.r + hr, per = v.L / (v.W * tn);
  const ang = deg(th), Fx = 520, Fy = 250, s = 3.6, Lp = v.L * s, a = v.L * (v.W - v.f0) / v.W, cgx = Fx - a * s, cgy = Fy - hr * s;
  const rot = (x, y) => { const dx = x - Fx, dy = y - Fy, c = Math.cos(th), sn = Math.sin(th); return [Fx + dx * c - dy * sn, Fy + dx * sn + dy * c]; };
  const [rx, ry] = rot(Fx - Lp, Fy), [gx, gy] = rot(cgx, cgy);
  const pic = `${L(60, Fy + 26, 640, Fy + 26, {c: C.grid})}${R(rx - 34, ry + 22, 68, Fy + 26 - ry - 22, {rx: 4, fill: C.tint})}<g transform="rotate(${ang} ${Fx} ${Fy})"><path d="M${Fx - Lp - 40} ${Fy - 8}L${Fx - Lp - 34} ${Fy - 40}L${Fx - 0.55 * Lp} ${Fy - 52}L${Fx - 0.45 * Lp} ${Fy - 90}L${Fx - 0.15 * Lp} ${Fy - 90}L${Fx - 0.05 * Lp} ${Fy - 50}L${Fx + 40} ${Fy - 40}L${Fx + 44} ${Fy - 8}Z" fill="none" stroke="${C.grid}" stroke-width="1.25"/>${CIRC(Fx - Lp, Fy, 22)}${CIRC(Fx, Fy, 22)}${L(Fx - Lp, Fy, Fx, Fy, {dash: '6 4'})}${L(cgx, Fy - 1, cgx, cgy + 9, {c: C.acc2, sw: 1.5, ms: p + 'b', me: p + 'b'})}</g>${CG(gx, gy)}${L(gx, gy + 10, gx, Fy + 22, {c: C.acc, sw: 2.5, me: p + 'a'})}${T(gx + 12, gy - 8, 'CG', {w: 600})}${T(gx - 8, gy + 34, 'h − r', {a: 'end', fs: 12, c: C.acc2, w: 600})}${T(Fx, Fy + 48, 'front scale', {a: 'middle', fs: 11.5, c: C.quiet})}${T(rx, Fy + 48, 'rear on blocks', {a: 'middle', fs: 11.5, c: C.quiet})}`;
  return {r: res([['Tilt angle θ = sin⁻¹(H/L)', f(ang, 2) + '°'], ['tan θ', f(tn, 4)], ['ΔWf', f(dW, 0) + ' lb'], ['Height above axle line h − r', f(hr, 2) + ' in'], ['CG height h', f(h, 2) + ' in', 1], ['Sensitivity', f(per, 3) + ' in per lb'], ['Uncertainty from scales', '± ' + f(per * v.e, 2) + ' in', 1]]), s: svg(660, 310, p, pic)};
}, 'h = r + L·ΔW<sub>f</sub> / (W·tan θ). Raise H and watch the uncertainty shrink.');

// ---------- VDE 104L ----------
W.stats = el => {
  el.innerHTML = `<div class="wtitle">Measurement statistics: mean, range, standard deviation</div><div class="wbody"><div class="controls"><label>Readings (comma or space separated)<textarea class="rd" rows="4">2501, 2503, 2500, 2502, 2504</textarea></label><label>Unit<span class="in"><input class="un" value="mm"></span></label></div><div class="wout"><div class="results"></div></div></div>`;
  const run = () => { const x = el.querySelector('.rd').value.split(/[\s,;]+/).filter(s => s !== '').map(Number).filter(n => !isNaN(n)), u = el.querySelector('.un').value; const n = x.length; if (n < 2) { el.querySelector('.results').innerHTML = '<p>Enter at least two readings.</p>'; return; } const m = x.reduce((a, b) => a + b) / n, sd = Math.sqrt(x.reduce((a, b) => a + (b - m) ** 2, 0) / (n - 1)); el.querySelector('.results').innerHTML = res([['Count', n], ['Mean', f(m, 3) + ' ' + u, 1], ['Range', f(Math.max(...x) - Math.min(...x), 3) + ' ' + u], ['Standard deviation (n − 1)', f(sd, 3) + ' ' + u, 1], ['Report as', `${f(m, 2)} ± ${f(sd, 2)} ${u} (1σ, ${n} readings)`, 1]]); };
  el.querySelectorAll('textarea,input').forEach(i => i.addEventListener('input', run)); run();
};

W.shop = el => widget(el, 'Shop alignment math: camber, toe, caster', [['th', 'Tire height (camber check)', 25, 0.1, 'in'], ['off', 'Top closer to car by', 0.65, 0.01, 'in'], ['span', 'Rim span measured (toe)', 400, 1, 'mm'], ['diff', 'Front edge farther from outside string by', 3, 0.1, 'mm'], ['sw', 'Caster sweep angle each way', 20, 1, '°'], ['dc', 'Camber change over the sweep', 3.7, 0.1, '°']], v => {
  const cam = -deg(Math.asin(v.off / v.th)), toe = deg(Math.atan(v.diff / v.span)), cas = v.dc / (2 * Math.sin(rad(v.sw)));
  return {r: res([['Camber', f(cam, 2) + '° ' + (cam < 0 ? '(top in, negative)' : '(top out, positive)'), 1], ['Toe on this wheel', f(Math.abs(toe), 2) + '° ' + (toe > 0 ? 'toe-in' : toe < 0 ? 'toe-out' : ''), 1], ['Caster ≈ Δcamber / (2 sin sweep)', f(cas, 2) + '°', 1], ['Sweep factor', '× ' + f(1 / (2 * Math.sin(rad(v.sw))), 3)]])};
}, 'Enter a negative "top closer" value if the top leans out, and a negative string difference if the front edge is closer to the string (toe-out).');

W.flow = el => {
  const p = 'w' + (WID++) + '_', cx = 260, bw = 340, bh = 44, ys = [40, 108, 176, 244, 324, 404, 484, 564], dw = 140, dh = 36;
  const box = (y, t, hot) => `${R(cx - bw / 2, y - bh / 2, bw, bh, {fill: hot ? C.acc : 'none', fo: hot ? 0.12 : 1, c: hot ? C.acc : C.edge, sw: hot ? 2 : 1.25})}${T(cx, y + 5, t, {a: 'middle', w: hot ? 600 : 400})}`;
  const dia = (y, t) => `<polygon points="${cx - dw},${y} ${cx},${y - dh} ${cx + dw},${y} ${cx},${y + dh}" fill="none" stroke="${C.edge}" stroke-width="1.25"/>${T(cx, y + 5, t, {a: 'middle'})}`;
  const dn = (a, b) => L(cx, a, cx, b, {me: p + 'e'});
  const s = `${box(ys[0], '1. Level the four scale pads')}${box(ys[1], '2. Fuel, driver weight, tire pressures set')}${box(ys[2], '3. Roll on, unhook bars, bounce, settle')}${box(ys[3], '4. Read and log all four scales')}${dia(ys[4], '5. 3 readings within 5 lb?')}${box(ys[5], '6. Compute front %, left %, cross %')}${dia(ys[6], '7. Cross % on target?')}${box(ys[7], '8. Record the final setup sheet', 1)}${dn(ys[0] + 22, ys[1] - 22)}${dn(ys[1] + 22, ys[2] - 22)}${dn(ys[2] + 22, ys[3] - 22)}${dn(ys[3] + 22, ys[4] - dh)}${dn(ys[4] + dh, ys[5] - 22)}${dn(ys[5] + 22, ys[6] - dh)}${dn(ys[6] + dh, ys[7] - 22)}<path d="M${cx + dw} ${ys[4]}H600V${ys[2] + 8}H${cx + bw / 2}" fill="none" stroke="${C.edge}" stroke-width="1.25" marker-end="url(#${p}e)"/><path d="M${cx + dw} ${ys[6]}H680V${ys[2] - 8}H${cx + bw / 2}" fill="none" stroke="${C.edge}" stroke-width="1.25" marker-end="url(#${p}e)"/>${T(cx + dw + 10, ys[4] - 8, 'no: re-settle, look for binding', {fs: 11.5, c: C.quiet})}${T(cx + dw + 10, ys[6] - 8, 'no: turn one perch, re-settle', {fs: 11.5, c: C.quiet})}${T(cx + 10, ys[4] + dh + 14, 'yes', {fs: 11.5, c: C.quiet})}${T(cx + 10, ys[6] + dh + 14, 'yes', {fs: 11.5, c: C.quiet})}`;
  el.innerHTML = `<div class="wtitle">Corner weighting loops until readings repeat and cross weight is on target</div>${svg(720, 600, p, s)}`;
};

const TOOLS = [['Unit converter', 'units'], ['Load transfer and rake', 'dims'], ['Alignment angles', 'align'], ['Ackermann steering', 'ackermann'], ['Tire size decoder', 'tire'], ['Load sensitivity', 'loadsens'], ['Brake chain', 'brake'], ['Powertrain and traction', 'power'], ['Aero forces', 'aero'], ['Slope and bank', 'slope'], ['Law of cosines', 'triangle'], ['Vector resolver', 'vector'], ['Yaw moment from braking', 'yaw'], ['Speed trace', 'trace'], ['Pushrod load', 'pushrod'], ['Axle loads and CG', 'fbd'], ['Corner weights and cross weight', 'corners'], ['CG height by tilt', 'tilt'], ['Measurement statistics', 'stats'], ['Shop alignment math', 'shop']];

// ---------- SW-7 data file: download or copy ----------
W.csv_braking = el => {
  const sp = [120, 106, 94, 83, 72, 61, 50];
  const csv = 'time_s,speed_mph\n' + sp.map((s, i) => (i * 0.5).toFixed(1) + ',' + s).join('\n') + '\n';
  const inApp = /VDEApp/.test(navigator.userAgent);
  el.innerHTML = `<div class="wtitle">braking_run.csv: a logged stop, one sample every 0.5 s</div><div class="wbody"><p>${inApp ? 'Copy the data, paste it into a plain-text file on your computer and save it as <b>braking_run.csv</b>.' : 'Download the file, or copy the text and save it as <b>braking_run.csv</b> in your SW-07 folder.'}</p><textarea class="csvbox" rows="9" readonly>${csv}</textarea><div class="csvbtns">${inApp ? '' : '<button class="btn dl">Download braking_run.csv</button>'}<button class="btn ghost cp">Copy text</button><span class="cpmsg"></span></div></div>`;
  const ta = el.querySelector('.csvbox'), msg = el.querySelector('.cpmsg');
  const dl = el.querySelector('.dl');
  if (dl) dl.addEventListener('click', () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], {type: 'text/csv'})); a.download = 'braking_run.csv'; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); });
  el.querySelector('.cp').addEventListener('click', () => {
    const done = () => { msg.textContent = ' Copied.'; };
    try { navigator.clipboard.writeText(csv).then(done, () => { ta.select(); document.execCommand('copy'); done(); }); } catch (e) { ta.select(); document.execCommand('copy'); done(); }
  });
};
