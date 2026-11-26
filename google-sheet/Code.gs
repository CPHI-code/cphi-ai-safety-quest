/**
 * AI Safety Quest — HR tracker (Google Apps Script, bound to a Google Sheet)
 *
 * The course posts each staff member's progress here. This script keeps one row
 * per Staff ID in the hidden "Data" tab and rebuilds three tabs HR reads:
 *   Overview       — where everyone is, by department and state, and weak topics
 *   Staff tracker  — one line per person: status, scores, areas to improve
 *   Questions      — which questions staff get wrong most
 * HR only ever types in the "Roster" tab.
 */

const TOPICS = [
  ['light', 'Traffic light: what is safe to type'],
  ['mask',  'Mask trick: hiding who a person is'],
  ['check', 'Checking AI answers'],
  ['lock',  'Accounts and passwords'],
  ['fair',  'Honesty, fairness and speaking up']
];
const DATA_HEAD = ['Staff ID', 'Name', 'Department', 'State', 'Status', 'Levels done', 'Warm-up score',
  'Quiz first try', 'Quiz best', 'Quiz tries', 'Title', 'Certificate ID', 'Points', 'Confidence before',
  'Confidence after', 'Still unsure about', 'Started', 'Last active', 'Completed on', 'Device',
  'Topics JSON', 'Answers JSON'];
const NAVY = '#0B1E3A', BLUE = '#0066CC', PALE = '#EAF2FC', GREEN = '#D9F2B4', AMBER = '#FFE7A8', RED = '#FBD5D2';

