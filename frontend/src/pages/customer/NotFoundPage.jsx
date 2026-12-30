import { Link } from 'react-router-dom';
import Button from '../../components/ui/Button';

export default function NotFoundPage() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
      <p className="text-xs font-semibold uppercase tracking-widest text-accent">404</p>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight text-navy">
        Page not found
      </h1>
      <p className="mt-2 text-sm text-ink-secondary">
        The page you requested could not be found or has moved.
      </p>
      <Link to="/" className="mt-6">
        <Button>Return to Home</Button>
      </Link>
    </div>
  );
}
