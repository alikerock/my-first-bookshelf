(function () {
  'use strict';
  var H = Hanjul, $ = H.$;
  var books = H.Store.all();
  var sorted = books.slice().sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : 0; });
  var empty = sorted.length === 0;

  $('statCount').textContent = books.length + '권';
  $('statAvg').textContent = empty ? '–' : (books.reduce(function (s, b) { return s + b.rating; }, 0) / books.length).toFixed(1);
  if (empty) $('statAvg').style.color = 'var(--sub)';
  $('emptyState').hidden = !empty;
  $('recentTitle').hidden = empty;
  $('bookGrid').hidden = empty;
  $('fabLabel').textContent = empty ? '첫 책 기록하기' : '기록하기';

  $('bookGrid').innerHTML = sorted.map(function (b) {
    return '<a class="book" href="detail.html?id=' + encodeURIComponent(b.id) + '">' +
      '<div class="cover" style="background:' + H.esc(b.color) + '"><b>' + H.esc(b.title) + '</b><span>' + H.esc(b.author) + '</span></div>' +
      '<div class="book-info"><span class="book-title">' + H.esc(b.title) + '</span>' +
      '<span class="stars" aria-label="별점 ' + b.rating + '점">' + H.stars(b.rating) + '</span>' +
      (b.line ? '<span class="book-line">' + H.esc(b.line) + '</span>' : '') + '</div></a>';
  }).join('');
})();
