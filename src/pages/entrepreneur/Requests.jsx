import { FiInbox, FiCheck, FiX, FiClock } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import EmptyState from '../../components/ui/EmptyState';

export default function EntrepreneurRequests() {
  const { currentUser } = useAuth();
  const { requests, startups, respondToRequest } = useData();
  const myRequests = requests.filter((r) => r.ownerId === currentUser.id).sort((a, b) => new Date(b.date) - new Date(a.date));

  const toneFor = { Pending: 'accent', Accepted: 'success', Rejected: 'danger' };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold">Investor Requests</h1>
        <p className="text-sm text-[var(--text-muted)]">Respond to investors interested in your startups.</p>
      </div>

      {myRequests.length === 0 ? (
        <EmptyState icon={FiInbox} title="No requests yet" message="When investors show interest in your startups, requests will appear here." />
      ) : (
        <div className="space-y-4">
          {myRequests.map((r) => {
            const startup = startups.find((s) => s.id === r.startupId);
            return (
              <Card key={r.id} className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-display font-semibold">{r.investorName}</p>
                    {r.investorCompany && <span className="text-sm text-[var(--text-muted)]">· {r.investorCompany}</span>}
                    <Badge tone={toneFor[r.status]}>{r.status}</Badge>
                  </div>
                  <p className="mt-1 text-sm text-[var(--text-muted)]">Interested in <span className="font-medium text-[var(--text)]">{startup?.startupName}</span>{r.investmentRange && ` · ${r.investmentRange}`}</p>
                  {r.message && <p className="mt-2 rounded-lg bg-black/[0.03] dark:bg-white/5 p-3 text-sm">{r.message}</p>}
                  <p className="mt-2 flex items-center gap-1 text-xs text-[var(--text-muted)]"><FiClock size={11} /> {new Date(r.date).toLocaleDateString()}</p>
                </div>
                {r.status === 'Pending' && (
                  <div className="flex gap-2 shrink-0">
                    <Button size="sm" variant="secondary" icon={FiCheck} onClick={() => respondToRequest(r.id, 'Accepted')}>Accept</Button>
                    <Button size="sm" variant="outline" icon={FiX} onClick={() => respondToRequest(r.id, 'Rejected')}>Reject</Button>
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
