// ---------- Software Lab Manual illustrations ----------
// Static figures drawn with the same helpers and theme colors as the study guides.
function fig(el, title, w, h, inner, cap) {
  const p = 'f' + (WID++) + '_';
  el.classList.add('figure');
  el.innerHTML = `<div class="wtitle">${title}</div><div class="figsvg">${svg(w, h, p, inner(p))}</div>${cap ? `<p class="small">${cap}</p>` : ''}`;
}
const BOX = (x, y, w, h, lines, o = {}) => R(x, y, w, h, {fill: o.fill || 'var(--panel)', c: o.c || C.edge, rx: o.rx ?? 8, sw: o.sw}) + lines.map((s, i) => T(x + w / 2, y + h / 2 + (i - (lines.length - 1) / 2) * 16 + 4, s, {a: 'middle', fs: o.fs || 13, w: i === 0 ? (o.bw || 600) : 400, c: i === 0 ? (o.tc || C.ink) : C.quiet})).join('');
const PATH = (d, o = {}) => `<path d="${d}" fill="${o.fill || 'none'}" fill-opacity="${o.fo ?? 1}" stroke="${o.c || C.edge}" stroke-width="${o.sw || 1.25}" ${o.dash ? `stroke-dasharray="${o.dash}"` : ''} ${o.me ? `marker-end="url(#${o.me})"` : ''}/>`;
// dimension line with end ticks and a label
const DIM = (x1, y1, x2, y2, label, p, o = {}) => {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, vert = Math.abs(x2 - x1) < 1;
  return L(x1, y1, x2, y2, {c: o.c || C.acc, ms: p + 'a', me: p + 'a'}) + (vert ? T(mx + 6, my + 4, label, {fs: 12, c: o.c || C.acc}) : T(mx, my - 6, label, {fs: 12, a: 'middle', c: o.c || C.acc}));
};

W.fig_workflow = el => fig(el, 'How every lab works: hand first, software second', 720, 190, p => {
  const y = 40, h = 62;
  return BOX(10, y, 130, h, ['1. Hand calc', 'in your logbook']) + L(140, y + 31, 162, y + 31, {me: p + 'e'}) +
    BOX(164, y, 130, h, ['2. Build it', 'in the software']) + L(294, y + 31, 316, y + 31, {me: p + 'e'}) +
    BOX(318, y, 130, h, ['3. Compare', 'both answers']) + L(448, y + 31, 470, y + 31, {me: p + 'e'}) +
    BOX(472, y - 6, 110, h + 12, ['Agree within', 'tolerance?'], {c: C.acc, bw: 400, tc: C.ink}) +
    L(582, y + 31, 604, y + 31, {c: C.acc, me: p + 'a'}) + T(593, y + 22, 'yes', {fs: 11.5, a: 'middle', c: C.acc}) +
    BOX(606, y, 104, h, ['4. Write-up', 'half a page']) +
    PATH(`M527 ${y + h + 6} L527 150 L229 150 L229 ${y + h + 2}`, {c: C.acc2, me: p + 'b'}) + T(378, 168, 'no: find the error (units, a constant, a sign, a wrong cell), fix it, compare again', {fs: 12, a: 'middle', c: C.acc2}) + T(533, 140, 'no', {fs: 11.5, c: C.acc2});
}, 'The disagreement step is where most of the learning happens. In industry, a tool is not trusted until it matches a hand check on a simple case.');

