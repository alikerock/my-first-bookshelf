import { Link } from 'react-router-dom';

export default function BackLink({ to = '/', children = '내 서재' }) {
  return (
    <Link to={to} className="back">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M15 6l-6 6 6 6" />
      </svg>
      {children}
    </Link>
  );
}
