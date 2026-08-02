import { Link } from 'react-router-dom';
import { FiPlusCircle, FiEdit2, FiTrash2, FiBriefcase, FiEye } from 'react-icons/fi';
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import FundingRing from '../../components/ui/FundingRing';
import EmptyState from '../../components/ui/EmptyState';
import Modal from '../../components/ui/Modal';

export default function MyStartups() {
  const { currentUser } = useAuth();
  const { startups, deleteStartup } = useData();
  const [confirmId, setConfirmId] = useState(null);
  const mine = startups.filter((s) => s.ownerId === currentUser.id);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold">My Startups</h1>
          <p className="text-sm text-[var(--text-muted)]">Manage all your listed startups.</p>
        </div>
        <Button as={Link} to="/entrepreneur/startups/new" icon={FiPlusCircle}>Create Startup</Button>
      </div>

      {mine.length === 0 ? (
        <EmptyState icon={FiBriefcase} title="No startups yet" message="Create your first listing to get in front of investors." action={<Button as={Link} to="/entrepreneur/startups/new" icon={FiPlusCircle}>Create Startup</Button>} />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {mine.map((s) => (
            <Card key={s.id} hover className="flex flex-col p-5">
              <div className="flex items-start justify-between">
                <Link to={`/startup/${s.id}`} className="font-display font-semibold hover:text-primary-500">{s.startupName}</Link>
                <FundingRing raised={s.fundingRaised} goal={s.fundingRequired} size={40} stroke={4} />
              </div>
              <p className="mt-1 line-clamp-2 text-sm text-[var(--text-muted)]">{s.tagline}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                <Badge tone="primary">{s.industry}</Badge>
                <Badge tone="accent">{s.status}</Badge>
              </div>
              <div className="mt-3 flex items-center gap-1 text-xs text-[var(--text-muted)]"><FiEye size={12} /> {s.views} views · {s.bookmarksCount} saves</div>
              <div className="mt-4 flex gap-2 border-t border-[var(--border)] pt-4">
                <Button as={Link} to={`/entrepreneur/startups/${s.id}/edit`} variant="outline" size="sm" className="flex-1" icon={FiEdit2}>Edit</Button>
                <Button variant="danger" size="sm" className="flex-1" icon={FiTrash2} onClick={() => setConfirmId(s.id)}>Delete</Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal open={!!confirmId} onClose={() => setConfirmId(null)} title="Delete startup?" maxWidth="max-w-sm">
        <p className="text-sm text-[var(--text-muted)]">This will permanently remove the startup listing and its bookmarks. This can't be undone.</p>
        <div className="mt-5 flex justify-end gap-3">
          <Button variant="outline" onClick={() => setConfirmId(null)}>Cancel</Button>
          <Button variant="danger" onClick={() => { deleteStartup(confirmId); setConfirmId(null); }}>Delete</Button>
        </div>
      </Modal>
    </div>
  );
}
