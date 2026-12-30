import { Loader2 } from 'lucide-react';
import { cn } from '../../utils/format';

const VARIANT_CLASSES = {
  primary: 'bg-brand text-white hover:bg-brand-hover border border-transparent',
  secondary:
    'bg-surface text-navy border border-border hover:bg-surface-light hover:border-brand/30',
  navy: 'bg-navy text-white hover:bg-navy-hover border border-transparent',
  warm: 'bg-hero-brown text-white hover:bg-hero-brown-hover border border-transparent focus-visible:ring-hero-brown',
  warmOutline:
    'bg-surface/85 text-hero-brown border border-hero-border hover:bg-hero-beige-deep hover:border-hero-brown-soft focus-visible:ring-hero-brown',
  accent: 'bg-accent text-white hover:bg-accent-hover border border-transparent',
  ghost:
    'bg-transparent text-ink-secondary hover:text-navy hover:bg-surface-light border border-transparent',
  danger: 'bg-danger text-white hover:bg-danger-hover border border-transparent',
};

const SIZE_CLASSES = {
  sm: 'h-8 px-3 text-xs',
  md: 'h-10 px-4 text-sm',
  lg: 'h-11 px-5 text-sm',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  loading = false,
  disabled = false,
  fullWidth = false,
  className = '',
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2',
        'disabled:pointer-events-none disabled:opacity-50',
        VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary,
        SIZE_CLASSES[size] || SIZE_CLASSES.md,
        fullWidth && 'w-full',
        className
      )}
      {...props}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
      {children}
    </button>
  );
}