W.fig_sw1 = el => fig(el, 'SW-1: the ANSI B sheet, border and title block', 720, 430, p => {
  const k = 36, ox = 84, oy = 14, W2 = 17 * k, H2 = 11 * k;
  const bx = ox + W2 - 0.5 * k - 6.5 * k, by = oy + H2 - 0.5 * k - 2 * k, tw = 6.5 * k, th = 2 * k;
  const cell = (x, y, w, h, lab, val) => R(x, y, w, h, {rx: 0, c: C.ink, sw: 1}) + T(x + 3, y + 8, lab, {fs: 7.5, c: C.quiet}) + T(x + 4, y + h - 3, val, {fs: 10.5, c: C.acc, w: 600});
  const legend = [['OUTLINE 0.50 mm', ''], ['HIDDEN 0.25 mm', '8 5'], ['CENTER 0.18 mm', '18 4 3 4'], ['DIMENSIONS 0.18 mm', '']];
  return R(ox, oy, W2, H2, {rx: 0, c: C.grid}) + R(ox + 0.5 * k, oy + 0.5 * k, W2 - k, H2 - k, {rx: 0, c: C.ink, sw: 2}) +
    cell(bx, by, tw, 0.75 * k, 'TITLE', 'PUSHROD, FRONT LEFT') +
    cell(bx, by + 0.75 * k, tw * 0.6, 0.6 * k, 'PART_NO', 'VDE-001') + cell(bx + tw * 0.6, by + 0.75 * k, tw * 0.4, 0.6 * k, 'REV', 'A') +
    cell(bx, by + 1.35 * k, tw * 0.3, 0.65 * k, 'DRAWN_BY', 'A. BRYANT') + cell(bx + tw * 0.3, by + 1.35 * k, tw * 0.22, 0.65 * k, 'DATE', '09/02') +
    cell(bx + tw * 0.52, by + 1.35 * k, tw * 0.16, 0.65 * k, 'SCALE', '1:2') + cell(bx + tw * 0.68, by + 1.35 * k, tw * 0.32, 0.65 * k, 'MATERIAL', '4130 TUBE') +
    T(bx + tw, by - 8, 'VDE_TITLEBLOCK (block with 7 attributes)', {fs: 12, c: C.quiet, a: 'end'}) +
    legend.map(([n, d], i) => { const y = oy + 1.2 * k + i * 34; return L(ox + k, y, ox + 4 * k, y, {c: C.ink, sw: [3, 1.6, 1.1, 1.1][i], dash: d, me: i === 3 ? p + 'i' : '', ms: i === 3 ? p + 'i' : ''}) + T(ox + 4.3 * k, y + 4, n, {fs: 12}); }).join('') +
    T(ox + k, oy + 0.95 * k, 'Layer line samples', {fs: 12, w: 600, c: C.quiet}) +
    DIM(ox, oy + H2 + 14, ox + W2, oy + H2 + 14, '17.00 in (ANSI B)', p, {c: C.quiet}) +
    DIM(ox - 20, oy, ox - 20, oy + H2, '', p, {c: C.quiet}) + T(4, oy + H2 / 2 + 4, '11.00 in', {fs: 12, c: C.quiet}) +
    T(ox + 0.5 * k + 6, oy + H2 - 0.5 * k - 8, 'border: 0.5 in inside the paper edge', {fs: 12, c: C.quiet});
}, 'Blue text is what a filled-in drawing looks like after you double-click the block and type the attribute values. Line weights are drawn heavier here than they print.');

W.fig_sw2 = el => fig(el, 'SW-2: package layout, side view (sample data)', 720, 340, p => {
  const k = 3.5, x = xin => 50 + xin * k, gy = 262, z = zin => gy - zin * k;
  const rA = x(36), fA = x(136), tireR = 12.5 * k;
  const body = `M${x(0)} ${z(4.75 + 2)} L${x(0)} ${z(30)} Q${x(4)} ${z(36)} ${x(20)} ${z(37)} L${x(58)} ${z(40)} L${x(80)} ${z(52)} L${x(112)} ${z(52)} L${x(132)} ${z(38)} L${x(170)} ${z(33)} Q${x(176)} ${z(30)} ${x(176)} ${z(22)} L${x(176)} ${z(4)} L${x(136)} ${z(4)} L${x(36)} ${z(4.75)} Z`;
  return L(30, gy, 700, gy, {c: C.grid}) + PATH(body, {c: C.ink, sw: 1.8, fill: C.tint, fo: 0.6}) +
    CIRC(rA, z(12.5), tireR, {c: C.ink, sw: 1.8, fill: 'var(--panel)'}) + CIRC(fA, z(12.5), tireR, {c: C.ink, sw: 1.8, fill: 'var(--panel)'}) +
    L(rA, z(12.5) - tireR - 10, rA, gy + 8, {c: C.acc2, dash: '12 3 3 3'}) + L(fA, z(12.5) - tireR - 10, fA, gy + 8, {c: C.acc2, dash: '12 3 3 3'}) +
    CG(x(91), z(18)) + T(x(91) + 12, z(18) - 10, 'CG', {fs: 12, w: 600}) +
    DIM(rA, gy + 26, fA, gy + 26, 'wheelbase 100.000', p) + DIM(x(0), gy + 26, rA, gy + 26, '36', p) + DIM(fA, gy + 26, x(176), gy + 26, '40', p) +
    DIM(x(91), z(18) + 9, x(91), gy, '', p) + T(x(91) + 6, z(9), '18.0 (CG height)', {fs: 12, c: C.acc}) +
    DIM(x(91), 70, fA, 70, '45.0 behind front axle', p) + L(x(91), 62, x(91), z(18) - 10, {c: C.grid, dash: '3 3'}) + L(fA, 62, fA, z(12.5) - tireR - 10, {c: C.grid, dash: '3 3'}) +
    T(x(176) + 6, z(4) + 4, '4.00', {fs: 12, c: C.acc}) + T(x(0) - 6, z(4.75) + 4, '4.75', {fs: 12, c: C.acc, a: 'end'}) +
    T(36, 26, 'Front of car →', {fs: 12, c: C.quiet}) + T(690, 26, 'Rake = 4.75 − 4.00 = 0.75 in → tan⁻¹(0.75/100) = 0.43°', {fs: 12, c: C.quiet, a: 'end'});
}, 'Layers: car and tires on OUTLINE, axle lines on CENTER (red dash-dot), dimensions on DIMENSIONS. Everything is drawn at full size in Model space; the viewport scales it to 1:20 on paper.');

