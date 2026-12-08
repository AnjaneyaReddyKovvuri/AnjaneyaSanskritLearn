/* Sanskrit Sopāna — app logic. Content lives in data/*.js (see README.md). */
{
'use strict';

/* ---------- content index ---------- */
const LEVELS = ((window.SKT && window.SKT.levels) || []).slice().sort((a, b) => a.order - b.order);
const LESSONS = [], BYID = {}, VOC = {};
for (const lv of LEVELS) {
  let i = 0;
  for (const u of lv.units || []) for (const ls of u.lessons) {
    const ref = { ls, u, lv, i: i++ };
    LESSONS.push(ref); BYID[ls.id] = ref;
    for (const v of ls.vocab || []) VOC[v[0]] = { dev: v[0], ia: v[1], en: v[2], lid: ls.id };
  }
}
const lvLessons = lv => LESSONS.filter(r => r.lv === lv);
const hasUnits = lv => !!(lv.units && lv.units.length);

const PASS = 70, EXAM_PASS = 75, DAILY = 50, EXAM_N = 20;
const INT = [0, 0, 1, 2, 4, 8, 16, 32];          // review interval in days, by box
const KEY = 'sanskrit-sopana-v1';
const view = document.getElementById('view');

/* ---------- utilities ---------- */
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const DVRE = /[ऀ-ॿ]+(?:[  ]+[ऀ-ॿ]+)*/g;
const dvh = (h, speak = true) => String(h).replace(DVRE, m => `<span class="dv${speak ? ' say' : ''}">${m}</span>`);
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pad = n => String(n).padStart(2, '0');
const dstr = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const today = () => dstr(new Date());
const plusDays = n => { const d = new Date(); d.setDate(d.getDate() + n); return dstr(d); };
const nice = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }); };
let toastT;
function toast(m) { const t = document.getElementById('toast'); t.textContent = m; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 3500); }

/* ---------- saved state (this browser only) ---------- */
const DEF = { done: {}, exams: {}, xp: 0, streak: { last: '', n: 0 }, day: { d: '', xp: 0 }, srs: {}, opt: { iast: true, rate: 0.8, voice: '', unlock: false, dir: 'sa', sel: '' } };
function merge(s) {
  s = s && typeof s === 'object' ? s : {};
  return { ...DEF, ...s, done: { ...s.done }, exams: { ...s.exams }, srs: { ...s.srs }, streak: { ...DEF.streak, ...s.streak }, day: { ...DEF.day, ...s.day }, opt: { ...DEF.opt, ...s.opt } };
}
function load() { let s = null; try { s = JSON.parse(localStorage.getItem(KEY)); } catch (e) { } return merge(s); }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } }
let S = load();

function addXP(n) {
  const t = today();
  if (S.day.d !== t) S.day = { d: t, xp: 0 };
  S.day.xp += n; S.xp += n;
  if (S.streak.last !== t) { S.streak.n = S.streak.last === plusDays(-1) ? S.streak.n + 1 : 1; S.streak.last = t; }
  save();
}
const streakNow = () => (S.streak.last === today() || S.streak.last === plusDays(-1)) ? S.streak.n : 0;
const todayXP = () => S.day.d === today() ? S.day.xp : 0;

/* ---------- unlocking ---------- */
const examPassed = lv => (S.exams[lv.id] || 0) >= EXAM_PASS;
function levelOpen(lv) {
  if (S.opt.unlock) return true;
  const i = LEVELS.indexOf(lv);
  return i <= 0 || examPassed(LEVELS[i - 1]);
}
function lessonOpen(r) {
  if (S.opt.unlock) return true;
  if (!levelOpen(r.lv)) return false;
  return r.i === 0 || !!S.done[lvLessons(r.lv)[r.i - 1].ls.id];
}
const nextLesson = () => LESSONS.find(r => !S.done[r.ls.id] && lessonOpen(r)) || null;
function currentLevel() {
  const open = LEVELS.filter(l => hasUnits(l) && levelOpen(l));
  return open.find(l => !examPassed(l)) || open[open.length - 1] || LEVELS[0];
}
let SEL = (LEVELS.find(l => l.id === S.opt.sel) || currentLevel()).id;

/* ---------- speech ---------- */
const CAP = window.Capacitor;
const NATIVE = !!(CAP && CAP.isNativePlatform && CAP.isNativePlatform());
const NTTS = NATIVE && CAP.Plugins && CAP.Plugins.TextToSpeech;   // Android app: use the system text-to-speech
const TTS = !NTTS && 'speechSynthesis' in window;
let VOICES = [];
function loadVoices() { try { VOICES = TTS ? speechSynthesis.getVoices() || [] : []; } catch (e) { VOICES = []; } }
function voice() {
  if (S.opt.voice) { const v = VOICES.find(x => x.name === S.opt.voice); if (v) return v; }
  return VOICES.find(v => /^sa/i.test(v.lang)) || VOICES.find(v => /^hi/i.test(v.lang)) || VOICES.find(v => /^(mr|ne)/i.test(v.lang)) || null;
}
let hinted = false;
function say(t) {
  if (NTTS) {
    const text = String(t).replace(/[।॥ऽ]/g, ' ');
    NTTS.stop().catch(() => { }).then(() => NTTS.speak({ text, lang: 'hi-IN', rate: S.opt.rate }))
      .catch(() => { if (!hinted) { hinted = true; toast('Install Hindi voice data in Android Settings → Text‑to‑speech.'); } });
    return;
  }
  if (!TTS) { toast('This browser cannot speak. Read the romanization instead.'); return; }
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(String(t).replace(/[।॥ऽ]/g, ' '));
    const v = voice();
    if (v) { u.voice = v; u.lang = v.lang; }
    else { u.lang = 'hi-IN'; if (!hinted) { hinted = true; toast('No Hindi or Sanskrit voice found. Add one in your system speech settings for better audio.'); } }
    u.rate = S.opt.rate;
    speechSynthesis.speak(u);
  } catch (e) { toast('Audio could not play.'); }
}
const canListen = () => !!NTTS || (TTS && !!voice());
const SPK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>';
const spk = t => `<button class="spk" data-say="${esc(t)}" aria-label="Listen">${SPK}</button>`;

