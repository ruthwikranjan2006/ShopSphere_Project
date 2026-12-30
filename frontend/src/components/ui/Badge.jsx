import { cn } from '../../utils/format';

const TONE_MAP = {
  neutral: 'bg-surface-muted text-ink-secondary border-border',
  success: 'bg-success-soft text-success border-success-border',
  warning: 'bg-warning-soft text-warning border-warning-border',
  danger: 'bg-danger-soft text-danger border-danger-border',
  accent: 'bg-accent-soft text-accent border-accent-border',
  brand: 'bg-surface-light text-brand border-brand/25',
  highlight: 'bg-highlight-soft text-highlight-hover border-highlight-border',
};

const PLAIN_TONE_MAP = {
  neutral: 'text-ink-secondary',
  success: 'text-success',
  warning: 'text-warning',
  danger: 'text-danger',
  accent: 'text-accent',
  brand: 'text-brand',
  highlight: 'text-highlight',
};

export default function Badge({ children, tone = 'neutral', plain = false, className = '' }) {
  if (plain) {
    return (
      <span
        className={cn(
          'text-xs font-medium',
          PLAIN_TONE_MAP[tone] || PLAIN_TONE_MAP.neutral,
          className
        )}
      >
        {children}
      </span>
    );
  }

  return (
    <span
      className={cn(
        'inline-flex items-center rounded border px-2 py-0.5 text-[11px] font-medium leading-4',
        TONE_MAP[tone] || TONE_MAP.neutral,
        className
      )}
    >
      {children}
    </span>
  );
}
