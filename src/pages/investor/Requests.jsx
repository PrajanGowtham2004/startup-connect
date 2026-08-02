import { FiUserCheck, FiClock } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import EmptyState from '../../components/ui/EmptyState';
import { Link } from 'react-router-dom';

export default function InvestorRequests() {
  const { currentUser } = useAuth();
  const { requests, startups } = useData();
  const mine = requests.filter((r) => r.investorId === currentUser.id).sort((a, b) => new Date(b.date) - new Date(a.date));
  const toneFor = { Pending: 'accent', Accepted: 'success', Rejected: 'danger' };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold">Connection Requests</h1>
        <p className="text-sm text-[var(--text-muted)]">Track the interest requests you've sent to founders.</p>
      </div>

      {mine.length === 0 ? (
        <EmptyState icon={FiUserCheck} title="No requests sent yet" message="Show interest in a startup's details page to send a request." />
      ) : (
        <div className="space-y-4">
          {mine.map((r) => {
            const startup = startups.find((s) => s.id === r.startupId);
            return (
              <Card key={r.id} className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <Link to={`/startup/${startup?.id}`} className="font-display font-semibold hover:text-primary-500">{startup?.startupName}</Link>
                    <Badge tone={toneFor[r.status]}>{r.status}</Badge>
                  </div>
                  {r.message && <p className="mt-2 rounded-lg bg-black/[0.03] dark:bg-white/5 p-3 text-sm text-[var(--text-muted)]">{r.message}</p>}
                  <p className="mt-2 flex items-center gap-1 text-xs text-[var(--text-muted)]"><FiClock size={11} /> {new Date(r.date).toLocaleDateString()}</p>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
