import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import FormInput from '../../components/ui/FormInput';
import Button from '../../components/ui/Button';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    const nextErrors = {};
    if (!form.email.trim()) nextErrors.email = 'Email address is required.';
    if (!form.password) nextErrors.password = 'Password is required.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const user = await login({ email: form.email.trim(), password: form.password });
      showToast({ title: `Welcome back, ${user.name}`, variant: 'success' });
      const redirectTo =
        location.state?.from?.pathname || (user.role === 'ADMIN' ? '/admin' : '/');
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setApiError(err.message || 'Unable to sign in.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <h1 className="text-xl font-semibold tracking-tight text-navy">Sign in</h1>
      <p className="mt-1.5 text-xs text-ink-secondary">
        Access your ShopSphere orders, saved addresses, and wishlist.
      </p>

      {apiError && (
        <div className="mt-4 rounded-md border border-danger-border bg-danger-soft px-3.5 py-2.5 text-xs text-danger">
          {apiError}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <FormInput
          label="Email address"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          required
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          error={errors.email}
        />

        <div>
          <FormInput
            label="Password"
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="••••••••"
            required
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            error={errors.password}
          />
          <div className="mt-1.5 text-right">
            <Link
              to="/forgot-password"
              className="text-xs font-medium text-accent hover:underline"
            >
              Forgot password?
            </Link>
          </div>
        </div>

        <Button type="submit" fullWidth loading={submitting}>
          Sign in
        </Button>
      </form>

      <div className="mt-6 space-y-2 border-t border-border pt-5 text-center text-xs text-ink-secondary">
        <p>
          New to ShopSphere?{' '}
          <Link to="/register" className="font-semibold text-brand hover:underline">
            Create an account
          </Link>
        </p>
        <p>
          Staff member?{' '}
          <Link to="/admin/login" className="font-medium text-accent hover:underline">
            Admin sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
