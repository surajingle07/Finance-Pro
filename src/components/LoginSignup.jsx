import { useState } from 'react';
import './LoginSignup.css';

function LoginSignup({ onLogin }) {
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState('viewer');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (isSignup) {
      if (password !== confirmPassword) {
        setError('Passwords do not match');
        return;
      }
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      if (users.find((u) => u.email === email)) {
        setError('User already exists. Please sign in.');
        return;
      }
      const newUser = { email, password, name, role };
      users.push(newUser);
      localStorage.setItem('users', JSON.stringify(users));
      const currentUser = { email, name, role };
      localStorage.setItem('currentUser', JSON.stringify(currentUser));
      onLogin(currentUser);
    } else {
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const user = users.find((u) => u.email === email && u.password === password);
      if (user) {
        const currentUser = { email, name: user.name, role: user.role || 'viewer' };
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        onLogin(currentUser);
      } else {
        setError('Invalid email or password.');
      }
    }
  };

  const switchMode = () => {
    setIsSignup(!isSignup);
    setError('');
    setSuccess('');
    setEmail('');
    setPassword('');
    setConfirmPassword('');
    setName('');
    setRole('viewer');
  };

  return (
    <div className="auth-wrapper">
      {/* Background blobs */}
      <div className="blob blob-1" />
      <div className="blob blob-2" />

      <div className={`auth-card ${isSignup ? 'signup-mode' : ''}`}>
        {/* Logo / Icon */}
        <div className="auth-logo">
          <svg viewBox="0 0 24 24" fill="none" className="logo-icon">
            <path
              d="M12 21C12 21 3 14.25 3 8.25C3 5.32 5.24 3 8 3C9.74 3 11.29 3.93 12 5.33C12.71 3.93 14.26 3 16 3C18.76 3 21 5.32 21 8.25C21 14.25 12 21 12 21Z"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M7 9.5L9.5 12L12 9L14.5 11.5L17 9"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Heading */}
        <div className="auth-header">
          <h1 className="auth-title">
            {isSignup ? 'Create Account' : 'Welcome Back'}
          </h1>
          <p className="auth-subtitle">
            {isSignup
              ? 'Join us and get started today.'
              : 'Sign in to access your finance dashboard.'}
          </p>
        </div>

        {/* Form */}
        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          {isSignup && (
            <div className="form-group">
              <label className="form-label" htmlFor="name">Full Name</label>
              <div className="input-wrapper">
                <span className="input-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
                  </svg>
                </span>
                <input
                  id="name"
                  type="text"
                  className="form-input"
                  placeholder="Your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required={isSignup}
                />
              </div>
            </div>
          )}

          {isSignup && (
            <div className="form-group">
              <label className="form-label" htmlFor="role">Account Role</label>
              <div className="input-wrapper">
                <span className="input-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2a5 5 0 0 1 5 5c0 2.76-2.24 5-5 5S7 9.76 7 7a5 5 0 0 1 5-5z" />
                    <path d="M2 22c0-5.52 4.48-10 10-10s10 4.48 10 10" />
                    <path d="M17 11l2 2 4-4" />
                  </svg>
                </span>
                <select
                  id="role"
                  className="form-input"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                >
                  <option value="viewer">Viewer — own profile only</option>
                  <option value="admin">Admin — manage all users</option>
                </select>
              </div>
            </div>
          )}

          <div className="form-group">
            <label className="form-label" htmlFor="email">Email Address</label>
            <div className="input-wrapper">
              <span className="input-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M3 12a9 9 0 1 0 18 0 9 9 0 0 0-18 0" opacity="0" />
                  <path d="M20 12V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h6" />
                  <path d="M20 8l-8 5-8-5" />
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                </svg>
              </span>
              <input
                id="email"
                type="email"
                className="form-input"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="password">Password</label>
            <div className="input-wrapper">
              <span className="input-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              </span>
              <input
                id="password"
                type="password"
                className="form-input"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          {isSignup && (
            <div className="form-group">
              <label className="form-label" htmlFor="confirmPassword">Confirm Password</label>
              <div className="input-wrapper">
                <span className="input-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 12l2 2 4-4" />
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </span>
                <input
                  id="confirmPassword"
                  type="password"
                  className="form-input"
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required={isSignup}
                />
              </div>
            </div>
          )}

          {error && <p className="form-error">{error}</p>}
          {success && <p className="form-success">{success}</p>}

          <button type="submit" className="auth-btn">
            {isSignup ? 'Create Account' : 'Sign In'}
          </button>
        </form>

        {/* Switch mode */}
        <p className="auth-switch">
          {isSignup ? 'Already have an account?' : "Don't have an account?"}{' '}
          <button type="button" className="auth-switch-btn" onClick={switchMode}>
            {isSignup ? 'Sign In' : 'Sign Up'}
          </button>
        </p>
      </div>
    </div>
  );
}

export default LoginSignup;