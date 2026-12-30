import { Loader2 } from 'lucide-react';

export function LoadingSpinner({ label = 'Loading...', className = '' }) {
  return (
    <div className={`flex flex-col items-center justify-center py-12 text-ink-secondary ${className}`}>
      <Loader2 className="h-5 w-5 animate-spin text-brand" aria-hidden="true" />
      <p className="mt-2.5 text-xs font-medium">{label}</p>
    </div>
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="aspect-[4/5] w-full rounded-md bg-surface-muted" />
      <div className="mt-3 h-4 w-3/4 rounded bg-surface-muted" />
      <div className="mt-2 h-3.5 w-1/3 rounded bg-surface-muted" />
    </div>
  );
}

export default LoadingSpinner;
