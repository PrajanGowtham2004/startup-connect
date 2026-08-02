const tones = {
  primary: 'bg-primary-500/10 text-primary-600 dark:text-primary-400',
  secondary: 'bg-secondary-500/10 text-secondary-600 dark:text-secondary-400',
  accent: 'bg-accent-500/10 text-accent-600 dark:text-accent-400',
  neutral: 'bg-black/5 dark:bg-white/10 text-[var(--text-muted)]',
  success: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  danger: 'bg-red-500/10 text-red-600 dark:text-red-400',
};

export default function Badge({ children, tone = 'neutral', className = '' }) {
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${tones[tone]} ${className}`}>
      {children}
    </span>
  );
}
