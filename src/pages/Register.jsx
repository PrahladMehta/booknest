import { useState } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import { PasswordField, TextField } from '../components/FormFields';
import Icon from '../components/Icon';
import { useAuth } from '../context/AuthContext';
import useFormState from '../hooks/useFormState';
import { getFirstName } from '../utils/format';
import { hasErrors, validateRegistration } from '../utils/validation';

const EMPTY_FORM = { fullName: '', email: '', password: '', confirmPassword: '' };

export default function Register() {
  const { register, isLoggedIn } = useAuth();
  const location = useLocation();
  const { values, errors, setErrors, handleChange } = useFormState(EMPTY_FORM);
  const [formError, setFormError] = useState('');
  const [registeredUser, setRegisteredUser] = useState(null);

  if (isLoggedIn) return <Navigate to="/" replace />;

  const handleSubmit = (event) => {
    event.preventDefault();
    setFormError('');

    const validationErrors = validateRegistration(values);
    if (hasErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }

    const result = register(values);
    if (!result.ok) {
      setFormError(result.error);
      return;
    }

    setRegisteredUser(result.user);
  };

  return (
    <AuthLayout heading="Join" highlight="BookNest Today!" subheading="Create your account to save books, track orders and check out faster.">
      {registeredUser ? (
        <div className="auth-success" role="status">
          <span className="auth-success__icon">
            <Icon name="check" size={30} strokeWidth={2.5} />
          </span>
          <h2>Registration successful!</h2>
          <p>
            Welcome aboard, {getFirstName(registeredUser.fullName)}. Your BookNest account is ready. Log in with{' '}
            <strong>{registeredUser.email}</strong> to start shopping.
          </p>
          <Link
            to="/login"
            className="btn btn--primary btn--block btn--lg"
            state={{ email: registeredUser.email, from: location.state?.from }}
          >
            Continue to Login
          </Link>
        </div>
      ) : (
        <>
          <h2 className="auth-title">Create Your BookNest Account</h2>
          <p className="muted">It only takes a minute.</p>

          {formError && (
            <div className="alert alert--error" role="alert">
              {formError}
            </div>
          )}

          <form className="form" onSubmit={handleSubmit} noValidate>
            <TextField
              id="fullName"
              label="Full Name"
              autoComplete="name"
              placeholder="Your full name"
              value={values.fullName}
              onChange={handleChange}
              error={errors.fullName}
            />
            <TextField
              id="email"
              label="Email Address"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={values.email}
              onChange={handleChange}
              error={errors.email}
            />
            <PasswordField
              id="password"
              label="Password"
              autoComplete="new-password"
              placeholder="At least 6 characters"
              value={values.password}
              onChange={handleChange}
              error={errors.password}
            />
            <PasswordField
              id="confirmPassword"
              label="Confirm Password"
              autoComplete="new-password"
              placeholder="Re-enter your password"
              value={values.confirmPassword}
              onChange={handleChange}
              error={errors.confirmPassword}
            />
            <button type="submit" className="btn btn--primary btn--block btn--lg">
              Create Account
            </button>
          </form>

          <p className="auth-switch">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </>
      )}
    </AuthLayout>
  );
}
