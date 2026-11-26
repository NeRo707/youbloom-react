import { useAuth } from '../hooks/useAuth.js';

export default function Header() {
  const { logout } = useAuth();

  return (
    <header className="app-header">
      <div className="header-container">
        <span className="header-title">youbloom Demo App</span>
        <button type="button" onClick={logout} className="logout-button">
          Logout
        </button>
      </div>
    </header>
  );
}
