import { useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import apiClient from '../api/apiClient';
import { useAuth } from '../auth/AuthContext';

export default function RegisterPage() {
  const { user, register } = useAuth();
  const [registrationOpen, setRegistrationOpen] = useState(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    apiClient
      .request('/auth/registration-status')
      .then((status) => setRegistrationOpen(status.open))
      .catch(() => setRegistrationOpen(false));
  }, []);

  if (user) {
    return <Navigate to="/inputs" replace />;
  }

  if (registrationOpen === false) {
    return <Navigate to="/login" replace />;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await register(email, password, name);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="page page--auth">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2 className="auth-form__title">Create Account</h2>
        <label className="form-field">
          <span className="form-field__label">Name</span>
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </label>
        <label className="form-field">
          <span className="form-field__label">Email</span>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </label>
        <label className="form-field">
          <span className="form-field__label">Password</span>
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            minLength={8}
            required
          />
        </label>
        <button className="auth-form__submit" type="submit" disabled={submitting || registrationOpen === null}>
          {submitting ? 'Creating account...' : 'Create Account'}
        </button>
        {error && <p className="auth-form__status auth-form__status--error">{error}</p>}
        <p className="auth-form__link">
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </form>
    </div>
  );
}
