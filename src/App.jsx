import { Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import ThemeToggle from './components/ThemeToggle';
import Login from './pages/Login';
import Library from './pages/Library';
import Write from './pages/Write';
import Detail from './pages/Detail';

function Protected() {
  const { user, loading } = useAuth();
  if (loading) return <p className="status">불러오는 중…</p>;
  return user ? <Outlet /> : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <div className="app">
      <ThemeToggle />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route element={<Protected />}>
          <Route path="/" element={<Library />} />
          <Route path="/new" element={<Write />} />
          <Route path="/books/:id" element={<Detail />} />
          <Route path="/books/:id/edit" element={<Write />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}