W.fig_sw3 = el => fig(el, 'SW-3: what your front panel and block diagram should look like', 720, 360, p => {
  const ctl = (x, y, lab, val) => T(x, y, lab, {fs: 11.5}) + R(x, y + 5, 90, 24, {rx: 3, fill: 'var(--bg)', c: C.edge}) + T(x + 84, y + 22, val, {fs: 12.5, a: 'end'}) + R(x - 14, y + 5, 12, 24, {rx: 2, fill: C.tint});
  const ind = (x, y, lab, val) => T(x, y, lab, {fs: 11.5}) + R(x, y + 5, 90, 24, {rx: 3, fill: C.tint, c: C.edge}) + T(x + 84, y + 22, val, {fs: 12.5, a: 'end', w: 600});
  const panel = R(10, 10, 330, 340, {rx: 6, fill: 'var(--panel)'}) + R(10, 10, 330, 24, {rx: 6, fill: C.tint}) + T(20, 27, 'SW03_Calculator.vi Front Panel', {fs: 12, w: 600}) +
    R(26, 46, 66, 22, {rx: 4, fill: 'var(--panel)', c: C.ink}) + T(59, 62, 'Units', {fs: 12, a: 'middle', w: 600}) + R(92, 46, 66, 22, {rx: 4, fill: C.tint}) + T(125, 62, 'Vector', {fs: 12, a: 'middle', c: C.quiet}) +
    R(26, 68, 298, 230, {rx: 0}) + ctl(54, 92, 'Speed (mph)', '60') + ind(200, 92, 'Speed (ft/s)', '88.00') + ind(200, 140, 'Speed (m/s)', '26.82') + ind(200, 188, 'Speed (km/h)', '96.56') +
    ctl(54, 236, 'Force (lb)', '1000') + ind(200, 236, 'Force (N)', '4448.2') + R(250, 308, 74, 28, {rx: 5, fill: C.acc2, fo: 0.25, c: C.acc2}) + T(287, 327, 'STOP', {fs: 12, a: 'middle', w: 600}) +
    T(26, 318, 'white = control (input)', {fs: 11, c: C.quiet}) + T(26, 334, 'gray = indicator (output)', {fs: 11, c: C.quiet});
  const term = (x, y, s, out) => R(x, y, 46, 20, {rx: 2, fill: out ? 'var(--panel)' : C.acc2, fo: out ? 1 : 0.18, c: C.acc2, sw: out ? 1 : 2}) + T(x + 23, y + 14, s, {fs: 11, a: 'middle'});
  const mult = (x, y) => PATH(`M${x} ${y - 14}L${x + 24} ${y}L${x} ${y + 14}Z`, {fill: 'var(--panel)', c: C.ink}) + T(x + 8, y + 4, '×', {fs: 12});
  const wire = (x1, y1, x2, y2) => PATH(`M${x1} ${y1} L${(x1 + x2) / 2} ${y1} L${(x1 + x2) / 2} ${y2} L${x2} ${y2}`, {c: C.acc2, sw: 2});
  const diag = R(356, 10, 354, 340, {rx: 6, fill: 'var(--panel)'}) + R(356, 10, 354, 24, {rx: 6, fill: C.tint}) + T(366, 27, 'Block Diagram (Ctrl+E)', {fs: 12, w: 600}) +
    R(370, 44, 326, 294, {rx: 4, c: C.quiet, sw: 5, fill: 'none'}) + T(380, 62, 'While Loop', {fs: 11, c: C.quiet}) +
    term(384, 80, 'mph', false) + wire(430, 90, 520, 90) + mult(520, 90) + R(470, 108, 54, 18, {rx: 2, fill: C.tint, c: C.acc2}) + T(497, 121, '1.46667', {fs: 10.5, a: 'middle'}) + wire(524, 117, 520, 98) + wire(544, 90, 620, 90) + term(620, 80, 'ft/s', true) +
    term(384, 160, 'F', false) + term(384, 196, 'deg', false) + R(470, 148, 180, 104, {rx: 2, fill: C.tint, fo: 0.4, c: C.ink, sw: 2}) + T(476, 162, 'Formula Node', {fs: 10.5, c: C.quiet}) +
    ['float64 rad = d*3.14159/180;', 'Fx = -F*sin(rad);', 'Fy = F*cos(rad);', 'M = sqrt(Fx**2+Fy**2);'].map((s, i) => T(480, 182 + i * 17, s, {fs: 11})).join('') +
    wire(430, 170, 470, 170) + wire(430, 206, 470, 206) + term(654, 162, 'Fx', true) + term(654, 196, 'Fy', true) + term(654, 230, '|F|', true) +
    T(384, 290, 'Wait (ms) 100', {fs: 11, c: C.quiet}) + R(640, 300, 40, 26, {rx: 13, c: C.acc2, sw: 2}) + T(660, 318, 'stop', {fs: 10.5, a: 'middle'}) + term(574, 303, 'STOP', false) + wire(620, 313, 640, 313);
  return panel + diag;
}, 'Data flows left to right along the orange wires (orange = floating-point numbers). A node runs as soon as all its inputs have arrived, which is why LabVIEW is called a dataflow language.');

