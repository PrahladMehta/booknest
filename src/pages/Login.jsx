import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import { PasswordField, TextField } from '../components/FormFields';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import useFormState from '../hooks/useFormState';
import { getFirstName } from '../utils/format';
import { hasErrors, validateLogin } from '../utils/validation';

export default function Login() {
  const { login, isLoggedIn } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from ?? '/';
  const notice = location.state?.message;

  const { values, errors, setErrors, handleChange } = useFormState({
    email: location.state?.email ?? '',
    password: '',
  });
  const [formError, setFormError] = useState('');

  if (isLoggedIn) return <Navigate to={redirectTo} replace />;

  const handleSubmit = (event) => {
    event.preventDefault();
    setFormError('');

    const validationErrors = validateLogin(values);
    if (hasErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }

    const result = login(values.email, values.password);
    if (!result.ok) {
      setFormError(result.error);
      return;
    }

    showToast(`Welcome back, ${getFirstName(result.user.fullName)}!`);
    navigate(redirectTo, { replace: true });
  };

  return (
    <AuthLayout heading="Welcome to" highlight="BookNest" subheading="Discover, read and collect your favourite books, all in one place.">
      <h2 className="auth-title">Login to BookNest</h2>
      <p className="muted">Enter your details to access your account.</p>

      {notice && !formError && <div className="alert alert--info">{notice}</div>}
      {formError && (
        <div className="alert alert--error" role="alert">
          {formError}
        </div>
      )}

      <form className="form" onSubmit={handleSubmit} noValidate>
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
          autoComplete="current-password"
          placeholder="Enter your password"
          value={values.password}
          onChange={handleChange}
          error={errors.password}
        />
        <button type="submit" className="btn btn--primary btn--block btn--lg">
          Login
        </button>
      </form>

      <div className="demo-hint">
        <strong>Demo account:</strong> demo@booknest.com / Demo@123
      </div>

      <p className="auth-switch">
        New to BookNest?{' '}
        <Link to="/register" state={location.state?.from ? { from: location.state.from } : undefined}>
          Create an account
        </Link>
      </p>
    </AuthLayout>
  );
}
