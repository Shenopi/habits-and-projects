(function () {
  'use strict';
  var KEY = 'flexly-data-v1';
  var THEMES = [
    { id: 'oasis', light: '#1F6F5C', dark: '#4FBF9A' },
    { id: 'sea', light: '#2F5DA8', dark: '#86A9EC' },
    { id: 'teal', light: '#0E7490', dark: '#4CC3DB' },
    { id: 'sunset', light: '#B8501A', dark: '#F0955F' },
    { id: 'lavender', light: '#6B4FA0', dark: '#B9A0E6' },
    { id: 'rose', light: '#B23A6B', dark: '#EB8DB4' },
    { id: 'sand', light: '#836419', dark: '#D9B45C' }
  ];
  var PCOLORS = ['#1F6F5C', '#2F5DA8', '#0E7490', '#C2581F', '#6B4FA0', '#B23A6B', '#8A6A1F', '#4B5563'];
  var AV = ['#C9DDD5', '#F3D9C2', '#CBD8EC', '#E2D4EE', '#F1E3B8', '#F6CFDC', '#CFE7EC', '#DADDE2'];

  var I = {
    check: 'M5 12l5 5 9-10', plus: 'M12 5v14M5 12h14', x: 'M6 6l12 12M18 6 6 18',
    sun: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',
    chart: 'M3 3v18h18M7 14l4-4 3 3 5-6', folder: 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',
    award: 'M12 2a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM8.2 13.5 7 22l5-3 5 3-1.2-8.5', sliders: 'M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M16 4v4M10 10v4M18 16v4',
    flame: 'M12 22c4 0 7-2.7 7-6.8 0-3.2-2-5.6-3.6-7.3-.3 1.8-1.3 3-2.6 3.4C13.4 8 12.6 5 10 2.5 9.8 6 5 9 5 15.2 5 19.3 8 22 12 22z',
    star: 'M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z', flag: 'M5 21V4M5 4h11l-2 4 2 4H5',
    clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2', users: 'M16 20v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1M9.5 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM21 20v-1a4 4 0 0 0-3-3.9M16 4.1a3.5 3.5 0 0 1 0 6.8',
    circlecheck: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM8 12l3 3 5-6', trophy: 'M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 21h8M10 17h4',
    cal: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4', edit: 'M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4', trash: 'M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3',
    thumb: 'M7 11v9H4v-9zM7 11l4-8a2 2 0 0 1 2 2v4h5.5a2 2 0 0 1 2 2.3l-1.2 7A2 2 0 0 1 17.3 20H7', back: 'M15 6l-6 6 6 6',
    target: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z', bolt: 'M13 2 4 14h7l-1 8 9-12h-7z', globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z'
  };
  function icon(n, s, w) { return '<svg aria-hidden="true" width="' + (s || 20) + '" height="' + (s || 20) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (w || 1.9) + '" stroke-linecap="round" stroke-linejoin="round"><path d="' + I[n] + '"/></svg>'; }

  /* ---------- state ---------- */
  function fresh() {
    var lang = (navigator.language || 'ar').toLowerCase().indexOf('ar') === 0 ? 'ar' : 'en';
    return { v: 1, onboarded: false, ob: 0, hideStart: false,
      user: { name: '', lang: lang, theme: 'oasis', mode: 'auto', cal: 'greg', weekStart: 6 },
      habits: [], log: {}, projects: [], seenBadges: [] };
  }
  function load() {
    try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v === 1) return s; } catch (e) {}
    return fresh();
  }
  var S = load();
  var ui = { modal: null, toast: null, range: 'month', pfilter: 'all', bfilter: 'all', showDone: {} };

  /* ---------- cloud (Supabase + Discord) ---------- */
  var CFG = window.FLEXLY_CONFIG || {};
  var CLOUD = !!(CFG.supabaseUrl && CFG.supabaseKey && window.supabase);
  var sb = CLOUD ? window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseKey, { auth: { flowType: 'pkce', persistSession: true, detectSessionInUrl: true, autoRefreshToken: true } }) : null;
  var session = null, myId = null, booting = CLOUD, profile = { name: '', avatar: '' };
  var PERSONAL = ['v', 'onboarded', 'ob', 'hideStart', 'user', 'habits', 'log', 'seenBadges'];
  if (CLOUD) S.projects = [];
  var pushTimer;
  function personal() { var o = {}; PERSONAL.forEach(function (k) { o[k] = S[k]; }); return o; }
  function save() {
    if (!CLOUD) { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} return; }
    if (!myId) return;
    try { localStorage.setItem(KEY + '-' + myId, JSON.stringify(personal())); } catch (e) {}
    clearTimeout(pushTimer); pushTimer = setTimeout(pushPersonal, 700);
  }
  function pushPersonal() {
    if (!myId) return;
    ui.lastPush = Date.now();
    sb.from('user_state').upsert({ user_id: myId, data: personal(), updated_at: new Date().toISOString() }).then(function (r) { if (r.error) { console.error(r.error); toast(t('sync_err')); } });
  }
  var queue = Promise.resolve(), pending = 0, refreshTimer;
  function remote(fn) {
    if (!CLOUD) return;
    pending++;
    queue = queue.then(fn).then(function (r) { if (r && r.error) throw r.error; })
      .catch(function (e) { console.error(e); toast(t('sync_err')); })
      .then(function () { pending--; scheduleRefresh(); });
  }
  function scheduleRefresh(ms) { if (!CLOUD) return; clearTimeout(refreshTimer); refreshTimer = setTimeout(function () { if (pending) scheduleRefresh(); else refresh(); }, ms || 500); }
  function uniq(a) { return a.filter(function (x, i) { return a.indexOf(x) === i; }); }
  function byProject(rows, id) { return rows.filter(function (r) { return r.project_id === id; }); }
  async function refresh() {
    if (!CLOUD || !myId) return;
    var mem = await sb.from('project_members').select('project_id,user_id,joined_at');
    if (mem.error) { console.error(mem.error); return; }
    var pids = uniq(mem.data.map(function (r) { return r.project_id; }));
    var uids = uniq(mem.data.map(function (r) { return r.user_id; }).concat([myId]));
    var rs = pids.length ? await Promise.all([
      sb.from('projects').select('*').in('id', pids),
      sb.from('milestones').select('*').in('project_id', pids).order('created_at'),
      sb.from('tasks').select('*').in('project_id', pids).order('created_at'),
      sb.from('feed').select('*').in('project_id', pids).order('created_at', { ascending: false }).limit(1000),
      sb.from('cheers').select('feed_id,user_id'),
      sb.from('profiles').select('id,name,avatar_url').in('id', uids),
      sb.from('notes').select('*').in('project_id', pids).order('created_at', { ascending: false }).limit(500)
    ]) : null;
    if (rs && rs.some(function (r) { return r.error; })) { console.error(rs.map(function (r) { return r.error; })); return; }
    if (pending) return scheduleRefresh();
    if (!rs) { S.projects = []; return afterRefresh(); }
    var prof = {}; rs[5].data.forEach(function (r) { prof[r.id] = r; });
    var ch = {}; rs[4].data.forEach(function (c) { (ch[c.feed_id] = ch[c.feed_id] || []).push(c.user_id); });
    S.projects = rs[0].data.sort(function (a, b) { return a.created_at < b.created_at ? -1 : 1; }).map(function (r) {
      var members = byProject(mem.data, r.id).sort(function (a, b) { return a.joined_at < b.joined_at ? -1 : 1; }).map(function (m) {
        var pf = prof[m.user_id] || {};
        return { id: m.user_id, name: pf.name || '?', avatar: pf.avatar_url || '', me: m.user_id === myId };
      });
      return {
        id: r.id, name: r.name, desc: r.descr, color: r.color, deadline: r.deadline || '', created: ymd(new Date(r.created_at)), owner: r.owner, invite: r.invite_code, members: members,
        milestones: byProject(rs[1].data, r.id).map(function (x) { return { id: x.id, name: x.name, due: x.due || '' }; }),
        tasks: byProject(rs[2].data, r.id).map(function (x) { return { id: x.id, title: x.title, who: x.assignee || '', due: x.due || '', ms: x.milestone_id || '', done: x.done, doneAt: x.done_at || null, doneBy: x.done_by || '' }; }),
        feed: byProject(rs[3].data, r.id).slice(0, 60).map(function (e) { var cs = ch[e.id] || [], mine = cs.indexOf(myId) >= 0; return { id: e.id, type: e.type, who: e.actor || '', x: e.x, n: e.n, at: e.created_at, cheers: cs.length - (mine ? 1 : 0), cheered: mine }; }),
        notes: byProject(rs[6].data, r.id).map(function (n) { return { id: n.id, who: n.author, body: n.body, at: n.created_at }; })
      };
    });
    afterRefresh();
  }
  function afterRefresh() {
    var now = unlockedIds(), n = now.filter(function (i) { return S.seenBadges.indexOf(i) < 0; });
    if (n.length) { S.seenBadges = now; save(); toast(t('new_badge', { x: t('b_' + n[0]) }), 'award'); }
    render();
  }
  async function pullPersonal() {
    var r = await sb.from('user_state').select('data,updated_at').eq('user_id', myId).maybeSingle();
    if (r.error) throw r.error;
    return r.data;
  }
  function applyPersonal(d) { PERSONAL.forEach(function (k) { if (k in d) S[k] = d[k]; }); S.user = Object.assign(fresh().user, S.user || {}); }
  var channel;
  function subscribe() {
    if (channel) return;
    channel = sb.channel('flexly-sync');
    ['projects', 'project_members', 'milestones', 'tasks', 'feed', 'cheers', 'notes'].forEach(function (tb) {
      channel.on('postgres_changes', { event: '*', schema: 'public', table: tb }, function () { scheduleRefresh(400); });
    });
    channel.subscribe();
  }
  async function handleJoin() {
    var code = sessionStorage.getItem('flexly-join'); if (!code) return;
    sessionStorage.removeItem('flexly-join');
    var r = await sb.rpc('join_project', { code: code });
    if (r.error || !r.data) { toast(t('join_bad')); return; }
    var pid = r.data;
    await refresh();
    var p = proj(pid);
    if (p && !p.feed.some(function (e) { return e.type === 'member' && e.who === myId; })) addEvent(p, { type: 'member', who: myId });
    if (p) toast(t('joined', { x: p.name }));
    location.hash = '#/project/' + pid;
  }
  async function startCloud() {
    myId = session.user.id;
    var md = session.user.user_metadata || {};
    profile = { name: (md.custom_claims && md.custom_claims.global_name) || md.full_name || md.name || '', avatar: md.avatar_url || '' };
    try {
      var row = await pullPersonal();
      if (row && row.data && row.data.v === 1) { applyPersonal(row.data); ui.stateAt = row.updated_at; }
      else {
        // first sign-in: bring over what was saved on this device before accounts existed
        var local = null; try { local = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
        if (local && local.v === 1) applyPersonal(local);
        if (!S.user.name) S.user.name = profile.name;
        pushPersonal();
      }
    } catch (e) { console.error(e); toast(t('sync_err')); }
    if (!S.user.name) S.user.name = profile.name;
    if (!S.seenBadges.length) S.seenBadges = unlockedIds();
    booting = false;
    await refresh();
    await handleJoin();
    subscribe();
    render();
  }
  document.addEventListener('visibilitychange', async function () {
    if (!CLOUD || !myId || document.hidden) return;
    scheduleRefresh(100);
    try { var row = await pullPersonal(); if (row && row.data && row.updated_at !== ui.stateAt && Date.now() - (ui.lastPush || 0) > 5000) { ui.stateAt = row.updated_at; applyPersonal(row.data); render(); } } catch (e) {}
  });
  function signIn() {
    sb.auth.signInWithOAuth({ provider: 'discord', options: { redirectTo: location.origin + location.pathname } });
  }

  /* ---------- i18n ---------- */
  function L() { return I18N[S.user.lang] || I18N.ar; }
  function t(k, p) {
    var s = L()[k]; if (s == null) s = I18N.ar[k]; if (s == null) return k;
    if (p) for (var x in p) s = s.split('{' + x + '}').join(p[x]);
    return s;
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  /* ---------- dates ---------- */
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function ymd(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function pd(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function today() { return ymd(new Date()); }
  function addDays(s, n) { var d = pd(s); d.setDate(d.getDate() + n); return ymd(d); }
  function diff(a, b) { return Math.round((pd(b) - pd(a)) / 86400000); }
  function wday(s) { return pd(s).getDay(); }
  function weekStart(s) { var w = S.user.weekStart; var back = (wday(s) - w + 7) % 7; return addDays(s, -back); }
  function locale() { return S.user.lang === 'ar' ? (S.user.cal === 'hijri' ? 'ar-SA-u-ca-islamic-umalqura-nu-latn' : 'ar-u-ca-gregory-nu-latn') : (S.user.cal === 'hijri' ? 'en-u-ca-islamic-umalqura' : 'en-GB'); }
  function fmt(s, o) { try { return new Intl.DateTimeFormat(locale(), o || { day: 'numeric', month: 'long' }).format(pd(s)); } catch (e) { return s; } }
  function longDate() { return fmt(today(), { weekday: 'long', day: 'numeric', month: 'long' }); }
  function ago(iso) {
    var m = Math.floor((Date.now() - new Date(iso).getTime()) / 60000);
    if (m < 1) return t('ago_now'); if (m < 60) return t('ago_min', { n: m });
    var h = Math.floor(m / 60); if (h < 24) return t('ago_hour', { n: h });
    return t('ago_day', { n: Math.floor(h / 24) });
  }
  function uid() { if (window.crypto && crypto.randomUUID) return crypto.randomUUID(); return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) { var r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16); }); }
  function initial(n) { n = (n || '').trim(); return n ? esc(n.charAt(0).toUpperCase()) : '؟'; }

  /* ---------- habits logic ---------- */
  function isDone(h, d) { var a = S.log[d]; return !!a && a.indexOf(h.id) >= 0; }
  function scheduled(h, d) { if (d < h.created) return false; if (h.freq.type === 'days') return h.freq.days.indexOf(wday(d)) >= 0; return h.freq.type === 'daily'; }
  function weekCount(h, d) { var ws = weekStart(d), n = 0; for (var i = 0; i < 7; i++) if (isDone(h, addDays(ws, i))) n++; return n; }
  function dueToday(h) {
    var d = today();
    if (h.freq.type === 'weekly') return weekCount(h, d) < h.freq.times || isDone(h, d);
    return scheduled(h, d);
  }
  function streak(h) {
    var d = today(), n = 0, g = 0;
    if (h.freq.type === 'weekly') {
      var ws = weekStart(d);
      if (weekCount(h, ws) >= h.freq.times) n++;
      ws = addDays(ws, -7);
      while (ws >= weekStart(h.created) && weekCount(h, ws) >= h.freq.times && g++ < 600) { n++; ws = addDays(ws, -7); }
      return { n: n, unit: 'w' };
    }
    if (!isDone(h, d)) d = addDays(d, -1);
    while (d >= h.created && g++ < 2000) { if (scheduled(h, d)) { if (isDone(h, d)) n++; else break; } d = addDays(d, -1); }
    return { n: n, unit: 'd' };
  }
  function rate(h) {
    var td = today(), from = addDays(td, -29); if (from < h.created) from = h.created;
    if (h.freq.type === 'weekly') {
      var ws = weekStart(from), cur = weekStart(td), need = 0, got = 0, g = 0;
      while (ws <= td && g++ < 10) { var c = Math.min(h.freq.times, weekCount(h, ws)); if (ws < cur || c >= h.freq.times) { need += h.freq.times; got += c; } ws = addDays(ws, 7); }
      return need ? Math.round(got / need * 100) : null;
    }
    var sch = 0, dn = 0;
    for (var d = from; d <= td; d = addDays(d, 1)) {
      if (!scheduled(h, d)) continue;
      if (d === td && !isDone(h, d)) continue;
      sch++; if (isDone(h, d)) dn++;
    }
    return sch ? Math.round(dn / sch * 100) : null;
  }
  function dayPct(d) {
    var sch = 0, dn = 0, wk = 0;
    S.habits.forEach(function (h) { if (scheduled(h, d)) { sch++; if (isDone(h, d)) dn++; } else if (h.freq.type === 'weekly' && isDone(h, d)) wk++; });
    if (!sch && !wk) return null;
    return Math.round((dn + wk) / (sch + wk) * 100);
  }
  function totalChecks() { var n = 0; for (var d in S.log) n += S.log[d].length; return n; }
  function bestStreak() { var b = 0; S.habits.forEach(function (h) { var s = streak(h); if (s.unit === 'd' && s.n > b) b = s.n; }); return b; }
  function freqLabel(h) {
    if (h.freq.type === 'daily') return t('f_daily');
    if (h.freq.type === 'weekly') return t('times_n', { n: h.freq.times });
    var w = L().wd; return h.freq.days.slice().sort().map(function (i) { return w[i]; }).join('، ');
  }

  /* ---------- projects logic ---------- */
  function proj(id) { return S.projects.filter(function (p) { return p.id === id; })[0]; }
  function groups(p) {
    var gs = p.members.map(function (m) { return { m: m, tasks: p.tasks.filter(function (x) { return x.who === m.id; }) }; });
    var un = p.tasks.filter(function (x) { return !x.who || !member(p, x.who); });
    if (un.length) gs.push({ m: null, tasks: un });
    gs.forEach(function (g) { g.done = g.tasks.filter(function (x) { return x.done; }).length; g.pct = g.tasks.length ? Math.round(g.done / g.tasks.length * 100) : 0; });
    return gs;
  }
  function pstats(p) {
    var total = p.tasks.length, done = p.tasks.filter(function (x) { return x.done; }).length;
    var gs = groups(p).filter(function (g) { return g.tasks.length; });
    var pct = gs.length ? Math.round(gs.reduce(function (a, g) { return a + g.done / g.tasks.length; }, 0) / gs.length * 100) : 0;
    return { total: total, done: done, pct: pct, complete: total > 0 && done === total, groups: gs.length };
  }
  function deadlineInfo(p) {
    if (pstats(p).complete) return { cls: 'accent', text: t('delivered'), st: 'done' };
    if (!p.deadline) return { cls: '', text: t('no_deadline'), st: 'active' };
    var n = diff(today(), p.deadline);
    if (n < 0) return { cls: 'danger', text: t('overdue', { n: -n }), st: 'late', n: n };
    if (n === 0) return { cls: 'danger', text: t('due_today'), st: 'soon', n: 0 };
    return { cls: n <= 7 ? 'danger' : n <= 21 ? 'warn' : 'info', text: t('days_left', { n: n }), st: n <= 7 ? 'soon' : 'active', n: n };
  }
  function me(p) { return p.members.filter(function (m) { return m.me; })[0]; }
  function member(p, id) { return p.members.filter(function (m) { return m.id === id; })[0]; }
  function msDone(p, ms) { var ts = p.tasks.filter(function (x) { return x.ms === ms.id; }); return ts.length > 0 && ts.every(function (x) { return x.done; }); }
  function msPct(p, ms) { var ts = p.tasks.filter(function (x) { return x.ms === ms.id; }); return ts.length ? Math.round(ts.filter(function (x) { return x.done; }).length / ts.length * 100) : 0; }
  function addEvent(p, ev) {
    ev.id = uid(); ev.at = new Date().toISOString(); ev.cheers = 0; ev.cheered = false; p.feed.unshift(ev); if (p.feed.length > 60) p.feed.length = 60;
    remote(function () { return sb.from('feed').insert({ id: ev.id, project_id: p.id, type: ev.type, actor: ev.who || null, x: ev.x || null, n: ev.n || null }); });
  }
  function isOwner(p) { return !CLOUD || p.owner === myId; }
  function canRemove(p, m) { return !m.me && (!CLOUD || p.owner === myId); }

  /* ---------- points & badges ---------- */
  function mineDone(x) { return x.done && (!CLOUD || x.doneBy === myId); }
  function allTasksDone() { var n = 0; S.projects.forEach(function (p) { n += p.tasks.filter(mineDone).length; }); return n; }
  function points() {
    var pts = totalChecks() * 10 + allTasksDone() * 20;
    S.projects.forEach(function (p) { p.milestones.forEach(function (m) { if (msDone(p, m)) pts += 50; }); if (pstats(p).complete) pts += 100; });
    return pts;
  }
  function levelOf(pts) { var l = 1; while (75 * (l + 1) * l <= pts) l++; return { l: l, from: 75 * l * (l - 1), to: 75 * (l + 1) * l }; }
  function perfectDay() {
    for (var d in S.log) { var sch = S.habits.filter(function (h) { return scheduled(h, d); }); if (sch.length >= 2 && sch.every(function (h) { return isDone(h, d); })) return true; }
    return false;
  }
  function badgeList() {
    var bs = bestStreak(), td = allTasksDone(), pts = points();
    var team = S.projects.some(function (p) { return p.members.length >= 2; });
    var pdone = S.projects.filter(function (p) { return pstats(p).complete; }).length;
    return [
      { id: 'first_habit', ic: 'circlecheck', cur: Math.min(1, S.habits.length), max: 1 },
      { id: 'first_check', ic: 'check', cur: Math.min(1, totalChecks()), max: 1 },
      { id: 'streak7', ic: 'flame', cur: Math.min(7, bs), max: 7 },
      { id: 'streak30', ic: 'cal', cur: Math.min(30, bs), max: 30 },
      { id: 'perfect', ic: 'star', cur: perfectDay() ? 1 : 0, max: 1 },
      { id: 'project', ic: 'folder', cur: Math.min(1, S.projects.length), max: 1 },
      { id: 'team', ic: 'users', cur: team ? 1 : 0, max: 1 },
      { id: 'tasks10', ic: 'target', cur: Math.min(10, td), max: 10 },
      { id: 'project_done', ic: 'trophy', cur: Math.min(1, pdone), max: 1 },
      { id: 'points1000', ic: 'bolt', cur: Math.min(1000, pts), max: 1000 }
    ].map(function (b) { b.on = b.cur >= b.max; b.name = t('b_' + b.id); b.desc = t('b_' + b.id + '_d'); return b; });
  }
  function unlockedIds() { return badgeList().filter(function (b) { return b.on; }).map(function (b) { return b.id; }); }
  if (!S.seenBadges.length) S.seenBadges = unlockedIds();

  function commit(fn) {
    fn();
    var now = unlockedIds();
    var fresh1 = now.filter(function (id) { return S.seenBadges.indexOf(id) < 0; });
    S.seenBadges = now;
    save();
    if (fresh1.length) toast(t('new_badge', { x: t('b_' + fresh1[0]) }), 'award');
    render();
  }

  /* ---------- theme ---------- */
  var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  function applyTheme() {
    var dark = S.user.mode === 'dark' || (S.user.mode === 'auto' && mq && mq.matches);
    var th = THEMES.filter(function (x) { return x.id === S.user.theme; })[0] || THEMES[0];
    var r = document.documentElement;
    r.setAttribute('data-mode', dark ? 'dark' : 'light');
    r.style.setProperty('--accent', dark ? th.dark : th.light);
    r.lang = S.user.lang; r.dir = S.user.lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t('appName');
    var m = document.querySelector('meta[name=theme-color]'); if (m) m.content = dark ? '#111614' : '#F4F3EE';
  }
  if (mq && mq.addEventListener) mq.addEventListener('change', function () { if (S.user.mode === 'auto') { applyTheme(); } });

  /* ---------- toast ---------- */
  var toastTimer;
  function toast(msg, ic) {
    var el = document.getElementById('toast');
    el.innerHTML = '<div class="toast" role="status">' + (ic ? '<span class="disc">' + icon(ic, 18, 2) + '</span>' : '') + esc(msg) + '</div>';
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { el.innerHTML = ''; }, 3200);
  }

  /* ---------- routing ---------- */
  function route() { var h = location.hash.replace(/^#\/?/, '').split('/'); return { name: h[0] || 'today', id: h[1] }; }
  window.addEventListener('hashchange', function () { render(); window.scrollTo(0, 0); });

  /* ---------- shell ---------- */
  function navItems() { return [['today', 'sun'], ['habits', 'chart'], ['projects', 'folder'], ['achievements', 'award'], ['settings', 'sliders']]; }
  function shell(content) {
    var r = route().name; if (r === 'project') r = 'projects';
    var pts = points(), lv = levelOf(pts);
    var nav = navItems().map(function (n) { return '<a href="#/' + n[0] + '" class="' + (r === n[0] ? 'on' : '') + '"' + (r === n[0] ? ' aria-current="page"' : '') + '>' + icon(n[1]) + '<span>' + t('nav_' + n[0]) + '</span></a>'; }).join('');
    var plist = S.projects.length ? S.projects.map(function (p) { return '<a href="#/project/' + p.id + '"><span class="dot" style="background:' + p.color + '"></span><span class="grow" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(p.name) + '</span></a>'; }).join('') : '<div class="muted xs">' + t('no_projects_side') + '</div>';
    return '<div class="app"><aside class="sidebar"><div class="brand"><span class="logo">' + icon('circlecheck', 22, 2) + '</span><b>' + t('appName') + '</b></div>' +
      '<nav class="nav" aria-label="' + t('appName') + '">' + nav + '</nav>' +
      '<div class="side-projects"><div class="side-label">' + t('my_projects') + '</div>' + plist + '</div>' +
      '<a href="#/achievements" class="usercard">' + avatar({ name: S.user.name || t('you'), avatar: profile.avatar }, 0) + '<span class="grow"><b style="display:block;font-size:14px">' + esc(S.user.name || t('you')) + '</b><span class="xs muted">' + t('level_n', { n: lv.l }) + ' · ' + t('points_n', { n: pts }) + '</span></span></a></aside>' +
      '<main class="main" id="main"><div class="container">' +
      '<div class="mobile-top"><div class="brand"><span class="logo" style="width:32px;height:32px;border-radius:10px">' + icon('circlecheck', 18, 2) + '</span><b>' + t('appName') + '</b></div><span class="chip accent">' + t('level_n', { n: lv.l }) + '</span></div>' +
      content + '</div></main>' +
      '<nav class="tabbar" aria-label="' + t('appName') + '">' + nav + '</nav></div>';
  }

  /* ---------- small components ---------- */
  function ring(pct, cls, label) {
    return '<div class="ring ' + (cls || '') + '" style="background:conic-gradient(var(--accent) ' + (pct * 3.6) + 'deg, var(--line) 0)"><div><b>' + pct + '%</b>' + (label ? '<span class="xs muted">' + label + '</span>' : '') + '</div></div>';
  }
  function emptyBox(ic, title, text, btn) { return '<div class="empty"><span class="ic">' + icon(ic, 28) + '</span><b>' + title + '</b><p>' + text + '</p>' + (btn || '') + '</div>'; }
  function stat(k, v, h, ic, cls) { return '<div class="stat ' + (cls || '') + '"><div class="k">' + (ic ? icon(ic, 16, 2) : '') + k + '</div><div class="v">' + v + '</div>' + (h ? '<div class="h">' + h + '</div>' : '') + '</div>'; }
  function checkBtn(on, act, id, label) { return '<button class="check ' + (on ? 'on' : '') + '" data-act="' + act + '" data-id="' + id + '" role="checkbox" aria-checked="' + on + '" aria-label="' + esc(label) + '"><span>' + (on ? icon('check', 15, 3) : '') + '</span></button>'; }
  function avatar(m, i, size) {
    var st = size ? 'width:' + size + 'px;height:' + size + 'px;' : '';
    if (m.avatar && /^https:\/\//.test(m.avatar)) return '<img class="avatar" alt="" title="' + esc(m.name) + '" src="' + esc(m.avatar) + '" style="' + st + 'object-fit:cover" referrerpolicy="no-referrer">';
    return '<span class="avatar" title="' + esc(m.name) + '" style="' + st + 'background:' + AV[(i || 0) % AV.length] + '">' + initial(m.name) + '</span>';
  }
  function memberIdx(p, id) { for (var i = 0; i < p.members.length; i++) if (p.members[i].id === id) return i; return 0; }
  function memberName(p, m) { return m.me ? t('you') : m.name; }
  function ownerChip(p, m) { return CLOUD && p.owner === m.id ? ' <span class="chip" style="padding:1px 8px">' + t('owner') + '</span>' : ''; }

  function weekBars() {
    var ws = weekStart(today()), td = today(), any = false, out = '', lab = '';
    for (var i = 0; i < 7; i++) {
      var d = addDays(ws, i), v = d <= td ? dayPct(d) : null, isT = d === td;
      if (v != null) any = true;
      out += '<div class="b">' + (v != null ? '<em>' + v + '%</em><i class="' + (isT ? 'hl' : '') + '" style="height:' + Math.max(4, v) + '%"></i>' : '<i class="empty-bar" style="height:' + (d > td ? 12 : 30) + '%"></i>') + '</div>';
      lab += '<span class="' + (isT ? 'hl' : '') + '">' + L().wd[wday(d)] + '</span>';
    }
    return '<div class="bars" role="img" aria-label="' + t('this_week') + '">' + out + '</div><div class="bar-labels">' + lab + '</div>' + (any ? '' : '<p class="small muted" style="margin:10px 0 0">' + t('chart_empty') + '</p>');
  }

  /* ---------- views ---------- */
  function viewToday() {
    var td = today(), due = S.habits.filter(dueToday), dn = due.filter(function (h) { return isDone(h, td); }).length;
    var pct = due.length ? Math.round(dn / due.length * 100) : 0, bs = bestStreak(), pts = points();
    var bl = badgeList(), unl = bl.filter(function (b) { return b.on; }).length;
    var isNew = !S.habits.length && !S.projects.length;
    var h = '<div class="page-head"><div><div class="sub">' + esc(longDate()) + (isNew ? ' · ' + t('first_day') : '') + '</div><h1>' + (S.user.name ? t('hello_name', { name: esc(S.user.name) }) : t('hello')) + '</h1></div>' +
      '<button class="btn" data-act="newHabit">' + icon('plus', 18, 2.2) + t('new_habit') + '</button></div>';

    // getting started
    var steps = [['ss_tour', true], ['ss_habit', S.habits.length > 0], ['ss_check', totalChecks() > 0], ['ss_project', S.projects.length > 0], ['ss_task', S.projects.some(function (p) { return p.tasks.length; })]];
    var sDone = steps.filter(function (s) { return s[1]; }).length;
    if (!S.hideStart && sDone < 5) {
      h += '<section class="card"><div class="card-head"><div><h2>' + t('start_steps') + '</h2><div class="small muted">' + t('start_steps_hint') + '</div></div><div class="row" style="min-width:180px"><div class="bar grow"><i style="width:' + sDone * 20 + '%"></i></div><b class="small">' + sDone + '/5</b><button class="icon-btn" data-act="hideStart" aria-label="' + t('hide') + '">' + icon('x', 18) + '</button></div></div>' +
        '<div class="row wrap" style="gap:8px">' + steps.map(function (s) { return '<span class="chip ' + (s[1] ? 'accent' : '') + '" style="padding:8px 12px;font-size:13px">' + (s[1] ? icon('check', 14, 3) : '<span style="width:14px;height:14px;border-radius:50%;border:2px solid var(--muted);display:inline-block"></span>') + t(s[0]) + '</span>'; }).join('') + '</div></section>';
    }

    h += '<section class="stats">' +
      '<div class="stat"><div class="row">' + ring(pct, 'sm') + '<div><div class="k">' + t('today_done') + '</div><div class="v" style="font-size:22px">' + dn + ' <small>' + t('of_n', { n: due.length }) + '</small></div></div></div></div>' +
      stat(t('best_streak'), bs + ' <small>' + t('days_unit') + '</small>', bs ? '' : t('streak_hint'), 'flame') +
      stat(t('points'), pts, t('points_hint'), 'bolt') +
      stat(t('badges'), unl + ' <small>/ ' + bl.length + '</small>', unl ? '' : t('badges_hint_none'), 'award') + '</section>';

    // habits list
    var hl;
    if (!S.habits.length) hl = emptyBox('plus', t('empty_habits_title'), t('empty_habits_text'), '<button class="btn" data-act="newHabit">' + t('add_first_habit') + '</button>');
    else if (!due.length) hl = '<p class="muted">' + t('no_due_today') + '</p>';
    else hl = '<div class="list">' + due.map(function (x) {
      var d = isDone(x, td), s = streak(x), p = x.project && proj(x.project);
      return '<div class="check-row ' + (d ? 'done' : '') + '">' + checkBtn(d, 'toggleHabit', x.id, x.name) +
        '<div class="grow"><div class="title">' + esc(x.name) + '</div><div class="meta">' + freqLabel(x) + (x.freq.type === 'weekly' ? ' · ' + weekCount(x, td) + '/' + x.freq.times : '') + '</div></div>' +
        (p ? '<span class="chip accent">' + esc(p.name) + '</span>' : '') +
        (s.n ? '<span class="chip warn">' + icon('flame', 13, 2) + s.n + '</span>' : '') + '</div>';
    }).join('') + '</div>';

    // tasks
    var tasks = [];
    S.projects.forEach(function (p) { var m = me(p); p.tasks.forEach(function (x) { if (!x.done && (!x.who || (m && x.who === m.id))) tasks.push({ p: p, x: x }); }); });
    tasks.sort(function (a, b) { return (a.x.due || '9999') < (b.x.due || '9999') ? -1 : 1; });
    var tl = tasks.length ? '<div class="list">' + tasks.slice(0, 6).map(function (o) { return taskRow(o.p, o.x, true); }).join('') + '</div>' : '<p class="muted small" style="margin:0">' + t('no_tasks') + '</p>';

    // deadlines
    var dl = S.projects.filter(function (p) { return p.deadline && !pstats(p).complete; }).sort(function (a, b) { return a.deadline < b.deadline ? -1 : 1; }).slice(0, 4);
    var dlh = dl.length ? '<div class="list">' + dl.map(function (p) {
      var di = deadlineInfo(p), st = pstats(p);
      return '<a href="#/project/' + p.id + '" class="check-row" style="color:var(--text)"><div style="width:50px;text-align:center;flex:none"><b style="font-size:19px;display:block;line-height:1.1">' + fmt(p.deadline, { day: 'numeric' }) + '</b><span class="xs muted">' + fmt(p.deadline, { month: 'short' }) + '</span></div>' +
        '<div class="grow"><div class="title">' + esc(p.name) + '</div><div class="row" style="margin-top:6px"><div class="bar grow"><i style="width:' + st.pct + '%;background:' + p.color + '"></i></div><span class="xs muted">' + st.pct + '%</span></div></div><span class="chip ' + di.cls + '">' + di.text + '</span></a>';
    }).join('') + '</div>' : '<p class="muted small" style="margin:0">' + t('no_deadlines') + '</p>';

    h += '<div class="cols"><section class="card"><div class="card-head"><h2>' + t('today_habits') + '</h2>' + (S.habits.length ? '<a href="#/habits" class="small">' + t('see_all') + '</a>' : '') + '</div>' + hl + '</section>' +
      '<div class="stack wide"><section class="card"><div class="card-head"><h2>' + t('this_week') + '</h2><span class="small muted">' + t('week_hint') + '</span></div>' + weekBars() + '</section>' +
      (S.projects.length ? '<section class="card"><div class="card-head"><h2>' + t('deadlines') + '</h2></div>' + dlh + '</section><section class="card"><div class="card-head"><h2>' + t('my_tasks') + '</h2><a href="#/projects" class="small">' + t('see_all') + '</a></div>' + tl + '</section>'
        : '<section class="card"><div class="card-head"><h2>' + t('nav_projects') + '</h2></div>' + emptyBox('users', t('empty_projects_title'), t('empty_projects_text'), '<button class="btn" data-act="newProject">' + t('new_project') + '</button>') + '</section>') +
      '</div></div>';
    return h;
  }

  function viewHabits() {
    var td = today();
    var h = '<div class="page-head"><div><h1>' + t('habits_title') + '</h1><div class="sub">' + (S.habits.length ? t('active_habits', { n: S.habits.length }) + ' · ' : '') + t('habits_sub') + '</div></div><button class="btn" data-act="newHabit">' + icon('plus', 18, 2.2) + t('new_habit') + '</button></div>';
    if (!S.habits.length) return h + '<section class="card">' + emptyBox('plus', t('empty_habits_title'), t('empty_habits_text'), '<button class="btn" data-act="newHabit">' + t('add_first_habit') + '</button>') + '</section>';

    var rates = S.habits.map(function (x) { return { h: x, r: rate(x) }; }).filter(function (o) { return o.r != null; });
    var avg = rates.length ? Math.round(rates.reduce(function (a, o) { return a + o.r; }, 0) / rates.length) : null;
    var sorted = rates.slice().sort(function (a, b) { return b.r - a.r; });
    var strong = sorted[0], weak = sorted.length > 1 ? sorted[sorted.length - 1] : null;
    var dayTot = [0, 0, 0, 0, 0, 0, 0], dayCnt = [0, 0, 0, 0, 0, 0, 0];
    for (var i = 0; i < 56; i++) { var dd = addDays(td, -i), v = dayPct(dd); if (v != null) { dayTot[wday(dd)] += v; dayCnt[wday(dd)]++; } }
    var bestD = -1, bestV = -1; for (i = 0; i < 7; i++) if (dayCnt[i] && dayTot[i] / dayCnt[i] > bestV) { bestV = dayTot[i] / dayCnt[i]; bestD = i; }
    h += '<section class="stats">' + stat(t('rate'), avg != null ? avg + '%' : t('no_data'), t('last_30'), 'target') +
      stat(t('best_day'), bestD >= 0 ? L().wd_full[bestD] : t('no_data'), bestD >= 0 ? Math.round(bestV) + '%' : '', 'cal') +
      stat(t('strongest'), strong ? esc(strong.h.name) : t('no_data'), strong ? strong.r + '%' : '', 'star') +
      (weak && weak.r < 60 ? stat(t('needs_attention'), esc(weak.h.name), weak.r + '%', 'clock', 'warn') : stat(t('best_streak'), bestStreak() + ' <small>' + t('days_unit') + '</small>', '', 'flame')) + '</section>';

    // trend
    var n = ui.range === 'week' ? 7 : ui.range === 'year' ? 52 : 30, bars = '', labs = '';
    if (ui.range === 'year') {
      var ws = weekStart(td);
      for (i = 51; i >= 0; i--) {
        var w0 = addDays(ws, -7 * i), tot = 0, c = 0;
        for (var j = 0; j < 7; j++) { var dj = addDays(w0, j); if (dj > td) break; var vj = dayPct(dj); if (vj != null) { tot += vj; c++; } }
        var vv = c ? Math.round(tot / c) : null;
        bars += '<div class="b" title="' + fmt(w0) + (vv != null ? ': ' + vv + '%' : '') + '"><i class="' + (i === 0 ? 'hl' : '') + '" style="height:' + (vv != null ? Math.max(3, vv) : 0) + '%"></i></div>';
      }
      labs = '<span>' + fmt(addDays(ws, -7 * 51), { month: 'short' }) + '</span><span style="text-align:end">' + fmt(td, { month: 'short' }) + '</span>';
    } else {
      for (i = n - 1; i >= 0; i--) {
        var d2 = addDays(td, -i), v2 = dayPct(d2);
        bars += '<div class="b" title="' + fmt(d2) + (v2 != null ? ': ' + v2 + '%' : '') + '">' + (n === 7 && v2 != null ? '<em>' + v2 + '%</em>' : '') + '<i class="' + (i === 0 ? 'hl' : '') + '" style="height:' + (v2 != null ? Math.max(3, v2) : 0) + '%"></i></div>';
      }
      if (n === 7) { labs = ''; for (i = 6; i >= 0; i--) labs += '<span class="' + (i === 0 ? 'hl' : '') + '">' + L().wd[wday(addDays(td, -i))] + '</span>'; }
      else labs = '<span style="text-align:start">' + fmt(addDays(td, -29)) + '</span><span style="text-align:end">' + fmt(td) + '</span>';
    }
    var seg = ['week', 'month', 'year'].map(function (r) { return '<button data-act="range" data-v="' + r + '" class="' + (ui.range === r ? 'on' : '') + '" aria-pressed="' + (ui.range === r) + '">' + t('range_' + r) + '</button>'; }).join('');
    h += '<section class="card"><div class="card-head"><h2>' + t('trend') + '</h2><div class="seg">' + seg + '</div></div><div class="bars ' + (n > 7 ? 'thin' : '') + '" role="img" aria-label="' + t('trend') + '">' + bars + '</div><div class="bar-labels ' + (n > 7 ? 'between' : '') + '" style="' + (n > 7 ? 'display:flex;justify-content:space-between' : '') + '">' + labs + '</div></section>';

    // heatmap
    var maxH = Math.max(1, S.habits.length), start = weekStart(addDays(td, -364)), cells = '';
    for (var d3 = start; d3 <= addDays(weekStart(td), 6); d3 = addDays(d3, 1)) {
      if (d3 > td) { cells += '<i class="x"></i>'; continue; }
      var cnt = (S.log[d3] || []).length, r = cnt / maxH, lv = cnt === 0 ? 0 : r <= .25 ? 1 : r <= .5 ? 2 : r <= .75 ? 3 : 4;
      cells += '<i class="' + (lv ? 'l' + lv : '') + '" title="' + fmt(d3) + ': ' + cnt + '"></i>';
    }
    h += '<section class="card"><div class="card-head"><h2>' + t('heatmap') + '</h2><div class="legend">' + t('less') + '<i style="background:var(--line)"></i><i class="l1"></i><i class="l2"></i><i class="l3"></i><i class="l4"></i>' + t('more') + '</div></div><div class="heat-wrap"><div class="heat" role="img" aria-label="' + t('heatmap') + '">' + cells + '</div></div></section>';

    // table
    var rows = S.habits.map(function (x) {
      var s = streak(x), r2 = rate(x), d7 = '';
      for (var k = 6; k >= 0; k--) { var dk = addDays(td, -k); var sc = x.freq.type === 'weekly' ? dk >= x.created : scheduled(x, dk); d7 += '<i class="' + (isDone(x, dk) ? 'on' : sc ? '' : 'off') + '" title="' + fmt(dk) + '"></i>'; }
      var p = x.project && proj(x.project);
      return '<div class="hrow"><div class="grow"><b>' + esc(x.name) + '</b><div class="xs muted">' + freqLabel(x) + (p ? ' · ' + esc(p.name) : '') + '</div></div>' +
        '<div class="days7 c-days" aria-label="' + t('last7') + '">' + d7 + '</div>' +
        '<div class="c-streak"><span class="chip warn">' + icon('flame', 13, 2) + s.n + ' ' + (s.unit === 'w' ? t('week_unit') : t('days_unit')) + '</span></div>' +
        '<div class="row c-rate"><div class="bar grow"><i style="width:' + (r2 || 0) + '%' + (r2 != null && r2 < 50 ? ';background:var(--warn)' : '') + '"></i></div><b class="small" style="width:40px">' + (r2 != null ? r2 + '%' : '—') + '</b></div>' +
        '<div class="row" style="gap:0"><button class="icon-btn" data-act="editHabit" data-id="' + x.id + '" aria-label="' + t('edit') + '">' + icon('edit', 18) + '</button><button class="icon-btn" data-act="delHabit" data-id="' + x.id + '" aria-label="' + t('delete') + '">' + icon('trash', 18) + '</button></div></div>';
    }).join('');
    h += '<section class="card"><div class="card-head"><h2>' + t('your_habits') + '</h2></div><div class="htable"><div class="hrow head"><span>' + t('habit_name') + '</span><span>' + t('last7') + '</span><span>' + t('streak') + '</span><span>' + t('commitment') + '</span><span></span></div>' + rows + '</div></section>';
    return h;
  }

  function projectCard(p) {
    var st = pstats(p), di = deadlineInfo(p);
    var badge = di.st === 'done' ? '<span class="chip accent">' + t('st_done') + '</span>' : di.st === 'late' ? '<span class="chip danger">' + t('st_late') + '</span>' : di.st === 'soon' ? '<span class="chip warn">' + t('st_soon') + '</span>' : '<span class="chip info">' + t('st_active') + '</span>';
    var last = p.feed[0];
    return '<a href="#/project/' + p.id + '" class="card pcard"><div class="row"><span class="picon" style="background:' + p.color + '">' + icon('folder', 18, 2) + '</span><div class="grow"><b style="font-size:16px;display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(p.name) + '</b><div class="xs muted" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(p.desc || '') + '</div></div>' + badge + '</div>' +
      '<div><div class="row between small" style="margin-bottom:6px"><span class="muted">' + t('tasks_n', { done: st.done, total: st.total }) + '</span><b>' + st.pct + '%</b></div><div class="bar" style="height:10px"><i style="width:' + st.pct + '%;background:' + p.color + '"></i></div></div>' +
      (last ? '<div class="row small" style="background:var(--surface2);border-radius:10px;padding:8px 10px;color:var(--muted)">' + icon('award', 15, 2) + '<span class="grow" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + eventText(p, last) + '</span></div>' : '') +
      '<div class="row between"><div class="avatars">' + p.members.slice(0, 5).map(function (m, i) { return avatar(m, i); }).join('') + '</div><span class="chip ' + di.cls + '">' + icon('cal', 13, 2) + di.text + '</span></div></a>';
  }

  function viewProjects() {
    var h = '<div class="page-head"><div><h1>' + t('projects_title') + '</h1><div class="sub">' + t('projects_sub') + '</div></div><button class="btn" data-act="newProject">' + icon('plus', 18, 2.2) + t('new_project') + '</button></div>';
    if (!S.projects.length) return h + '<section class="card">' + emptyBox('users', t('empty_projects_title'), t('empty_projects_text'), '<button class="btn" data-act="newProject">' + t('new_project') + '</button>') + '</section>';
    var f = ui.pfilter, cnt = { all: S.projects.length, active: 0, done: 0 };
    S.projects.forEach(function (p) { if (pstats(p).complete) cnt.done++; else cnt.active++; });
    var list = S.projects.filter(function (p) { var c = pstats(p).complete; return f === 'all' || (f === 'done' ? c : !c); });
    list.sort(function (a, b) { return (a.deadline || '9999') < (b.deadline || '9999') ? -1 : 1; });
    h += '<div class="seg" role="group">' + ['all', 'active', 'done'].map(function (k) { return '<button data-act="pfilter" data-v="' + k + '" class="' + (f === k ? 'on' : '') + '" aria-pressed="' + (f === k) + '">' + t('f_' + k) + ' (' + cnt[k] + ')</button>'; }).join('') + '</div>';
    h += '<div class="pgrid">' + list.map(projectCard).join('') + '</div>';
    return h;
  }

  function eventText(p, e) {
    var who = e.who ? member(p, e.who) : null, wn = who ? esc(memberName(p, who)) : '';
    var map = { created: t('ev_created'), member: t('ev_member'), task: t('ev_task', { x: esc(e.x) }), milestone: t('ev_milestone', { x: esc(e.x) }), project: t('ev_project'), habit: t('ev_habit', { n: e.n, x: esc(e.x) }) };
    return (wn ? '<b>' + wn + '</b> ' : '') + (map[e.type] || '');
  }

  function taskRow(p, x, showProject, inCard) {
    var who = x.who ? member(p, x.who) : null, ms = x.ms ? p.milestones.filter(function (m) { return m.id === x.ms; })[0] : null;
    var dueChip = '';
    if (x.due && !x.done) { var n = diff(today(), x.due); dueChip = '<span class="chip ' + (n < 0 ? 'danger' : n <= 1 ? 'warn' : '') + '">' + fmt(x.due, { day: 'numeric', month: 'short' }) + '</span>'; }
    return '<div class="check-row ' + (x.done ? 'done' : '') + '">' + checkBtn(x.done, 'toggleTask', p.id + ':' + x.id, x.title) +
      '<div class="grow"><div class="title">' + esc(x.title) + '</div><div class="meta">' + (showProject ? '<span class="dot" style="display:inline-block;background:' + p.color + ';margin-inline-end:5px"></span>' + esc(p.name) : '') + (ms ? (showProject ? ' · ' : '') + esc(ms.name) : '') + '</div></div>' +
      dueChip + (who && !inCard ? avatar(who, memberIdx(p, who.id)) : '') +
      (showProject ? '' : '<button class="icon-btn" data-act="editTask" data-id="' + p.id + ':' + x.id + '" aria-label="' + t('edit') + '">' + icon('edit', 17) + '</button>') + '</div>';
  }

  function viewProject(id) {
    var p = proj(id);
    if (!p) { location.hash = '#/projects'; return ''; }
    var st = pstats(p), di = deadlineInfo(p);
    var h = '<div><a href="#/projects" class="small row" style="gap:4px;display:inline-flex">' + '<span style="display:inline-flex;transform:scaleX(' + (S.user.lang === 'ar' ? -1 : 1) + ')">' + icon('back', 16, 2) + '</span>' + t('all_projects') + '</a></div>' +
      '<div class="page-head"><div class="row" style="gap:14px;min-width:0"><span class="picon" style="background:' + p.color + ';width:50px;height:50px;border-radius:14px">' + icon('folder', 24, 2) + '</span><div style="min-width:0"><h1 style="overflow-wrap:anywhere">' + esc(p.name) + '</h1><div class="sub">' + esc(p.desc || '') + (p.desc ? ' · ' : '') + t('members_count', { n: p.members.length }) + (p.deadline ? ' · ' + t('deadline') + ' ' + fmt(p.deadline) : '') + '</div></div></div>' +
      '<div class="row wrap"><div class="avatars">' + p.members.slice(0, 6).map(function (m, i) { return avatar(m, i); }).join('') + '</div>' +
      '<button class="btn ghost sm" data-act="addMember" data-id="' + p.id + '">' + icon('users', 16, 2) + (CLOUD ? t('invite') : t('add_member')) + '</button>' +
      '<button class="btn sm" data-act="newTask" data-id="' + p.id + '">' + icon('plus', 16, 2.2) + t('new_task') + '</button>' +
      '<button class="icon-btn" data-act="editProject" data-id="' + p.id + '" aria-label="' + t('edit_project') + '">' + icon('edit', 18) + '</button></div></div>';

    // overview
    var timeP = null;
    if (p.deadline) { var span = Math.max(1, diff(p.created, p.deadline)); timeP = Math.max(0, Math.min(100, Math.round(diff(p.created, today()) / span * 100))); }
    var verdict = st.complete ? t('st_done') : timeP == null ? '' : st.pct >= timeP + 5 ? t('ahead') : st.pct + 10 < timeP ? t('behind') : t('on_track');
    h += '<section class="stats" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr))">' +
      '<div class="stat" style="grid-column:span 2;display:flex;align-items:center;gap:18px;min-width:0">' + ring(st.pct, '', t('complete')) + '<div class="grow"><b style="font-size:16px">' + (verdict || t('progress')) + '</b><div class="small muted" style="margin-top:4px">' + (timeP != null ? t('track_text', { p: st.pct, t: timeP }) : t('no_deadline_text')) + '</div>' + (st.groups > 1 ? '<div class="xs muted" style="margin-top:4px">' + t('avg_hint', { n: st.groups }) + '</div>' : '') + '</div></div>' +
      (p.deadline ? '<div class="stat ' + (di.cls === 'danger' || di.cls === 'warn' ? 'warn' : '') + '"><div class="k">' + icon('cal', 16, 2) + t('deadline') + ': ' + fmt(p.deadline) + '</div><div class="v" style="font-size:22px">' + di.text + '</div>' + (timeP != null && !st.complete ? '<div class="bar" style="margin-top:8px;height:6px"><i style="width:' + timeP + '%;background:var(--warn)"></i></div><div class="h">' + t('time_passed', { n: timeP }) + '</div>' : '') + '</div>'
        : '<div class="stat"><div class="k">' + icon('cal', 16, 2) + t('deadline') + '</div><div class="v" style="font-size:18px">' + t('no_deadline') + '</div><button class="btn ghost sm" style="margin-top:8px" data-act="editProject" data-id="' + p.id + '">' + t('edit') + '</button></div>') +
      stat(t('tasks'), st.done + ' <small>' + t('of_n', { n: st.total }) + '</small>', '', 'target') + '</section>';

    // milestones
    var msh = p.milestones.length ? '<div class="milestones">' + p.milestones.map(function (m, i) {
      var pc = msPct(p, m), dn = msDone(p, m);
      return '<div class="ms"><div class="bar" style="height:6px"><i style="width:' + pc + '%;' + (dn ? '' : 'background:var(--warn)') + '"></i></div><div class="row" style="gap:8px"><span class="chip ' + (dn ? 'accent' : pc ? 'warn' : '') + '" style="padding:2px 8px">' + (dn ? icon('check', 12, 3) : i + 1) + '</span><b class="grow small">' + esc(m.name) + '</b><button class="icon-btn" style="width:36px;height:36px" data-act="delMs" data-id="' + p.id + ':' + m.id + '" aria-label="' + t('delete') + '">' + icon('x', 15) + '</button></div><div class="xs muted">' + (m.due ? fmt(m.due) + ' · ' : '') + pc + '%</div></div>';
    }).join('') + '</div>' : '<p class="small muted" style="margin:0">' + t('no_milestones') + '</p>';
    h += '<section class="card"><div class="card-head"><h2>' + t('milestones') + '</h2><button class="btn ghost sm" data-act="newMs" data-id="' + p.id + '">' + icon('plus', 15, 2.2) + t('new_milestone') + '</button></div>' + msh + '</section>';

    // member cards: each member has their own tasks and progress bar
    var gs = groups(p);
    var cards = gs.map(function (g) {
      var m = g.m, open = g.tasks.filter(function (x) { return !x.done; }).sort(function (a, b) { return (a.due || '9999') < (b.due || '9999') ? -1 : 1; }), closed = g.tasks.filter(function (x) { return x.done; });
      var key = p.id + ':' + (m ? m.id : '_');
      var head = '<div class="row">' + (m ? avatar(m, memberIdx(p, m.id), 40) : '<span class="avatar" style="width:40px;height:40px;background:var(--line);color:var(--muted)">' + icon('target', 18) + '</span>') +
        '<div class="grow"><b>' + (m ? esc(memberName(p, m)) + ownerChip(p, m) : t('unassigned')) + '</b><div class="xs muted">' + t('tasks_n', { done: g.done, total: g.tasks.length }) + '</div></div>' +
        '<b style="font-size:20px">' + g.pct + '%</b>' + (m && canRemove(p, m) ? '<button class="icon-btn" data-act="delMember" data-id="' + p.id + ':' + m.id + '" aria-label="' + t('remove_member') + ' ' + esc(m.name) + '">' + icon('x', 16) + '</button>' : '') + '</div>';
      var bar = '<div class="bar" style="height:12px" role="progressbar" aria-valuenow="' + g.pct + '" aria-valuemin="0" aria-valuemax="100" aria-label="' + t('progress') + '"><i style="width:' + g.pct + '%;' + (g.pct === 100 ? '' : 'background:' + p.color) + '"></i></div>';
      var list = g.tasks.length ? '<div class="list">' + open.map(function (x) { return taskRow(p, x, false, true); }).join('') +
        (closed.length ? (ui.showDone[key] ? closed.map(function (x) { return taskRow(p, x, false, true); }).join('') : '') + '<button class="btn ghost sm" style="align-self:flex-start" data-act="showDone" data-id="' + key + '">' + t('show_done', { n: closed.length }) + '</button>' : '') + '</div>'
        : '<p class="small muted" style="margin:0">' + t('member_no_tasks') + '</p>';
      return '<section class="card mcard">' + head + bar + list + '<button class="btn ghost sm" style="align-self:flex-start" data-act="newTask" data-id="' + p.id + '" data-who="' + (m ? m.id : '') + '">' + icon('plus', 15, 2.2) + t('new_task') + '</button></section>';
    }).join('');
    h += '<div class="card-head" style="margin:6px 0 -8px"><h2 style="font-size:19px">' + t('member_cards') + '</h2><button class="btn ghost sm" data-act="addMember" data-id="' + p.id + '">' + icon('users', 15, 2) + (CLOUD ? t('invite') : t('add_member')) + '</button></div>';
    h += '<div class="mgrid">' + cards + '</div>';

    // team notes
    var notes = (p.notes || []).map(function (n) {
      var who = member(p, n.who) || { name: '?', id: n.who };
      var mine = CLOUD ? n.who === myId : true;
      return '<article class="post">' + avatar(who, memberIdx(p, who.id)) + '<div class="grow"><div class="row between"><b class="small">' + esc(memberName(p, who)) + '</b><span class="xs muted">' + ago(n.at) + '</span></div><div class="small" style="white-space:pre-wrap;overflow-wrap:anywhere;margin-top:2px">' + esc(n.body) + '</div></div>' +
        (mine ? '<button class="icon-btn" style="width:36px;height:36px" data-act="delNote" data-id="' + p.id + ':' + n.id + '" aria-label="' + t('delete') + '">' + icon('trash', 15) + '</button>' : '') + '</article>';
    }).join('');
    var noteBox = '<form data-form="note" data-id="' + p.id + '" style="display:flex;flex-direction:column;gap:8px;margin-bottom:12px"><label class="sr" for="note-' + p.id + '">' + t('note_ph') + '</label><textarea id="note-' + p.id + '" class="input" name="body" maxlength="1000" required data-keep placeholder="' + t('note_ph') + '"></textarea><div class="row" style="justify-content:flex-end"><button class="btn sm" type="submit">' + t('post_note') + '</button></div></form>';

    var wall = p.feed.length ? '<div class="feed">' + p.feed.slice(0, 12).map(function (e) {
      var big = e.type === 'milestone' || e.type === 'project', who = e.who ? member(p, e.who) : null;
      return '<article class="post ' + (big ? 'big' : '') + '">' + (who ? avatar(who, memberIdx(p, who.id)) : '<span class="avatar" style="background:var(--warn);color:#fff">' + icon(big ? 'trophy' : 'award', 16, 2) + '</span>') +
        '<div class="grow"><div class="small ptext">' + eventText(p, e) + '</div>' + (big ? '<span class="chip warn" style="margin-top:6px">' + icon('award', 13, 2) + t(e.type === 'project' ? 'big_project' : 'big_milestone') + '</span>' : '') +
        '<div class="row" style="margin-top:6px"><button class="btn ' + (e.cheered ? '' : 'ghost') + ' sm" data-act="cheer" data-id="' + p.id + ':' + e.id + '" aria-pressed="' + !!e.cheered + '">' + icon('thumb', 15, 2) + t('cheer') + (e.cheers + (e.cheered ? 1 : 0) ? ' ' + (e.cheers + (e.cheered ? 1 : 0)) : '') + '</button><span class="xs muted">' + ago(e.at) + '</span></div></div></article>';
    }).join('') + '</div>' : '<p class="small muted" style="margin:0">' + t('wall_empty') + '</p>';
    h += '<div class="cols"><section class="card"><div class="card-head"><h2>' + t('notes') + '</h2><span class="small muted">' + t('notes_hint') + '</span></div>' + noteBox + '<div class="feed">' + (notes || '<p class="small muted" style="margin:0">' + t('notes_empty') + '</p>') + '</div></section>' +
      '<section class="card"><div class="card-head"><h2>' + t('wall') + '</h2></div>' + wall + '</section></div>';

    // tasks completed per week
    var ws = weekStart(today()), wb = '', wl = '', mx = 1, vals = [];
    for (var i = 7; i >= 0; i--) { var w0 = addDays(ws, -7 * i), w1 = addDays(w0, 7); var n = p.tasks.filter(function (x) { return x.done && x.doneAt && x.doneAt >= w0 && x.doneAt < w1; }).length; vals.push({ n: n, w: w0 }); if (n > mx) mx = n; }
    vals.forEach(function (v, k) { wb += '<div class="b"><em>' + (v.n || '') + '</em><i class="' + (k === 7 ? 'hl' : '') + '" style="height:' + (v.n ? Math.max(4, v.n / mx * 100) : 2) + '%"></i></div>'; wl += '<span class="' + (k === 7 ? 'hl' : '') + '">' + fmt(v.w, { day: 'numeric', month: 'numeric' }) + '</span>'; });
    h += '<section class="card"><div class="card-head"><h2>' + t('weekly_done') + '</h2><span class="small muted">' + t('last8w') + '</span></div><div class="bars" role="img" aria-label="' + t('weekly_done') + '">' + wb + '</div><div class="bar-labels">' + wl + '</div></section>';
    return h;
  }

  function weeklyPoints() {
    var ws = weekStart(today()), out = [];
    for (var i = 7; i >= 0; i--) {
      var w0 = addDays(ws, -7 * i), w1 = addDays(w0, 7), pts = 0;
      for (var d in S.log) if (d >= w0 && d < w1) pts += S.log[d].length * 10;
      S.projects.forEach(function (p) { p.tasks.forEach(function (x) { if (mineDone(x) && x.doneAt && x.doneAt >= w0 && x.doneAt < w1) pts += 20; }); });
      out.push({ w: w0, v: pts });
    }
    return out;
  }

  function viewAchievements() {
    var pts = points(), lv = levelOf(pts), bl = badgeList(), unl = bl.filter(function (b) { return b.on; }).length;
    var span = lv.to - lv.from, prog = Math.round((pts - lv.from) / span * 100);
    var h = '<div class="page-head"><div><h1>' + t('ach_title') + '</h1><div class="sub">' + t('ach_sub') + '</div></div></div>';
    var wp = weeklyPoints(), mx = Math.max(1, Math.max.apply(null, wp.map(function (x) { return x.v; }))), bars = '', labs = '';
    wp.forEach(function (x, k) { bars += '<div class="b"><em>' + (x.v || '') + '</em><i class="' + (k === 7 ? 'hl' : '') + '" style="height:' + (x.v ? Math.max(4, x.v / mx * 100) : 2) + '%"></i></div>'; labs += '<span class="' + (k === 7 ? 'hl' : '') + '">' + fmt(x.w, { day: 'numeric', month: 'numeric' }) + '</span>'; });
    h += '<div class="cols"><section class="card level-card" style="display:flex;flex-direction:column;gap:14px"><div class="row" style="gap:14px"><div class="level-disc"><span class="xs">' + t('level') + '</span><b style="font-size:26px;line-height:1">' + lv.l + '</b></div><div><b style="font-size:19px">' + t('points_n', { n: pts }) + '</b><div class="small" style="opacity:.9">' + t('to_next', { n: lv.to - pts, l: lv.l + 1 }) + '</div></div></div><div class="bar" style="height:12px"><i style="width:' + prog + '%"></i></div>' +
      '<div class="row wrap" style="gap:24px"><div><b style="font-size:22px">' + unl + '</b><div class="small" style="opacity:.9">' + t('unlocked_n') + '</div></div><div><b style="font-size:22px">' + bestStreak() + '</b><div class="small" style="opacity:.9">' + t('best_streak') + '</div></div><div><b style="font-size:22px">' + allTasksDone() + '</b><div class="small" style="opacity:.9">' + t('tasks') + '</div></div></div></section>' +
      '<section class="card wide"><div class="card-head"><h2>' + t('weekly_points') + '</h2><span class="small muted">' + t('last8w') + '</span></div><div class="bars" role="img" aria-label="' + t('weekly_points') + '">' + bars + '</div><div class="bar-labels">' + labs + '</div></section></div>';
    var f = ui.bfilter, shown = bl.filter(function (b) { return f === 'all' || (f === 'on' ? b.on : !b.on); });
    h += '<section class="card"><div class="card-head"><h2>' + t('badges') + '</h2><div class="seg">' + [['all', 'f_all'], ['on', 'f_unlocked'], ['off', 'f_progress']].map(function (o) { return '<button data-act="bfilter" data-v="' + o[0] + '" class="' + (f === o[0] ? 'on' : '') + '" aria-pressed="' + (f === o[0]) + '">' + t(o[1]) + '</button>'; }).join('') + '</div></div>' +
      '<div class="bgrid">' + shown.map(function (b) {
        return '<div class="badge ' + (b.on ? 'on' : 'off') + '"><span class="disc">' + icon(b.ic, 28) + '</span><b>' + b.name + '</b><span class="xs muted" style="min-height:34px">' + b.desc + '</span>' +
          (b.on ? '<span class="chip accent">' + icon('check', 12, 3) + t('unlocked') + '</span>' : '<div style="width:100%"><div class="bar" style="height:6px"><i style="width:' + Math.round(b.cur / b.max * 100) + '%;background:var(--warn)"></i></div><span class="xs muted">' + b.cur + ' / ' + b.max + '</span></div>') + '</div>';
      }).join('') + '</div></section>';
    return h;
  }

  function seg(name, opts, cur) { return '<div class="seg" role="radiogroup">' + opts.map(function (o) { return '<button role="radio" aria-checked="' + (cur === o[0]) + '" class="' + (cur === o[0] ? 'on' : '') + '" data-act="set" data-k="' + name + '" data-v="' + o[0] + '">' + o[1] + '</button>'; }).join('') + '</div>'; }
  function viewSettings() {
    var u = S.user;
    var h = '<div class="page-head"><div><h1>' + t('settings_title') + '</h1><div class="sub">' + t('settings_sub') + '</div></div></div>';
    if (CLOUD) h += '<section class="card row wrap" style="gap:14px">' + avatar({ name: S.user.name || profile.name, avatar: profile.avatar }, 0, 52) + '<div class="grow"><b style="font-size:16px">' + esc(profile.name || S.user.name) + '</b><div class="small muted">' + t('signed_in_discord') + '</div></div><button class="btn ghost" data-act="signOut">' + t('sign_out') + '</button></section>';
    h += '<div class="cols"><div class="stack"><section class="card"><div class="card-head"><h2>' + t('profile') + '</h2></div><form class="row" data-form="name" style="align-items:flex-end"><div class="field grow"><label for="set-name">' + t('your_name') + '</label><input id="set-name" class="input" name="name" maxlength="40" value="' + esc(u.name) + '" placeholder="' + t('ob_name_ph') + '"></div><button class="btn" type="submit">' + t('save') + '</button></form></section>' +
      '<section class="card"><div class="card-head"><h2>' + t('language') + '</h2></div>' + seg('lang', [['ar', 'العربية'], ['en', 'English']], u.lang) + '</section>' +
      '<section class="card"><div class="card-head"><h2>' + t('calendar') + '</h2></div>' + seg('cal', [['greg', t('cal_greg')], ['hijri', t('cal_hijri')]], u.cal) +
      '<div class="field" style="margin-top:14px"><span class="lbl">' + t('week_start') + '</span>' + seg('weekStart', [[6, t('d_sat')], [0, t('d_sun')], [1, t('d_mon')]], u.weekStart) + '</div></section></div>' +
      '<div class="stack"><section class="card"><div class="card-head"><h2>' + t('appearance') + '</h2></div><div class="field"><span class="lbl">' + t('theme') + '</span><div class="swatches" role="radiogroup">' + THEMES.map(function (th) {
        var dark = document.documentElement.getAttribute('data-mode') === 'dark';
        return '<button role="radio" aria-checked="' + (u.theme === th.id) + '" class="swatch ' + (u.theme === th.id ? 'on' : '') + '" data-act="set" data-k="theme" data-v="' + th.id + '"><i style="background:' + (dark ? th.dark : th.light) + '"></i>' + t('t_' + th.id) + '</button>';
      }).join('') + '</div></div><div class="field" style="margin-top:16px"><span class="lbl">' + t('mode') + '</span>' + seg('mode', [['light', t('m_light')], ['dark', t('m_dark')], ['auto', t('m_auto')]], u.mode) + '<span class="hint">' + t('auto_hint') + '</span></div></section>' +
      '<section class="card"><div class="card-head"><h2>' + t('data') + '</h2></div><p class="small muted" style="margin:0 0 12px">' + t(CLOUD ? 'data_note_cloud' : 'data_note') + '</p><div class="row wrap"><button class="btn ghost" data-act="export">' + t('export') + '</button><label class="btn ghost" style="cursor:pointer">' + t('import') + '<input type="file" accept="application/json" data-change="import" class="sr"></label><button class="btn ghost" data-act="replay">' + t('replay') + '</button><button class="btn danger" data-act="reset">' + t('reset') + '</button></div></section></div></div>';
    return h;
  }

  /* ---------- onboarding ---------- */
  function viewOnboarding() {
    var s = S.ob || 0, N = 6, u = S.user;
    var dots = ''; for (var i = 0; i < N; i++) dots += '<i class="' + (i <= s ? 'on ' : '') + (i === s ? 'cur' : '') + '"></i>';
    var langSw = '<div class="seg" role="radiogroup" aria-label="' + t('language') + '">' + [['ar', 'ع'], ['en', 'EN']].map(function (o) { return '<button role="radio" aria-checked="' + (u.lang === o[0]) + '" class="' + (u.lang === o[0] ? 'on' : '') + '" data-act="set" data-k="lang" data-v="' + o[0] + '" style="min-height:34px;padding:0 10px">' + o[1] + '</button>'; }).join('') + '</div>';
    var body = '';
    if (s === 0) body = '<div class="ob-hero">' + icon('circlecheck', 56, 1.6) + '</div><div style="text-align:center"><h1>' + t('ob_welcome_title') + '</h1><p style="margin-top:10px">' + t('ob_welcome_text') + '</p></div>';
    if (s === 1) body = '<div class="ob-illus"><div class="check-row done"><span class="check on" style="margin:0;width:auto;height:auto"><span>' + icon('check', 15, 3) + '</span></span><div class="grow title">' + (u.lang === 'ar' ? 'قراءة 10 صفحات' : 'Read 10 pages') + '</div><span class="chip warn">' + icon('flame', 13, 2) + '5</span></div><div class="check-row"><span class="check" style="margin:0;width:auto;height:auto"><span></span></span><div class="grow title">' + (u.lang === 'ar' ? 'مشي 20 دقيقة' : 'Walk 20 minutes') + '</div></div></div><h1>' + t('ob_habits_title') + '</h1><p>' + t('ob_habits_text') + '</p>';
    if (s === 2) body = '<div class="ob-illus"><div class="card" style="display:flex;flex-direction:column;gap:10px"><div class="row between"><b>' + (u.lang === 'ar' ? 'مشروعك' : 'Your project') + '</b><span class="chip warn">' + t('days_left', { n: 14 }) + '</span></div><div class="bar"><i style="width:40%"></i></div><div class="avatars"><span class="avatar" style="background:' + AV[0] + '"></span><span class="avatar" style="background:' + AV[1] + '"></span><span class="avatar" style="background:' + AV[2] + '"></span></div></div></div><h1>' + t('ob_projects_title') + '</h1><p>' + t('ob_projects_text') + '</p>';
    if (s === 3) body = '<div class="ob-illus" style="flex-direction:row;justify-content:center;gap:16px"><span class="avatar" style="width:60px;height:60px;background:var(--warn);color:#fff">' + icon('flame', 28) + '</span><span class="avatar" style="width:60px;height:60px;background:var(--accent);color:var(--on-accent)">' + icon('star', 28) + '</span><span class="avatar" style="width:60px;height:60px;background:var(--line);color:var(--muted)">' + icon('trophy', 28) + '</span></div><h1>' + t('ob_ach_title') + '</h1><p>' + t('ob_ach_text') + '</p>';
    if (s === 4) {
      var dark = document.documentElement.getAttribute('data-mode') === 'dark';
      body = '<h1>' + t('ob_you_title') + '</h1><div class="field"><label for="ob-name">' + t('ob_name_label') + '</label><input id="ob-name" class="input" maxlength="40" value="' + esc(u.name) + '" placeholder="' + t('ob_name_ph') + '" data-input="obName"></div>' +
        '<div class="field"><span class="lbl">' + t('ob_color_label') + '</span><div class="swatches" role="radiogroup">' + THEMES.map(function (th) { return '<button role="radio" aria-checked="' + (u.theme === th.id) + '" class="swatch ' + (u.theme === th.id ? 'on' : '') + '" data-act="set" data-k="theme" data-v="' + th.id + '"><i style="background:' + (dark ? th.dark : th.light) + '"></i>' + t('t_' + th.id) + '</button>'; }).join('') + '</div></div>' +
        '<div class="field"><span class="lbl">' + t('ob_mode_label') + '</span>' + seg('mode', [['light', t('m_light')], ['dark', t('m_dark')], ['auto', t('m_auto')]], u.mode) + '<span class="hint">' + t('ob_change_later') + '</span></div>';
    }
    if (s === 5) body = '<div><h1>' + (u.name ? t('hello_name', { name: esc(u.name) }) : t('ob_first_title')) + '</h1><p style="margin-top:6px">' + t('ob_first_text') + '</p></div><form id="ob-form" data-form="obHabit" style="display:flex;flex-direction:column;gap:16px">' + habitFields({}) + '</form>';
    var foot = '<div class="row between">' + (s > 0 ? '<button class="btn ghost" data-act="obGo" data-v="' + (s - 1) + '">' + t('back') + '</button>' : '<span></span>') +
      (s < N - 1 ? '<button class="btn" data-act="obGo" data-v="' + (s + 1) + '">' + (s === 0 ? t('ob_start') : t('next')) + '</button>' : '<div class="row"><button class="btn ghost" data-act="obFinish">' + t('ob_later') + '</button><button class="btn" type="submit" form="ob-form">' + t('ob_finish') + '</button></div>') + '</div>';
    return '<div class="ob"><div class="ob-card"><div class="row between"><div class="brand" style="padding:0"><span class="logo" style="width:34px;height:34px;border-radius:10px">' + icon('circlecheck', 19, 2) + '</span><b>' + t('appName') + '</b></div><div class="ob-dots" role="img" aria-label="' + t('step_n_of', { n: s + 1, total: N }) + '">' + dots + '</div><div class="row" style="gap:4px">' + langSw + '<button class="btn ghost sm" data-act="obFinish" style="border:0">' + t('skip') + '</button></div></div>' + body + foot + '</div></div>';
  }

  /* ---------- forms in modals ---------- */
  function habitFields(h) {
    var f = h.freq || { type: 'daily', days: [], times: 3 };
    var w = L().wd, order = [6, 0, 1, 2, 3, 4, 5];
    if (S.user.weekStart === 0) order = [0, 1, 2, 3, 4, 5, 6]; else if (S.user.weekStart === 1) order = [1, 2, 3, 4, 5, 6, 0];
    var projOpts = '<option value="">' + t('none') + '</option>' + S.projects.map(function (p) { return '<option value="' + p.id + '"' + (h.project === p.id ? ' selected' : '') + '>' + esc(p.name) + '</option>'; }).join('');
    return '<div class="field"><label for="f-hname">' + t('habit_name') + '</label><input id="f-hname" class="input" name="name" required maxlength="60" value="' + esc(h.name || '') + '" placeholder="' + t('habit_name_ph') + '"></div>' +
      '<div class="field"><span class="lbl">' + t('frequency') + '</span><div class="pills" role="radiogroup">' + ['daily', 'days', 'weekly'].map(function (k) { return '<label class="pill ' + (f.type === k ? 'on' : '') + '" style="display:inline-flex;align-items:center"><input type="radio" class="sr" name="ftype" value="' + k + '"' + (f.type === k ? ' checked' : '') + ' data-change="ftype">' + t('f_' + k) + '</label>'; }).join('') + '</div></div>' +
      '<div class="field" data-show="days" style="' + (f.type === 'days' ? '' : 'display:none') + '"><span class="lbl">' + t('pick_days') + '</span><div class="pills">' + order.map(function (i) { var on = f.days.indexOf(i) >= 0; return '<label class="pill round ' + (on ? 'on' : '') + '" style="display:inline-flex;align-items:center;justify-content:center;width:auto;min-width:52px;padding:0 10px"><input type="checkbox" class="sr" name="days" value="' + i + '"' + (on ? ' checked' : '') + ' data-change="pill">' + w[i] + '</label>'; }).join('') + '</div></div>' +
      '<div class="field" data-show="weekly" style="' + (f.type === 'weekly' ? '' : 'display:none') + '"><label for="f-times">' + t('times_week') + '</label><select id="f-times" name="times" class="input">' + [1, 2, 3, 4, 5, 6].map(function (n) { return '<option' + (f.times === n ? ' selected' : '') + '>' + n + '</option>'; }).join('') + '</select></div>' +
      (S.projects.length ? '<div class="field"><label for="f-hproj">' + t('link_project') + ' <span class="muted xs">(' + t('optional') + ')</span></label><select id="f-hproj" name="project" class="input">' + projOpts + '</select><span class="hint">' + t('link_hint') + '</span></div>' : '');
  }
  function readHabit(fd) {
    var type = fd.get('ftype') || 'daily', days = fd.getAll('days').map(Number);
    if (type === 'days' && !days.length) type = 'daily';
    return { name: String(fd.get('name') || '').trim(), freq: { type: type, days: days, times: +(fd.get('times') || 3) }, project: fd.get('project') || null };
  }

  function modalHtml() {
    var m = ui.modal; if (!m) return '';
    var body = '', title = '', p = m.pid ? proj(m.pid) : null, actions;
    var std = '<div class="actions"><button type="button" class="btn ghost" data-act="closeModal">' + t('cancel') + '</button><button class="btn" type="submit">' + t('save') + '</button></div>';
    if (m.type === 'habit') {
      var h = m.id ? S.habits.filter(function (x) { return x.id === m.id; })[0] : {};
      title = m.id ? t('edit_habit') : t('new_habit');
      body = '<form data-form="habit" style="display:flex;flex-direction:column;gap:16px">' + habitFields(h) + std + '</form>';
    }
    if (m.type === 'project') {
      var pr = p || { color: PCOLORS[S.projects.length % PCOLORS.length] };
      title = p ? t('edit_project') : t('new_project');
      body = '<form data-form="project" style="display:flex;flex-direction:column;gap:16px"><div class="field"><label for="f-pname">' + t('project_name') + '</label><input id="f-pname" class="input" name="name" required maxlength="60" value="' + esc(pr.name || '') + '" placeholder="' + t('project_name_ph') + '"></div>' +
        '<div class="field"><label for="f-pdesc">' + t('project_desc') + ' <span class="muted xs">(' + t('optional') + ')</span></label><input id="f-pdesc" class="input" name="desc" maxlength="100" value="' + esc(pr.desc || '') + '"></div>' +
        '<div class="field"><label for="f-pdl">' + t('deadline') + ' <span class="muted xs">(' + t('optional') + ')</span></label><input id="f-pdl" class="input" type="date" name="deadline" value="' + esc(pr.deadline || '') + '"></div>' +
        '<div class="field"><span class="lbl">' + t('color') + '</span><div class="colors" role="radiogroup">' + PCOLORS.map(function (c) { return '<label><input type="radio" class="sr" name="color" value="' + c + '"' + (pr.color === c ? ' checked' : '') + ' data-change="color"><button type="button" tabindex="-1" class="' + (pr.color === c ? 'on' : '') + '" style="background:' + c + '" data-act="pickColor" data-v="' + c + '" aria-label="' + c + '"></button></label>'; }).join('') + '</div></div>' +
        '<div class="actions">' + (p ? (isOwner(p) ? '<button type="button" class="btn danger" data-act="delProject" data-id="' + p.id + '" style="margin-inline-end:auto">' + t('delete') + '</button>' : '<button type="button" class="btn danger" data-act="leaveProject" data-id="' + p.id + '" style="margin-inline-end:auto">' + t('leave_project') + '</button>') : '') + '<button type="button" class="btn ghost" data-act="closeModal">' + t('cancel') + '</button><button class="btn" type="submit">' + t('save') + '</button></div></form>';
    }
    if (m.type === 'member' && CLOUD) {
      var link = location.origin + location.pathname + '?join=' + encodeURIComponent(p.invite || '');
      title = t('invite_title');
      body = '<p class="small muted" style="margin:0">' + t('invite_text') + '</p><div class="field"><label for="f-link">' + t('invite_link') + '</label><input id="f-link" class="input" readonly value="' + esc(link) + '" style="direction:ltr;font-size:13px"></div>' +
        '<div class="actions">' + (isOwner(p) ? '<button type="button" class="btn ghost" data-act="resetInvite" data-id="' + p.id + '" style="margin-inline-end:auto">' + t('new_link') + '</button>' : '') + (navigator.share ? '<button type="button" class="btn ghost" data-act="shareInvite" data-v="' + esc(link) + '">' + t('share') + '</button>' : '') + '<button type="button" class="btn" data-act="copyInvite" data-v="' + esc(link) + '">' + t('copy_link') + '</button></div>';
    }
    else if (m.type === 'member') {
      title = t('add_member');
      body = '<form data-form="member" style="display:flex;flex-direction:column;gap:16px"><div class="field"><label for="f-mname">' + t('member_name') + '</label><input id="f-mname" class="input" name="name" required maxlength="40" placeholder="' + t('member_ph') + '"></div><div class="note">' + t('member_note') + '</div>' + std + '</form>';
    }
    if (m.type === 'task') {
      var x = m.tid ? p.tasks.filter(function (y) { return y.id === m.tid; })[0] : { who: m.who != null ? m.who : (me(p) || {}).id };
      title = m.tid ? t('edit') : t('new_task');
      body = '<form data-form="task" style="display:flex;flex-direction:column;gap:16px"><div class="field"><label for="f-ttitle">' + t('task_title') + '</label><input id="f-ttitle" class="input" name="title" required maxlength="100" value="' + esc(x.title || '') + '" placeholder="' + t('task_ph') + '"></div>' +
        '<div class="row wrap" style="gap:12px;align-items:flex-start"><div class="field grow" style="min-width:160px"><label for="f-twho">' + t('assignee') + '</label><select id="f-twho" name="who" class="input"><option value="">' + t('unassigned') + '</option>' + p.members.map(function (mm) { return '<option value="' + mm.id + '"' + (x.who === mm.id ? ' selected' : '') + '>' + esc(memberName(p, mm)) + '</option>'; }).join('') + '</select></div>' +
        '<div class="field grow" style="min-width:160px"><label for="f-tdue">' + t('due') + '</label><input id="f-tdue" type="date" class="input" name="due" value="' + esc(x.due || '') + '"></div></div>' +
        (p.milestones.length ? '<div class="field"><label for="f-tms">' + t('milestone') + '</label><select id="f-tms" name="ms" class="input"><option value="">' + t('none') + '</option>' + p.milestones.map(function (ms) { return '<option value="' + ms.id + '"' + (x.ms === ms.id ? ' selected' : '') + '>' + esc(ms.name) + '</option>'; }).join('') + '</select></div>' : '') +
        '<div class="actions">' + (m.tid ? '<button type="button" class="btn danger" data-act="delTask" data-id="' + p.id + ':' + m.tid + '" style="margin-inline-end:auto">' + t('delete') + '</button>' : '') + '<button type="button" class="btn ghost" data-act="closeModal">' + t('cancel') + '</button><button class="btn" type="submit">' + t('save') + '</button></div></form>';
    }
    if (m.type === 'ms') {
      title = t('new_milestone');
      body = '<form data-form="ms" style="display:flex;flex-direction:column;gap:16px"><div class="field"><label for="f-msname">' + t('milestone_name') + '</label><input id="f-msname" class="input" name="name" required maxlength="50" placeholder="' + t('milestone_ph') + '"></div><div class="field"><label for="f-msdue">' + t('due') + ' <span class="muted xs">(' + t('optional') + ')</span></label><input id="f-msdue" type="date" class="input" name="due"></div>' + std + '</form>';
    }
    if (m.type === 'confirm') {
      title = t('confirm');
      body = '<p style="margin:0">' + esc(m.text) + '</p><div class="actions"><button class="btn ghost" data-act="closeModal">' + t('cancel') + '</button><button class="btn" style="background:var(--danger);color:#fff" data-act="doConfirm">' + (m.btn || t('delete')) + '</button></div>';
    }
    return '<div class="backdrop" data-act="backdrop"><div class="modal" role="dialog" aria-modal="true" aria-labelledby="m-title"><div class="row between"><h2 id="m-title">' + title + '</h2><button class="icon-btn" data-act="closeModal" aria-label="' + t('close') + '">' + icon('x', 18) + '</button></div>' + body + '</div></div>';
  }
  function openModal(m) {
    ui.lastFocus = document.activeElement; ui.modal = m; renderModal();
    var f = document.querySelector('#modal input:not([type=radio]):not([type=checkbox]):not(.sr), #modal button.btn'); if (f) f.focus();
  }
  function closeModal() { ui.modal = null; renderModal(); if (ui.lastFocus && document.body.contains(ui.lastFocus)) ui.lastFocus.focus(); }
  function renderModal() { document.getElementById('modal').innerHTML = modalHtml(); }
  function confirmBox(text, fn, btn) { ui.confirmFn = fn; openModal({ type: 'confirm', text: text, btn: btn }); }

  /* ---------- actions ---------- */
  function split(id) { return id.split(':'); }
  var A = {
    newHabit: function () { openModal({ type: 'habit' }); },
    editHabit: function (d) { openModal({ type: 'habit', id: d.id }); },
    delHabit: function (d) {
      var h = S.habits.filter(function (x) { return x.id === d.id; })[0];
      confirmBox(t('delete_habit_q', { name: h.name }), function () { commit(function () { S.habits = S.habits.filter(function (x) { return x.id !== d.id; }); for (var k in S.log) { S.log[k] = S.log[k].filter(function (i) { return i !== d.id; }); if (!S.log[k].length) delete S.log[k]; } }); });
    },
    toggleHabit: function (d) {
      commit(function () {
        var td = today(), a = S.log[td] || (S.log[td] = []), i = a.indexOf(d.id);
        if (i >= 0) { a.splice(i, 1); if (!a.length) delete S.log[td]; return; }
        a.push(d.id);
        var h = S.habits.filter(function (x) { return x.id === d.id; })[0], s = streak(h);
        if (h.project && s.unit === 'd' && (s.n === 7 || s.n === 30 || s.n === 100)) { var p = proj(h.project); if (p) addEvent(p, { type: 'habit', who: (me(p) || {}).id, x: h.name, n: s.n }); }
      });
    },
    hideStart: function () { commit(function () { S.hideStart = true; }); },
    newProject: function () { openModal({ type: 'project' }); },
    editProject: function (d) { openModal({ type: 'project', pid: d.id }); },
    delProject: function (d) {
      var p = proj(d.id);
      confirmBox(t('delete_project_q', { name: p.name }), function () {
        commit(function () { S.projects = S.projects.filter(function (x) { return x.id !== d.id; }); S.habits.forEach(function (h) { if (h.project === d.id) h.project = null; }); });
        remote(function () { return sb.from('projects').delete().eq('id', d.id); });
        location.hash = '#/projects';
      });
    },
    leaveProject: function (d) {
      var p = proj(d.id);
      confirmBox(t('leave_q', { name: p.name }), function () {
        commit(function () { S.projects = S.projects.filter(function (x) { return x.id !== d.id; }); S.habits.forEach(function (h) { if (h.project === d.id) h.project = null; }); });
        remote(function () { return sb.from('project_members').delete().eq('project_id', d.id).eq('user_id', myId); });
        location.hash = '#/projects';
      }, t('leave_project'));
    },
    copyInvite: function (d) {
      var done = function () { toast(t('copied')); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(d.v).then(done, function () { var i = document.getElementById('f-link'); i.select(); document.execCommand('copy'); done(); });
      else { var i = document.getElementById('f-link'); i.select(); document.execCommand('copy'); done(); }
    },
    shareInvite: function (d) { navigator.share({ title: t('appName'), text: t('invite_share_text'), url: d.v }).catch(function () {}); },
    resetInvite: function (d) {
      sb.rpc('reset_invite', { p: d.id }).then(function (r) {
        if (r.error) { toast(t('sync_err')); return; }
        var p = proj(d.id); p.invite = r.data; renderModal(); toast(t('link_renewed'));
      });
    },
    delNote: function (d) { var a = split(d.id); commit(function () { var p = proj(a[0]); p.notes = (p.notes || []).filter(function (n) { return n.id !== a[1]; }); }); remote(function () { return sb.from('notes').delete().eq('id', a[1]); }); },
    signIn: function () { signIn(); },
    signOut: function () { sb.auth.signOut().then(function () { location.hash = ''; location.reload(); }); },
    pickColor: function (d, el) { var inp = el.parentNode.querySelector('input'); inp.checked = true; el.closest('.colors').querySelectorAll('button').forEach(function (b) { b.classList.toggle('on', b === el); }); },
    addMember: function (d) { openModal({ type: 'member', pid: d.id }); },
    delMember: function (d) {
      var a = split(d.id), p = proj(a[0]), m = member(p, a[1]);
      confirmBox(t('remove_q', { name: m.name }), function () {
        commit(function () { p.members = p.members.filter(function (x) { return x.id !== a[1]; }); if (!CLOUD) p.tasks.forEach(function (x) { if (x.who === a[1]) x.who = ''; }); });
        remote(function () { return sb.from('project_members').delete().eq('project_id', a[0]).eq('user_id', a[1]); });
      }, t('remove_member'));
    },
    newTask: function (d) { openModal({ type: 'task', pid: d.id, who: d.who }); },
    editTask: function (d) { var a = split(d.id); openModal({ type: 'task', pid: a[0], tid: a[1] }); },
    delTask: function (d) { var a = split(d.id); closeModal(); commit(function () { var p = proj(a[0]); p.tasks = p.tasks.filter(function (x) { return x.id !== a[1]; }); }); remote(function () { return sb.from('tasks').delete().eq('id', a[1]); }); },
    toggleTask: function (d) {
      var a = split(d.id);
      commit(function () {
        var p = proj(a[0]), x = p.tasks.filter(function (y) { return y.id === a[1]; })[0];
        var wasComplete = pstats(p).complete, msBefore = x.ms ? msDone(p, p.milestones.filter(function (m) { return m.id === x.ms; })[0] || {}) : false;
        x.done = !x.done; x.doneAt = x.done ? today() : null; x.doneBy = x.done ? (CLOUD ? myId : x.who) : '';
        remote(function () { return sb.from('tasks').update({ done: x.done, done_at: x.doneAt, done_by: x.done ? myId : null }).eq('id', x.id); });
        if (x.done) {
          addEvent(p, { type: 'task', who: CLOUD ? myId : (x.who || (me(p) || {}).id), x: x.title });
          var ms = x.ms && p.milestones.filter(function (m) { return m.id === x.ms; })[0];
          if (ms && !msBefore && msDone(p, ms)) addEvent(p, { type: 'milestone', x: ms.name });
          if (!wasComplete && pstats(p).complete) addEvent(p, { type: 'project' });
        }
      });
    },
    showDone: function (d) { ui.showDone[d.id] = !ui.showDone[d.id]; render(); },
    newMs: function (d) { openModal({ type: 'ms', pid: d.id }); },
    delMs: function (d) { var a = split(d.id); commit(function () { var p = proj(a[0]); p.milestones = p.milestones.filter(function (m) { return m.id !== a[1]; }); p.tasks.forEach(function (x) { if (x.ms === a[1]) x.ms = ''; }); }); remote(function () { return sb.from('milestones').delete().eq('id', a[1]); }); },
    cheer: function (d) {
      var a = split(d.id), e = proj(a[0]).feed.filter(function (x) { return x.id === a[1]; })[0];
      commit(function () { e.cheered = !e.cheered; });
      remote(function () { return e.cheered ? sb.from('cheers').insert({ feed_id: e.id, user_id: myId }) : sb.from('cheers').delete().eq('feed_id', e.id).eq('user_id', myId); });
    },
    range: function (d) { ui.range = d.v; render(); },
    pfilter: function (d) { ui.pfilter = d.v; render(); },
    bfilter: function (d) { ui.bfilter = d.v; render(); },
    set: function (d) {
      var v = d.k === 'weekStart' ? +d.v : d.v;
      if (d.k === 'name') return;
      commit(function () { S.user[d.k] = v; });
      if (d.k === 'lang' || d.k === 'theme' || d.k === 'mode') toast(t('saved'));
    },
    closeModal: function () { closeModal(); },
    backdrop: function (d, el, ev) { if (ev.target === el) closeModal(); },
    doConfirm: function () { var f = ui.confirmFn; ui.confirmFn = null; closeModal(); if (f) f(); },
    obGo: function (d) { var inp = document.getElementById('ob-name'); if (inp) S.user.name = inp.value.trim(); S.ob = +d.v; save(); render(); },
    obFinish: function () { var inp = document.getElementById('ob-name'); if (inp) S.user.name = inp.value.trim(); finishOb(); },
    export: function () {
      var blob = new Blob([JSON.stringify(CLOUD ? personal() : S, null, 2)], { type: 'application/json' });
      var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'flexly-' + today() + '.json'; document.body.appendChild(a); a.click(); a.remove();
    },
    replay: function () { commit(function () { S.onboarded = false; S.ob = 0; }); },
    reset: function () {
      confirmBox(CLOUD ? t('reset_q_cloud') : t('reset_q'), function () {
        var keep = S.user, projects = S.projects; S = fresh(); S.user = keep; S.onboarded = true; if (CLOUD) S.projects = projects;
        if (CLOUD) pushPersonal(); save(); location.hash = '#/today'; render();
      });
    }
  };
  function finishOb() { S.onboarded = true; S.ob = 0; save(); syncProfileName(); if (route().name !== 'project') location.hash = '#/today'; render(); }
  function syncProfileName() { if (!CLOUD || !myId) return; var n = S.user.name || profile.name; remote(function () { return sb.from('profiles').upsert({ id: myId, name: n, avatar_url: profile.avatar || null }); }); }

  var F = {
    habit: function (fd) {
      var v = readHabit(fd); if (!v.name) return;
      var id = ui.modal.id;
      closeModal();
      commit(function () {
        if (id) { var h = S.habits.filter(function (x) { return x.id === id; })[0]; h.name = v.name; h.freq = v.freq; h.project = v.project; }
        else S.habits.push({ id: uid(), name: v.name, freq: v.freq, project: v.project, created: today() });
      });
    },
    obHabit: function (fd) { var v = readHabit(fd); if (v.name) S.habits.push({ id: uid(), name: v.name, freq: v.freq, project: null, created: today() }); finishOb(); toastBadges(); },
    project: function (fd) {
      var name = String(fd.get('name') || '').trim(); if (!name) return;
      var pid = ui.modal.pid, desc = String(fd.get('desc') || '').trim(), dl = fd.get('deadline') || '', color = fd.get('color') || PCOLORS[0];
      closeModal();
      var newId = uid();
      commit(function () {
        if (pid) {
          var p = proj(pid); p.name = name; p.desc = desc; p.deadline = dl; p.color = color;
          remote(function () { return sb.from('projects').update({ name: name, descr: desc, deadline: dl || null, color: color }).eq('id', pid); });
          return;
        }
        var mid = CLOUD ? myId : uid();
        var p2 = { id: newId, name: name, desc: desc, deadline: dl, color: color, created: today(), owner: CLOUD ? myId : null, invite: '', members: [{ id: mid, name: S.user.name || t('you'), avatar: profile.avatar, me: true }], milestones: [], tasks: [], feed: [], notes: [] };
        S.projects.push(p2);
        remote(function () { return sb.from('projects').insert({ id: newId, name: name, descr: desc, deadline: dl || null, color: color }); });
        addEvent(p2, { type: 'created', who: mid });
      });
      if (!pid) location.hash = '#/project/' + newId;
    },
    member: function (fd) {
      var name = String(fd.get('name') || '').trim(); if (!name) return;
      var pid = ui.modal.pid; closeModal();
      commit(function () { var p = proj(pid), id = uid(); p.members.push({ id: id, name: name }); addEvent(p, { type: 'member', who: id }); });
    },
    task: function (fd) {
      var title = String(fd.get('title') || '').trim(); if (!title) return;
      var pid = ui.modal.pid, tid = ui.modal.tid; closeModal();
      commit(function () {
        var p = proj(pid), v = { title: title, who: fd.get('who') || '', due: fd.get('due') || '', ms: fd.get('ms') || '' };
        var row = { title: v.title, assignee: v.who || null, due: v.due || null, milestone_id: v.ms || null };
        if (tid) { var x = p.tasks.filter(function (y) { return y.id === tid; })[0]; for (var k in v) x[k] = v[k]; remote(function () { return sb.from('tasks').update(row).eq('id', tid); }); }
        else { v.id = uid(); v.done = false; v.created = today(); p.tasks.push(v); row.id = v.id; row.project_id = pid; remote(function () { return sb.from('tasks').insert(row); }); }
      });
    },
    ms: function (fd) {
      var name = String(fd.get('name') || '').trim(); if (!name) return;
      var pid = ui.modal.pid; closeModal();
      var ms = { id: uid(), name: name, due: fd.get('due') || '' };
      commit(function () { proj(pid).milestones.push(ms); });
      remote(function () { return sb.from('milestones').insert({ id: ms.id, project_id: pid, name: name, due: ms.due || null }); });
    },
    name: function (fd) { commit(function () { S.user.name = String(fd.get('name') || '').trim(); S.projects.forEach(function (p) { var m = me(p); if (m) m.name = S.user.name || t('you'); }); }); syncProfileName(); toast(t('saved')); },
    note: function (fd, form) {
      var body = String(fd.get('body') || '').trim(); if (!body) return;
      var pid = form.dataset.id, n = { id: uid(), who: CLOUD ? myId : (me(proj(pid)) || {}).id, body: body, at: new Date().toISOString() };
      form.querySelector('textarea').value = '';
      commit(function () { var p = proj(pid); (p.notes = p.notes || []).unshift(n); });
      remote(function () { return sb.from('notes').insert({ id: n.id, project_id: pid, body: body }); });
    }
  };
  function toastBadges() { var now = unlockedIds(), n = now.filter(function (i) { return S.seenBadges.indexOf(i) < 0; }); S.seenBadges = now; save(); if (n.length) toast(t('new_badge', { x: t('b_' + n[0]) }), 'award'); }

  document.addEventListener('click', function (ev) {
    var el = ev.target.closest('[data-act]'); if (!el) return;
    var fn = A[el.dataset.act]; if (!fn) return;
    if (el.dataset.act === 'backdrop' && ev.target !== el) return;
    ev.preventDefault(); fn(el.dataset, el, ev);
  });
  document.addEventListener('submit', function (ev) {
    var f = ev.target.closest('form[data-form]'); if (!f) return;
    ev.preventDefault(); var fn = F[f.dataset.form]; if (fn) fn(new FormData(f), f);
  });
  document.addEventListener('change', function (ev) {
    var el = ev.target, k = el.dataset && el.dataset.change; if (!k) return;
    if (k === 'ftype') {
      var form = el.closest('form');
      form.querySelectorAll('input[name=ftype]').forEach(function (r) { r.parentNode.classList.toggle('on', r.checked); });
      form.querySelectorAll('[data-show]').forEach(function (b) { b.style.display = b.dataset.show === el.value ? '' : 'none'; });
    }
    if (k === 'pill') el.parentNode.classList.toggle('on', el.checked);
    if (k === 'import') {
      var file = el.files[0]; if (!file) return;
      var r = new FileReader();
      r.onload = function () { try { var s = JSON.parse(r.result); if (!s || s.v !== 1 || !Array.isArray(s.habits)) throw 0; if (CLOUD) { applyPersonal(s); pushPersonal(); } else S = s; save(); render(); toast(t('import_ok')); } catch (e) { toast(t('import_bad')); } };
      r.readAsText(file);
    }
  });
  document.addEventListener('input', function (ev) { if (ev.target.dataset && ev.target.dataset.input === 'obName') { S.user.name = ev.target.value.trim(); save(); } });
  document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && ui.modal) closeModal(); });

  /* ---------- render ---------- */
  function viewLoading() { return '<div class="ob"><div class="ob-card" style="align-items:center;text-align:center"><span class="logo" style="width:48px;height:48px;border-radius:14px">' + icon('circlecheck', 26, 2) + '</span><p>' + t('loading') + '</p></div></div>'; }
  function viewLogin() {
    var u = S.user;
    var langSw = '<div class="seg" role="radiogroup" aria-label="' + t('language') + '">' + [['ar', 'ع'], ['en', 'EN']].map(function (o) { return '<button role="radio" aria-checked="' + (u.lang === o[0]) + '" class="' + (u.lang === o[0] ? 'on' : '') + '" data-act="setLocal" data-k="lang" data-v="' + o[0] + '" style="min-height:34px;padding:0 10px">' + o[1] + '</button>'; }).join('') + '</div>';
    return '<div class="ob"><div class="ob-card"><div class="row between"><div class="brand" style="padding:0"><span class="logo" style="width:34px;height:34px;border-radius:10px">' + icon('circlecheck', 19, 2) + '</span><b>' + t('appName') + '</b></div>' + langSw + '</div>' +
      '<div class="ob-hero">' + icon('users', 52, 1.6) + '</div><div style="text-align:center"><h1>' + (ui.invite ? t('login_invited', { x: esc(ui.invite) }) : t('login_title')) + '</h1><p style="margin-top:10px">' + t('login_text') + '</p></div>' +
      '<button class="btn" data-act="signIn" style="background:#5865F2;color:#fff;min-height:52px;font-size:16px">' + icon('users', 20, 2) + t('login_discord') + '</button>' +
      '<p class="xs muted" style="text-align:center;margin:0">' + t('login_note') + '</p></div></div>';
  }
  function keepInputs(root) { var o = {}; root.querySelectorAll('[data-keep]').forEach(function (el) { if (el.id && el.value) o[el.id] = el.value; }); var a = document.activeElement; o.__focus = a && root.contains(a) && a.id ? a.id : null; return o; }
  function restoreInputs(o) { for (var id in o) { if (id === '__focus') continue; var el = document.getElementById(id); if (el) el.value = o[id]; } if (o.__focus) { var f = document.getElementById(o.__focus); if (f) { f.focus(); try { var l = f.value.length; f.setSelectionRange(l, l); } catch (e) {} } } }
  function render() {
    applyTheme();
    var root = document.getElementById('root');
    if (CLOUD && booting) { root.innerHTML = viewLoading(); return; }
    if (CLOUD && !session) { root.innerHTML = viewLogin(); return; }
    if (!S.onboarded) { root.innerHTML = viewOnboarding(); return; }
    var r = route(), v;
    if (r.name === 'habits') v = viewHabits();
    else if (r.name === 'projects') v = viewProjects();
    else if (r.name === 'project') v = viewProject(r.id);
    else if (r.name === 'achievements') v = viewAchievements();
    else if (r.name === 'settings') v = viewSettings();
    else v = viewToday();
    var kept = keepInputs(root);
    root.innerHTML = shell(v);
    restoreInputs(kept);
  }
  A.setLocal = function (d) { S.user[d.k] = d.v; try { localStorage.setItem(KEY + '-prefs', JSON.stringify({ lang: S.user.lang })); } catch (e) {} render(); };
  async function boot() {
    var q = new URLSearchParams(location.search), join = q.get('join');
    if (join) { sessionStorage.setItem('flexly-join', join); q.delete('join'); history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : '') + location.hash); }
    if (!CLOUD) { render(); return; }
    try { var pr = JSON.parse(localStorage.getItem(KEY + '-prefs')); if (pr && pr.lang) S.user.lang = pr.lang; } catch (e) {}
    render();
    var r = await sb.auth.getSession();
    session = r.data && r.data.session;
    if (new URLSearchParams(location.search).has('code')) history.replaceState(null, '', location.pathname + location.hash);
    sb.auth.onAuthStateChange(function (ev, s) { if (ev === 'SIGNED_OUT') { session = null; myId = null; render(); } else if (s) session = s; });
    if (!session) {
      booting = false;
      var code = sessionStorage.getItem('flexly-join');
      if (code) { var inf = await sb.rpc('invite_info', { code: code }); if (inf.data && inf.data[0]) ui.invite = inf.data[0].name; }
      render(); return;
    }
    await startCloud();
  }
  boot();
  // refresh "today" when the date changes while the app is open
  var lastDay = today();
  setInterval(function () { if (today() !== lastDay) { lastDay = today(); render(); } }, 60000);
})();
