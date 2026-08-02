import { motion } from 'framer-motion';
import Card from '../ui/Card';

export default function StatCard({ icon: Icon, label, value, tone = 'primary', index = 0 }) {
  const tones = {
    primary: 'bg-primary-500/10 text-primary-600 dark:text-primary-400',
    secondary: 'bg-secondary-500/10 text-secondary-600 dark:text-secondary-400',
    accent: 'bg-accent-500/10 text-accent-600 dark:text-accent-400',
  };
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05, duration: 0.35 }}>
      <Card className="flex items-center gap-4 p-5">
        <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${tones[tone]}`}>
          <Icon size={20} />
        </span>
        <div>
          <p className="font-data text-2xl font-semibold">{value}</p>
          <p className="text-xs text-[var(--text-muted)]">{label}</p>
        </div>
      </Card>
    </motion.div>
  );
}
