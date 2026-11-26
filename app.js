/* AI Safety Quest · course engine */
(() => {
  'use strict';

  const C = window.CONFIG, LV = window.LEVELS, TOPICS = window.TOPICS;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const app = $('#app'), sheetEl = $('#sheet'), toastEl = $('#toast');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* ---------- Icons (one hand-drawn set, round 2.5 stroke) ---------- */
  const svg = (d, extra = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${d}</svg>`;
  const I = {
    sound: svg('<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4z" fill="currentColor"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>'),
    mute: svg('<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4z" fill="currentColor"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>'),
    check: svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 'stroke-width="3.2"'),
    cross: svg('<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>', 'stroke-width="3.2"'),
    x: svg('<path d="M6 6l12 12M18 6L6 18"/>'),
    next: svg('<path d="M5 12h13M12.5 6l6 6-6 6"/>'),
    back: svg('<path d="M19 12H6M11.5 6l-6 6 6 6"/>'),
    lock: svg('<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>'),
    ear: svg('<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6"/>'),
    down: svg('<path d="M12 4v11M6.5 10.5L12 16l5.5-5.5M5 20h14"/>'),
    print: svg('<path d="M7 9V4h10v5M7 17H5a1.5 1.5 0 0 1-1.5-1.5v-5A1.5 1.5 0 0 1 5 9h14a1.5 1.5 0 0 1 1.5 1.5v5A1.5 1.5 0 0 1 19 17h-2"/><rect x="7" y="14" width="10" height="6" rx="1"/>'),
    scroll: svg('<path d="M7 4h10a2 2 0 0 1 2 2v14l-3-2-2 2-2-2-2 2-2-2-3 2V6a2 2 0 0 1 2-2z"/><path d="M9 9h6M9 13h6"/>'),
    cloud: svg('<path d="M7 18a4 4 0 0 1-.5-8A5.5 5.5 0 0 1 17 8.5a4.5 4.5 0 0 1 0 9.5H7z"/>'),
    star: on => `<svg viewBox="0 0 24 24" class="${on ? 'star-on' : 'star-off'}" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.5l2.9 6.2 6.6.8-4.9 4.6 1.3 6.6L12 17.4l-5.9 3.3 1.3-6.6L2.5 9.5l6.6-.8L12 2.5z"/></svg>`
  };
  const stars = n => `<span class="stars" role="img" aria-label="${n} of 3 stars">${[1, 2, 3].map(i => I.star(i <= n)).join('')}</span>`;

  /* ---------- Saved progress ---------- */
  const KEY = 'cphi_ai_safety_quest_v2';
  const blank = () => ({ v: 2, name: '', staffId: '', dept: '', state: '', startedAt: '', confBefore: 0, warm: null, levels: {}, lessons: {}, answers: {}, quiz: { tries: 0, first: null, best: null }, xp: 0, pledged: false, confAfter: 0, comment: '', certId: '', certDate: '', completedAt: '', tier: '', sound: true, pending: false });
  let S = blank();
  try { const got = JSON.parse(localStorage.getItem(KEY)); if (got && got.v === 2) S = Object.assign(blank(), got); } catch (e) { /* private mode: play without saving */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignore */ } chrome(); };
  const won = () => LV.filter(l => S.levels[l.n] && S.levels[l.n].done).length;
  const passed = () => S.quiz.best !== null && S.quiz.best >= C.passMark;
  const firstName = () => S.name.trim().split(/\s+/)[0] || '';

  const idTopic = {};
  const catalog = {};
  LV.forEach(l => l.game.items.forEach(it => { idTopic[it.id] = l.topic; catalog[it.id] = [l.topic, it.parts ? it.parts.map(p => p[0]).join(' ') : it.q]; }));
  window.QUIZ.forEach(q => { idTopic[q.id] = q.topic; catalog[q.id] = [q.topic, q.q]; });
  window.WARMUP.forEach(q => { catalog[q.id] = [q.topic, q.q]; });
  const record = (id, ok) => { if (!(id in S.answers)) S.answers[id] = ok ? 1 : 0; };
  function topicStats() {
    const out = {};
    Object.keys(TOPICS).forEach(t => { out[t] = { r: 0, t: 0 }; });
    Object.keys(S.answers).forEach(id => { const t = idTopic[id]; if (t) { out[t].t++; out[t].r += S.answers[id]; } });
    return out;
  }

  /* ---------- Sound and touch feedback ---------- */
  let ctx = null;
  const audio = () => {
    if (!S.sound) return null;
    try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume(); } catch (e) { return null; }
    return ctx;
  };
  function tone(f, at, dur, type = 'sine', vol = .16, to) {
    const a = audio(); if (!a) return;
    const t = a.currentTime + at, o = a.createOscillator(), g = a.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + .012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(a.destination); o.start(t); o.stop(t + dur + .03);
  }
  function hiss(at, dur, vol, f0, f1, q = 1.2) {
    const a = audio(); if (!a) return;
    const t = a.currentTime + at, len = Math.floor(a.sampleRate * dur), buf = a.createBuffer(1, len, a.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    const src = a.createBufferSource(), flt = a.createBiquadFilter(), g = a.createGain();
    src.buffer = buf; flt.type = 'bandpass'; flt.Q.value = q;
    flt.frequency.setValueAtTime(f0, t); flt.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + dur * .2); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(flt).connect(g).connect(a.destination); src.start(t);
  }
  const SFX = {
    tap: () => tone(520, 0, .05, 'triangle', .07),
    right: () => { tone(660, 0, .12, 'triangle', .16); tone(990, .09, .2, 'triangle', .16); tone(1320, .09, .22, 'sine', .06); },
    wrong: () => { tone(233, 0, .2, 'triangle', .14, 160); tone(175, .02, .24, 'sine', .1, 130); },
    flip: () => hiss(0, .13, .09, 900, 3200),
    tape: () => hiss(0, .09, .1, 2600, 1200, 3),
    untape: () => hiss(0, .07, .07, 1200, 2600, 3),
    streak: () => [784, 988, 1175, 1568].forEach((f, i) => tone(f, i * .06, .14, 'triangle', .12)),
    star: () => { tone(1175, 0, .14, 'sine', .12); tone(1568, .07, .22, 'sine', .12); },
    paint: () => { hiss(.35, 1.05, .11, 500, 2600, .8); tone(196, .35, 1, 'sine', .04, 392); },
    win: () => { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .1, .22, 'triangle', .14)); [523, 659, 784, 1047].forEach(f => tone(f, .46, .7, 'sine', .07)); },
    fanfare: () => { [392, 523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * .11, .26, 'triangle', .13)); [523, 659, 784, 1047, 1319].forEach(f => tone(f, .74, 1.1, 'sine', .06)); }
  };
  const play = n => { if (S.sound && SFX[n]) SFX[n](); };
  const buzz = p => { if (S.sound && navigator.vibrate && !calm()) { try { navigator.vibrate(p); } catch (e) { /* ignore */ } } };

  let speaking = null;
  function speak(text, btn) {
    const synth = window.speechSynthesis;
    if (!synth) return;
    if (speaking) { synth.cancel(); const same = speaking === btn; hush(); if (same) return; }
    const u = new SpeechSynthesisUtterance(text);
    const vs = synth.getVoices();
    u.voice = vs.find(v => v.lang === 'en-NG') || vs.find(v => v.lang === 'en-GB') || vs.find(v => /^en/.test(v.lang)) || null;
    u.lang = u.voice ? u.voice.lang : 'en-GB'; u.rate = .92;
    u.onend = u.onerror = hush;
    speaking = btn; btn.setAttribute('aria-pressed', 'true'); btn.lastChild.textContent = ' Stop';
    synth.speak(u);
  }
  function hush() {
    if (speaking && speaking.isConnected) { speaking.setAttribute('aria-pressed', 'false'); speaking.lastChild.textContent = ' Listen'; }
    speaking = null;
  }
  const quiet = () => { if (window.speechSynthesis) window.speechSynthesis.cancel(); hush(); };

  /* ---------- Motion: springs that carry no fixed curve ---------- */
  const canLinear = window.CSS && CSS.supports('transition-timing-function', 'linear(0, 1)');
  function spring(damping, response) {
    const w = 2 * Math.PI / response, z = damping, dur = Math.min(1.4, (z < 1 ? 6.9 / (z * w) : 9.5 / w));
    if (!canLinear) return { easing: 'cubic-bezier(.16,1,.3,1)', duration: dur * 1000 };
    const pts = [];
    for (let i = 0; i <= 36; i++) {
      const t = i / 36 * dur;
      let x;
      if (z < 1) { const wd = w * Math.sqrt(1 - z * z); x = 1 - Math.exp(-z * w * t) * (Math.cos(wd * t) + (z * w / wd) * Math.sin(wd * t)); }
      else x = 1 - Math.exp(-w * t) * (1 + w * t);
      pts.push(i === 36 ? 1 : +x.toFixed(4));
    }
    return { easing: `linear(${pts.join(',')})`, duration: dur * 1000 };
  }
  const SHEET = spring(.8, .3), SETTLE = spring(1, .4);

  /* ---------- Header ---------- */
  const soundBtn = $('#sound'), countEl = $('#count');
  function chrome() {
    soundBtn.innerHTML = S.sound ? I.sound : I.mute;
    soundBtn.setAttribute('aria-pressed', String(S.sound));
    soundBtn.setAttribute('aria-label', S.sound ? 'Sound is on. Turn sound off' : 'Sound is off. Turn sound on');
    countEl.hidden = !S.staffId;
    countEl.textContent = `${won()} of 5 mottos`;
  }
  soundBtn.addEventListener('click', () => { S.sound = !S.sound; if (!S.sound) quiet(); save(); play('right'); });

  /* ---------- Screen plumbing ---------- */
  let keyHandler = null;
  function show(cls, html) {
    quiet(); closeSheet(true); keyHandler = null; party++;
    app.innerHTML = `<div class="screen ${cls}">${html}</div>`;
    window.scrollTo(0, 0);
    const h = $('h1, h2', app);
    if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
    chrome();
  }
  const acts = {};
  app.addEventListener('click', e => { const el = e.target.closest('[data-a]'); if (el && !el.disabled && acts[el.dataset.a]) acts[el.dataset.a](el, e); });
  sheetEl.addEventListener('click', e => { const el = e.target.closest('[data-a]'); if (el && acts[el.dataset.a]) acts[el.dataset.a](el, e); });
  document.addEventListener('pointerdown', e => { if (e.target.closest('button, .btn, summary')) play('tap'); }, { passive: true });
  document.addEventListener('keydown', e => { if (keyHandler && !e.metaKey && !e.ctrlKey && !e.altKey) keyHandler(e); });

  function toast(text) {
    toastEl.textContent = text; toastEl.hidden = false;
    toastEl.getAnimations().forEach(a => a.cancel());
    const a = toastEl.animate([{ opacity: 0, transform: 'translate(-50%,-16px) scale(.9)' }, { opacity: 1, transform: 'translate(-50%,0) scale(1)', offset: .16 }, { opacity: 1, transform: 'translate(-50%,0) scale(1)', offset: .82 }, { opacity: 0, transform: 'translate(-50%,-10px) scale(.96)' }], { duration: 1900, easing: 'ease-out' });
    a.onfinish = () => { toastEl.hidden = true; };
  }

  let sheetCb = null;
  function openSheet(ok, title, text, label, cb) {
    sheetCb = cb;
    sheetEl.className = 'sheet ' + (ok ? 'ok' : 'no');
    sheetEl.innerHTML = `<div class="sheet-in"><h2>${ok ? I.check : I.cross}${esc(title)}</h2><p>${text}</p><button class="btn ${ok ? 'go' : ''}" data-a="sheet-next" type="button">${esc(label)}${I.next}</button></div>`;
    sheetEl.hidden = false; document.body.classList.add('has-sheet');
    sheetEl.getAnimations().forEach(a => a.cancel());
    if (calm()) sheetEl.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180 });
    else sheetEl.animate([{ transform: 'translateY(100%)' }, { transform: 'translateY(0)' }], SHEET);
    const b = $('button', sheetEl), card = $('.q-card', app);
    if (card) { const over = card.getBoundingClientRect().bottom + 20 - (innerHeight - sheetEl.offsetHeight); if (over > 0) window.scrollBy({ top: over, behavior: calm() ? 'auto' : 'smooth' }); }
    setTimeout(() => { if (b.isConnected) b.focus({ preventScroll: true }); }, 60);
  }
  function closeSheet(now) {
    if (sheetEl.hidden) return;
    document.body.classList.remove('has-sheet');
    if (now || calm()) { sheetEl.hidden = true; return; }
    const from = getComputedStyle(sheetEl).transform; // leave from wherever it is on screen right now
    sheetEl.getAnimations().forEach(a => a.cancel());
    const a = sheetEl.animate([{ transform: from === 'none' ? 'translateY(0)' : from }, { transform: 'translateY(100%)' }], { duration: 190, easing: 'cubic-bezier(.4,0,1,1)' });
    a.onfinish = () => { sheetEl.hidden = true; };
  }
  acts['sheet-next'] = () => { const cb = sheetCb; sheetCb = null; closeSheet(); if (cb) cb(); };

  /* ---------- Confetti: flecks of paint ---------- */
  let party = 0;
  function confetti() {
    if (calm()) return;
    const mine = party;
    const c = $('#confetti'), x = c.getContext('2d'), dpr = Math.min(2, devicePixelRatio || 1);
    c.width = innerWidth * dpr; c.height = innerHeight * dpr; x.scale(dpr, dpr);
    const cols = ['#80DF00', '#FF7A00', '#FFB400', '#FFFFFF', '#8FC2FF', '#0B1E3A'];
    const P = [...Array(130)].map(() => ({ x: innerWidth / 2 + (Math.random() - .5) * 120, y: innerHeight * .38, vx: (Math.random() - .5) * 15, vy: -6 - Math.random() * 12, s: 7 + Math.random() * 8, r: Math.random() * 6, vr: (Math.random() - .5) * .4, c: cols[Math.floor(Math.random() * cols.length)] }));
    let n = 0;
    setTimeout(() => { if (mine === party) { party++; x.clearRect(0, 0, innerWidth, innerHeight); } }, 3200); // never leave flecks behind if the tab was in the background
    (function frame() {
      x.clearRect(0, 0, innerWidth, innerHeight);
      P.forEach(p => { p.vy += .34; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.r += p.vr; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c; x.globalAlpha = Math.max(0, 1 - n / 150); x.fillRect(-p.s / 2, -p.s / 3, p.s, p.s * .62); x.restore(); });
      if (++n < 150 && mine === party) requestAnimationFrame(frame); else x.clearRect(0, 0, innerWidth, innerHeight);
    })();
  }

  /* ---------- Sending results to HR's Google Sheet ---------- */
  function payload() {
    return {
      staffId: S.staffId, name: S.name, dept: S.dept, state: S.state,
      status: passed() ? 'Completed' : 'In progress',
      levelsDone: won(), warmScore: S.warm ? S.warm.score : '',
      quizFirst: S.quiz.first === null ? '' : S.quiz.first, quizBest: S.quiz.best, quizAttempts: S.quiz.tries,
      tier: S.tier, certId: S.certId, xp: S.xp,
      confBefore: S.confBefore || '', confAfter: S.confAfter || '', comment: S.comment,
      startedAt: S.startedAt, completedAt: S.completedAt,
      device: matchMedia('(pointer: coarse)').matches ? 'Phone or tablet' : 'Computer',
      topics: topicStats(), answers: S.answers, catalog
    };
  }
  let sending = Promise.resolve();
  function sync() {
    if (!C.sheetUrl || !S.staffId) return sending;
    S.pending = true; save();
    const body = JSON.stringify(payload());
    sending = sending.then(async () => {
      const opt = { method: 'POST', body, headers: { 'Content-Type': 'text/plain;charset=utf-8' }, keepalive: body.length < 60000 };
      try { await fetch(C.sheetUrl, opt); S.pending = false; }
      catch (e) { try { await fetch(C.sheetUrl, Object.assign({ mode: 'no-cors' }, opt)); S.pending = false; } catch (e2) { /* offline: try again later */ } }
      save(); syncNote();
    });
    return sending;
  }
  function syncNote() {
    const el = $('#sync'); if (!el) return;
    el.hidden = false;
    if (!C.sheetUrl) { el.className = 'sync wait'; el.innerHTML = `${I.cloud}<span>Practice copy: not connected to the HR sheet, so this result was not sent.</span>`; return; }
    el.className = 'sync ' + (S.pending ? 'wait' : 'sent');
    el.innerHTML = S.pending ? `${I.cloud}<span>Not sent to HR yet. Open this page again when you have internet.</span>` : `${I.check}<span>Your result has been sent to HR.</span>`;
  }
  window.addEventListener('online', () => { if (S.pending) sync(); });

  /* ---------- Welcome and sign-in ---------- */
  const plates = () => `<div class="plates">${LV.map(l => {
    const done = S.levels[l.n] && S.levels[l.n].done;
    return done ? `<button type="button" class="plate won c-${l.color}" data-a="motto" data-n="${l.n}" aria-label="Level ${l.n} motto: ${esc(l.motto)}">${I.check}</button>` : `<div class="plate" aria-label="Level ${l.n} motto: not won yet">${l.n}</div>`;
  }).join('')}</div>${won() ? '<p class="small" id="motto-line" aria-live="polite" style="margin-top:12px">Tap a motto to read it.</p>' : ''}`;
  const mottoBoard = () => `<ol class="mottos">${LV.map(l => (S.levels[l.n] && S.levels[l.n].done)
    ? `<li class="motto c-${l.color}"><span class="mn">${l.n}</span><span class="mw">${esc(l.motto)}</span></li>`
    : `<li class="motto blank"><span class="mn">${l.n}</span><span class="mw">Win level ${l.n} to paint this motto.</span></li>`).join('')}</ol>`;
  acts.motto = el => { const l = LV[el.dataset.n - 1]; $('#motto-line').innerHTML = `<b>Level ${l.n}:</b> ${esc(l.motto)}`; };

  function welcome() {
    show('welcome', `
      <section class="board">
        <h1>If you would not <em>shout it</em> in a busy market, do not type it into AI.</h1>
        <span class="stroke"></span>
        <p class="lead">That is the golden rule. Learn four more in 5 short levels, with games, and win a certificate with your name on it.</p>
      </section>
      <button class="btn big" data-a="signin" type="button">Start the quest ${I.next}</button>
      <section class="panel plates-panel">
        <h2>Your motto board</h2>
        <p>Win a painted motto at every level. It takes about 25 minutes.</p>
        ${plates()}
      </section>`);
  }

  let form = {};
  acts.signin = () => {
    form = { dept: S.dept && !C.departments.includes(S.dept) ? 'Other' : S.dept, state: S.state };
    const chips = (name, list, val) => `<div class="chips" role="radiogroup" aria-labelledby="lg-${name}">${list.map(v => `<button type="button" class="chip" role="radio" aria-checked="${v === val}" data-a="chip" data-f="${name}" data-v="${esc(v)}">${esc(v)}</button>`).join('')}</div>`;
    show('signin', `
      <section class="panel">
        <h2>First, who is playing?</h2>
        <p>Your name will be on your certificate exactly as you type it.</p>
        <form id="who" novalidate>
          <div class="field"><label for="nm">Your full name</label><input id="nm" type="text" maxlength="60" autocomplete="name" autocapitalize="words" value="${esc(S.name)}" placeholder="For example: Ngozi Adebayo"></div>
          <div class="field"><label for="sid">Your staff ID number</label><p class="hint" id="sid-h">The number on your CPHI staff ID card.</p><input id="sid" type="text" maxlength="30" autocomplete="off" autocapitalize="characters" aria-describedby="sid-h" value="${esc(S.staffId)}"></div>
          <div class="field"><p class="vh" id="lg-dept">Your department</p><label aria-hidden="true">Your department</label>${chips('dept', C.departments, form.dept)}
            <div id="other" ${form.dept === 'Other' ? '' : 'hidden'} style="margin-top:12px"><label for="oth" class="vh">Type your department</label><input id="oth" type="text" maxlength="60" placeholder="Type your department" value="${form.dept === 'Other' ? esc(S.dept) : ''}"></div></div>
          <div class="field"><p class="vh" id="lg-state">Your state</p><label aria-hidden="true">Your state</label>${chips('state', C.states, form.state)}</div>
          <p class="err" id="err" role="alert" hidden></p>
          <div class="btn-row"><button class="btn" type="submit">Continue ${I.next}</button></div>
        </form>
        ${C.sheetUrl ? '<p class="small" style="margin-top:18px">Your results are shared with CPHI HR so they can plan training. Your progress is saved on this device.</p>' : `<p class="sync wait">${I.cloud}<span>Practice copy: this course is not connected to the HR sheet yet, so results are not being sent.</span></p>`}
      </section>`);
    $('#who').addEventListener('submit', e => {
      e.preventDefault();
      const name = $('#nm').value.trim().replace(/\s+/g, ' '), sid = $('#sid').value.trim().toUpperCase().replace(/\s+/g, '');
      const dept = form.dept === 'Other' ? $('#oth').value.trim() : form.dept;
      const miss = name.length < 3 ? ['your full name', '#nm'] : sid.length < 2 ? ['your staff ID number', '#sid'] : !dept ? ['your department', form.dept === 'Other' ? '#oth' : '[data-f="dept"]'] : !form.state ? ['your state', '[data-f="state"]'] : null;
      if (miss) { const er = $('#err'); er.hidden = false; er.textContent = `Please add ${miss[0]}.`; play('wrong'); $(miss[1]).focus(); return; }
      Object.assign(S, { name, staffId: sid, dept, state: form.state });
      if (!S.startedAt) S.startedAt = new Date().toISOString();
      save(); sync();
      S.warm ? home() : before();
    });
  };
  acts.chip = el => {
    form[el.dataset.f] = el.dataset.v;
    $$(`[data-f="${el.dataset.f}"]`).forEach(b => b.setAttribute('aria-checked', String(b === el)));
    if (el.dataset.f === 'dept') { $('#other').hidden = el.dataset.v !== 'Other'; if (el.dataset.v === 'Other') $('#oth').focus(); }
    if (form.onChip) form.onChip();
  };

  const scale = (name, val) => `<div class="scale" role="radiogroup" aria-labelledby="lg-${name}">${[1, 2, 3, 4, 5].map(v => `<button type="button" class="chip" role="radio" aria-checked="${v === val}" aria-label="${v} out of 5" data-a="chip" data-f="${name}" data-v="${v}">${v}</button>`).join('')}</div><div class="scale-ends"><span>1 = not sure at all</span><span>5 = very sure</span></div>`;

  function before() {
    form = { conf: S.confBefore ? String(S.confBefore) : '', onChip: () => { $('#go-warm').disabled = false; } };
    show('before', `
      <section class="panel">
        <h2>Hello, ${esc(firstName())}. One thing before we start.</h2>
        <div class="field"><p id="lg-conf" style="font-weight:700;color:var(--navy);margin-bottom:10px">How sure are you that you use AI safely at work?</p>${scale('conf', +form.conf)}</div>
        <p style="margin-top:22px"><b>Next: 5 quick warm-up questions.</b> Just give your best guess. There are no marks yet and no wrong answers.</p>
        <div class="btn-row"><button class="btn" id="go-warm" data-a="warm" type="button" ${form.conf ? '' : 'disabled'}>Start the warm-up ${I.next}</button></div>
      </section>`);
  }
  acts.warm = () => {
    S.confBefore = +form.conf; save();
    round({ items: window.WARMUP, mode: 'warm', intro: 'Warm-up. Just your best guess.', shuffle: true, done: r => {
      S.warm = { score: r.score, of: r.total }; save(); sync(); home(); toast('Warm-up done. Now the fun part!'); play('star');
    } });
  };

  /* ---------- Home ---------- */
  function home() {
    const next = LV.find(l => !(S.levels[l.n] && S.levels[l.n].done));
    const all = !next, pass = passed();
    const rows = LV.map(l => {
      const st = S.levels[l.n], done = st && st.done, open = l.n === 1 || (S.levels[l.n - 1] && S.levels[l.n - 1].done);
      return `<li><button type="button" class="level c-${l.color} ${next && next.n === l.n ? 'next' : ''}" data-a="level" data-n="${l.n}" ${open ? '' : 'disabled'}>
        <span class="disc">${open ? l.n : I.lock}</span>
        <span><span class="t">${esc(l.title)}</span><span class="s">${esc(l.sub)}</span></span>
        <span class="state">${done ? stars(st.stars) + '<span class="vh"> Play again</span>' : open ? 'Start' : 'Locked'}</span></button></li>`;
    }).join('');
    const quizRow = `<li><button type="button" class="level c-amber ${all && !pass ? 'next' : ''}" data-a="quiz" ${all ? '' : 'disabled'}>
        <span class="disc">${all ? 'Q' : I.lock}</span>
        <span><span class="t">The Final Quiz</span><span class="s">10 questions. Get ${C.passMark} right to win your certificate.</span></span>
        <span class="state">${S.quiz.best !== null ? `Best ${S.quiz.best}/10` : all ? 'Start' : 'Locked'}</span></button></li>`;
    const certRow = pass ? `<li><button type="button" class="level c-green next" data-a="cert">
        <span class="disc">${I.scroll}</span>
        <span><span class="t">Your certificate</span><span class="s">${S.pledged ? 'Download it or print it.' : 'One last step: make your promise.'}</span></span>
        <span class="state">Open</span></button></li>` : '';
    show('home', `
      <div class="hello"><h1>${pass ? 'Well done' : 'Hello'}, ${esc(firstName())}</h1>
        <p class="lead">${pass ? 'You have finished the quest.' : all ? 'All five mottos won. Time for the final quiz.' : next.n === 1 ? 'Start with level 1.' : `Next up: level ${next.n}.`} ${S.xp ? `You have ${S.xp} points.` : ''}</p></div>
      <ul class="levels">${certRow}${rows}${quizRow}</ul>
      <section class="panel"><h2>Your motto board</h2>${mottoBoard()}</section>
      <div class="foot-links"><button class="link pale" data-a="switch" type="button">Not ${esc(firstName())}? Switch person</button></div>`);
  }
  acts.switch = () => show('switch', `
      <section class="panel"><h2>Start again as someone else?</h2>
        <p>This clears ${esc(firstName())}’s progress on this device. Results already sent to HR are kept.</p>
        <div class="btn-row"><button class="btn plain" data-a="home" type="button">No, go back</button><button class="btn" data-a="reset" type="button">Yes, switch</button></div></section>`);
  acts.reset = () => { const snd = S.sound; S = blank(); S.sound = snd; save(); welcome(); };
  acts.home = () => home();

  /* ---------- Lessons ---------- */
  let cur = { lv: null, i: 0 };
  acts.level = el => { cur = { lv: LV[el.dataset.n - 1], i: 0 }; lesson(); };
  const meter = (n, i, missed = []) => `<div class="meter" aria-hidden="true">${[...Array(n)].map((_, k) => `<i class="${missed[k] ? 'miss' : k < i ? 'done' : k === i ? 'now' : ''}"></i>`).join('')}</div>`;
  function lesson() {
    const l = cur.lv, s = l.lessons[cur.i], n = l.lessons.length, last = cur.i === n - 1;
    show('lesson', `
      <div class="top-row"><button class="close" data-a="home" type="button" aria-label="Leave this level">${I.x}</button>${meter(n + 1, cur.i)}</div>
      <section class="panel c-${l.color}">
        <div class="lvl-head"><span class="n">${l.n}</span><b>${esc(l.title)}</b></div>
        <h2>${esc(s.h)}</h2>
        ${window.speechSynthesis ? `<button class="link listen" data-a="listen" type="button" aria-pressed="false">${I.ear}<span> Listen</span></button>` : ''}
        ${s.html}
        <div class="btn-row">${cur.i ? `<button class="btn plain fit" data-a="prev" type="button" aria-label="Back">${I.back}</button>` : ''}<button class="btn" data-a="next" type="button">${last ? 'Play the game' : 'Next'} ${I.next}</button></div>
      </section>`);
    keyHandler = e => { if (e.key === 'ArrowRight') acts.next(); if (e.key === 'ArrowLeft' && cur.i) acts.prev(); };
  }
  acts.listen = el => { const s = cur.lv.lessons[cur.i]; speak(s.h + '. ' + s.say, el); };
  acts.prev = () => { cur.i--; play('flip'); lesson(); };
  acts.next = () => {
    const l = cur.lv, k = l.n + '-' + cur.i;
    if (!S.lessons[k]) { S.lessons[k] = 1; S.xp += 5; save(); }
    if (cur.i < l.lessons.length - 1) { cur.i++; play('flip'); lesson(); return; }
    round({ items: l.game.items, mode: 'game', kind: l.game.kind, intro: l.game.intro, lessonSegs: l.lessons.length, done: r => levelDone(l, r) });
  };

  /* ---------- One question at a time ---------- */
  const LAMP = ['go', 'ask', 'never'];
  function round(cfg) {
    const prep = it => {
      if (it.type === 'mask') return it;
      const order = (cfg.shuffle || it.shuffle) ? shuffle(it.set.map((_, i) => i)) : it.set.map((_, i) => i);
      return Object.assign({}, it, { order, right: order.indexOf(it.a || 0) });
    };
    const ids = cfg.items.map(it => it.id);
    const R = { q: cfg.items.map(prep), first: {}, cleared: {}, streak: 0, busy: false };
    const total = ids.length;

    function draw() {
      const it = R.q[0], again = it.id in R.first, at = ids.indexOf(it.id);
      R.busy = false;
      const segs = ids.map((id, k) => `<i class="${id in R.first ? (R.first[id] || R.cleared[id] ? 'done' : 'miss') : k === at ? 'now' : ''}"></i>`).join('');
      const head = `<div class="top-row"><button class="close" data-a="${cfg.mode === 'warm' ? 'noop' : 'quit'}" type="button" aria-label="Leave" ${cfg.mode === 'warm' ? 'hidden' : ''}>${I.x}</button><div class="meter" aria-hidden="true">${segs}</div></div>
        <p class="q-intro lead">${esc(cfg.intro)}</p>`;
      const tag = again ? '<span class="tag">Try this one again</span>' : `<span class="tag">Question ${Math.min(at + 1, total)} of ${total}</span>`;
      if (it.type === 'mask') {
        show('game', `${head}<section class="q-card">${tag}<h2>${esc(it.q)}</h2>
          <p class="mask-line">${it.parts.map((p, k) => `<button type="button" class="chunk" aria-pressed="false" data-a="tape" data-k="${k}">${esc(p[0])}</button>`).join(' ')}</p>
          <div class="btn-row"><button class="btn" id="mask-check" data-a="mask-check" type="button" disabled>Check my masking</button></div></section>`);
        keyHandler = null;
        return;
      }
      const two = it.set.length === 2 && it.set.every(t => t.length < 22);
      show('game', `${head}<section class="q-card">${tag}<h2>${esc(it.q)}</h2>
        <div class="opts ${two ? 'two' : ''}">${it.order.map((o, pos) => `<button type="button" class="opt ${cfg.kind === 'light' ? 'l-' + LAMP[o] : ''}" data-a="pick" data-i="${pos}">${cfg.kind === 'light' ? '<span class="lamp"></span>' : ''}<span>${esc(it.set[o])}</span></button>`).join('')}</div></section>`);
      keyHandler = e => { const n = +e.key; if (n >= 1 && n <= it.order.length) { const b = $$('.opt', app)[n - 1]; if (b && !b.disabled) b.click(); } };
    }

    function settle(it, ok, extraText) {
      const firstTime = !(it.id in R.first);
      if (firstTime) { R.first[it.id] = ok; if (cfg.mode !== 'warm') record(it.id, ok); }
      if (ok && !firstTime) R.cleared[it.id] = true;
      if (cfg.mode === 'warm') { setTimeout(advance, 420); return; }
      if (ok) {
        R.streak++;
        if (firstTime) S.xp += cfg.mode === 'quiz' ? 20 : 10;
        play('right'); buzz(18);
        if ((R.streak === 3 || R.streak === 5) && R.q.length > 1) setTimeout(() => { toast(`${R.streak} in a row!`); play('streak'); }, 260);
      } else {
        R.streak = 0; play('wrong'); buzz([40, 50, 40]);
        if (cfg.mode === 'game') R.q.push(prep(it));
      }
      save();
      const lastOne = R.q.length === 1;
      openSheet(ok, ok ? pick(['Correct!', 'Well done!', 'Yes!', 'That is right!']) : 'Not quite.', (extraText || '') + esc(it.why || ''), lastOne ? 'Finish' : 'Continue', advance);
    }
    function advance() {
      R.q.shift();
      if (R.q.length) { draw(); return; }
      const score = ids.filter(id => R.first[id]).length;
      cfg.done({ score, total, first: R.first });
    }

    acts.pick = el => {
      if (R.busy) return; R.busy = true;
      const it = R.q[0], i = +el.dataset.i, ok = i === it.right, btns = $$('.opt', app);
      btns.forEach(b => { b.disabled = true; });
      if (cfg.mode === 'warm') { el.classList.add('picked'); settle(it, ok); return; }
      btns[it.right].classList.add('right'); btns[it.right].insertAdjacentHTML('beforeend', `<span class="mark">${I.check}</span>`);
      if (!ok) { el.classList.add('wrong'); el.insertAdjacentHTML('beforeend', `<span class="mark">${I.cross}</span>`); }
      settle(it, ok, ok || cfg.mode === 'game' ? '' : `<b>Right answer:</b> ${esc(it.set[it.a || 0])} `);
    };
    acts.tape = el => {
      if (R.busy) return;
      const on = el.getAttribute('aria-pressed') !== 'true';
      el.setAttribute('aria-pressed', String(on)); play(on ? 'tape' : 'untape'); buzz(10);
      $('#mask-check').disabled = !$('.chunk[aria-pressed="true"]', app);
    };
    acts['mask-check'] = el => {
      if (R.busy) return; R.busy = true;
      const it = R.q[0]; let missed = 0, extra = 0;
      $$('.chunk', app).forEach((c, k) => {
        const on = c.getAttribute('aria-pressed') === 'true', must = it.parts[k][1] === 1;
        c.disabled = true;
        if (must && on) c.classList.add('good');
        if (must && !on) { missed++; c.classList.add('should'); }
        if (!must && on) { extra++; c.classList.add('extra'); }
      });
      el.disabled = true;
      const ok = missed === 0 && extra <= 1;
      settle(it, ok, missed ? `You missed ${missed} part${missed > 1 ? 's' : ''}, shown in red. ` : extra > 1 ? 'You covered too much. AI needs some words to help you. ' : '');
    };
    acts.quit = () => home();
    acts.noop = () => {};
    draw();
  }
  const pick = a => a[Math.floor(Math.random() * a.length)];

  /* ---------- Level complete: the motto is painted ---------- */
  function levelDone(l, r) {
    const ratio = r.score / r.total, st = ratio >= .85 ? 3 : ratio >= .6 ? 2 : 1;
    const prev = S.levels[l.n], firstWin = !(prev && prev.done);
    S.levels[l.n] = { done: true, stars: Math.max(st, prev ? prev.stars : 0) };
    const bonus = firstWin ? 50 : 0; S.xp += bonus;
    save(); sync();
    const lastLevel = l.n === LV.length;
    show('reward on-blue', `
      <div class="reward">
        <h1>Level ${l.n} complete!</h1>
        ${stars(st)}
        <div class="signboard c-${l.color} painted"><p class="words">${esc(l.motto)}</p><div class="paint" aria-hidden="true"></div></div>
        <p class="gain">${r.score} of ${r.total} right first time. ${firstWin ? `+${r.score * 10 + bonus} points.` : ''}</p>
        <div class="btn-row">
          <button class="btn go" data-a="${lastLevel ? 'quiz' : 'level'}" data-n="${l.n + 1}" type="button">${lastLevel ? 'Go to the final quiz' : 'Next level'} ${I.next}</button>
          <button class="btn plain" data-a="home" type="button">My motto board</button>
        </div>
      </div>`);
    play('win'); play('paint'); buzz([20, 60, 20, 60, 60]);
    if (firstWin) setTimeout(confetti, calm() ? 0 : 1300);
    setTimeout(() => play('star'), 1450);
  }

  /* ---------- Final quiz ---------- */
  acts.quiz = () => {
    if (won() < LV.length) { home(); return; }
    const items = shuffle(Object.keys(TOPICS).flatMap(t => shuffle(window.QUIZ.filter(q => q.topic === t)).slice(0, 2)));
    show('quiz-intro on-blue', `
      <section class="board"><h1>The Final Quiz</h1><span class="stroke"></span>
        <p class="lead">10 questions. Get <b style="color:#fff">${C.passMark} or more</b> right to win your certificate. Take your time. You can try again.</p></section>
      <div class="btn-row"><button class="btn big" data-a="quiz-go" type="button">I am ready ${I.next}</button></div>
      <div class="center"><button class="link pale" data-a="home" type="button">Not yet. Back to my board</button></div>`);
    acts['quiz-go'] = () => round({ items, mode: 'quiz', kind: 'mcq', shuffle: true, intro: 'The Final Quiz', done: quizDone });
  };
  function quizDone(r) {
    const s = r.score, pass = s >= C.passMark;
    S.quiz.tries++;
    if (S.quiz.first === null) S.quiz.first = s;
    const better = S.quiz.best === null || s > S.quiz.best;
    if (better) S.quiz.best = s;
    if (pass) {
      S.tier = S.quiz.best >= C.championMark ? 'AI Safety Champion' : 'Safe AI Explorer';
      if (!S.certId) { S.certId = `CPHI-AISQ-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`; S.completedAt = new Date().toISOString(); }
      if (better || !S.certDate) S.certDate = new Date().toISOString().slice(0, 10);
    }
    save(); sync();
    const ts = topicStats(), warmPct = S.warm ? Math.round(100 * S.warm.score / S.warm.of) : null;
    const rows = Object.keys(TOPICS).map(t => {
      const p = ts[t].t ? Math.round(100 * ts[t].r / ts[t].t) : 0, v = p >= 85 ? ['strong', 'Strong'] : p >= 70 ? ['fair', 'Good'] : ['weak', 'Practise'];
      const lvl = LV.find(l => l.topic === t);
      return `<div class="topic-row"><b>${esc(TOPICS[t])}</b><span class="verdict ${v[0]}">${v[1]}</span><div class="track" role="img" aria-label="${p} percent right first time"><i style="width:${Math.max(4, p)}%"></i></div>${v[0] === 'weak' ? `<button class="link" style="grid-column:1/-1;text-align:left;padding:4px 0" data-a="level" data-n="${lvl.n}" type="button">Play level ${lvl.n} again</button>` : ''}</div>`;
    }).join('');
    show('outcome on-blue', `
      <div class="result">
        <p class="score" aria-label="${s} out of 10">${s}<small>/10</small></p>
        <h1>${s >= C.championMark ? 'AI Safety Champion!' : pass ? 'Safe AI Explorer!' : 'So close!'}</h1>
        <p class="lead">${pass ? 'You passed the AI Safety Quest.' : `You need ${C.passMark}. Look at the skills below, practise, and try again.`}</p>
        <div class="btn-row" style="flex-direction:column">${pass ? `<button class="btn big go" data-a="cert" type="button">Get my certificate ${I.next}</button>` : `<button class="btn big" data-a="quiz" type="button">Try the quiz again ${I.next}</button>`}</div>
      </div>
      ${warmPct !== null ? `<section class="panel"><h2>How you grew</h2><div class="grow"><div><b>${warmPct}%</b><span>Warm-up, before</span></div>${I.next}<div><b>${s * 10}%</b><span>Quiz, now</span></div></div></section>` : ''}
      <section class="panel"><h2>Your five skills</h2><p class="small">From your first try at every question.</p><div class="topic-rows">${rows}</div></section>
      <div class="center" style="margin-top:20px">${pass ? '<button class="link pale" data-a="quiz" type="button">Try for a higher score</button>' : ''}<button class="link pale" data-a="home" type="button">Back to my board</button></div>`);
    if (pass) { play('fanfare'); buzz([30, 60, 30, 60, 90]); setTimeout(confetti, 250); } else play('wrong');
  }

  /* ---------- Promise, then certificate ---------- */
  acts.cert = () => {
    if (!passed()) { home(); return; }
    if (S.pledged) { certificate(); return; }
    form = { after: '', onChip: () => ready() };
    show('promise', `
      <section class="panel">
        <h2>One last step: my promise</h2>
        <p>Tap each one to promise it.</p>
        <ul class="pledge">${window.PLEDGE.map((p, i) => `<li><label><input type="checkbox" data-p="${i}"><span class="box">${I.check}</span><span>${esc(p)}</span></label></li>`).join('')}</ul>
        <div class="field" style="margin-top:28px"><p id="lg-after" style="font-weight:700;color:var(--navy);margin-bottom:10px">Now, how sure are you that you use AI safely at work?</p>${scale('after', 0)}</div>
        <div class="field"><label for="cm" class="plain-label">Is anything still not clear? (You can skip this)</label><p class="hint" id="cm-h">Do not type any client details here.</p><textarea id="cm" maxlength="400" aria-describedby="cm-h"></textarea></div>
        <div class="btn-row"><button class="btn go" id="go-warm" data-a="pledged" type="button" disabled>Get my certificate ${I.next}</button></div>
      </section>`);
    const ready = () => { $('#go-warm').disabled = !(form.after && $$('.pledge input', app).every(c => c.checked)); };
    $$('.pledge input', app).forEach(c => c.addEventListener('change', () => { play(c.checked ? 'right' : 'tap'); buzz(12); ready(); }));
  };
  acts.pledged = () => {
    S.pledged = true; S.confAfter = +form.after; S.comment = $('#cm').value.trim();
    save(); sync(); certificate();
    play('fanfare'); setTimeout(confetti, 200);
  };

  function certificate() {
    show('cert on-blue', `
      <div class="hello no-print"><h1>Your certificate, ${esc(firstName())}</h1></div>
      <div class="cert-wrap"><canvas id="cert" width="2000" height="1414" role="img" aria-label="Certificate of completion for ${esc(S.name)}, ${esc(S.tier)}, certificate number ${esc(S.certId)}"></canvas></div>
      <p class="sync no-print" id="sync" hidden></p>
      <div class="stack no-print">
        <button class="btn big" data-a="dl-cert" type="button">${I.down} Download</button>
        <button class="btn plain" data-a="print" type="button">${I.print} Print or save as PDF</button>
        <button class="btn plain" data-a="dl-card" type="button">${I.down} My pocket rules card</button>
      </div>
      <p class="lead no-print" style="color:#fff;font-weight:700;margin-top:22px;text-align:center">Send your certificate to your supervisor or HR.</p>
      <div class="center no-print"><button class="link pale" data-a="home" type="button">Back to my board</button></div>`);
    syncNote();
    fonts().then(() => drawCert($('#cert')));
  }
  const fonts = () => (document.fonts ? Promise.all([document.fonts.load('96px "Lilita One"'), document.fonts.load('700 32px "Atkinson Hyperlegible"'), document.fonts.load('400 32px "Atkinson Hyperlegible"')]).catch(() => {}) : Promise.resolve());
  const logo = new Image(); logo.src = 'assets/cphi-logo.png';
  const logoReady = () => (logo.complete ? Promise.resolve() : new Promise(r => { logo.onload = logo.onerror = r; }));
  const PAINT = { orange: ['#FF7A00', '#0B1E3A'], blue: ['#0062D1', '#FFFFFF'], green: ['#80DF00', '#0B1E3A'], navy: ['#0B1E3A', '#FFFFFF'], sky: ['#8FC2FF', '#0B1E3A'] };
  const DISPLAY = '"Lilita One", "Arial Rounded MT Bold", sans-serif', TEXT = '"Atkinson Hyperlegible", Arial, sans-serif';

  function wrap(x, text, maxW) {
    const words = text.split(' '), lines = []; let line = '';
    words.forEach(w => { const t = line ? line + ' ' + w : w; if (x.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t; });
    if (line) lines.push(line); return lines;
  }
  function rr(x, X, Y, W, H, r) { x.beginPath(); if (x.roundRect) x.roundRect(X, Y, W, H, r); else x.rect(X, Y, W, H); }
  function mottoPlates(x, X, Y, W, H, gap, size) {
    LV.forEach((l, i) => {
      const [bg, fg] = PAINT[l.color], px = X + i * (W + gap);
      rr(x, px, Y, W, H, 22); x.fillStyle = bg; x.fill(); x.lineWidth = 5; x.strokeStyle = '#0B1E3A'; x.stroke();
      x.fillStyle = fg; x.textAlign = 'center'; x.font = `400 ${size}px ${DISPLAY}`;
      const lines = wrap(x, l.motto, W - 44), lh = size * 1.08, y0 = Y + H / 2 - (lines.length - 1) * lh / 2 + size * .34;
      lines.forEach((t, k) => x.fillText(t, px + W / 2, y0 + k * lh));
    });
  }

  async function drawCert(cv) {
    await logoReady();
    const x = cv.getContext('2d'), W = 2000, H = 1414;
    const T = (t, cx, y, font, color, align = 'center') => { x.font = font; x.fillStyle = color; x.textAlign = align; x.fillText(t, cx, y); };
    x.fillStyle = '#007CFF'; x.fillRect(0, 0, W, H);
    ['#80DF00', '#FF7A00', '#0B1E3A'].forEach((c, i) => { x.fillStyle = c; x.fillRect(i * W / 3, 0, W / 3 + 1, 30); });
    rr(x, 60, 80, W - 120, H - 140, 44); x.fillStyle = '#FFFFFF'; x.fill();
    x.lineWidth = 8; x.strokeStyle = '#0B1E3A'; x.stroke();
    if (logo.naturalWidth) { const h = 112, w = logo.naturalWidth * h / logo.naturalHeight; x.drawImage(logo, W / 2 - w / 2, 126, w, h); }
    T('Certificate of Completion', W / 2, 348, `400 92px ${DISPLAY}`, '#0B1E3A');
    T(C.courseTitle, W / 2, 406, `700 34px ${TEXT}`, '#0062D1');
    T('This certifies that', W / 2, 482, `400 32px ${TEXT}`, '#2C3A55');
    let size = 128; x.font = `400 ${size}px ${DISPLAY}`;
    while (x.measureText(S.name).width > 1560 && size > 56) { size -= 4; x.font = `400 ${size}px ${DISPLAY}`; }
    T(S.name, W / 2, 610, `400 ${size}px ${DISPLAY}`, '#0B1E3A');
    x.fillStyle = '#FF7A00'; rr(x, W / 2 - 280, 640, 560, 12, 6); x.fill();
    T(`${S.dept}  ·  ${S.state} State  ·  Staff ID ${S.staffId}`, W / 2, 712, `700 32px ${TEXT}`, '#2C3A55');
    T('has completed the AI Safety Quest and earned the title', W / 2, 770, `400 32px ${TEXT}`, '#2C3A55');
    x.font = `400 54px ${DISPLAY}`; const tw = x.measureText(S.tier).width + 120;
    rr(x, W / 2 - tw / 2, 798, tw, 96, 48); x.fillStyle = '#FFB400'; x.fill(); x.lineWidth = 6; x.strokeStyle = '#0B1E3A'; x.stroke();
    T(S.tier, W / 2, 866, `400 54px ${DISPLAY}`, '#0B1E3A');
    mottoPlates(x, 150, 934, 324, 170, 20, 34);
    const d = new Date((S.certDate || new Date().toISOString().slice(0, 10)) + 'T12:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
    [[440, 'Date', d], [1000, 'Certificate number', S.certId], [1560, 'Supervisor’s signature', '']].forEach(([cx, label, val]) => {
      x.fillStyle = '#0B1E3A'; x.fillRect(cx - 230, 1222, 460, 4);
      T(val, cx, 1206, `700 30px ${TEXT}`, '#0B1E3A'); T(label, cx, 1264, `400 26px ${TEXT}`, '#2C3A55');
    });
    T(`${C.org}  ·  Quiz score ${S.quiz.best}/10`, W / 2, 1314, `400 24px ${TEXT}`, '#2C3A55');
  }

  async function drawCard() {
    await fonts(); await logoReady();
    const cv = document.createElement('canvas'), W = 1080, H = 1620; cv.width = W; cv.height = H;
    const x = cv.getContext('2d');
    x.fillStyle = '#007CFF'; x.fillRect(0, 0, W, H);
    ['#80DF00', '#FF7A00', '#0B1E3A'].forEach((c, i) => { x.fillStyle = c; x.fillRect(i * W / 3, 0, W / 3 + 1, 24); });
    rr(x, 50, 70, W - 100, 420, 36); x.fillStyle = '#0B1E3A'; x.fill(); x.lineWidth = 8; x.strokeStyle = '#fff'; x.stroke();
    x.textAlign = 'center'; x.fillStyle = '#80DF00'; x.font = `700 30px ${TEXT}`; x.fillText('MY AI SAFETY RULES', W / 2, 140);
    x.fillStyle = '#fff'; x.font = `400 62px ${DISPLAY}`;
    wrap(x, 'If you would not shout it in a busy market, do not type it into AI.', W - 200).forEach((t, i) => x.fillText(t, W / 2, 222 + i * 70));
    LV.forEach((l, i) => {
      const [bg, fg] = PAINT[l.color], y = 530 + i * 176;
      rr(x, 50, y, W - 100, 152, 28); x.fillStyle = bg; x.fill(); x.lineWidth = 6; x.strokeStyle = '#0B1E3A'; x.stroke();
      x.beginPath(); x.arc(136, y + 76, 44, 0, 7); x.fillStyle = '#fff'; x.fill(); x.stroke();
      x.fillStyle = '#0B1E3A'; x.textAlign = 'center'; x.font = `400 50px ${DISPLAY}`; x.fillText(String(l.n), 136, y + 94);
      x.fillStyle = fg; x.textAlign = 'left'; x.font = `400 46px ${DISPLAY}`;
      const lines = wrap(x, l.motto, W - 320); lines.forEach((t, k) => x.fillText(t, 212, y + 92 - (lines.length - 1) * 26 + k * 52));
    });
    rr(x, 50, 1424, W - 100, 146, 28); x.fillStyle = '#fff'; x.fill();
    if (logo.naturalWidth) { const h = 82, w = logo.naturalWidth * h / logo.naturalHeight; x.drawImage(logo, 84, 1456, w, h); }
    x.fillStyle = '#0B1E3A'; x.textAlign = 'right'; x.font = `700 30px ${TEXT}`; x.fillText(S.name, W - 84, 1490);
    x.font = `400 26px ${TEXT}`; x.fillStyle = '#2C3A55'; x.fillText(S.tier, W - 84, 1530);
    return cv;
  }
  function download(cv, name) {
    const a = document.createElement('a'); a.download = name; a.href = cv.toDataURL('image/png');
    document.body.appendChild(a); a.click(); a.remove(); play('star'); toast('Saved to your downloads');
  }
  const fileName = () => S.name.replace(/[^A-Za-z0-9]+/g, '_');
  acts['dl-cert'] = () => download($('#cert'), `CPHI_AI_Safety_Certificate_${fileName()}.png`);
  acts['dl-card'] = () => drawCard().then(cv => download(cv, `My_AI_Safety_Rules_${fileName()}.png`));
  acts.print = () => window.print();

  /* ---------- Start ---------- */
  chrome();
  if (!S.staffId) welcome(); else if (!S.warm) before(); else home();
  if (S.pending) sync();
})();
