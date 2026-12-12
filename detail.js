(function () {
  'use strict';
  var H = Hanjul, $ = H.$;
  var id = H.param('id');
  var b = id && H.Store.get(id);
  if (!b) { location.replace('library.html'); return; }

  $('dCover').style.background = b.color;
  $('dCoverTitle').textContent = b.title;
  $('dCoverAuthor').textContent = b.author;
  $('dTitle').textContent = b.title;
  $('dAuthor').textContent = b.author;
  $('dStars').textContent = H.stars(b.rating);
  $('dStars').setAttribute('aria-label', '별점 ' + b.rating + '점');
  $('dDate').textContent = b.date.replace(/-/g, '.') + ' 기록';
  $('dLine').textContent = b.line || '남긴 한 줄이 없어요.';
  if (!b.line) $('dLine').className = 'serif muted';
  $('editBtn').setAttribute('href', 'write.html?id=' + encodeURIComponent(id));

  $('delBtn').addEventListener('click', function () {
    if (!confirm('이 기록을 서재에서 뺄까요?')) return;
    H.Store.save(H.Store.all().filter(function (x) { return x.id !== id; }));
    location.href = 'library.html';
  });
})();
