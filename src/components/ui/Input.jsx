export function Field({ label, hint, error, children, required }) {
  return (
    <label className="block">
      {label && (
        <span className="mb-1.5 block text-sm font-medium text-[var(--text)]">
          {label} {required && <span className="text-red-500">*</span>}
        </span>
      )}
      {children}
      {hint && !error && <span className="mt-1 block text-xs text-[var(--text-muted)]">{hint}</span>}
      {error && <span className="mt-1 block text-xs text-red-500">{error}</span>}
    </label>
  );
}

const base = 'w-full rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] outline-none transition-all focus:border-primary-500 focus:ring-4 focus:ring-primary-500/15';

export function Input({ className = '', ...props }) {
  return (
    <input
      {...props}
      className={`${base} ${className}`}
    />
  );
}

export function Textarea(props) {
  return <textarea className={`${base} resize-none`} rows={4} {...props} />;
}

export function Select({ children, ...props }) {
  return <select className={base} {...props}>{children}</select>;
}