W.fig_sw4 = el => fig(el, 'SW-4: corner-weight front panel with the sample readings', 720, 340, p => {
  const cx = 200, cy = 170;
  const corner = (x, y, lab, v) => T(x, y, lab, {fs: 12, w: 600}) + R(x, y + 6, 80, 26, {rx: 3, fill: 'var(--bg)'}) + T(x + 74, y + 24, v + ' lb', {fs: 13, a: 'end'});
  const ind = (y, lab, v, hi) => T(420, y, lab, {fs: 12.5}) + R(600, y - 17, 100, 24, {rx: 3, fill: hi ? C.acc : C.tint, fo: hi ? 0.18 : 1}) + T(694, y, v, {fs: 13, a: 'end', w: 600});
  return R(10, 10, 700, 320, {rx: 6, fill: 'var(--panel)'}) + T(24, 32, 'SW04_CornerWeights.vi', {fs: 12, w: 600, c: C.quiet}) +
    R(cx - 55, cy - 95, 110, 190, {rx: 30, c: C.ink, sw: 1.5}) + T(cx, cy - 102, 'front', {fs: 11, a: 'middle', c: C.quiet}) +
    [[-70, -70], [70, -70], [-70, 70], [70, 70]].map(([dx, dy]) => R(cx + dx - 12, cy + dy - 22, 24, 44, {rx: 5, fill: C.edge, fo: 0.4})).join('') +
    L(cx + 70, cy - 70, cx - 70, cy + 70, {c: C.acc, sw: 2.5, dash: '6 4'}) + T(cx + 6, cy + 4, 'cross', {fs: 11, c: C.acc}) + CG(cx - 2.4, cy - 18) +
    corner(30, 60, 'LF', 820) + corner(290, 60, 'RF', 830) + corner(30, 240, 'LR', 690) + corner(290, 240, 'RR', 660) +
    ind(70, 'Total', '3000 lb') + ind(102, 'Front %', '55.00 %') + ind(134, 'Left %', '50.33 %') + ind(166, 'Cross % (RF + LR)', '50.67 %', true) +
    ind(198, 'CG behind front axle', '45.00 in') + ind(230, 'Lateral CG', '−0.20 in') + ind(262, 'Weight to move', '20 lb', true) +
    T(420, 300, 'Instruction:', {fs: 12.5}) + T(500, 300, 'Lower the RF or LR perch', {fs: 12.5, w: 600, c: C.acc}) + CIRC(696, 318, 7, {fill: C.grid, c: C.edge}) + T(684, 322, 'On target (off)', {fs: 11, a: 'end', c: C.quiet});
}, 'The dashed diagonal is the cross weight: RF + LR. The LED stays gray until cross % is within ±0.3 of the target.');

