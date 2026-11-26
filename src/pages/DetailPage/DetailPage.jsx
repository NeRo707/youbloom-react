import { Link } from 'react-router-dom';
import { useUserDetail } from './hooks/useUserDetail.js';
import './css/DetailPage.css';

export default function DetailPage() {
  const { user, loading, error } = useUserDetail();

  return (
    <div className="detail-page">
      <nav aria-label="Breadcrumb" className="detail-navigation">
        <Link to="/users" className="back-link">
          &larr; Back to Users
        </Link>
      </nav>

      {loading && (
        <p role="status" className="state-message">
          Loading user details...
        </p>
      )}

      {error && (
        <div role="alert" className="error-banner">
          <p className="error-title">Unable to display user</p>
          <p className="error-description">{error}</p>
        </div>
      )}

      {!loading && !error && user && (
        <div className="detail-card">
          <header className="detail-header">
            <h1 className="detail-name">{user.name}</h1>
            <p className="detail-username">@{user.username}</p>
          </header>

          <section className="detail-section" aria-labelledby="contact-heading">
            <h2 id="contact-heading" className="section-title">
              Contact Information
            </h2>
            <dl className="info-list">
              <div className="info-item">
                <dt className="info-label">Email</dt>
                <dd className="info-value">{user.email}</dd>
              </div>
              <div className="info-item">
                <dt className="info-label">Phone</dt>
                <dd className="info-value">{user.phone}</dd>
              </div>
              <div className="info-item">
                <dt className="info-label">Website</dt>
                <dd className="info-value">{user.website}</dd>
              </div>
            </dl>
          </section>

          <section className="detail-section" aria-labelledby="address-heading">
            <h2 id="address-heading" className="section-title">
              Address
            </h2>
            <dl className="info-list">
              <div className="info-item">
                <dt className="info-label">Full Address</dt>
                <dd className="info-value">
                  {user.address.street}, {user.address.suite}, {user.address.city},{' '}
                  {user.address.zipcode}
                </dd>
              </div>
              {user.address.geo && (
                <div className="info-item">
                  <dt className="info-label">Coordinates</dt>
                  <dd className="info-value">
                    Latitude: {user.address.geo.lat}, Longitude: {user.address.geo.lng}
                  </dd>
                </div>
              )}
            </dl>
          </section>

          <section className="detail-section" aria-labelledby="company-heading">
            <h2 id="company-heading" className="section-title">
              Company
            </h2>
            <dl className="info-list">
              <div className="info-item">
                <dt className="info-label">Name</dt>
                <dd className="info-value">{user.company.name}</dd>
              </div>
              <div className="info-item">
                <dt className="info-label">Catchphrase</dt>
                <dd className="info-value">&ldquo;{user.company.catchPhrase}&rdquo;</dd>
              </div>
              <div className="info-item">
                <dt className="info-label">Business</dt>
                <dd className="info-value">{user.company.bs}</dd>
              </div>
            </dl>
          </section>
        </div>
      )}
    </div>
  );
}
