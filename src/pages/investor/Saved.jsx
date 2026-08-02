import { FiBookmark } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import StartupCard from '../../components/startup/StartupCard';
import EmptyState from '../../components/ui/EmptyState';
import Button from '../../components/ui/Button';
import { Link } from 'react-router-dom';

export default function Saved() {
  const { currentUser } = useAuth();
  const { startups, bookmarks } = useData();
  const saved = startups.filter((s) => bookmarks.some((b) => b.startupId === s.id && b.investorId === currentUser.id));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold">Saved Startups</h1>
        <p className="text-sm text-[var(--text-muted)]">Startups you've bookmarked for later.</p>
      </div>

      {saved.length === 0 ? (
        <EmptyState icon={FiBookmark} title="No saved startups yet" message="Bookmark startups while browsing to keep track of ones you like." action={<Button as={Link} to="/investor/browse">Browse Startups</Button>} />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {saved.map((s, i) => <StartupCard key={s.id} startup={s} index={i} />)}
        </div>
      )}
    </div>
  );
}