W.fig_sw5 = el => fig(el, 'SW-5: the load case, the section, and the failure mode the stress study misses', 720, 350, p => {
  const x0 = 60, x1 = 440, y = 70, hh = 18, b1 = 400;
  const hatch = Array.from({length: 7}, (_, i) => L(x0 - 16, y - 24 + i * 9, x0, y - 32 + i * 9, {c: C.quiet})).join('');
  return T(24, 30, 'Static stress study: fixed end, 924 lb along the axis', {fs: 13, w: 600}) +
    L(x0, y - 30, x0, y + 30, {c: C.ink, sw: 2}) + hatch + R(x0, y - hh / 2, x1 - x0, hh, {rx: 2, fill: C.acc, fo: 0.35, c: C.ink}) +
    L(x1 + 80, y, x1 + 4, y, {c: C.acc2, sw: 2.5, me: p + 'b'}) + T(x1 + 20, y - 10, '924 lb', {fs: 13, w: 600, c: C.acc2}) +
    DIM(x0, y + 34, x1, y + 34, 'L = 15.00 in', p, {c: C.quiet}) + T(x0, y + 66, 'Von Mises ≈ 8,940 psi along the whole tube (uniform color).', {fs: 12, c: C.quiet}) + T(x0, y + 82, 'Ignore the spike right at the fixed face: a perfectly rigid support is not real.', {fs: 12, c: C.quiet}) +
    CIRC(630, 80, 46, {c: C.ink, sw: 2, fill: C.acc, fo: 0.35}) + CIRC(630, 80, 37.5, {c: C.ink, sw: 1.5, fill: 'var(--panel)'}) + T(630, 146, 'Ø0.625 OD, 0.058 wall', {fs: 12, a: 'middle'}) + T(630, 162, 'A = 0.1033 in²', {fs: 12, a: 'middle', c: C.quiet}) +
    T(24, 210, 'Buckling (Euler, pinned at both ends)', {fs: 13, w: 600}) +
    CIRC(x0, 270, 5, {fill: C.ink}) + CIRC(b1, 270, 5, {fill: C.ink}) + L(x0, 270, b1, 270, {c: C.grid, dash: '4 4'}) +
    PATH(`M${x0} 270 Q${(x0 + b1) / 2} 200 ${b1} 270`, {c: C.acc2, sw: 2.5}) + L(b1 + 70, 270, b1 + 8, 270, {c: C.acc2, sw: 2.5, me: p + 'b'}) + T(b1 + 14, 258, 'Pcr = 5,470 lb', {fs: 12.5, w: 600, c: C.acc2}) +
    T(x0, 304, 'At Pcr the straight rod bows sideways and collapses,', {fs: 12, c: C.quiet}) + T(x0, 320, 'even though the stress (about 53,000 psi) is still below yield.', {fs: 12, c: C.quiet}) +
    [['Yield SF', 7.1, C.acc], ['Buckling SF', 5.9, C.acc2], ['Buckling SF, 0.035 wall', 4.0, C.acc2]].map(([n, v, c], i) => R(560, 205 + i * 46, v * 18, 24, {rx: 3, fill: c, fo: 0.3, c}) + T(560, 200 + i * 46, n, {fs: 11.5}) + T(565 + v * 18, 222 + i * 46, v.toFixed(1), {fs: 12, w: 600})).join('');
}, 'The lowest safety factor decides the part. Here buckling (5.9) controls, not strength (7.1), and a thinner wall makes buckling much worse.');

W.fig_sw6 = el => fig(el, 'SW-6: the mass model as weights along the car, and the CG shift from moving the battery', 720, 380, p => {
  const x = xi => 96 + xi * 4.6, ay = 190, rows = [52, 80, 108];
  const parts = [['Battery', 45, -14, 0, C.acc], ['Engine', 420, -8, 1], ['Front unsprung', 190, 0, 2], ['Transmission', 110, 22, 0], ['Chassis and body', 1100, 48, 1], ['Seats', 120, 62, 0], ['Driver', 180, 64, 2], ['Fuel', 95, 92, 0], ['Rear axle', 160, 100, 1, null, -4], ['Rear unsprung', 180, 100, 2, null, 4]];
  const arrows = parts.map(([n, w, xi, r, c, off = 0]) => { const X = x(xi) + off, col = c || C.ink;
    return L(X, ay, X, ay + w * 0.1, {c: col, sw: 2.2, me: p + (c ? 'a' : 'i')}) + L(X, rows[r] + 6, X, ay - 2, {c: C.grid, dash: '2 3'}) + T(X, rows[r], `${n} ${w}`, {fs: 11, a: 'middle', c: c || C.quiet}); }).join('');
  return L(x(-22), ay, x(118), ay, {c: C.ink, sw: 1.5}) + [0, 100].map(xi => L(x(xi), 30, x(xi), 330, {c: C.acc2, dash: '12 3 3 3'}) + T(x(xi), 24, xi ? 'rear axle x = 100' : 'front axle x = 0', {fs: 11.5, a: 'middle', c: C.acc2})).join('') +
    arrows + L(x(110), ay, x(110), ay + 4.5, {c: C.acc, sw: 2.2, me: p + 'a', dash: '3 2'}) + T(x(110), rows[0], 'Battery moved', {fs: 11, a: 'middle', c: C.acc}) + L(x(110), rows[0] + 6, x(110), ay - 2, {c: C.grid, dash: '2 3'}) +
    PATH(`M${x(-14)} ${ay + 16} Q${x(48)} ${ay + 150} ${x(110)} ${ay + 16}`, {c: C.acc, dash: '5 4', me: p + 'a'}) +
    CG(x(43.43), ay) + CIRC(x(45.58), ay, 8, {c: C.acc, sw: 2}) +
    T(x(43.43) - 14, ay - 14, 'CG 43.43', {fs: 12, w: 600, a: 'end'}) + T(x(45.58) + 14, ay - 14, '45.58 in', {fs: 12, w: 600, c: C.acc}) +
    T(24, 350, 'Arrow length is proportional to weight (heaviest: chassis and body, 1100 lb). Positions are x, in inches behind the front axle.', {fs: 11.5, c: C.quiet}) +
    T(24, 368, 'The 45 lb battery moves 124 in, from 14 in ahead of the front axle into the trunk. The whole 2600 lb car\'s CG moves 2.15 in back.', {fs: 11.5, c: C.quiet});
}, 'Δx = w·d / W = 45 lb × 124 in / 2600 lb = 2.15 in. A small weight moved a long way can shift the CG as much as a big weight moved a little.');

