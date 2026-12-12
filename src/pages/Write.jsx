import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useBook } from '../hooks/useBook';
import { COLORS, MAX_LINE, addBook, updateBook } from '../services/bookStore';
import BackLink from '../components/BackLink';
import StarInput from '../components/StarInput';

const CATALOG = [
  { title: '데미안', author: '헤르만 헤세', color: '#3F5A4B' },
  { title: '어린 왕자', author: '생텍쥐페리', color: '#2F3E5C' },
  { title: '아몬드', author: '손원평', color: '#8B4A2B' },
  { title: '불편한 편의점', author: '김호연', color: '#6B3E52' },
];

export default function Write() {
  const { id } = useParams();
  const { user } = useAuth();
  const { status, book } = useBook(id, user.uid);

  if (id && status === 'loading') return <p className="status">불러오는 중…</p>;
  if (id && status !== 'ready') {
    return (
      <main className="view view-write">
        <BackLink />
        <p className="error" role="alert">책을 찾을 수 없어요.</p>
      </main>
    );
  }
  return <WriteForm uid={user.uid} book={book} />;
}

function WriteForm({ uid, book }) {
  const navigate = useNavigate();
  const [title, setTitle] = useState(book?.title ?? '');
  const [author, setAuthor] = useState(book?.author ?? '');
  const [rating, setRating] = useState(book?.rating ?? 4);
  const [line, setLine] = useState(book?.line ?? '');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const trimmed = title.trim();
  const hit = CATALOG.find((c) => c.title === trimmed);
  const cardColor = hit?.color ?? book?.cardColor ?? COLORS[trimmed.length % COLORS.length];

  // 목록에 있는 책을 고르면 저자를 채워 준다
  useEffect(() => {
    if (hit) setAuthor(hit.author);
  }, [hit]);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!trimmed || saving) return;
    setSaving(true);
    setError('');
    try {
      const data = { title: trimmed, author: author || '저자 미상', rating, line, cardColor };
      if (book) await updateBook(book.id, data);
      else await addBook(uid, data);
      navigate('/');
    } catch {
      setError('저장하지 못했어요. 잠시 후 다시 시도해 주세요.');
      setSaving(false);
    }
  }

  return (
    <main className="view view-write">
      <BackLink />
      <h1 className="serif write-title">
        오늘 어떤 책을
        <br />
        덮으셨나요?
      </h1>
      <form className="write-form" onSubmit={handleSubmit} autoComplete="off">
        <div className="field">
          <label htmlFor="q">책 검색</label>
          <input
            id="q"
            className="input"
            list="catalog"
            placeholder="책 제목을 입력해 보세요"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <datalist id="catalog">
            {CATALOG.map((c) => (
              <option key={c.title} value={c.title}>{c.author}</option>
            ))}
          </datalist>
          {trimmed && (
            <div className="card pick">
              <div className="mini-cover" style={{ background: cardColor }}>{trimmed}</div>
              <div>
                <span className="pick-title">{trimmed}</span>
                <span className="sub">{author || '저자 미상'}</span>
              </div>
            </div>
          )}
        </div>

        <div className="field">
          <label htmlFor="author">저자 <span className="sub-inline">· 비워도 돼요</span></label>
          <input id="author" className="input" value={author} onChange={(e) => setAuthor(e.target.value)} />
        </div>

        <div className="field">
          <span className="field-label" id="ratingLabel">별점</span>
          <StarInput value={rating} onChange={setRating} />
        </div>

        <div className="field">
          <label htmlFor="line">한 줄 감상 <span className="sub-inline">· 비워도 저장돼요</span></label>
          <textarea
            id="line"
            className="input serif"
            rows={3}
            maxLength={MAX_LINE}
            placeholder="가장 먼저 떠오르는 한 줄이면 충분해요."
            value={line}
            onChange={(e) => setLine(e.target.value)}
          />
          <span className="count">{line.length} / {MAX_LINE}자</span>
        </div>

        {error && <p className="error" role="alert">{error}</p>}
        <button type="submit" className="btn btn-primary push-down" disabled={saving}>
          {saving ? '저장 중…' : '서재에 꽂기'}
        </button>
      </form>
    </main>
  );
}
