import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const SPINES = [
  [30, 150, '#8B4A2B'],
  [38, 190, '#3F5A4B'],
  [26, 130, '#C9A66B'],
  [42, 210, '#2F3E5C'],
  [32, 165, '#6B3E52'],
  [28, 140, '#A5693F'],
  [36, 180, '#4D6B66'],
];

export default function Login() {
  const { user, loading, signIn } = useAuth();
  const [error, setError] = useState('');

  if (!loading && user) return <Navigate to="/" replace />;

  async function handleSignIn() {
    setError('');
    try {
      await signIn();
    } catch (e) {
      if (e.code !== 'auth/popup-closed-by-user' && e.code !== 'auth/cancelled-popup-request') {
        setError('로그인하지 못했어요. 잠시 후 다시 시도해 주세요.');
      }
    }
  }

  return (
    <main className="view view-login">
      <div className="login-art">
        <div className="spines" aria-hidden="true">
          {SPINES.map(([w, h, c]) => (
            <i key={c} style={{ width: w, height: h, background: c }} />
          ))}
        </div>
        <div className="shelf" aria-hidden="true" />
      </div>
      <div className="login-copy">
        <h1 className="serif">한줄서재</h1>
        <p className="serif tagline">책 한 권, 한 줄이면 충분해요.</p>
        <p className="sub">
          별점 하나와 짧은 감상만 남기면
          <br />
          나만의 서재가 차곡차곡 채워져요.
        </p>
      </div>
      <button type="button" className="btn btn-google" onClick={handleSignIn} disabled={loading}>
        <svg width="22" height="22" viewBox="0 0 48 48" aria-hidden="true">
          <path fill="#FFC107" d="M12.7 28.1C12.2 26.8 12 25.4 12 24s.2-2.8.7-4.1l-6.6-4.8C4.7 17.9 4 20.9 4 24s.7 6.1 2.1 8.9l6.6-4.8z" />
          <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 8 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
          <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
          <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.3-.4-3.9z" />
        </svg>
        Google로 시작하기
      </button>
      {error && <p className="error" role="alert">{error}</p>}
      <p className="legal">시작하면 이용약관과 개인정보 처리방침에 동의하게 돼요.</p>
    </main>
  );
}