/* ---------- learn (home) ---------- */
function stairs() {
  const n = LEVELS.length, W = 640, x0 = 8, w = (W - 16) / n, base = 330, rise = 42;
  let g = `<rect x="0" y="${base}" width="${W}" height="10" style="fill:var(--fieldink);opacity:.18"/>`;
  LEVELS.forEach((lv, i) => {
    const x = x0 + i * w, y = base - 50 - i * rise, h = base - y;
    const sel = lv.id === SEL, pass = examPassed(lv), open = hasUnits(lv) && levelOpen(lv);
    const fill = sel ? 'var(--bg)' : pass ? 'var(--teal)' : open ? 'var(--field2)' : 'transparent';
    const ink = sel ? 'var(--ink)' : pass ? 'var(--bg)' : 'var(--fieldink)';
    g += `<g class="st" data-act="sel" data-id="${lv.id}" role="button" tabindex="0" aria-label="Level ${lv.id}, ${esc(lv.name)}">
      <rect x="${x}" y="${y}" width="${w - 2}" height="${h}" rx="3" style="fill:${fill};stroke:var(--fieldink);stroke-opacity:${open || pass || sel ? .25 : .45};stroke-dasharray:${open || pass || sel ? 'none' : '4 4'}"/>
      ${open || pass || sel ? `<rect x="${x}" y="${y}" width="${w - 2}" height="6" rx="3" style="fill:#fff;opacity:.35"/><rect x="${x + w - 9}" y="${y + 6}" width="7" height="${h - 6}" style="fill:#000;opacity:.1"/>` : ''}
      <text x="${x + w / 2 - 1}" y="${y + 30}" text-anchor="middle" style="fill:${ink};font-size:22px;font-weight:700">${lv.id}</text>
      <text x="${x + w / 2 - 1}" y="${y + 46}" text-anchor="middle" style="fill:${ink};font-size:12px;opacity:.85">${esc(lv.short || lv.name)}</text>
    </g>`;
    if (sel) {
      const cx = x + w / 2 - 1, cy = y - 8;
      g += `<g aria-hidden="true"><ellipse cx="${cx}" cy="${cy}" rx="16" ry="6" style="fill:var(--redbg)"/><path d="M${cx - 16} ${cy} q16 14 32 0" style="fill:var(--redbg)"/>
        <path class="lamp" d="M${cx} ${cy - 30} q9 14 0 24 q-9 -10 0 -24z" style="fill:#ffde59;stroke:#e07b00;stroke-width:1.5"/></g>`;
    }
  });
  return `<svg class="stairs" viewBox="0 0 ${W} 345" role="group" aria-label="Levels A1 to C2 as a staircase">${g}</svg>`;
}

function renderLearn() {
  const lv = LEVELS.find(l => l.id === SEL) || LEVELS[0];
  const nx = nextLesson(), due = dueList().length, txp = todayXP();
  const nextCard = nx
    ? `<div class="next"><small>Next lesson · ${nx.lv.id} · ${esc(nx.u.title)}</small><h3>${esc(nx.ls.title)} <span class="dv">${esc(nx.ls.sa)}</span></h3>
        <a class="btn" href="#lesson-${nx.ls.id}">${S.done[LESSONS[0].ls.id] ? 'Continue' : 'Start your first lesson'}</a></div>`
    : `<div class="next"><small>All open lessons done</small><h3>Take the level exam to climb the next step</h3><button class="btn" data-act="exam" data-id="${currentLevel().id}">Take the ${currentLevel().id} exam</button></div>`;
  view.innerHTML = `
  <section class="band hero"><div class="wrap">
    <div class="txt"><h1>Learn Sanskrit, one step at a time</h1>
      <p class="dvt"><span class="dv say">संस्कृतं पठामः</span> <span class="ia" style="font-size:16px">saṃskṛtaṃ paṭhāmaḥ — let us learn Sanskrit</span></p></div>
    <div class="pic">${stairs()}</div>
    <div class="ctl">${nextCard}
      <div class="stats">
        <span><b>${S.xp}</b>XP</span>
        <span><b>${streakNow()}</b>day streak</span>
        <a href="#review" style="color:inherit"><b>${due}</b>words to review</a>
      </div>
      <div style="margin-top:10px;max-width:360px"><div class="row" style="justify-content:space-between;font-size:14px"><span>Today’s goal</span><span>${Math.min(txp, DAILY)} / ${DAILY} XP</span></div>
        <div class="meter"><i style="width:${Math.min(100, txp / DAILY * 100)}%"></i></div></div>
    </div>
  </div></section>
  <section class="band" id="lv"><div class="wrap">${levelHtml(lv)}</div></section>`;
}

function levelHtml(lv) {
  const head = `<p class="mute" style="margin:0">Level ${lv.id}</p><h2>${esc(lv.name)} <span class="dv say">${esc(lv.sa)}</span></h2><p class="ia" style="margin-top:-6px">${esc(lv.ia)}</p><p>${esc(lv.blurb)}</p>`;
  if (!hasUnits(lv)) {
    return `<div class="lvhead"><div>${head}<p class="tip">This level is planned. Its lessons will be added after A1 and A2; the outline shows what it will cover.</p></div>
      <div><h3>What this level will cover</h3><ul class="can planned">${lv.outline.map(o => `<li>${dvh(esc(o))}</li>`).join('')}</ul></div></div>`;
  }
  const ls = lvLessons(lv), nd = ls.filter(r => S.done[r.ls.id]).length, open = levelOpen(lv);
  let h = `<div class="lvhead"><div>${head}
      <div class="row" style="justify-content:space-between;font-size:14px;max-width:420px"><span>${nd} of ${ls.length} lessons done</span><span>${Math.round(nd / ls.length * 100)}%</span></div>
      <div class="meter" style="max-width:420px"><i style="width:${nd / ls.length * 100}%"></i></div>
      ${open ? '' : `<p class="tip" style="margin-top:16px">Pass the ${LEVELS[LEVELS.indexOf(lv) - 1].id} exam to open this level, or take this level’s exam below to test out. You can also turn on “Unlock all levels” in Progress.</p>`}
    </div><div><h3>By the end you can</h3><ul class="can">${lv.can.map(c => `<li>${dvh(esc(c))}</li>`).join('')}</ul></div></div>`;
  let n = 0;
  for (const u of lv.units) {
    h += `<div class="unit"><h3>${esc(u.title)} <span class="dv say">${esc(u.sa)}</span> <span class="ia" style="font-size:15px">${esc(u.ia)}</span></h3><div class="lessons">`;
    for (const l of u.lessons) {
      n++;
      const r = BYID[l.id], d = S.done[l.id], ok = lessonOpen(r);
      h += `<button class="les${d ? ' done' : ''}${ok ? '' : ' locked'}" data-act="open" data-id="${l.id}" ${ok ? '' : 'aria-disabled="true"'}>
        <span class="n">${d ? '✓' : n}</span><span><span class="t">${esc(l.title)}</span><span class="s dv">${esc(l.sa)}</span>
        ${d ? `<span class="stars" aria-label="${d.stars} of 3 stars">${'★'.repeat(d.stars)}${'☆'.repeat(3 - d.stars)}</span>` : ''}</span></button>`;
    }
    h += `</div></div>`;
  }
  const best = S.exams[lv.id], all = nd === ls.length;
  h += `<div class="exam"><div><h3 style="margin:0">${lv.id} level exam</h3><span class="mute">${EXAM_N} questions from the whole level · pass with ${EXAM_PASS}% to open the next step${best != null ? ` · best ${best}%` : ''}</span>
      ${examPassed(lv) ? `<div style="margin-top:6px">Certificate earned: <b>${lv.id} ${esc(lv.name)}</b></div>` : ''}</div>
    <button class="btn${all ? '' : ' ghost'}" data-act="exam" data-id="${lv.id}">${examPassed(lv) ? 'Retake exam' : all ? 'Take the exam' : 'Test out of ' + lv.id}</button></div>`;
  return h;
}

