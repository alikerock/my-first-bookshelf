(function () {
  'use strict';
  var H = Hanjul, $ = H.$;
  var COLORS = ['#3F5A4B', '#2F3E5C', '#8B4A2B', '#6B3E52', '#4D6B66', '#A5693F'];
  var CATALOG = [
    { title: '데미안', author: '헤르만 헤세', color: '#3F5A4B' },
    { title: '어린 왕자', author: '생텍쥐페리', color: '#2F3E5C' },
    { title: '아몬드', author: '손원평', color: '#8B4A2B' },
    { title: '불편한 편의점', author: '김호연', color: '#6B3E52' }
  ];
  var q = $('q'), line = $('line');
  var editingId = H.param('id');
  var existing = editingId ? H.Store.get(editingId) : null;
  if (!existing) editingId = null;
  var rating = existing ? existing.rating : 4;
  var picked = null;

  $('catalog').innerHTML = CATALOG.map(function (c) { return '<option value="' + H.esc(c.title) + '">' + H.esc(c.author) + '</option>'; }).join('');

  function renderStars() {
    $('starsInput').innerHTML = [1, 2, 3, 4, 5].map(function (n) {
      return '<button type="button" class="star' + (n <= rating ? ' on' : '') + '" role="radio" aria-checked="' + (n === rating) + '" aria-label="' + n + '점" data-n="' + n + '">' +
        '<svg width="36" height="36" viewBox="0 0 24 24" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9L3.5 9.7l5.9-.8z"/></svg></button>';
    }).join('');
  }
  $('starsInput').addEventListener('click', function (e) {
    var b = e.target.closest('.star'); if (!b) return;
    rating = +b.dataset.n; renderStars();
    $('starsInput').querySelector('[data-n="' + rating + '"]').focus();
  });

  function updatePick() {
    var t = q.value.trim();
    if (!t) { picked = null; $('pick').hidden = true; return; }
    var hit = CATALOG.filter(function (c) { return c.title === t; })[0];
    if (hit) picked = hit;
    else if (existing && existing.title === t) picked = { title: existing.title, author: existing.author, color: existing.color };
    else picked = { title: t, author: '저자 미상', color: COLORS[t.length % COLORS.length] };
    $('pick').hidden = false;
    $('pickCover').style.background = picked.color;
    $('pickCover').textContent = picked.title;
    $('pickTitle').textContent = picked.title;
    $('pickAuthor').textContent = picked.author;
  }
  function updateCount() { $('count').textContent = line.value.length + ' / 60자'; }
  q.addEventListener('input', updatePick);
  line.addEventListener('input', updateCount);

  if (existing) { q.value = existing.title; line.value = existing.line; }
  renderStars(); updatePick(); updateCount();

  $('writeForm').addEventListener('submit', function (e) {
    e.preventDefault();
    updatePick();
    if (!picked) { q.focus(); return; }
    var books = H.Store.all();
    var data = { title: picked.title, author: picked.author, color: picked.color, rating: rating, line: line.value.trim() };
    var target = editingId && books.filter(function (b) { return b.id === editingId; })[0];
    if (target) Object.assign(target, data);
    else books.push(Object.assign({ id: 'b' + Date.now(), date: H.today() }, data));
    H.Store.save(books);
    location.href = 'library.html';
  });
})();
