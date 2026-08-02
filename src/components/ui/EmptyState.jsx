import { motion } from 'framer-motion';

export default function EmptyState({ icon: Icon, title, message, action }) {
  return (
    <div className="relative flex flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--border)] py-16 px-6 text-center overflow-hidden">
      <div className="dot-grid absolute inset-0" />
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
        className="relative z-10 mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-500/10 text-primary-500"
      >
        {Icon && <Icon size={28} />}
      </motion.div>
      <h3 className="relative z-10 font-display text-lg font-semibold">{title}</h3>
      <p className="relative z-10 mt-1 max-w-sm text-sm text-[var(--text-muted)]">{message}</p>
      {action && <div className="relative z-10 mt-5">{action}</div>}
    </div>
  );
}