W.fig_sw7 = el => fig(el, 'SW-7: the logged stop: slopes are acceleration, the shaded area is distance', 720, 340, p => {
  const sp = [120, 106, 94, 83, 72, 61, 50].map(v => v * 22 / 15), ox = 60, oy = 290, kx = 160, ky = 1.35;
  const X = t => ox + t * kx, Y = v => oy - v * ky;
  const strips = sp.slice(1).map((v, i) => PATH(`M${X(i * 0.5)} ${oy} L${X(i * 0.5)} ${Y(sp[i])} L${X(i * 0.5 + 0.5)} ${Y(v)} L${X(i * 0.5 + 0.5)} ${oy} Z`, {fill: i % 2 ? C.acc : C.acc, fo: i % 2 ? 0.12 : 0.22, c: C.grid})).join('');
  const area = sp.slice(1).map((v, i) => T(X(i * 0.5 + 0.25), oy - 14, ((v + sp[i]) / 2 * 0.5).toFixed(1), {fs: 11, a: 'middle', c: C.acc})).join('');
  const g = sp.slice(1).map((v, i) => ((v - sp[i]) / 0.5 / 32.174).toFixed(2));
  return strips + area + L(ox, oy, ox + 3.1 * kx, oy, {c: C.ink}) + L(ox, oy, ox, 40, {c: C.ink}) +
    [0, 0.5, 1, 1.5, 2, 2.5, 3].map(t => L(X(t), oy, X(t), oy + 5, {c: C.ink}) + T(X(t), oy + 20, t.toFixed(1), {fs: 11.5, a: 'middle'})).join('') +
    [0, 50, 100, 150].map(v => L(ox - 5, Y(v), ox, Y(v), {c: C.ink}) + T(ox - 9, Y(v) + 4, v, {fs: 11.5, a: 'end'})).join('') +
    T(ox + 1.5 * kx, oy + 38, 'time (s)', {fs: 12, a: 'middle'}) + T(20, 34, 'speed (ft/s)', {fs: 12}) +
    PATH('M' + sp.map((v, i) => `${X(i * 0.5)} ${Y(v)}`).join(' L'), {c: C.ink, sw: 2.2}) + sp.map((v, i) => CIRC(X(i * 0.5), Y(v), 4, {fill: C.ink, c: C.ink})).join('') +
    g.map((a, i) => T(X(i * 0.5 + 0.25) + 6, Y((sp[i] + sp[i + 1]) / 2) - 10, a + ' g', {fs: 11.5, w: 600, c: C.acc2, a: 'middle'})).join('') +
    T(X(3) + 20, 80, 'Strip areas (ft)', {fs: 12, w: 600}) + T(X(3) + 20, 98, 'sum = 367.4 ft', {fs: 12, c: C.acc}) + T(X(3) + 20, 126, 'Slopes (g)', {fs: 12, w: 600}) + T(X(3) + 20, 144, 'steepest first:', {fs: 12, c: C.acc2}) + T(X(3) + 20, 160, 'aero grip fades', {fs: 12, c: C.acc2}) + T(X(3) + 20, 176, 'as speed drops', {fs: 12, c: C.acc2});
}, 'Each orange number is the slope of one segment (Δv/Δt ÷ 32.174). Each blue number is one trapezoid: (v₁ + v₂)/2 × 0.5 s.');

W.fig_sw7b = el => fig(el, 'SW-7: block diagram outline', 720, 262, p => {
  const node = (x, y, w, s, s2) => BOX(x, y, w, s2 ? 44 : 34, s2 ? [s, s2] : [s], {fs: 11.5, bw: 600});
  const arr = (x1, x2, y) => L(x1, y, x2, y, {c: C.acc2, sw: 2, me: p + 'b'});
  return node(10, 30, 120, 'Read Delimited', 'Spreadsheet.vi') + arr(130, 150, 52) + node(152, 35, 104, 'Delete From', 'Array (row 0)') + arr(256, 276, 52) +
    node(278, 18, 96, 'Index Array', 'column 0: t') + node(278, 70, 96, 'Index Array', 'column 1: mph') + arr(374, 396, 92) + node(398, 75, 62, '× 1.46667') +
    R(470, 14, 240, 172, {rx: 4, c: C.quiet, sw: 5}) + T(480, 32, 'For Loop  (N = samples − 1)', {fs: 11, c: C.quiet}) + arr(460, 478, 92) + arr(374, 478, 40) +
    T(482, 58, 'a = (v[i] − v[i−1]) / (t[i] − t[i−1]) / 32.174', {fs: 10.5}) + T(482, 80, 'd = (v[i] + v[i−1]) / 2 × Δt', {fs: 10.5}) + T(482, 102, 'total = total + d', {fs: 10.5}) +
    R(703, 50, 12, 16, {rx: 1, fill: 'var(--panel)', c: C.acc2}) + T(482, 128, '[ ] auto-index tunnel builds the accel array', {fs: 10.5, c: C.quiet}) +
    R(465, 140, 12, 18, {rx: 1, fill: C.acc2, fo: 0.4, c: C.acc2}) + R(703, 140, 12, 18, {rx: 1, fill: C.acc2, fo: 0.4, c: C.acc2}) + T(590, 172, '▲▼ shift register: carries the running total', {fs: 10.5, a: 'middle', c: C.quiet}) +
    node(330, 210, 120, 'XY Graph') + node(470, 210, 110, 'Total distance') + node(600, 210, 110, 'Write Delimited', 'braking_results') +
    L(590, 186, 390, 210, {c: C.acc2, me: p + 'b'}) + L(590, 186, 525, 210, {c: C.acc2, me: p + 'b'}) + L(590, 186, 655, 210, {c: C.acc2, me: p + 'b'});
}, 'Read it left to right: file in, header row out, split the columns, convert units, loop through the samples, then display and save.');

