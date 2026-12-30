import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import FormInput from '../../components/ui/FormInput';
import Button from '../../components/ui/Button';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export default function AdminLoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { isAuthenticated, isAdmin, login, logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  if (isAuthenticated && isAdmin) {
    return <Navigate to="/admin" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    const nextErrors = {};
    if (!form.email.trim()) nextErrors.email = 'Administrator email is required.';
    if (!form.password) nextErrors.password = 'Password is required.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const user = await login({ email: form.email.trim(), password: form.password });
      if (user.role !== 'ADMIN') {
        await logout();
        setApiError('This account does not have administrator privileges.');
        return;
      }

      showToast({ title: `Welcome back, ${user.name}`, variant: 'success' });
      const requested = location.state?.from?.pathname;
      const redirectTo = requested && requested.startsWith('/admin') ? requested : '/admin';
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setApiError(err.message || 'Unable to sign in to Admin Console.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <div className="inline-flex items-center gap-1.5 rounded border border-brand/25 bg-surface-light px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-brand">
        <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
        Operations Console
      </div>

      <h1 className="mt-3 text-xl font-semibold tracking-tight text-navy">
        Administrator sign in
      </h1>
      <p className="mt-1.5 text-xs text-ink-secondary">
        Authorized staff access for catalog, inventory, orders, and reports.
      </p>

      {apiError && (
        <div className="mt-4 rounded-md border border-danger-border bg-danger-soft px-3.5 py-2.5 text-xs text-danger">
          {apiError}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <FormInput
          label="Admin email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="admin@shopsphere.local"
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

        <Button type="submit" variant="navy" fullWidth loading={submitting}>
          Sign in to Admin Console
        </Button>
      </form>

      <p className="mt-6 border-t border-border pt-5 text-center text-xs text-ink-secondary">
        Customer account?{' '}
        <Link to="/login" className="font-semibold text-brand hover:underline">
          Customer sign in
        </Link>
      </p>
    </div>
  );
}
