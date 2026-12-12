import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { listBooks } from '../services/bookStore';
import Stars from '../components/Stars';

export default function Library() {
  const { user, signOut } = useAuth();
  const [books, setBooks] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let alive = true;
    listBooks(user.uid)
      .then((list) => alive && setBooks(list))
      .catch(() => alive && setError(true));
    return () => {
      alive = false;
    };
  }, [user.uid]);

  const count = books?.length ?? 0;
  const avg = count ? (books.reduce((s, b) => s + b.rating, 0) / count).toFixed(1) : '–';
  const empty = books && count === 0;

  return (
    <main className="view view-library">
      <header className="head">
        <span className="eyebrow">한줄서재</span>
        <h1 className="serif">나의 서재</h1>
        <p className="sub">올해 읽은 책을 한 줄씩 모아뒀어요.</p>
      </header>

      <div className="stats card">
        <div>
          <span className="label">올해 기록한 책</span>
          <strong className="serif">{count}권</strong>
        </div>
        <div className="divider" />
        <div>
          <span className="label">평균 별점</span>
          <strong className="serif" style={empty ? { color: 'var(--sub)' } : undefined}>{avg}</strong>
        </div>
      </div>

      {error && <p className="error" role="alert">책 목록을 불러오지 못했어요.</p>}
      {!books && !error && <p className="status">불러오는 중…</p>}

      {books && count > 0 && (
        <>
          <h2 className="section-title">최근 기록</h2>
          <div className="grid">
            {books.map((b) => (
              <Link key={b.id} to={`/books/${b.id}`} className="book">
                <div className="cover" style={{ background: b.cardColor }}>
                  <b>{b.title}</b>
                  <span>{b.author}</span>
                </div>
                <div className="book-info">
                  <span className="book-title">{b.title}</span>
                  <Stars rating={b.rating} />
                  {b.line && <span className="book-line">{b.line}</span>}
                </div>
              </Link>
            ))}
          </div>
          <button type="button" className="link-btn" onClick={signOut}>로그아웃</button>
        </>
      )}

      {empty && (
        <div className="empty">
          <div className="empty-art" aria-hidden="true">
            <i style={{ left: 34, width: 34, height: 96 }} />
            <i style={{ left: 76, width: 42, height: 116 }} />
            <i style={{ left: 126, width: 30, height: 84 }} />
            <div className="shelf" />
          </div>
          <h2 className="serif">아직 꽂힌 책이 없어요</h2>
          <p className="sub">
            최근에 덮은 책 한 권만
            <br />
            별점과 한 줄로 남겨볼까요?
          </p>
          <button type="button" className="link-btn" onClick={signOut}>로그아웃</button>
        </div>
      )}

      <div className="fab-wrap">
        <Link to="/new" className="btn btn-primary">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            <path d="M12 5v14M5 12h14" />
          </svg>
          {empty ? '첫 책 기록하기' : '기록하기'}
        </Link>
      </div>
    </main>
  );
}
