// ---------- storage (works offline; falls back to memory if the browser blocks it) ----------
const store = (() => { let mem = {}; const K = 'vde-program-v1';
  try { mem = JSON.parse(localStorage.getItem(K) || '{}'); } catch (e) { mem = {}; }
  const save = () => { try { localStorage.setItem(K, JSON.stringify(mem)); } catch (e) {} };
  return {get: k => mem[k], set: (k, v) => { mem[k] = v; save(); }, clear: () => { mem = {}; save(); }};
})();

const $ = s => document.querySelector(s);
const main = () => $('#main');
const esc = s => String(s).replace(/[&<>]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;'}[c]));
const cname = c => /^\d/.test(c) ? 'VDE ' + c : c;
const courseBy = code => COURSES.find(c => c[0] === code);

function mountWidgets(root) { root.querySelectorAll('.widget[data-w]').forEach(el => { const fn = W[el.dataset.w]; if (fn) fn(el); else el.textContent = 'Missing tool: ' + el.dataset.w; }); }

// ---------- navigation ----------
function buildNav() {
  const g = GUIDES.map(([id, t]) => `<a href="#guide/${id}/0" data-sec="guide/${id}">${t}</a>`).join('');
  const q = QUIZZES.map(z => `<a href="#quiz/${z.id}" data-sec="quiz/${z.id}">${z.title}</a>`).join('');
  const s1 = PAGES.s1.map((s, i) => `<a href="#s1/${i}" data-sec="s1/${i}">${s.title.replace(/\s*\(.*\)/, '')}</a>`).join('');
  const labs = PAGES.labs.map((s, i) => `<a href="#labs/${i}" data-sec="labs/${i}">${i ? s.title.split(':')[0] : 'Overview and schedule'}</a>`).join('');
  $('#nav').innerHTML = `<a href="#home" data-sec="home">Home</a><a href="#map" data-sec="map">Program Map</a><a href="#grad" data-sec="grad">Graduation &amp; Texts</a>
  <div class="navh">Semester 1 Coursework</div>${s1}<div class="navh">Software Labs</div>${labs}<div class="navh">Study Guides</div>${g}<div class="navh">Practice</div><a href="#sims" data-sec="sims">Simulations</a><a href="#tools" data-sec="tools">Lab Tools (all calculators)</a>${q}<div class="navh">You</div><a href="#progress" data-sec="progress">Progress</a>`;
}
function setActive(h) { document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('on', h.startsWith(a.dataset.sec))); }

function route() {
  const h = (location.hash || '#home').slice(1), parts = h.split('/');
  setActive(h); window.scrollTo(0, 0); document.body.classList.remove('navopen');
  if (parts[0] === 'home') return pageSections('Vehicle Dynamics & Motorsport Engineering', PAGES.home, 'A four-year program, built for a student starting from ET102, PHY120 and ENG110.');
  if (parts[0] === 'grad') return pageSections('Graduation requirements, grading and texts', PAGES.grad);
  if (parts[0] === 'map') return pageMap(parts[1]);
  if (parts[0] === 's1') return pageS1(+parts[1] || 0);
  if (parts[0] === 'labs') return pageLabs(+parts[1] || 0);
  if (parts[0] === 'guide') return pageGuide(parts[1], +parts[2] || 0);
  if (parts[0] === 'tools') return pageTools(parts[1]);
  if (parts[0] === 'sims') return pageSims(parts[1]);
  if (parts[0] === 'quiz') return pageQuiz(parts[1]);
  if (parts[0] === 'progress') return pageProgress();
  pageSections('Not found', []);
}

function pageSections(title, secs, lead) {
  main().innerHTML = `<h1>${title}</h1>${lead ? `<p class="lead">${lead}</p>` : ''}${secs.map(s => `<section><h2>${s.title}</h2>${s.html}</section>`).join('')}`;
  mountWidgets(main());
}

