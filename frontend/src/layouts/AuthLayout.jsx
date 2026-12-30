import { Link, Outlet } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function AuthLayout() {
  return (
    <div className="flex min-h-screen flex-col justify-between bg-surface-light/60 px-4 py-8 sm:px-6">
      <div className="mx-auto flex w-full max-w-md items-center justify-between">
        <Link to="/" className="inline-flex items-center gap-2 text-lg font-semibold tracking-tight text-navy">
          <span className="h-2 w-2 rounded-full bg-brand" aria-hidden="true" />
          <span>ShopSphere</span>
        </Link>
        <Link
          to="/products"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary transition-colors hover:text-navy"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Storefront
        </Link>
      </div>

      <main className="mx-auto my-10 w-full max-w-md rounded-lg border border-border border-t-2 border-t-brand bg-surface p-6 sm:p-8">
        <Outlet />
      </main>

      <p className="text-center text-xs text-ink-secondary">
        &copy; {new Date().getFullYear()} ShopSphere
      </p>
    </div>
  );
}