/* ---------- lesson page ---------- */
const cell = c => dvh(esc(c));
function block(b) {
  if (typeof b === 'string') return `<p>${dvh(b)}</p>`;
  if (b.tip) return `<p class="tip">${dvh(b.tip)}</p>`;
  if (b.table) {
    const [hd, ...rows] = b.table;
    return `<div class="scroll"><table>${b.cap ? `<caption>${cell(b.cap)}</caption>` : ''}<thead><tr>${hd.map(c => `<th>${cell(c)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${cell(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }
  if (b.ex) return `<ul class="exs">${b.ex.map(([d, i, e]) => `<li><span class="dv say">${esc(d)}</span><br><span class="ia">${esc(i)}</span><br>${esc(e)}</li>`).join('')}</ul>`;
  return '';
}
function renderLesson(r) {
  const { ls, u, lv } = r;
  const nq = (ls.quiz || []).length + Math.max(4, 10 - (ls.quiz || []).length) + ((ls.vocab || []).length >= 4 ? 1 : 0);
  view.innerHTML = `
  <section class="band lhead"><div class="wrap">
    <a class="back" href="#learn">← ${lv.id} · ${esc(u.title)}</a>
    <h1 style="margin-top:12px">${esc(ls.title)}</h1>
    <p style="margin:0"><span class="dv say" style="font-size:1.5em">${esc(ls.sa)}</span> <span class="ia">${esc(ls.ia)}</span></p>
    <p style="margin-bottom:0">${esc(ls.goal || '')}</p>
    ${lessonOpen(r) ? '' : '<p class="tip" style="margin:12px 0 0">You can read this lesson now. It will count once you reach it in order.</p>'}
  </div></section>
  <section class="band"><div class="wrap teach">
    ${ls.teach.map(block).join('')}
    <h2 style="margin-top:28px">Words in this lesson</h2>
    <p class="mute">Tap any Devanagari to hear it.</p>
    <div class="scroll"><table class="vocab"><thead><tr><th>Sanskrit</th><th class="ia">Romanized</th><th>Meaning</th></tr></thead>
    <tbody>${(ls.vocab || []).map(v => `<tr><td><span class="dv say">${esc(v[0])}</span></td><td class="ia">${esc(v[1])}</td><td>${dvh(esc(v[2]))}</td></tr>`).join('')}</tbody></table></div>
    <div class="cta row"><button class="btn" data-act="quiz" data-id="${ls.id}">Start practice</button><span class="mute">about ${nq} questions · pass with ${PASS}%</span></div>
  </div></section>`;
}

/* ---------- question generation ---------- */
function custom(ls) {
  return (ls.quiz || []).map(q => q.t === 'mc' ? { t: 'mc', q: q.q, o: q.o, a: q.o[q.a], x: q.x } : { ...q });
}
const gist = s => String(s).split(/[,;(—]/)[0].trim().toLowerCase();
function others(v, pool, key, n) {
  const seen = new Set([v[key]]), out = [];
  for (const c of shuffle(pool)) {
    if (out.length >= n) break;
    if (seen.has(c[key]) || gist(c[2]) === gist(v[2])) continue;
    seen.add(c[key]); out.push(c[key]);
  }
  return out;
}
function autoItem(type, v, ls, pool) {
  const script = ls.kind === 'script';
  const local = ls.vocab.length >= 4 ? ls.vocab : pool;
  if (type === 'listen' && !canListen()) type = script ? 'iast' : 'mean';
  if (type === 'mean' && script) type = 'iast';
  switch (type) {
    case 'iast': return { t: 'mc', big: v[0], q: 'How is this letter read?', o: [v[1], ...others(v, local, 1, 3)], a: v[1] };
    case 'mean': return { t: 'mc', big: v[0], q: 'What does this mean?', o: [v[2], ...others(v, local, 2, 3)], a: v[2] };
    case 'rev': return { t: 'mc', q: script ? `Which letter is <i>${esc(v[1])}</i>?` : `Which word means “${esc(v[2])}”?`, o: [v[0], ...others(v, local, 0, 3)], a: v[0] };
    case 'listen': return { t: 'listen', say: v[0], o: [v[0], ...others(v, local, 0, 3)], a: v[0] };
    case 'type': return { t: 'type', big: v[0], a: v[1], en: v[2] };
  }
}
function matchItem(ls) {
  const ps = shuffle(ls.vocab).slice(0, 5);
  return { t: 'match', pairs: ps.map(v => [v[0], ls.kind === 'script' ? v[1] : v[2]]) };
}
function autoItems(ls, n, pool) {
  const V = ls.vocab || [];
  if (!V.length) return [];
  const types = ls.kind === 'script' ? ['iast', 'rev', 'listen', 'type', 'iast', 'rev'] : ['mean', 'rev', 'listen', 'type', 'mean', 'rev'];
  const vs = shuffle(V), out = [];
  const t0 = Math.floor(Math.random() * types.length);
  for (let k = 0; k < n; k++) out.push(autoItem(types[(t0 + k) % types.length], vs[k % vs.length], ls, pool));
  return out;
}
function levelPool(lv) { return lvLessons(lv).flatMap(r => r.ls.vocab || []); }

/* ---------- quiz engine ---------- */
let Q = null;
function startQuiz(spec) {
  let items;
  if (spec.kind === 'lesson') {
    const ls = spec.ref.ls, pool = levelPool(spec.ref.lv), c = custom(ls);
    items = shuffle([...c, ...autoItems(ls, Math.max(4, 10 - c.length), pool)]);
    if ((ls.vocab || []).length >= 4) items.push(matchItem(ls));
  } else {
    const lv = spec.lv, pool = levelPool(lv), rs = lvLessons(lv);
    items = shuffle(rs.flatMap(r => [...custom(r.ls), ...autoItems(r.ls, 2, pool)])).slice(0, EXAM_N);
    const words = rs.filter(r => r.ls.kind !== 'script' && (r.ls.vocab || []).length >= 4);
    if (words.length) items.push(matchItem(shuffle(words)[0].ls));
  }
  Q = { spec, q: items.map(it => ({ ...it, s: true })), pos: 0, right: 0, total: items.length, answered: false };
  renderQ();
  window.scrollTo(0, 0);
}
const clean = it => Object.fromEntries(Object.entries(it).filter(([k]) => !k.startsWith('_')));

function renderQ() {
  const it = Q.q[Q.pos];
  Q.answered = false;
  const pct = Q.pos / Q.q.length * 100;
  let body = '';
  if (it.t === 'mc' || it.t === 'listen') {
    it._o = it._o || shuffle(it.o);
    body = it.t === 'listen'
      ? `<p class="q">Listen, then choose what you heard.</p><p><button class="btn teal" data-say="${esc(it.say)}">${SPK} Play again</button></p>`
      : `${it.big ? `<div class="big"><span class="dv">${esc(it.big)}</span>${spk(it.big)}</div>` : ''}<p class="q">${dvh(it.q, false)}</p>`;
    body += `<div class="opts">${it._o.map((x, k) => `<button class="opt" data-act="pick" data-k="${k}"><span class="k">${k + 1}</span><span>${dvh(esc(x), false)}</span></button>`).join('')}</div>`;
  } else if (it.t === 'build') {
    it._bank = it._bank || shuffle([...it.a.split(' '), ...(it.d || [])]);
    it._sel = it._sel || [];
    body = `<p class="q">Build this sentence in Sanskrit:</p><p class="q"><b>${esc(it.en)}</b></p><div id="build"></div>`;
  } else if (it.t === 'type') {
    body = `<div class="big"><span class="dv">${esc(it.big)}</span>${spk(it.big)}</div>
      <p class="q">Write this in Roman letters. Accents like ā or ṣ are optional.</p>
      <input class="inp" id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Your answer">
      <button class="btn" data-act="check">Check</button>`;
  } else if (it.t === 'match') {
    it._L = it._L || shuffle(it.pairs.map((_, i) => i));
    it._R = it._R || shuffle(it.pairs.map((_, i) => i));
    it._m = { l: null, r: null, done: 0, miss: 0 };
    body = `<p class="q">Match the pairs.</p><div class="match">
      <div class="col">${it._L.map((p, k) => `<button class="opt" data-act="m" data-side="l" data-k="${k}"><span class="dv">${esc(it.pairs[p][0])}</span></button>`).join('')}</div>
      <div class="col">${it._R.map((p, k) => `<button class="opt" data-act="m" data-side="r" data-k="${k}">${dvh(esc(it.pairs[p][1]), false)}</button>`).join('')}</div></div>`;
  }
  view.innerHTML = `<section class="band"><div class="quiz">
    <div class="qtop"><button class="btn ghost" data-act="quit">Quit</button><div class="meter" role="progressbar" aria-valuenow="${Math.round(pct)}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div><span class="mute">${Q.pos + 1} / ${Q.q.length}</span></div>
    ${it.s ? '' : '<p class="mute" style="margin-top:-12px">Second try — this one doesn’t change your score.</p>'}
    ${body}
    <div class="fb" id="fb" aria-live="polite"></div>
  </div></section>`;
  if (it.t === 'build') drawBuild(it);
  if (it.t === 'type') document.getElementById('ans').focus();
  if (it.t === 'listen') say(it.say);
}

function drawBuild(it) {
  const el = document.getElementById('build');
  el.innerHTML = `<div class="line" aria-label="Your sentence">${it._sel.map((k, j) => `<button class="tile" data-act="untile" data-j="${j}">${esc(it._bank[k])}</button>`).join('') || '<span class="mute" style="align-self:center">Tap the words below in order.</span>'}</div>
    <div class="bank">${it._bank.map((w, k) => `<button class="tile${it._sel.includes(k) ? ' used' : ''}" data-act="tile" data-k="${k}">${esc(w)}</button>`).join('')}</div>
    <button class="btn" data-act="check" ${it._sel.length ? '' : 'disabled'}>Check</button>`;
}

const base = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z]/g, '');
const loose = s => base(s).replace(/sh/g, 's').replace(/aa/g, 'a').replace(/ee|ii/g, 'i').replace(/oo|uu/g, 'u').replace(/ri/g, 'r').replace(/[hm]$/, '');

function feedback(ok, answer, note) {
  const it = Q.q[Q.pos];
  if (Q.answered) return;
  Q.answered = true;
  if (it.s && ok) Q.right++;
  if (!ok && it.s) Q.q.push({ ...clean(it), s: false });
  const fb = document.getElementById('fb');
  fb.className = 'fb show ' + (ok ? 'ok' : 'bad');
  fb.innerHTML = `<div class="msg"><strong style="color:var(--${ok ? 'ok' : 'bad'})">${ok ? 'Correct' : 'Not quite'}</strong>
    ${!ok && answer ? `Answer: ${answer}` : ''}${note ? `<div>${note}</div>` : ''}</div>
    <button class="btn${ok ? ' teal' : ''}" data-act="next" id="nextBtn">Continue</button>`;
  document.getElementById('nextBtn').focus({ preventScroll: true });
  fb.scrollIntoView({ block: 'nearest' });
}

function finish() {
  const { spec } = Q, pct = Math.round(100 * Q.right / Q.total);
  let xp = Q.right * 10, html = '';
  if (spec.kind === 'lesson') {
    const { ls } = spec.ref, prev = S.done[ls.id], pass = pct >= PASS;
    const stars = pct >= 95 ? 3 : pct >= 85 ? 2 : pct >= PASS ? 1 : 0;
    if (pass) {
      if (!prev) xp += 20;
      S.done[ls.id] = { best: Math.max(prev ? prev.best : 0, pct), stars: Math.max(prev ? prev.stars : 0, stars), at: today() };
      for (const v of ls.vocab || []) if (!S.srs[v[0]]) S.srs[v[0]] = { b: 1, due: today() };
    }
    addXP(xp);
    const nx = pass ? nextLesson() : null;
    html = `<p class="mute">${esc(ls.title)}</p><div class="score">${pct}%</div>
      ${pass ? `<div class="stars" aria-label="${stars} of 3 stars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>` : ''}
      <h2>${pass ? (stars === 3 ? 'उत्तमम्! Excellent!' : 'साधु! Well done!') : 'Almost there'}</h2>
      <p>${Q.right} of ${Q.total} right · +${xp} XP${pass && !prev ? ' (includes 20 XP lesson bonus)' : ''}.
      ${pass ? 'The words from this lesson are now in your review deck.' : `You need ${PASS}% to pass. Re‑read the lesson and try again.`}</p>
      <div class="row" style="justify-content:center">
        ${nx ? `<a class="btn" href="#lesson-${nx.ls.id}">Next: ${esc(nx.ls.title)}</a>` : pass ? '<a class="btn" href="#learn">Back to the path</a>' : ''}
        <button class="btn ${pass ? 'ghost' : ''}" data-act="retry">Try again</button>
        <button class="btn ghost" data-act="back">Back to lesson</button></div>`;
  } else {
    const { lv } = spec, pass = pct >= EXAM_PASS, prev = S.exams[lv.id] || 0;
    S.exams[lv.id] = Math.max(prev, pct);
    addXP(xp + (pass && prev < EXAM_PASS ? 100 : 0));
    const nxt = LEVELS[LEVELS.indexOf(lv) + 1];
    html = `<p class="mute">${lv.id} level exam</p><div class="score">${pct}%</div>
      ${pass ? `<div class="cert"><p class="mute" style="margin:0">Certificate of completion</p><h2 style="margin:6px 0">${lv.id} · ${esc(lv.name)}</h2>
        <p class="dv" style="margin:0">${esc(lv.sa)} समाप्तः</p><p style="margin:6px 0 0">Passed with ${pct}% on ${nice(today())}</p></div>`
        : `<h2>Not yet</h2><p>You need ${EXAM_PASS}% to pass. Review the lessons where you slipped and try again.</p>`}
      <p>${Q.right} of ${Q.total} right · +${xp}${pass && prev < EXAM_PASS ? ' + 100' : ''} XP.
      ${pass && nxt ? `Level ${nxt.id} is now open${hasUnits(nxt) ? '' : ' (its lessons are still being written)'}.` : ''}</p>
      <div class="row" style="justify-content:center">
        ${pass && nxt ? `<button class="btn" data-act="sel" data-id="${nxt.id}">Go to ${nxt.id}</button>` : ''}
        <button class="btn ${pass ? 'ghost' : ''}" data-act="retry">${pass ? 'Retake' : 'Try again'}</button>
        <button class="btn ghost" data-act="home">Back to the path</button></div>`;
  }
  view.innerHTML = `<section class="band"><div class="res">${html}</div></section>`;
  updateBadge();
}

/* ---------- review (spaced repetition) ---------- */
let RV = null;
const dueList = () => Object.keys(S.srs).filter(k => VOC[k] && S.srs[k].due <= today());
function renderReview() {
  const known = Object.keys(S.srs).filter(k => VOC[k]);
  const dir = S.opt.dir;
  let body;
  if (!known.length) {
    body = `<div class="card"><h2>No words yet</h2><p>Pass a lesson and its words appear here for review.</p><a class="btn" href="#learn">Go to lessons</a></div>`;
  } else if (!RV || RV.pos >= RV.list.length) {
    const due = dueList();
    if (RV && RV.list.length) {
      body = `<div class="card"><h2>Session done</h2><p>You remembered ${RV.right} of ${RV.seen} cards.</p>
        ${due.length ? `<button class="btn" data-act="rvstart">Review ${due.length} more</button>` : ''} <button class="btn ghost" data-act="rvpractice">Practise 10 random words</button></div>`;
    } else if (due.length) {
      body = `<div class="card"><h2>${due.length} word${due.length > 1 ? 's' : ''} due</h2><p>A few minutes a day keeps them fresh.</p><button class="btn" data-act="rvstart">Start review</button></div>`;
    } else {
      const next = known.map(k => S.srs[k].due).sort()[0];
      body = `<div class="card"><h2>All caught up</h2><p>You have ${known.length} words in your deck. The next ones are due on ${nice(next)}.</p><button class="btn ghost" data-act="rvpractice">Practise 10 random words</button></div>`;
    }
  } else {
    const k = RV.list[RV.pos], v = VOC[k];
    const front = dir === 'sa'
      ? `<div class="big"><span class="dv">${esc(v.dev)}</span>${spk(v.dev)}</div><p class="mute">What does it mean?</p>`
      : `<p class="card-en en" style="font-size:28px;margin:10px 0">${esc(v.en)}</p><p class="mute">Say it in Sanskrit.</p>`;
    const back = RV.shown ? `<div class="back">${dir === 'sa' ? '' : `<div class="big"><span class="dv">${esc(v.dev)}</span>${spk(v.dev)}</div>`}
        <p class="ia" style="font-size:20px;margin:0">${esc(v.ia)}</p>${dir === 'sa' ? `<p class="en">${esc(v.en)}</p>` : ''}
        <div class="row" style="justify-content:center"><button class="btn ghost" data-act="rate" data-r="0">Again <span class="mute">(1)</span></button><button class="btn teal" data-act="rate" data-r="1">I knew it <span>(2)</span></button></div></div>`
      : `<button class="btn" data-act="show">Show answer <span style="opacity:.7">(space)</span></button>`;
    body = `<p class="mute" style="text-align:center">${RV.practice ? 'Practice' : 'Review'} · card ${RV.pos + 1} of ${RV.list.length}</p><div class="card">${front}${back}</div>`;
  }
  view.innerHTML = `<section class="band lhead"><div class="wrap"><h1>Review</h1>
    <p style="margin:0">Words come back just before you would forget them: after 1, 2, 4, 8, 16 and then 32 days.</p></div></section>
    <section class="band"><div class="wrap">
      <div class="row" style="justify-content:center;margin-bottom:20px"><div class="seg" role="group" aria-label="Card direction">
        <button class="${dir === 'sa' ? 'on' : ''}" data-act="dir" data-d="sa">Sanskrit → English</button><button class="${dir === 'en' ? 'on' : ''}" data-act="dir" data-d="en">English → Sanskrit</button></div></div>
      ${body}</div></section>`;
  if (RV && RV.shown === false && RV.pos < RV.list.length && dir === 'sa' && RV.autoplay) say(VOC[RV.list[RV.pos]].dev);
}

/* ---------- alphabet ---------- */
const VOW = [['अ', 'a'], ['आ', 'ā'], ['इ', 'i'], ['ई', 'ī'], ['उ', 'u'], ['ऊ', 'ū'], ['ऋ', 'ṛ'], ['ॠ', 'ṝ'], ['ऌ', 'ḷ'], ['ए', 'e'], ['ऐ', 'ai'], ['ओ', 'o'], ['औ', 'au']];
const SIGNS = ['', 'ा', 'ि', 'ी', 'ु', 'ू', 'ृ', 'े', 'ै', 'ो', 'ौ', 'ं', 'ः'];
const SIGNIA = ['a', 'ā', 'i', 'ī', 'u', 'ū', 'ṛ', 'e', 'ai', 'o', 'au', 'aṃ', 'aḥ'];
const PLACES = [
  ['Throat', 'कण्ठ्य', ['अ', 'a'], ['आ', 'ā'], [['क', 'ka'], ['ख', 'kha'], ['ग', 'ga'], ['घ', 'gha'], ['ङ', 'ṅa']], null, ['ह', 'ha']],
  ['Palate', 'तालव्य', ['इ', 'i'], ['ई', 'ī'], [['च', 'ca'], ['छ', 'cha'], ['ज', 'ja'], ['झ', 'jha'], ['ञ', 'ña']], ['य', 'ya'], ['श', 'śa']],
  ['Roof (retroflex)', 'मूर्धन्य', ['ऋ', 'ṛ'], ['ॠ', 'ṝ'], [['ट', 'ṭa'], ['ठ', 'ṭha'], ['ड', 'ḍa'], ['ढ', 'ḍha'], ['ण', 'ṇa']], ['र', 'ra'], ['ष', 'ṣa']],
  ['Teeth', 'दन्त्य', ['ऌ', 'ḷ'], null, [['त', 'ta'], ['थ', 'tha'], ['द', 'da'], ['ध', 'dha'], ['न', 'na']], ['ल', 'la'], ['स', 'sa']],
  ['Lips', 'ओष्ठ्य', ['उ', 'u'], ['ऊ', 'ū'], [['प', 'pa'], ['फ', 'pha'], ['ब', 'ba'], ['भ', 'bha'], ['म', 'ma']], ['व', 'va'], null]
];
let BK = ['क', 'ka'];
const ltr = (p, cons) => p ? `<button class="ltr${cons && p[0] === BK[0] ? ' on' : ''}" data-act="ltr" data-c="${p[0]}" data-i="${p[1]}" data-cons="${cons ? 1 : ''}"><span class="dv">${p[0]}</span><small>${p[1]}</small></button>` : '';
function bkHtml() {
  const c = BK[1].replace(/a$/, '');
  return SIGNS.map((s, i) => { const d = BK[0] + s; return `<button class="ltr" data-say="${d}"><span class="dv">${d}</span><small>${c}${SIGNIA[i]}</small></button>`; }).join('')
    + `<button class="ltr" data-say="${BK[0]}्"><span class="dv">${BK[0]}्</span><small>${c}</small></button>`;
}
function renderAlphabet() {
  view.innerHTML = `<section class="band lhead"><div class="wrap"><h1>The alphabet</h1>
    <p style="margin:0">Sanskrit orders its letters by where they are made in the mouth, from the throat to the lips. Tap a letter to hear it; tap a consonant to see it with every vowel sign.</p></div></section>
  <section class="band"><div class="wrap">
    <div class="scroll"><table class="ab"><thead><tr><th>Place</th><th>Short</th><th>Long</th><th>Plain</th><th>Breath</th><th>Voiced</th><th>Voiced + breath</th><th>Nasal</th><th>Semivowel</th><th>Sibilant / h</th></tr></thead><tbody>
    ${PLACES.map(p => `<tr><th>${p[0]}<br><span class="dv">${p[1]}</span></th><td>${ltr(p[2])}</td><td>${ltr(p[3])}</td>${p[4].map(x => `<td>${ltr(x, true)}</td>`).join('')}<td>${ltr(p[5], true)}</td><td>${ltr(p[6], true)}</td></tr>`).join('')}
    </tbody></table></div>
    <h3 style="margin-top:20px">Diphthongs and marks</h3>
    <div class="bk" style="max-width:520px">${[['ए', 'e'], ['ऐ', 'ai'], ['ओ', 'o'], ['औ', 'au'], ['अं', 'aṃ'], ['अः', 'aḥ']].map(p => ltr(p)).join('')}</div>
    <h2 style="margin-top:32px">Vowel signs on <span class="dv" id="bkc">${BK[0]}</span></h2>
    <p class="mute">This chart is called the बारहखड़ी (bārahakhaḍī) in Hindi. The last box shows the virāma, which removes the vowel.</p>
    <div class="bk" id="bk">${bkHtml()}</div>
    <h3 style="margin-top:32px">Digits</h3>
    <div class="bk" style="max-width:720px">${'०१२३४५६७८९'.split('').map((d, i) => `<button class="ltr" data-say="${i}"><span class="dv">${d}</span><small>${i}</small></button>`).join('')}</div>
  </div></section>`;
}

/* ---------- progress and options ---------- */
function renderProgress() {
  const learned = Object.keys(S.srs).filter(k => VOC[k]);
  const strong = learned.filter(k => S.srs[k].b >= 5).length;
  const doneN = LESSONS.filter(r => S.done[r.ls.id]).length;
  loadVoices();
  const vs = VOICES.slice().sort((a, b) => (/^(sa|hi|mr|ne)/i.test(b.lang) ? 1 : 0) - (/^(sa|hi|mr|ne)/i.test(a.lang) ? 1 : 0));
  const code = (() => { try { return btoa(unescape(encodeURIComponent(JSON.stringify(S)))); } catch (e) { return ''; } })();
  view.innerHTML = `<section class="band lhead"><div class="wrap"><h1>Progress</h1>
    <div class="stats" style="margin-top:0"><span><b>${S.xp}</b>XP</span><span><b>${streakNow()}</b>day streak</span><span><b>${doneN}</b>of ${LESSONS.length} lessons</span><span><b>${learned.length}</b>words learned</span><span><b>${strong}</b>words strong</span></div></div></section>
  <section class="band"><div class="wrap grid2">
    <div class="panel"><h3>Levels</h3>
      ${LEVELS.map(lv => {
        if (!hasUnits(lv)) return `<div class="lvrow"><b>${lv.id}</b><span class="mute">${esc(lv.name)} · planned</span><span></span></div>`;
        const ls = lvLessons(lv), d = ls.filter(r => S.done[r.ls.id]).length, p = Math.round(d / ls.length * 100);
        return `<div class="lvrow"><b>${lv.id}</b><div><div style="font-size:14px">${esc(lv.name)} · ${d}/${ls.length} lessons${S.exams[lv.id] != null ? ` · exam best ${S.exams[lv.id]}%` : ''}${examPassed(lv) ? ' · <b>certified</b>' : ''}</div><div class="meter"><i style="width:${p}%"></i></div></div><span style="text-align:right">${p}%</span></div>`;
      }).join('')}
    </div>
    <div class="panel"><h3>Options</h3>
      <label class="opt2"><input type="checkbox" id="oIa" ${S.opt.iast ? 'checked' : ''}> Show romanization (IAST) under Devanagari</label>
      <label class="opt2"><input type="checkbox" id="oUn" ${S.opt.unlock ? 'checked' : ''}> Unlock all lessons and levels</label>
      <label for="oRate" style="display:block;margin-top:12px">Speaking speed: <b id="rateV">${S.opt.rate.toFixed(1)}×</b></label>
      <input type="range" id="oRate" min="0.5" max="1.2" step="0.1" value="${S.opt.rate}">
      ${NTTS ? `<p class="mute" style="font-size:14px">Audio uses Android’s text‑to‑speech in Hindi. If you hear nothing, open Android Settings → Text‑to‑speech and install Hindi voice data.</p>` : `<label for="oVoice" style="display:block;margin-top:12px">Voice</label>
      <select id="oVoice"><option value="">Automatic (Sanskrit, else Hindi)</option>${vs.map(v => `<option value="${esc(v.name)}" ${v.name === S.opt.voice ? 'selected' : ''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('')}</select>
      <p class="mute" style="font-size:14px">Audio uses your device’s voices. A Hindi voice reads Devanagari well but drops some final vowels; trust the written pronunciation notes. ${TTS ? (voice() ? '' : '<b>No Hindi or Sanskrit voice was found on this device.</b>') : '<b>This browser has no speech support.</b>'}</p>`}
      <button class="btn ghost" data-say="नमस्ते, संस्कृतं पठामः">${SPK} Test voice</button>
    </div>
    <div class="panel"><h3>Back up your progress</h3>
      <p>Progress is saved in this browser only. Copy this code to keep it safe or move it to another device.</p>
      <textarea id="bkOut" readonly aria-label="Progress code">${esc(code)}</textarea>
      <p><button class="btn ghost" data-act="copy">Copy code</button></p>
      <label for="bkIn">Restore from a code</label>
      <textarea id="bkIn" placeholder="Paste a progress code here"></textarea>
      <p><button class="btn ghost" data-act="restore">Restore</button></p>
    </div>
    <div class="panel"><h3>Start over</h3><p>Erase all lessons, exams, XP and review cards on this device.</p>
      <div id="rst"><button class="btn ghost" data-act="reset">Reset progress</button></div></div>
  </div></section>`;
}

/* ---------- navigation ---------- */
function updateBadge() { const b = document.getElementById('dueBadge'), n = dueList().length; b.textContent = n; b.hidden = !n; }
function applyOpt() { document.body.classList.toggle('noia', !S.opt.iast); }
function route() {
  Q = null; RV = null;
  const h = (location.hash || '#learn').slice(1);
  document.querySelectorAll('[data-nav]').forEach(a => a.classList.toggle('on', a.dataset.nav === h || (h.startsWith('lesson-') && a.dataset.nav === 'learn')));
  if (h.startsWith('lesson-') && BYID[h.slice(7)]) renderLesson(BYID[h.slice(7)]);
  else if (h === 'review') renderReview();
  else if (h === 'alphabet') renderAlphabet();
  else if (h === 'progress') renderProgress();
  else renderLearn();
  updateBadge();
  window.scrollTo(0, 0);
}

/* ---------- actions ---------- */
const cur = () => Q && Q.q[Q.pos];
const ACT = {
  home() { Q = null; if ((location.hash || '#learn') === '#learn') { renderLearn(); window.scrollTo(0, 0); } else location.hash = 'learn'; },
  sel(el) { Q = null; SEL = el.dataset.id; S.opt.sel = SEL; save(); if (location.hash !== '#learn' && location.hash !== '') { location.hash = 'learn'; return; } renderLearn(); document.getElementById('lv').scrollIntoView({ block: 'start' }); },
  open(el) { const r = BYID[el.dataset.id]; if (lessonOpen(r)) location.hash = 'lesson-' + r.ls.id; else toast('Finish the lesson before this one first, or turn on “Unlock all” in Progress.'); },
  quiz(el) { startQuiz({ kind: 'lesson', ref: BYID[el.dataset.id] }); },
  exam(el) { startQuiz({ kind: 'exam', lv: LEVELS.find(l => l.id === el.dataset.id) }); },
  retry() { startQuiz(Q.spec); },
  back() { const r = Q.spec.ref; Q = null; renderLesson(r); window.scrollTo(0, 0); },
  quit() { const s = Q.spec; Q = null; if (s.kind === 'lesson') renderLesson(s.ref); else renderLearn(); window.scrollTo(0, 0); },
  next() { Q.pos++; if (Q.pos >= Q.q.length) finish(); else renderQ(); },
  pick(el) {
    const it = cur(); if (Q.answered) return;
    const k = +el.dataset.k, ok = it._o[k] === it.a;
    document.querySelectorAll('.opt').forEach((b, i) => { b.disabled = true; if (it._o[i] === it.a) b.classList.add('ok'); });
    if (!ok) el.classList.add('bad');
    feedback(ok, dvh(esc(it.a), false), it.x ? dvh(it.x, false) : (it.t === 'listen' || it.big) && VOC[it.say || it.big] ? `<span class="dv">${esc(VOC[it.say || it.big].dev)}</span> <span class="ia">${esc(VOC[it.say || it.big].ia)}</span> — ${esc(VOC[it.say || it.big].en)}` : '');
  },
  tile(el) { const it = cur(); if (Q.answered) return; const k = +el.dataset.k; if (!it._sel.includes(k)) it._sel.push(k); drawBuild(it); },
  untile(el) { const it = cur(); if (Q.answered) return; it._sel.splice(+el.dataset.j, 1); drawBuild(it); },
  check() {
    const it = cur(); if (Q.answered) return;
    if (it.t === 'build') {
      const got = it._sel.map(k => it._bank[k]), want = it.a.split(' ');
      const ok = got.slice().sort().join(' ') === want.slice().sort().join(' ');
      const same = got.join(' ') === it.a;
      document.querySelectorAll('.tile').forEach(b => b.disabled = true);
      feedback(ok, `<span class="dv">${esc(it.a)}</span>`, ok && !same ? `Sanskrit word order is flexible, so your order works. The usual order is <span class="dv">${esc(it.a)}</span>.` : ok ? '' : '');
    } else if (it.t === 'type') {
      const inp = document.getElementById('ans'), g = inp.value.trim();
      if (!g) { inp.focus(); return; }
      inp.disabled = true;
      const exact = base(g) === base(it.a), close = loose(g) === loose(it.a);
      feedback(exact || close, `<i>${esc(it.a)}</i>`, `<i>${esc(it.a)}</i> — ${esc(it.en)}`);
    }
  },
  m(el) {
    const it = cur(), m = it._m; if (Q.answered || el.disabled) return;
    const side = el.dataset.side, k = +el.dataset.k;
    document.querySelectorAll(`.match [data-side="${side}"]`).forEach(b => b.classList.remove('sel'));
    el.classList.add('sel'); m[side] = k;
    if (m.l == null || m.r == null) return;
    const L = document.querySelector(`.match [data-side="l"][data-k="${m.l}"]`), R = document.querySelector(`.match [data-side="r"][data-k="${m.r}"]`);
    L.classList.remove('sel'); R.classList.remove('sel');
    if (it._L[m.l] === it._R[m.r]) { [L, R].forEach(b => { b.classList.add('ok'); b.disabled = true; }); m.done++; say(it.pairs[it._L[m.l]][0]); }
    else { m.miss++; [L, R].forEach(b => { b.classList.add('bad'); setTimeout(() => b.classList.remove('bad'), 600); }); }
    m.l = m.r = null;
    if (m.done === it.pairs.length) feedback(m.miss <= 1, '', m.miss ? `${m.miss} mismatch${m.miss > 1 ? 'es' : ''}.` : 'No mistakes.');
  },
  dir(el) { S.opt.dir = el.dataset.d; save(); if (RV) RV.shown = false; renderReview(); },
  rvstart() { RV = { list: shuffle(dueList()).slice(0, 20), pos: 0, shown: false, right: 0, seen: 0, practice: false, autoplay: true }; renderReview(); },
  rvpractice() { RV = { list: shuffle(Object.keys(S.srs).filter(k => VOC[k])).slice(0, 10), pos: 0, shown: false, right: 0, seen: 0, practice: true, autoplay: true }; renderReview(); },
  show() { if (!RV) return; RV.shown = true; renderReview(); if (S.opt.dir === 'en') say(VOC[RV.list[RV.pos]].dev); },
  rate(el) {
    if (!RV || !RV.shown) return;
    const k = RV.list[RV.pos], ok = el.dataset.r === '1', c = S.srs[k];
    RV.seen++;
    if (ok) RV.right++;
    if (!RV.practice && c) {
      if (ok) { c.b = Math.min(c.b + 1, INT.length - 1); c.due = plusDays(INT[c.b]); addXP(2); }
      else { c.b = 1; c.due = today(); RV.list.push(k); }
      save();
    }
    RV.pos++; RV.shown = false; renderReview(); updateBadge();
  },
  ltr(el) {
    say(el.dataset.c);
    if (el.dataset.cons) {
      BK = [el.dataset.c, el.dataset.i];
      document.getElementById('bk').innerHTML = bkHtml();
      document.getElementById('bkc').textContent = BK[0];
      document.querySelectorAll('.ab .ltr').forEach(b => b.classList.toggle('on', b.dataset.c === BK[0] && !!b.dataset.cons));
    }
  },
  copy() {
    const t = document.getElementById('bkOut');
    const fall = () => { t.select(); toast('Select the code and copy it with your keyboard.'); };
    try { navigator.clipboard.writeText(t.value).then(() => toast('Progress code copied.'), fall); } catch (e) { fall(); }
  },
  restore() {
    const v = document.getElementById('bkIn').value.trim();
    try {
      const o = JSON.parse(decodeURIComponent(escape(atob(v))));
      if (!o || typeof o !== 'object' || !('done' in o)) throw 0;
      S = merge(o); save(); applyOpt(); SEL = (LEVELS.find(l => l.id === S.opt.sel) || currentLevel()).id;
      toast('Progress restored.'); renderProgress(); updateBadge();
    } catch (e) { toast('That code could not be read. Copy the whole code and try again.'); }
  },
  reset() { document.getElementById('rst').innerHTML = `<p><b>This erases everything on this device.</b></p><div class="row"><button class="btn" data-act="reset2">Yes, erase it</button><button class="btn ghost" data-act="reset0">Cancel</button></div>`; },
  reset0() { renderProgress(); },
  reset2() { S = merge(null); save(); applyOpt(); SEL = LEVELS[0].id; toast('Progress erased.'); renderProgress(); updateBadge(); }
};

document.addEventListener('click', e => {
  const sp = e.target.closest('[data-say]');
  if (sp) { say(sp.dataset.say); return; }
  const a = e.target.closest('[data-act]');
  if (a && ACT[a.dataset.act]) { ACT[a.dataset.act](a, e); return; }
  const d = e.target.closest('.say');
  if (d) say(d.textContent);
});
document.addEventListener('change', e => {
  const t = e.target;
  if (t.id === 'oIa') { S.opt.iast = t.checked; applyOpt(); }
  else if (t.id === 'oUn') { S.opt.unlock = t.checked; }
  else if (t.id === 'oVoice') { S.opt.voice = t.value; say('नमस्ते'); }
  else return;
  save();
});
document.addEventListener('input', e => {
  if (e.target.id === 'oRate') { S.opt.rate = +e.target.value; document.getElementById('rateV').textContent = S.opt.rate.toFixed(1) + '×'; save(); }
});
document.addEventListener('keydown', e => {
  const t = e.target;
  if ((e.key === 'Enter' || e.key === ' ') && t.getAttribute && t.getAttribute('role') === 'button' && t.dataset.act) { e.preventDefault(); t.click(); return; }
  const typing = t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT';
  if (Q) {
    const it = cur();
    if (e.key === 'Enter') {
      if (Q.answered) { e.preventDefault(); ACT.next(); }
      else if (it.t === 'type' && typing) { e.preventDefault(); ACT.check(); }
      return;
    }
    if (!typing && !Q.answered && /^[1-9]$/.test(e.key) && (it.t === 'mc' || it.t === 'listen')) {
      const b = document.querySelectorAll('.opts .opt')[+e.key - 1]; if (b) b.click();
    }
  } else if (RV && RV.pos < RV.list.length && !typing) {
    if (e.key === ' ' && !RV.shown) { e.preventDefault(); ACT.show(); }
    else if (RV.shown && (e.key === '1' || e.key === '2')) ACT.rate({ dataset: { r: e.key === '2' ? '1' : '0' } });
  }
});

if (TTS) { loadVoices(); try { speechSynthesis.addEventListener('voiceschanged', loadVoices); } catch (e) { } }
window.addEventListener('hashchange', route);
applyOpt();
route();
if ('serviceWorker' in navigator && !NATIVE && /^https?:$/.test(location.protocol)) {
  try { navigator.serviceWorker.register('sw.js').catch(() => { }); } catch (e) { }
}
}
