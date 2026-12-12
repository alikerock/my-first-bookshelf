import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useBook } from '../hooks/useBook';
import { deleteBook } from '../services/bookStore';
import BackLink from '../components/BackLink';
import Stars from '../components/Stars';

function fmtDate(ts) {
  const d = ts?.toDate ? ts.toDate() : new Date();
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')} 기록`;
}

export default function Detail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { status, book } = useBook(id, user.uid);
  const [error, setError] = useState('');

  if (status === 'loading') return <p className="status">불러오는 중…</p>;
  if (status !== 'ready') {
    return (
      <main className="view view-detail">
        <BackLink />
        <p className="error" role="alert">
          {status === 'error' ? '책을 불러오지 못했어요.' : '책을 찾을 수 없어요.'}
        </p>
      </main>
    );
  }

  async function handleDelete() {
    if (!window.confirm('이 기록을 서재에서 뺄까요?')) return;
    try {
      await deleteBook(book.id);
      navigate('/');
    } catch {
      setError('삭제하지 못했어요. 잠시 후 다시 시도해 주세요.');
    }
  }

  return (
    <main className="view view-detail">
      <BackLink />
      <div className="big-cover-wrap">
        <div className="big-cover" style={{ background: book.cardColor }}>
          <span className="serif">{book.title}</span>
          <span>{book.author}</span>
        </div>
      </div>
      <div className="detail-meta">
        <h1 className="serif">{book.title}</h1>
        <span className="sub">{book.author}</span>
        <Stars rating={book.rating} big />
        <span className="label">{fmtDate(book.createdAt)}</span>
      </div>
      <div className="card quote">
        <p className={`serif${book.line ? '' : ' muted'}`}>{book.line || '남긴 한 줄이 없어요.'}</p>
      </div>
      {error && <p className="error" role="alert">{error}</p>}
      <div className="detail-actions">
        <button type="button" className="btn btn-ghost" onClick={handleDelete}>삭제</button>
        <Link to={`/books/${book.id}/edit`} className="btn btn-primary">수정하기</Link>
      </div>
    </main>
  );
}
