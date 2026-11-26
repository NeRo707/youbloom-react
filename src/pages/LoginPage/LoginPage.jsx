import { Navigate } from 'react-router-dom';
import { useLoginForm } from './hooks/useLoginForm.js';
import './css/LoginPage.css';

export default function LoginPage() {
  const { phone, errorMessage, handleChange, handleSubmit, isAuthenticated } =
    useLoginForm();

  if (isAuthenticated) {
    return <Navigate to="/users" replace />;
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <h1 className="login-title">Sign In</h1>
        <p className="login-subtitle">Enter your phone number to access your account</p>

        <form onSubmit={handleSubmit} noValidate className="login-form">
          <div className="form-group">
            <label htmlFor="phone" className="form-label">
              Phone Number
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              value={phone}
              onChange={handleChange}
              placeholder="+254712345678"
              autoComplete="tel"
              required
              aria-invalid={errorMessage ? 'true' : 'false'}
              aria-describedby={errorMessage ? 'phone-error' : undefined}
              className={`form-input ${errorMessage ? 'input-error' : ''}`}
            />
            {errorMessage && (
              <span id="phone-error" role="alert" className="field-error">
                {errorMessage}
              </span>
            )}
          </div>

          <button type="submit" className="login-button">
            Log In
          </button>
        </form>
      </div>
    </div>
  );
}