// ---------- program map ----------
function pageMap(sel) {
  let html = `<h1>Program Map</h1><p class="lead">39 courses, 129 credits, 8 semesters. Click any course to see what it needs first (orange) and what it unlocks (blue).</p>
  <div class="taken"><b>Already completed:</b> <span class="chip done">ET102</span><span class="chip done">PHY120 / PHY120L</span><span class="chip done">ENG110</span></div><div class="map">`;
  for (let y = 1; y <= 4; y++) {
    html += `<div class="year"><div class="yh"><b>Year ${y}</b><span>${YEARS[y]}</span></div>`;
    for (const s of [2 * y - 1, 2 * y]) {
      const cs = COURSES.filter(c => c[3] === s), cr = cs.reduce((a, c) => a + c[2], 0);
      html += `<div class="sem"><div class="sh">Semester ${s} · ${cr} cr<small>${SEMESTERS[s]}</small></div>${cs.map(c => `<button class="course" data-c="${c[0]}"><b>${c[0]}</b> ${c[1]}<i>${c[2]} cr</i></button>`).join('')}</div>`;
    }
    html += '</div>';
  }
  html += `</div><div id="detail" class="detail"><p>Select a course above.</p></div>`;
  main().innerHTML = html;
  main().querySelectorAll('.course').forEach(b => b.addEventListener('click', () => showCourse(b.dataset.c)));
  showCourse(sel || '103');
}
function showCourse(code) {
  const c = courseBy(code); if (!c) return;
  const pre = c[4], post = COURSES.filter(x => x[4].includes(code)).map(x => x[0]);
  const btn = main().querySelector(`.course[data-c="${code}"]`); if (btn) btn.closest('.year').after($('#detail'));
  main().querySelectorAll('.course').forEach(b => { b.classList.toggle('sel', b.dataset.c === code); b.classList.toggle('pre', pre.includes(b.dataset.c)); b.classList.toggle('post', post.includes(b.dataset.c)); });
  const chip = (x, cls) => courseBy(x) ? `<a class="chip ${cls}" href="#map/${x}">${cname(x)}</a>` : `<span class="chip done">${x}</span>`;
  const guide = {'101': 'g101', '102': 'g102', '103': 'g103', '104L': 'g104', '105': 'g105'}[code];
  $('#detail').innerHTML = `<h2>${cname(c[0])} ${c[1]}</h2><p class="meta">Semester ${c[3]} · ${c[2]} credits</p><p><b>What it covers:</b> ${c[5]}</p><p><b>Why it sits here:</b> ${c[6]}</p>
   <p><b>Needs first:</b> ${pre.length ? pre.map(x => chip(x, 'pre')).join(' ') : 'nothing'}</p><p><b>Unlocks:</b> ${post.length ? post.map(x => chip(x, 'post')).join(' ') : 'graduation'}</p>${guide ? `<p><a class="btn" href="#guide/${guide}/0">Open the study guide</a></p>` : ''}`;
}

// ---------- semester 1 ----------
function pageS1(i) {
  const secs = PAGES.s1, s = secs[i];
  main().innerHTML = `<p class="crumb">Semester 1 Coursework</p><h1>${s.title}</h1><div class="tabs">${secs.map((x, k) => `<a class="${k === i ? 'on' : ''}" href="#s1/${k}">${k ? x.title.split(' ').slice(0, 3).join(' ') : 'At a glance'}</a>`).join('')}</div><section>${s.html}</section>${pager('s1', i, secs.length)}`;
  mountWidgets(main());
}
function pager(base, i, n) { return `<div class="pager">${i > 0 ? `<a class="btn ghost" href="#${base}/${i - 1}">← Previous</a>` : '<span></span>'}${i < n - 1 ? `<a class="btn" href="#${base}/${i + 1}">Next →</a>` : '<span></span>'}</div>`; }

// ---------- software labs ----------
function pageLabs(i) {
  const secs = PAGES.labs, s = secs[i], key = 'lab-' + i, done = !!store.get('u:' + key);
  main().innerHTML = `<p class="crumb">Software Lab Manual · LabVIEW 2021 · AutoCAD 2027 · Inventor 2025 · Designcenter 2606</p><h1>${s.title}</h1><div class="tabs">${secs.map((x, k) => `<a class="${k === i ? 'on' : ''} ${k && store.get('u:lab-' + k) ? 'ok' : ''}" href="#labs/${k}">${k ? x.title.split(' ')[0] : 'Overview'}</a>`).join('')}</div><section class="guide">${s.html}</section>${i ? `<label class="donebox"><input type="checkbox" ${done ? 'checked' : ''} id="donebox"> I finished this lab and matched the expected results</label>` : ''}${pager('labs', i, secs.length)}`;
  const db = $('#donebox'); if (db) db.addEventListener('change', e => { store.set('u:' + key, e.target.checked); route(); });
  mountWidgets(main());
}

