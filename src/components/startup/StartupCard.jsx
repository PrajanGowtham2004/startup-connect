import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiBookmark, FiMapPin, FiEye, FiTrendingUp } from 'react-icons/fi';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import FundingRing from '../ui/FundingRing';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';

export default function StartupCard({ startup, index = 0 }) {
  const { currentUser } = useAuth();
  const { isBookmarked, toggleBookmark } = useData();
  const bookmarked = currentUser?.role === 'investor' && isBookmarked(startup.id, currentUser.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.4) }}
    >
      <Card hover className="group relative flex h-full flex-col p-5">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500/15 to-secondary-500/15 font-display text-lg font-bold text-primary-600 dark:text-primary-400">
              {startup.startupName[0]}
            </span>
            <div>
              <Link to={`/startup/${startup.id}`} className="font-display text-base font-semibold hover:text-primary-500 transition-colors">
                {startup.startupName}
              </Link>
              <p className="text-xs text-[var(--text-muted)]">{startup.founderName}</p>
            </div>
          </div>
          {currentUser?.role === 'investor' && (
            <button
              onClick={() => toggleBookmark(startup.id)}
              className={`rounded-lg p-2 transition-colors ${bookmarked ? 'bg-accent-500/15 text-accent-500' : 'text-[var(--text-muted)] hover:bg-black/5 dark:hover:bg-white/10'}`}
              aria-label="Bookmark"
            >
              <FiBookmark size={16} className={bookmarked ? 'fill-current' : ''} />
            </button>
          )}
        </div>

        <p className="mt-3 line-clamp-2 text-sm text-[var(--text-muted)]">{startup.tagline}</p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          <Badge tone="primary">{startup.industry}</Badge>
          <Badge tone="secondary">{startup.stage}</Badge>
          {startup.status && <Badge tone="accent">{startup.status}</Badge>}
        </div>

        <div className="mt-4 flex items-center gap-3 border-t border-[var(--border)] pt-4">
          <FundingRing raised={startup.fundingRaised} goal={startup.fundingRequired} size={44} stroke={4} />
          <div className="flex-1 text-xs">
            <p className="font-data font-semibold">₹{Number(startup.fundingRaised).toLocaleString('en-IN')}</p>
            <p className="text-[var(--text-muted)]">of ₹{Number(startup.fundingRequired).toLocaleString('en-IN')} goal</p>
          </div>
          <div className="flex flex-col items-end gap-1 text-[11px] text-[var(--text-muted)]">
            <span className="flex items-center gap-1"><FiMapPin size={11} />{startup.location?.split(',')[0]}</span>
            <span className="flex items-center gap-1"><FiEye size={11} />{startup.views}</span>
          </div>
        </div>

        <Link
          to={`/startup/${startup.id}`}
          className="mt-4 flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border)] py-2 text-sm font-medium transition-colors group-hover:border-primary-500 group-hover:text-primary-500"
        >
          <FiTrendingUp size={14} /> View Details
        </Link>
      </Card>
    </motion.div>
  );
}