/* ---------- Web app entry points ---------- */

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(25000);
  try {
    const p = JSON.parse(e.postData.contents);
    const id = normId(p.staffId);
    if (!id) return out({ ok: false, error: 'No staff ID' });
    setup_();
    if (p.catalog) saveCatalog_(p.catalog);
    upsert_(id, p);
    rebuild();
    return out({ ok: true });
  } catch (err) {
    return out({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return out({ ok: true, service: 'AI Safety Quest tracker' });
}

function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

/* ---------- Menu ---------- */

function onOpen() {
  SpreadsheetApp.getUi().createMenu('AI Safety Quest')
    .addItem('Refresh the dashboard', 'rebuild')
    .addItem('First-time setup', 'setup')
    .addToUi();
}

function setup() {
  setup_();
  rebuild();
}

/* ---------- Storage ---------- */

function normId(v) {
  return String(v == null ? '' : v).trim().toUpperCase().replace(/\s+/g, '');
}

function sheet_(name) {
  const ss = SpreadsheetApp.getActive();
  return ss.getSheetByName(name) || ss.insertSheet(name);
}

function setup_() {
  const ss = SpreadsheetApp.getActive();
  if (ss.getSheetByName('Data') && ss.getSheetByName('Roster')) return;

  const roster = sheet_('Roster');
  if (roster.getLastRow() === 0) {
    roster.getRange(1, 1, 1, 4).setValues([['Staff ID', 'Full name', 'Department', 'State']]);
    head_(roster, 4);
    roster.getRange('F1').setValue('HR: paste your staff list in columns A to D. The Staff ID must match what staff type into the course.')
      .setFontColor(BLUE).setFontWeight('bold');
    roster.setColumnWidths(1, 4, 180);
  }
  const data = sheet_('Data');
  if (data.getLastRow() === 0) {
    data.getRange(1, 1, 1, DATA_HEAD.length).setValues([DATA_HEAD]);
    head_(data, DATA_HEAD.length);
  }
  data.hideSheet();
  const cat = sheet_('Catalog');
  if (cat.getLastRow() === 0) cat.getRange(1, 1, 1, 3).setValues([['Question ID', 'Topic', 'Question']]);
  cat.hideSheet();

  ['Overview', 'Staff tracker', 'Questions'].forEach(sheet_);
  const first = ss.getSheetByName('Sheet1');
  if (first && first.getLastRow() === 0) ss.deleteSheet(first);
  ['Overview', 'Staff tracker', 'Questions', 'Roster'].forEach(function (n, i) {
    ss.setActiveSheet(ss.getSheetByName(n));
    ss.moveActiveSheet(i + 1);
  });
  ss.setActiveSheet(ss.getSheetByName('Overview'));
}

function head_(sh, n) {
  sh.getRange(1, 1, 1, n).setBackground(NAVY).setFontColor('#FFFFFF').setFontWeight('bold').setWrap(true)
    .setVerticalAlignment('middle');
  sh.setFrozenRows(1);
}

function saveCatalog_(catalog) {
  const sh = sheet_('Catalog');
  const rows = Object.keys(catalog).map(function (k) { return [k, catalog[k][0], catalog[k][1]]; });
  if (!rows.length) return;
  if (sh.getLastRow() > 1) sh.getRange(2, 1, sh.getLastRow() - 1, 3).clearContent();
  sh.getRange(2, 1, rows.length, 3).setValues(rows);
}

function upsert_(id, p) {
  const sh = sheet_('Data');
  const last = sh.getLastRow();
  let row = last + 1, old = null;
  if (last > 1) {
    const ids = sh.getRange(2, 1, last - 1, 1).getValues();
    for (let i = 0; i < ids.length; i++) {
      if (normId(ids[i][0]) === id) { row = i + 2; old = sh.getRange(row, 1, 1, DATA_HEAD.length).getValues()[0]; break; }
    }
  }
  const keep = function (i, v) { return (v === undefined || v === null || v === '') && old ? old[i] : (v == null ? '' : v); };
  const done = p.status === 'Completed' || (old && old[4] === 'Completed');
  const vals = [
    id, s_(p.name, 80), s_(p.dept, 60), s_(p.state, 30),
    done ? 'Completed' : 'In progress',
    Math.max(num_(p.levelsDone), old ? num_(old[5]) : 0),
    keep(6, p.warmScore),
    keep(7, p.quizFirst),
    p.quizBest == null ? keep(8, '') : Math.max(num_(p.quizBest), old ? num_(old[8]) : 0),
    Math.max(num_(p.quizAttempts), old ? num_(old[9]) : 0),
    keep(10, s_(p.tier, 40)), keep(11, s_(p.certId, 40)),
    Math.max(num_(p.xp), old ? num_(old[12]) : 0),
    keep(13, p.confBefore), keep(14, p.confAfter), keep(15, s_(p.comment, 500)),
    keep(16, date_(p.startedAt)) || new Date(), new Date(), keep(18, date_(p.completedAt)),
    s_(p.device, 20),
    JSON.stringify(p.topics || {}), JSON.stringify(p.answers || {})
  ];
  sh.getRange(row, 1, 1, vals.length).setValues([vals]);
}

function s_(v, max) {
  let t = String(v == null ? '' : v).slice(0, max);
  if (/^[=+\-@]/.test(t)) t = "'" + t; // never let typed text run as a formula
  return t;
}
function num_(v) { const n = Number(v); return isFinite(n) ? n : 0; }
function date_(v) { if (!v) return ''; const d = new Date(v); return isNaN(d) ? '' : d; }
function json_(v) { try { return JSON.parse(v) || {}; } catch (e) { return {}; } }
function pct_(r, t) { return t ? Math.round(100 * r / t) : ''; }

/* ---------- Dashboard ---------- */

function rebuild() {
  setup_();
  const tz = SpreadsheetApp.getActive().getSpreadsheetTimeZone();
  const fmt = function (d) { return d instanceof Date ? Utilities.formatDate(d, tz, 'd MMM yyyy, HH:mm') : ''; };

  // Read the two sources
  const rs = sheet_('Roster'), ds = sheet_('Data');
  const roster = rs.getLastRow() > 1 ? rs.getRange(2, 1, rs.getLastRow() - 1, 4).getValues()
    .filter(function (r) { return normId(r[0]); }) : [];
  const data = ds.getLastRow() > 1 ? ds.getRange(2, 1, ds.getLastRow() - 1, DATA_HEAD.length).getValues() : [];
  const byId = {};
  data.forEach(function (r) { byId[normId(r[0])] = r; });

  // One record per person: roster first, then anyone who played but is not on the roster
  const people = [], seen = {};
  const person = function (id, name, dept, state, onRoster) {
    const d = byId[id];
    const topics = d ? json_(d[20]) : {};
    const weak = [];
    TOPICS.forEach(function (t) {
      const x = topics[t[0]];
      if (x && x.t && x.r / x.t < 0.7) weak.push(t[1]);
    });
    const status = d ? d[4] : 'Not started';
    return {
      id: id, name: name || (d ? d[1] : ''), dept: dept || (d ? d[2] : ''), state: state || (d ? d[3] : ''),
      status: status, d: d, topics: topics, onRoster: onRoster,
      improve: !d ? '' : weak.length ? weak.join('; ') : (status === 'Completed' ? 'None: strong in all areas' : 'Still in progress')
    };
  };
  roster.forEach(function (r) {
    const id = normId(r[0]);
    if (seen[id]) return;
    seen[id] = 1;
    people.push(person(id, String(r[1]).trim(), String(r[2]).trim(), String(r[3]).trim(), true));
  });
  data.forEach(function (r) {
    const id = normId(r[0]);
    if (!seen[id]) { seen[id] = 1; people.push(person(id, '', '', '', false)); }
  });

  writeTracker_(people, fmt, roster.length > 0);
  const qstats = writeQuestions_(data);
  writeOverview_(people, qstats, fmt, roster.length > 0);
}

function writeTracker_(people, fmt, hasRoster) {
  const sh = sheet_('Staff tracker');
  const head = ['Staff ID', 'Name', 'Department', 'State', 'Status', 'Levels done (of 5)', 'Warm-up before course (of 5)',
    'Quiz first try (of 10)', 'Quiz best (of 10)', 'Quiz tries', 'Title earned', 'Areas to improve']
    .concat(TOPICS.map(function (t) { return t[1] + ' (% right first try)'; }))
    .concat(['Confidence before (1-5)', 'Confidence after (1-5)', 'Still unsure about', 'Started', 'Last active',
      'Completed on', 'Certificate ID', 'On roster?']);
  const order = { 'Not started': 0, 'In progress': 1, 'Completed': 2 };
  people.sort(function (a, b) {
    return (order[a.status] - order[b.status]) || String(a.dept).localeCompare(String(b.dept)) || String(a.name).localeCompare(String(b.name));
  });
  const rows = people.map(function (p) {
    const d = p.d;
    return [p.id, p.name, p.dept, p.state, p.status, d ? d[5] : '', d ? d[6] : '', d ? d[7] : '', d ? d[8] : '',
      d ? d[9] : '', d ? d[10] : '', p.improve]
      .concat(TOPICS.map(function (t) { const x = p.topics[t[0]]; return x ? pct_(x.r, x.t) : ''; }))
      .concat([d ? d[13] : '', d ? d[14] : '', d ? d[15] : '', d ? fmt(d[16]) : '', d ? fmt(d[17]) : '', d ? fmt(d[18]) : '',
        d ? d[11] : '', hasRoster ? (p.onRoster ? 'Yes' : 'No: check the Staff ID') : '']);
  });
  if (sh.getFilter()) sh.getFilter().remove();
  sh.clear();
  sh.clearConditionalFormatRules();
  sh.getRange(1, 1, 1, head.length).setValues([head]);
  head_(sh, head.length);
  sh.setRowHeight(1, 60);
  if (rows.length) {
    const body = sh.getRange(2, 1, rows.length, head.length);
    body.setValues(rows).setVerticalAlignment('middle');
    sh.getRange(2, 12, rows.length, 1).setWrap(true);
    const st = sh.getRange(2, 5, rows.length, 1);
    const pc = sh.getRange(2, 13, rows.length, TOPICS.length);
    const rule = function (b) { return SpreadsheetApp.newConditionalFormatRule(); };
    sh.setConditionalFormatRules([
      rule().whenTextEqualTo('Completed').setBackground(GREEN).setRanges([st]).build(),
      rule().whenTextEqualTo('In progress').setBackground(AMBER).setRanges([st]).build(),
      rule().whenTextEqualTo('Not started').setBackground(RED).setRanges([st]).build(),
      rule().whenNumberLessThan(70).setBackground(RED).setRanges([pc]).build(),
      rule().whenNumberBetween(70, 84).setBackground(AMBER).setRanges([pc]).build(),
      rule().whenNumberGreaterThanOrEqualTo(85).setBackground(GREEN).setRanges([pc]).build()
    ]);
    sh.getRange(1, 1, rows.length + 1, head.length).createFilter();
  }
  sh.setFrozenColumns(2);
  sh.setColumnWidths(1, head.length, 120);
  sh.setColumnWidth(2, 190); sh.setColumnWidth(12, 320); sh.setColumnWidth(20, 260);
}

function writeQuestions_(data) {
  const cat = sheet_('Catalog');
  const names = {};
  if (cat.getLastRow() > 1) cat.getRange(2, 1, cat.getLastRow() - 1, 3).getValues()
    .forEach(function (r) { names[r[0]] = [r[1], r[2]]; });
  const tally = {};
  data.forEach(function (r) {
    const a = json_(r[21]);
    Object.keys(a).forEach(function (k) {
      if (!tally[k]) tally[k] = { r: 0, t: 0 };
      tally[k].t++; if (a[k]) tally[k].r++;
    });
  });
  const topicName = {};
  TOPICS.forEach(function (t) { topicName[t[0]] = t[1]; });
  const stage = function (k) { return k.charAt(0) === 'W' ? 'Warm-up (before learning)' : k.charAt(0) === 'Q' ? 'Final quiz' : 'Level game'; };
  const rows = Object.keys(tally).map(function (k) {
    const n = names[k] || ['', k];
    return [n[1], topicName[n[0]] || n[0], stage(k), tally[k].t, tally[k].r, pct_(tally[k].r, tally[k].t)];
  }).sort(function (a, b) { return a[5] - b[5]; });

  const sh = sheet_('Questions');
  sh.clear(); sh.clearConditionalFormatRules();
  const head = ['Question', 'Topic', 'Where it is asked', 'Staff who answered', 'Got it right first try', '% right'];
  sh.getRange(1, 1, 1, head.length).setValues([head]);
  head_(sh, head.length);
  if (rows.length) {
    sh.getRange(2, 1, rows.length, head.length).setValues(rows).setVerticalAlignment('middle');
    sh.getRange(2, 1, rows.length, 1).setWrap(true);
    const pc = sh.getRange(2, 6, rows.length, 1);
    sh.setConditionalFormatRules([
      SpreadsheetApp.newConditionalFormatRule().whenNumberLessThan(70).setBackground(RED).setRanges([pc]).build(),
      SpreadsheetApp.newConditionalFormatRule().whenNumberBetween(70, 84).setBackground(AMBER).setRanges([pc]).build(),
      SpreadsheetApp.newConditionalFormatRule().whenNumberGreaterThanOrEqualTo(85).setBackground(GREEN).setRanges([pc]).build()
    ]);
  }
  sh.setColumnWidth(1, 520); sh.setColumnWidth(2, 280); sh.setColumnWidth(3, 190); sh.setColumnWidths(4, 3, 130);
  return rows;
}

function writeOverview_(people, qstats, fmt, hasRoster) {
  const sh = sheet_('Overview');
  sh.clear(); sh.clearConditionalFormatRules();
  sh.getCharts().forEach(function (c) { sh.removeChart(c); });
  sh.setHiddenGridlines(true);

  const total = people.length;
  const count = function (list, s) { return list.filter(function (p) { return p.status === s; }).length; };
  const avg = function (list, i) {
    const v = list.filter(function (p) { return p.d && p.d[i] !== ''; }).map(function (p) { return num_(p.d[i]); });
    return v.length ? Math.round(10 * v.reduce(function (a, b) { return a + b; }, 0) / v.length) / 10 : '';
  };
  const done = count(people, 'Completed'), prog = count(people, 'In progress'), none = count(people, 'Not started');

  let r = 1;
  sh.getRange(r, 1).setValue('AI Safety Quest: HR overview').setFontSize(20).setFontWeight('bold').setFontColor(NAVY);
  sh.getRange(++r, 1).setValue('Last updated ' + fmt(new Date()) + (hasRoster ? '' :
    '.  Add your staff list to the Roster tab to see who has not started.')).setFontColor('#3E4A60');

  // Headline numbers
  r += 2;
  const kpi = [[hasRoster ? 'Staff on roster' : 'Staff who started', total], ['Completed', done], ['In progress', prog],
    ['Not started', hasRoster ? none : 'Add roster'], ['Completion', total ? done / total : 0],
    ['Average quiz score, first try (of 10)', avg(people, 7)], ['Average warm-up before course (of 5)', avg(people, 6)]];
  sh.getRange(r, 1, 1, kpi.length).setValues([kpi.map(function (k) { return k[0]; })])
    .setFontWeight('bold').setFontColor('#3E4A60').setWrap(true).setVerticalAlignment('bottom').setBackground(PALE);
  sh.getRange(r + 1, 1, 1, kpi.length).setValues([kpi.map(function (k) { return k[1]; })])
    .setFontSize(24).setFontWeight('bold').setFontColor(NAVY).setHorizontalAlignment('left').setBackground(PALE);
  sh.getRange(r + 1, 5).setNumberFormat('0%');
  sh.getRange(r + 1, 2).setFontColor('#2F7F00'); sh.getRange(r + 1, 4).setFontColor('#B3261E');
  sh.setRowHeight(r, 44); sh.setRowHeight(r + 1, 48);
  r += 3;

  // Breakdown tables
  const group = function (title, key) {
    const keys = {};
    people.forEach(function (p) { const k = p[key] || 'Not given'; (keys[k] = keys[k] || []).push(p); });
    const rows = Object.keys(keys).sort().map(function (k) {
      const l = keys[k], c = count(l, 'Completed');
      return [k, l.length, c, count(l, 'In progress'), count(l, 'Not started'), l.length ? c / l.length : 0, avg(l, 7)];
    });
    section_(sh, r, title, [title === 'By state' ? 'State' : 'Department', 'Staff', 'Completed', 'In progress', 'Not started', 'Completion', 'Avg quiz first try'], rows);
    if (rows.length) sh.getRange(r + 2, 6, rows.length, 1).setNumberFormat('0%');
    const start = r + 1;
    r += rows.length + 3;
    return { start: start, n: rows.length };
  };
  const dept = group('By department', 'dept');
  group('By state', 'state');

  // Topics
  const trows = TOPICS.map(function (t) {
    let rr = 0, tt = 0;
    people.forEach(function (p) { const x = p.topics[t[0]]; if (x) { rr += num_(x.r); tt += num_(x.t); } });
    const pc = pct_(rr, tt);
    return [t[1], pc, pc === '' ? 'No answers yet' : pc >= 85 ? 'Strong' : pc >= 70 ? 'Fair: a reminder would help' : 'Needs attention: re-teach this'];
  });
  section_(sh, r, 'Where staff need help (topics)', ['Topic', '% right first try', 'What it means'], trows);
  const tp = sh.getRange(r + 2, 2, trows.length, 1);
  const rules = [
    SpreadsheetApp.newConditionalFormatRule().whenNumberLessThan(70).setBackground(RED).setRanges([tp]).build(),
    SpreadsheetApp.newConditionalFormatRule().whenNumberBetween(70, 84).setBackground(AMBER).setRanges([tp]).build(),
    SpreadsheetApp.newConditionalFormatRule().whenNumberGreaterThanOrEqualTo(85).setBackground(GREEN).setRanges([tp]).build()
  ];
  r += trows.length + 3;

  // Hardest questions
  const hard = qstats.filter(function (q) { return q[3] >= 1; }).slice(0, 8)
    .map(function (q) { return [q[0], q[5], q[1], q[3]]; });
  section_(sh, r, 'Questions staff miss most', ['Question', '% right', 'Topic', 'Staff who answered'], hard);
  if (hard.length) {
    const hp = sh.getRange(r + 2, 2, hard.length, 1);
    rules.push(SpreadsheetApp.newConditionalFormatRule().whenNumberLessThan(70).setBackground(RED).setRanges([hp]).build());
    sh.getRange(r + 2, 1, hard.length, 1).setWrap(true);
  }
  sh.setConditionalFormatRules(rules);
  r += hard.length + 3;
  sh.getRange(r, 1).setValue('For each person, open the "Staff tracker" tab. Use the filter on Status to list who has not finished.')
    .setFontColor(BLUE).setFontWeight('bold');

  sh.setColumnWidth(1, 330); sh.setColumnWidths(2, 6, 150); sh.setColumnWidth(3, 240);

  if (dept.n) {
    const chart = sh.newChart().asBarChart()
      .addRange(sh.getRange(dept.start, 1, dept.n + 1, 1))
      .addRange(sh.getRange(dept.start, 3, dept.n + 1, 3))
      .setNumHeaders(1).setStacked()
      .setColors(['#3BA700', '#FFB400', '#D93025'])
      .setOption('title', 'Progress by department')
      .setOption('legend', { position: 'bottom' })
      .setPosition(4, 9, 0, 0).setOption('width', 520).setOption('height', 340)
      .build();
    sh.insertChart(chart);
  }
}

function section_(sh, r, title, head, rows) {
  sh.getRange(r, 1).setValue(title).setFontSize(14).setFontWeight('bold').setFontColor(NAVY);
  sh.getRange(r + 1, 1, 1, head.length).setValues([head]).setBackground(NAVY).setFontColor('#FFFFFF').setFontWeight('bold').setWrap(true);
  if (rows.length) sh.getRange(r + 2, 1, rows.length, head.length).setValues(rows).setVerticalAlignment('middle')
    .setBorder(null, null, true, null, null, true, '#CFD8E6', SpreadsheetApp.BorderStyle.SOLID);
}