// ---------- study guides ----------
function pageGuide(id, i) {
  const secs = PAGES[id], title = GUIDES.find(g => g[0] === id)[1], s = secs[i], key = `${id}-${i}`, done = !!store.get('u:' + key);
  const quiz = QUIZZES.find(q => q.id === 'q' + id.slice(1));
  main().innerHTML = `<p class="crumb">Study Guide · ${title}</p><h1>${s.title}</h1><div class="tabs">${secs.map((x, k) => `<a class="${k === i ? 'on' : ''} ${store.get('u:' + id + '-' + k) ? 'ok' : ''}" href="#guide/${id}/${k}">${x.title.split(':')[0]}</a>`).join('')}${quiz ? `<a href="#quiz/${quiz.id}">Self-test</a>` : ''}</div>
   <section class="guide">${s.html}</section><label class="donebox"><input type="checkbox" ${done ? 'checked' : ''} id="donebox"> I have reworked every problem in this unit on paper</label>${pager('guide/' + id, i, secs.length)}${i === secs.length - 1 && quiz ? `<p style="text-align:right"><a class="btn" href="#quiz/${quiz.id}">Take the ${quiz.title} →</a></p>` : ''}`;
  $('#donebox').addEventListener('change', e => { store.set('u:' + key, e.target.checked); route(); });
  mountWidgets(main());
}

// ---------- tools ----------
function pageTools(sel) {
  main().innerHTML = `<h1>Lab Tools</h1><p class="lead">Every calculator from the study guides in one place. Use them to check homework, never to replace it: show the steps on paper first.</p><div class="toolgrid">${TOOLS.map(([t, w]) => `<a class="${sel === w ? 'on' : ''}" href="#tools/${w}">${t}</a>`).join('')}</div>${sel ? `<div class="widget" data-w="${sel}"></div>` : '<p>Pick a tool above.</p>'}`;
  mountWidgets(main());
}

function pageSims(sel) {
  sel = sel || SIMS[0][1];
  main().innerHTML = `<h1>Simulations</h1><p class="lead">Animated models of the ideas in Semester 1. Press ▶ to run, then change one setting at a time and run again. Predict what will happen before you press the button.</p><div class="toolgrid">${SIMS.map(([t, w]) => `<a class="${sel === w ? 'on' : ''}" href="#sims/${w}">${t}</a>`).join('')}</div><div class="widget" data-w="${sel}"></div>`;
  mountWidgets(main());
}

// ---------- quizzes ----------
function pageQuiz(id) {
  const z = QUIZZES.find(q => q.id === id); if (!z) return;
  main().innerHTML = `<p class="crumb">Quizzes</p><h1>${z.title}</h1><p class="lead">Work each question on paper first. Number answers are checked within a small tolerance. Written answers: compare with the key and mark yourself honestly.</p>
  ${z.qs.map((q, i) => `<div class="q" data-i="${i}"><div class="qn">Question ${i + 1}</div><p>${esc(q.q)}</p>${q.n ? `<div class="nums">${q.n.map(([lab, , , u], k) => `<label>${lab}<span class="in"><input type="number" step="any" data-k="${k}"><i>${u}</i></span><span class="mark" data-m="${k}"></span></label>`).join('')}</div><button class="chk">Check</button>` : `<textarea rows="3" placeholder="Your answer"></textarea><label class="self"><input type="checkbox" class="selfok"> My answer matches the key</label>`} <button class="ghost showkey">Show key</button><div class="key" hidden>${esc(q.key)}</div></div>`).join('')}
  <div class="score"><button class="btn grade">Grade the whole quiz</button><span id="scoreout"></span></div>`;
  const grade = () => {
    let got = 0, tot = 0;
    main().querySelectorAll('.q').forEach(div => {
      const q = z.qs[+div.dataset.i];
      if (q.n) { q.n.forEach(([, ans, tol], k) => { tot++; const inp = div.querySelector(`[data-k="${k}"]`), m = div.querySelector(`[data-m="${k}"]`), val = parseFloat(inp.value); const ok = !isNaN(val) && Math.abs(val - ans) <= tol; if (ok) got++; m.textContent = inp.value === '' ? '' : ok ? '✓' : '✗'; m.className = 'mark ' + (inp.value === '' ? '' : ok ? 'good' : 'bad'); }); }
      else { tot++; if (div.querySelector('.selfok').checked) got++; }
    });
    return [got, tot];
  };
  main().querySelectorAll('.chk').forEach(b => b.addEventListener('click', grade));
  main().querySelectorAll('.showkey').forEach(b => b.addEventListener('click', () => { const k = b.parentElement.querySelector('.key'); k.hidden = !k.hidden; b.textContent = k.hidden ? 'Show key' : 'Hide key'; }));
  main().querySelector('.grade').addEventListener('click', () => { const [g, t] = grade(), pct = Math.round(g / t * 100), best = store.get('q:' + id) || 0; if (pct > best) store.set('q:' + id, pct); $('#scoreout').innerHTML = ` <b>${g} / ${t} (${pct}%)</b> ${pct >= 73 ? 'Passing. ' : 'Below a C. Rework the units you missed, then try again. '}Best: ${Math.max(pct, best)}%`; });
}

