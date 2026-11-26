import { Link } from 'react-router-dom';
import { useUsers } from './hooks/useUsers.js';
import './css/MainPage.css';

export default function MainPage() {
  const { loading, error, searchTerm, setSearchTerm, filteredUsers } = useUsers();

  return (
    <div className="main-page">
      <div className="page-header">
        <h1 className="page-title">Users Directory</h1>
        <p className="page-description">Browse and search platform users</p>
      </div>

      {loading && (
        <p role="status" className="state-message">
          Loading users...
        </p>
      )}

      {error && (
        <p role="alert" className="error-banner">
          {error}
        </p>
      )}

      {!loading && !error && (
        <>
          <div role="search" className="search-section">
            <label htmlFor="user-search" className="search-label">
              Search by name
            </label>
            <input
              id="user-search"
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Filter users by name..."
              className="search-input"
            />
          </div>

          {filteredUsers.length === 0 ? (
            <p role="status" className="no-results">
              No users found matching &quot;{searchTerm.trim()}&quot;
            </p>
          ) : (
            <ul className="users-grid" aria-label="Users list">
              {filteredUsers.map((user) => (
                <li key={user.id} className="user-card-item">
                  <Link to={`/users/${user.id}`} className="user-card-link">
                    <h2 className="user-card-name">{user.name}</h2>
                    <p className="user-card-username">@{user.username}</p>
                    <p className="user-card-email">{user.email}</p>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </div>
  );
}