W.fig_sw8 = el => fig(el, 'SW-8: the bracket, the three CAM operations, and why inside-corner radius matters', 720, 450, p => {
  const k = 60, ox = 30, oy = 60, w = 3 * k, h = 2 * k, r = 0.25 * k;
  const part = (x, y, o = {}) => R(x, y, w, h, {rx: r, c: C.ink, sw: 1.6, fill: o.fill || C.tint, fo: 0.7}) + CIRC(x + 0.75 * k, y + h / 2, 0.1875 * k, {c: C.ink, fill: 'var(--panel)'}) + CIRC(x + 2.25 * k, y + h / 2, 0.1875 * k, {c: C.ink, fill: 'var(--panel)'});
  const drawing = T(24, 30, 'Top view (6061, 0.25 in plate)', {fs: 13, w: 600}) + part(ox, oy) + DIM(ox, oy + h + 18, ox + w, oy + h + 18, '3.00', p) + DIM(ox + w + 16, oy, ox + w + 16, oy + h, '2.00', p) +
    T(ox + 0.75 * k, oy - 10, '2× Ø0.375 THRU', {fs: 11.5, a: 'middle', c: C.acc}) + T(ox + w - 4, oy - 6, 'R0.25 TYP', {fs: 11.5, c: C.acc, a: 'end'}) + T(ox, oy + h + 46, 'Holes at x = 0.75 and 2.25, y = 1.00', {fs: 11.5, c: C.quiet});
  const sx = 300, sy = 60, sk = 0.62;
  const mini = (x, y) => `<g transform="translate(${x} ${y}) scale(${sk})">${part(0, 0, {fill: 'var(--panel)'})}</g>`;
  const face = mini(sx, sy) + PATH(`M${sx - 6} ${sy + 8} ${Array.from({length: 6}, (_, i) => `L${i % 2 ? sx - 6 : sx + w * sk + 6} ${sy + 8 + i * 11} L${i % 2 ? sx - 6 : sx + w * sk + 6} ${sy + 19 + i * 11}`).join(' ')}`, {c: C.acc2, sw: 1.6});
  const drill = mini(sx + 140, sy) + [0.75, 2.25].map(xx => L(sx + 140 + xx * k * sk, sy - 30, sx + 140 + xx * k * sk, sy + h * sk / 2, {c: C.acc2, sw: 2, me: p + 'b'})).join('');
  const prof = mini(sx + 280, sy) + R(sx + 280 - 0.1875 * k * sk, sy - 0.1875 * k * sk, w * sk + 0.375 * k * sk, h * sk + 0.375 * k * sk, {rx: (0.25 + 0.1875) * k * sk, c: C.acc2, sw: 1.6, fill: 'none'}).replace('stroke-width="1.6"', 'stroke-width="1.6" stroke-dasharray="5 3"') + CIRC(sx + 280 + w * sk / 2, sy - 0.1875 * k * sk, 0.1875 * k * sk, {c: C.acc2, fill: C.acc2, fo: 0.3});
  const ops = T(sx, 30, 'Operation order', {fs: 13, w: 600}) + face + drill + prof + T(sx + 56, sy + h * sk + 24, '1. Face mill', {fs: 12, a: 'middle', w: 600}) + T(sx + 196, sy + h * sk + 24, '2. Drill', {fs: 12, a: 'middle', w: 600}) + T(sx + 336, sy + h * sk + 24, '3. Profile', {fs: 12, a: 'middle', w: 600}) +
    T(sx + 56, sy + h * sk + 40, 'flat top, true thickness', {fs: 11, a: 'middle', c: C.quiet}) + T(sx + 196, sy + h * sk + 40, 'holes while plate is rigid', {fs: 11, a: 'middle', c: C.quiet}) + T(sx + 336, sy + h * sk + 40, 'cut the outline last', {fs: 11, a: 'middle', c: C.quiet});
  const cz = 2 * k;
  const corner = (x, y, tool, lab, ok) => { const r = 0.25 * cz, t = tool * cz;
    return PATH(`M${x - 34} ${y - 34} L${x + 120} ${y - 34} L${x + 120} ${y} L${x + r} ${y} A${r} ${r} 0 0 0 ${x} ${y + r} L${x} ${y + 120} L${x - 34} ${y + 120} Z`, {fill: C.edge, fo: 0.3, c: 'none'}) +
    PATH(`M${x} ${y + 120} L${x} ${y + r} A${r} ${r} 0 0 1 ${x + r} ${y} L${x + 120} ${y}`, {c: C.ink, sw: 2}) +
    CIRC(x + t, y + t, t, {c: ok ? C.acc : C.acc2, fill: ok ? C.acc : C.acc2, fo: 0.18, sw: 1.6}) + CIRC(x + t, y + t, 2, {fill: ok ? C.acc : C.acc2, c: ok ? C.acc : C.acc2}) +
    (ok ? '' : PATH(`M${x} ${y + r} A${r} ${r} 0 0 1 ${x + r} ${y} L${x + t} ${y} A${t} ${t} 0 0 0 ${x} ${y + t} Z`, {fill: C.acc2, fo: 0.75, c: C.acc2})) +
    T(x + 60, y + 70, 'pocket', {fs: 11, c: C.quiet}) + T(x - 28, y - 16, 'part', {fs: 11, c: C.quiet}) +
    T(x - 30, y + 142, lab, {fs: 12, w: 600}) + T(x - 30, y + 158, ok ? 'tool radius 0.1875 < corner R0.25: follows the corner' : 'tool radius 0.375 > corner R0.25: leaves stock (dark)', {fs: 11, c: ok ? C.acc : C.acc2}); };
  return drawing + ops + T(24, 248, 'Inside-corner check: a pocket with R0.25 corners', {fs: 13, w: 600}) + corner(70, 290, 0.1875, 'Ø0.375 end mill', true) + corner(410, 290, 0.375, 'Ø0.75 end mill', false);
}, 'Outside corners (like the four on this bracket) can be cut by any size cutter. Inside corners cannot be smaller than the cutter radius, so designers give pockets corner radii that match standard cutters.');

