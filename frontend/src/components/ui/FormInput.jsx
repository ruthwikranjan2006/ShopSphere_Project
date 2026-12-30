import { cn } from '../../utils/format';

const baseFieldClass =
  'w-full rounded-md border border-border bg-surface px-3 text-sm text-ink placeholder:text-ink-muted transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/15 disabled:bg-surface-muted disabled:text-ink-secondary';

export function FormInput({
  id,
  label,
  error,
  hint,
  required = false,
  className = '',
  ...props
}) {
  const inputId = id || props.name;
  return (
    <div className={cn('space-y-1.5', className)}>
      {label && (
        <label htmlFor={inputId} className="block text-xs font-medium text-ink">
          {label}
          {required && <span className="ml-0.5 text-danger">*</span>}
        </label>
      )}
      <input
        id={inputId}
        aria-invalid={Boolean(error)}
        className={cn(
          baseFieldClass,
          'h-10',
          error && 'border-danger focus:border-danger focus:ring-danger/15'
        )}
        {...props}
      />
      {error ? (
        <p className="text-xs text-danger">{error}</p>
      ) : hint ? (
        <p className="text-xs text-ink-secondary">{hint}</p>
      ) : null}
    </div>
  );
}

export function SelectInput({
  id,
  label,
  error,
  options = [],
  required = false,
  className = '',
  ...props
}) {
  const selectId = id || props.name;
  return (
    <div className={cn('space-y-1.5', className)}>
      {label && (
        <label htmlFor={selectId} className="block text-xs font-medium text-ink">
          {label}
          {required && <span className="ml-0.5 text-danger">*</span>}
        </label>
      )}
      <select
        id={selectId}
        aria-invalid={Boolean(error)}
        className={cn(
          baseFieldClass,
          'h-10',
          error && 'border-danger focus:border-danger focus:ring-danger/15'
        )}
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && <p className="text-xs text-danger">{error}</p>}
    </div>
  );
}

export function TextareaInput({
  id,
  label,
  error,
  required = false,
  rows = 4,
  className = '',
  ...props
}) {
  const areaId = id || props.name;
  return (
    <div className={cn('space-y-1.5', className)}>
      {label && (
        <label htmlFor={areaId} className="block text-xs font-medium text-ink">
          {label}
          {required && <span className="ml-0.5 text-danger">*</span>}
        </label>
      )}
      <textarea
        id={areaId}
        rows={rows}
        aria-invalid={Boolean(error)}
        className={cn(
          baseFieldClass,
          'py-2.5',
          error && 'border-danger focus:border-danger focus:ring-danger/15'
        )}
        {...props}
      />
      {error && <p className="text-xs text-danger">{error}</p>}
    </div>
  );
}

export function CheckboxInput({ id, label, className = '', ...props }) {
  const checkId = id || props.name;
  return (
    <label htmlFor={checkId} className={cn('inline-flex items-center gap-2.5 text-sm text-ink', className)}>
      <input
        id={checkId}
        type="checkbox"
        className="h-4 w-4 rounded border-border-strong accent-brand text-brand focus:ring-brand"
        {...props}
      />
      <span>{label}</span>
    </label>
  );
}

export function RadioGroup({ name, label, options = [], value, onChange, className = '' }) {
  return (
    <fieldset className={cn('space-y-2', className)}>
      {label && <legend className="text-xs font-medium text-ink">{label}</legend>}
      <div className="space-y-2">
        {options.map((opt) => (
          <label
            key={opt.value}
            className={cn(
              'flex cursor-pointer items-start gap-3 rounded-md border p-3 text-sm transition-colors',
              value === opt.value
                ? 'border-brand bg-surface-light/60'
                : 'border-border bg-surface hover:border-brand/40'
            )}
          >
            <input
              type="radio"
              name={name}
              value={opt.value}
              checked={value === opt.value}
              onChange={(e) => onChange?.(e.target.value)}
              className="mt-0.5 h-4 w-4 border-border-strong accent-brand text-brand focus:ring-brand"
            />
            <div>
              <span className="block font-medium text-ink">{opt.label}</span>
              {opt.description && (
                <span className="mt-0.5 block text-xs text-ink-secondary">{opt.description}</span>
              )}
            </div>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default FormInput;