// ---------- progress ----------
function pageProgress() {
  let total = 0, done = 0;
  const rows = GUIDES.map(([id, t]) => { const n = PAGES[id].length, d = PAGES[id].filter((_, k) => store.get('u:' + id + '-' + k)).length; total += n; done += d; return `<tr><td><a href="#guide/${id}/0">${t}</a></td><td><div class="bar"><span style="width:${d / n * 100}%"></span></div></td><td>${d} / ${n} units</td></tr>`; }).join('');
  const qs = QUIZZES.map(z => { const s = store.get('q:' + z.id); return `<tr><td><a href="#quiz/${z.id}">${z.title}</a></td><td><div class="bar"><span style="width:${s || 0}%"></span></div></td><td>${s != null ? 'best ' + s + '%' : 'not taken'}</td></tr>`; }).join('');
  const nl = PAGES.labs.length - 1, dl = PAGES.labs.filter((_, k) => k && store.get('u:lab-' + k)).length;
  const labrow = `<tr><td><a href="#labs/0">Software labs SW-1 to SW-${nl}</a></td><td><div class="bar"><span style="width:${dl / nl * 100}%"></span></div></td><td>${dl} / ${nl} labs</td></tr>`;
  main().innerHTML = `<h1>Progress</h1><p class="lead">${done} of ${total} study units finished. Saved in this browser on this computer.</p><h2>Study guides</h2><table class="prog">${rows}</table><h2>Software labs</h2><table class="prog">${labrow}</table><h2>Quizzes</h2><table class="prog">${qs}</table><h2>Updates</h2><p>Content version <b>${window.VDE_VERSION || '?'}</b>${window.VDE_APK ? ` · app version <b>${window.VDE_APK}</b>` : ''}${window.VDE_EXE ? ` · Windows program version <b>${window.VDE_EXE}</b>` : ''}. The program checks for new material every time it opens while you are online.</p><p><button class="ghost" id="chkupd">Check for updates now</button> <span id="updmsg"></span></p><p><button class="ghost" id="reset">Reset all progress</button></p>`;
  $('#chkupd').addEventListener('click', () => { $('#updmsg').textContent = 'Checking...'; if (window.VDE_checkUpdate) window.VDE_checkUpdate(true); else $('#updmsg').textContent = 'Update checks are not available in this copy.'; });
  $('#reset').addEventListener('click', () => { if (confirm('Clear all saved progress and quiz scores?')) { store.clear(); route(); } });
}

// ---------- start ----------
function theme(t) { document.documentElement.dataset.theme = t; store.set('theme', t); try { if (window.VDEApp) window.VDEApp.setTheme(t); } catch (e) {} }
document.addEventListener('DOMContentLoaded', () => {
  buildNav(); theme(store.get('theme') || 'light');
  if (/VDEApp/.test(navigator.userAgent)) { $('#printbtn').style.display = 'none'; document.body.classList.add('inapp'); }
  $('#themebtn').addEventListener('click', () => theme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));
  $('#printbtn').addEventListener('click', () => window.print());
  $('#menubtn').addEventListener('click', () => document.body.classList.toggle('navopen'));
  window.addEventListener('hashchange', route); route();
});
