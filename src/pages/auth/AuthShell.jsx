import { motion } from 'framer-motion';
import { FiTrendingUp, FiUsers, FiZap } from 'react-icons/fi';
import startupLogo from "../../assets/images/startup-logo.png";


const stats = [
  { icon: FiUsers, label: 'Founders & Investors', value: '4,200+' },
  { icon: FiTrendingUp, label: 'Funding Facilitated', value: '₹86Cr+' },
  { icon: FiZap, label: 'Active Startups', value: '900+' },
];

export default function AuthShell({ title, subtitle, children }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-primary-700 via-primary-500 to-secondary-500 p-10 text-white lg:flex">
        <div className="dot-grid absolute inset-0 text-white/20" />
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 flex items-center gap-2">
          <img
  src={startupLogo}
  alt="StartupConnect"
  className="h-10 w-10 object-contain"
/>
          <span className="font-display text-xl font-bold">StartupConnect</span>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="relative z-10 max-w-md">
          <h2 className="font-display text-4xl font-bold leading-tight">Where Ideas Meet Investment.</h2>
          <p className="mt-4 text-white/85">Founders pitch bold ideas. Investors discover them first. Every connection starts here.</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="relative z-10 grid grid-cols-3 gap-4">
          {stats.map((s) => (
            <div key={s.label} className="rounded-2xl bg-white/10 p-4 backdrop-blur-sm">
              <s.icon size={18} className="mb-2" />
              <p className="font-data text-lg font-semibold">{s.value}</p>
              <p className="text-xs text-white/75">{s.label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-sm">
          <div className="mb-8 lg:hidden flex items-center gap-2">
            <img
  src={startupLogo}
  alt="StartupConnect"
  className="h-10 w-10 object-contain"
/>
            <span className="font-display text-lg font-bold">StartupConnect</span>
          </div>
          <h1 className="font-display text-2xl font-bold">{title}</h1>
          <p className="mt-1 text-sm text-[var(--text-muted)]">{subtitle}</p>
          <div className="mt-6">{children}</div>
        </div>
      </div>
    </div>
  );
}