W.fig_sw9 = el => fig(el, 'SW-9: the drawing package, in order', 720, 220, p => {
  const sheet = (x, y, no, t, sw) => R(x, y, 130, 90, {rx: 2, fill: 'var(--panel)', c: C.ink}) + R(x + 6, y + 6, 118, 78, {rx: 0, c: C.grid}) + R(x + 70, y + 64, 54, 20, {rx: 0, c: C.ink, sw: 1}) + T(x + 97, y + 78, no, {fs: 10, a: 'middle', w: 600}) + T(x + 65, y + 112, t, {fs: 11.5, a: 'middle', w: 600}) + T(x + 65, y + 128, sw, {fs: 11, a: 'middle', c: C.quiet});
  return sheet(10, 30, 'VDE-000', 'Cover + drawing list', 'AutoCAD (SW-1 template)') +
    L(44, 50, 104, 50, {c: C.grid}) + L(44, 60, 104, 60, {c: C.grid}) + L(44, 70, 90, 70, {c: C.grid}) +
    sheet(160, 30, 'VDE-001', 'Pushrod', 'Inventor .idw') + L(180, 66, 260, 66, {c: C.ink, sw: 4}) + CIRC(280, 60, 8, {c: C.ink}) +
    sheet(310, 30, 'VDE-002', 'Package layout', 'AutoCAD (SW-2)') + CIRC(340, 74, 8, {c: C.ink}) + CIRC(395, 74, 8, {c: C.ink}) + PATH('M330 64 L345 46 L385 46 L405 64 Z', {c: C.ink}) +
    sheet(460, 30, 'VDE-003', 'Shock bracket', 'Designcenter (SW-8)') + R(480, 44, 52, 34, {rx: 5, c: C.ink}) + CIRC(492, 61, 4, {c: C.ink}) + CIRC(520, 61, 4, {c: C.ink}) +
    L(596, 75, 628, 75, {c: C.acc, sw: 2, me: p + 'a'}) + R(632, 40, 78, 72, {rx: 6, fill: C.acc, fo: 0.15, c: C.acc}) + T(671, 72, 'one', {fs: 12, a: 'middle', w: 600}) + T(671, 88, 'combined PDF', {fs: 11, a: 'middle'}) +
    T(10, 200, 'Every sheet: filled title block, material, units, revision. The cover lists every sheet with its number and revision.', {fs: 12, c: C.quiet});
}, '');

const LABFIGS = true;
