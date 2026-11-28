/* CYBERKURS — app logic */
(function () {
  var MODULES = (window.MODULES || []).slice().sort(function (a, b) { return a.id - b.id; });
  var KEY = 'cyberkurs_v1';
  var $ = function (s) { return document.querySelector(s); };

  var state = load();
  function load() {
    try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && s.done) return s; } catch (e) {}
    return { done: {}, quiz: {}, current: null, started: false };
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }

  function flat() {
    var out = [];
    MODULES.forEach(function (m) { m.lessons.forEach(function (l) { out.push({ m: m, l: l }); }); });
    return out;
  }
  var ALL = flat();
  function totalLessons() { return ALL.length; }
  function doneCount() { return ALL.filter(function (x) { return state.done[x.l.id]; }).length; }
  function quizDone() { return MODULES.filter(function (m) { return state.quiz[m.id]; }).length; }
  function progressPct() {
    var t = totalLessons() + MODULES.length;
    if (!t) return 0;
    return Math.round((doneCount() + quizDone()) / t * 100);
  }
  function findLesson(id) {
    for (var i = 0; i < ALL.length; i++) if (ALL[i].l.id === id) return ALL[i];
    return null;
  }
  function lessonIndex(id) {
    for (var i = 0; i < ALL.length; i++) if (ALL[i].l.id === id) return i;
    return -1;
  }
  function moduleLessons(m) { return m.lessons; }
  function isLastOfModule(m, lessonId) {
    return m.lessons[m.lessons.length - 1].id === lessonId;
  }

  /* ---------- sidebar ---------- */
  function renderSide() {
    var side = $('#side'), html = '';
    MODULES.forEach(function (m) {
      var active = false;
      m.lessons.forEach(function (l) { if (state.current === l.id) active = true; });
      html += '<div class="mitem' + (active ? ' active' : '') + '" data-m="' + m.id + '">' +
        '<span class="ic">' + (m.icon || '•') + '</span>' +
        '<span class="n">' + m.title + '</span>' +
        '<span class="c">' + m.lessons.length + '</span></div>';
      m.lessons.forEach(function (l) {
        html += '<div class="litem' + (state.done[l.id] ? ' done' : '') + (state.current === l.id ? ' active' : '') + '" data-l="' + l.id + '">' +
          '<span class="dot"></span><span class="t">' + l.title + '</span></div>';
      });
    });
    side.innerHTML = html;
    side.querySelectorAll('.litem').forEach(function (el) {
      el.addEventListener('click', function () {
        state.current = el.getAttribute('data-l'); state.started = true; save(); closeDrawer(); render();
      });
    });
    side.querySelectorAll('.mitem').forEach(function (el) {
      el.addEventListener('click', function () {
        var mid = +el.getAttribute('data-m');
        var m = MODULES.filter(function (x) { return x.id === mid; })[0];
        if (!m) return;
        var first = m.lessons[0];
        var next = m.lessons.filter(function (l) { return !state.done[l.id]; })[0] || first;
        state.current = next.id; state.started = true; save(); closeDrawer(); render();
      });
    });
  }

  /* ---------- render ---------- */
  function render() {
    renderSide();
    $('#pct').textContent = progressPct() + '%';
    var main = $('#main');
    if (!state.started || !MODULES.length) { main.innerHTML = homeHTML(); bindHome(); return; }
    var found = findLesson(state.current);
    if (!found) { main.innerHTML = homeHTML(); bindHome(); return; }
    main.innerHTML = lessonHTML(found.m, found.l);
    bindLesson(found.m, found.l);
    main.scrollTop = 0;
  }

  function homeHTML() {
    var cards = MODULES.map(function (m) {
      var d = m.lessons.filter(function (l) { return state.done[l.id]; }).length;
      return '<div class="rcard" data-m="' + m.id + '"><span class="ic">' + (m.icon || '•') + '</span>' +
        '<span class="b"><span class="t">' + m.title + '</span><span class="d">' + m.desc + '</span></span>' +
        '<span class="cnt">' + d + '/' + m.lessons.length + '</span></div>';
    }).join('');
    return '<div class="inner home">' +
      '<div class="hero"><div class="logo">CYBER<b>KURS</b></div>' +
      '<div class="tag">NOLDAN KIBERXAVFSIZLIKKA</div>' +
      '<p class="lead">Hech qanday bilim talab qilinmaydi. Har dars oddiy tildan boshlanadi, oxirida amaliy topshiriq va bepul manbalar beriladi.</p></div>' +
      '<div class="road">' + cards + '</div>' +
      '<div class="res"><div class="h">BEPUL VA QONUNIY MANBALAR (umumiy)</div>' +
      '<a href="https://www.cisco.com/c/en/us/training-events/training-certifications/training/networking-academy.html" target="_blank" rel="noopener">Cisco Networking Academy — tarmoq asoslari <span>bepul kurslar</span></a>' +
      '<a href="https://tryhackme.com" target="_blank" rel="noopener">TryHackMe — amaliy laboratoriyalar <span>bepul reja bor</span></a>' +
      '<a href="https://portswigger.net/web-security" target="_blank" rel="noopener">PortSwigger Web Security Academy <span>to\u2018liq bepul</span></a>' +
      '<a href="https://overthewire.org/wargames/" target="_blank" rel="noopener">OverTheWire — Linux o\u2018yinlari <span>bepul</span></a>' +
      '<a href="https://cs50.harvard.edu/x/" target="_blank" rel="noopener">CS50 (Harvard) — dasturlash asoslari <span>bepul</span></a>' +
      '</div>' +
      '<div class="note">Bu kurs o\u2018quv maqsadida. Haqiqiy tizimlarda faqat <b>yozma ruxsat</b> bilan tekshiruv o\u2018tkazing.</div>' +
      '</div>';
  }
  function bindHome() {
    document.querySelectorAll('.rcard').forEach(function (el) {
      el.addEventListener('click', function () {
        var mid = +el.getAttribute('data-m');
        var m = MODULES.filter(function (x) { return x.id === mid; })[0];
        if (!m) return;
        var next = m.lessons.filter(function (l) { return !state.done[l.id]; })[0] || m.lessons[0];
        state.current = next.id; state.started = true; save(); render();
      });
    });
  }

  function lessonHTML(m, l) {
    var idx = lessonIndex(l.id);
    var total = totalLessons();
    var prev = idx > 0 ? ALL[idx - 1].l : null;
    var next = idx < total - 1 ? ALL[idx + 1].l : null;
    var last = isLastOfModule(m, l.id);
    var done = !!state.done[l.id];
    var q = state.quiz[m.id];
    var quizBtn = last
      ? '<button class="main" id="quizbtn" style="background:var(--purple);color:#0a0618">Modul testi \u2192' + (q ? ' (qayta)' : '') + '</button>'
      : '';
    return '<div class="inner">' +
      '<div class="crumb">MODUL ' + m.id + ' \u00B7 ' + m.title.toUpperCase() + '</div>' +
      '<h1>' + l.title + '</h1>' +
      '<div class="meta"><span>\u23F1 ' + (l.mins || 5) + ' daqiqa</span><span>\uD83D\uDCD6 ' + (idx + 1) + '/' + total + '</span></div>' +
      l.body +
      '<div class="nav">' +
      (prev ? '<button class="sec" id="prevbtn">\u2190 ' + prev.title + '</button>' : '') +
      '<button class="main" id="donebtn">' + (done ? '\u2713 Tugatilgan' : 'Tugatdim \u2713') + '</button>' +
      (next ? '<button class="sec" id="nextbtn">' + next.title + ' \u2192</button>' : '') +
      quizBtn +
      '</div></div>';
  }
  function bindLesson(m, l) {
    var prev = document.getElementById('prevbtn');
    var next = document.getElementById('nextbtn');
    var done = document.getElementById('donebtn');
    var quiz = document.getElementById('quizbtn');
    if (prev) prev.addEventListener('click', function () { goRelative(-1); });
    if (next) next.addEventListener('click', function () { goRelative(1); });
    if (done) done.addEventListener('click', function () {
      state.done[l.id] = true; save();
      $('#pct').textContent = progressPct() + '%';
      renderSide();
      done.textContent = '\u2713 Tugatilgan';
      if (next) next.click(); else if (quiz) quiz.click();
    });
    if (quiz) quiz.addEventListener('click', function () { renderQuiz(m); });
  }
  function goRelative(d) {
    var idx = lessonIndex(state.current);
    var n = ALL[idx + d];
    if (!n) return;
    state.current = n.l.id; save(); render();
  }

  /* ---------- quiz ---------- */
  function renderQuiz(m) {
    renderSide();
    var html = '<div class="inner"><div class="crumb">MODUL ' + m.id + ' \u00B7 TEST</div>' +
      '<h1>' + m.title + ' \u2014 test</h1>' +
      '<p class="meta">' + m.quiz.length + ' savol. Har biri uchun bitta javob.</p>' +
      '<form id="quizform">';
    m.quiz.forEach(function (q, i) {
      html += '<div class="quizq" data-i="' + i + '"><div class="q">' + (i + 1) + '. ' + q.q + '</div>';
      q.options.forEach(function (o, j) {
        html += '<label class="opt"><input type="radio" name="q' + i + '" value="' + j + '"><span>' + o + '</span></label>';
      });
      html += '<div class="explain" style="display:none">' + q.explain + '</div></div>';
    });
    html += '<div class="nav"><button type="submit" class="main">Tekshirish</button>' +
      '<button type="button" class="sec" id="backlesson">\u2190 Darsga qaytish</button></div></form></div>';
    $('#main').innerHTML = html;
    $('#main').scrollTop = 0;
    $('#backlesson').addEventListener('click', function () {
      state.current = m.lessons[m.lessons.length - 1].id; save(); render();
    });
    $('#quizform').addEventListener('submit', function (e) {
      e.preventDefault();
      var score = 0;
      m.quiz.forEach(function (q, i) {
        var sel = document.querySelector('input[name="q' + i + '"]:checked');
        var box = document.querySelector('.quizq[data-i="' + i + '"]');
        var opts = box.querySelectorAll('.opt');
        opts.forEach(function (op) { op.classList.remove('correct', 'wrong'); });
        opts[q.answer].classList.add('correct');
        if (sel && +sel.value === q.answer) score++;
        else if (sel) opts[+sel.value].classList.add('wrong');
        box.querySelector('.explain').style.display = 'block';
      });
      state.quiz[m.id] = { score: score, total: m.quiz.length };
      save();
      $('#pct').textContent = progressPct() + '%';
      var res = document.createElement('div');
      res.className = 'scorebox';
      res.innerHTML = '<div class="big">' + score + '/' + m.quiz.length + '</div>' +
        '<p style="color:var(--dim)">' + (score === m.quiz.length ? 'Mukammal! Keyingi modulga o\u2018ting.' : score >= m.quiz.length / 2 ? 'Yaxshi. Xato joylarni qayta o\u2018qing.' : 'Darslarni yana bir bor ko\u2018rib chiqing.') + '</p>';
      $('#main').insertBefore(res, $('#main').querySelector('.inner').firstChild.nextSibling);
      document.querySelector('#quizform button[type=submit]').disabled = true;
    });
  }

  /* ---------- drawer ---------- */
  function openDrawer() { $('#side').classList.add('open'); $('#overlay').classList.add('show'); }
  function closeDrawer() { $('#side').classList.remove('open'); $('#overlay').classList.remove('show'); }
  $('#burger').addEventListener('click', function () { $('#side').classList.contains('open') ? closeDrawer() : openDrawer(); });
  $('#overlay').addEventListener('click', closeDrawer);
  $('#reset').addEventListener('click', function () {
    if (confirm('Boshidan boshlaysizmi? Natijalar o\u2018chadi.')) {
      localStorage.removeItem(KEY);
      state = { done: {}, quiz: {}, current: null, started: false };
      save(); render();
    }
  });

  render();
})();
