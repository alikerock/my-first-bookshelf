/* 공통: 저장소, 테마, 유틸 */
(function () {
  'use strict';
  var KEY = 'hanjul-books-v1', THEME_KEY = 'hanjul-theme';
  var SEED = [
    { id: 's1', title: '데미안', author: '헤르만 헤세', color: '#3F5A4B', rating: 5, line: '알을 깨고 나오는 일은 늘 아프다.', date: '2026-11-28' },
    { id: 's2', title: '어린 왕자', author: '생텍쥐페리', color: '#2F3E5C', rating: 4, line: '길들인다는 건 책임지는 것.', date: '2026-11-15' },
    { id: 's3', title: '아몬드', author: '손원평', color: '#8B4A2B', rating: 4, line: '느끼지 못해도 곁에 남는 사람들.', date: '2026-10-30' },
    { id: 's4', title: '불편한 편의점', author: '김호연', color: '#6B3E52', rating: 5, line: '퇴근길에 읽다 정거장을 놓침.', date: '2026-10-12' }
  ];

  var Store = {
    all: function () {
      try {
        var raw = localStorage.getItem(KEY);
        if (raw === null) { Store.save(SEED); return SEED.slice(); }
        return JSON.parse(raw);
      } catch (e) { return SEED.slice(); }
    },
    save: function (list) { try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) {} },
    get: function (id) { return Store.all().filter(function (b) { return b.id === id; })[0]; }
  };

  function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    var btn = document.getElementById('themeToggle');
    if (btn) btn.setAttribute('aria-label', t === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환');
  }
  var stored = null;
  try { stored = localStorage.getItem(THEME_KEY); } catch (e) {}
  applyTheme(stored || (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.getElementById('themeToggle');
    if (!btn) return;
    applyTheme(document.documentElement.getAttribute('data-theme'));
    btn.addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
    });
  });

  window.Hanjul = {
    Store: Store,
    $: function (id) { return document.getElementById(id); },
    param: function (k) { return new URLSearchParams(location.search).get(k); },
    esc: function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); },
    stars: function (n) { return '★'.repeat(n) + '☆'.repeat(5 - n); },
    today: function () { var d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  };
})();
