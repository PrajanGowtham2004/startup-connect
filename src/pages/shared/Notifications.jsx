import { FiBell, FiCheckCircle } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import EmptyState from '../../components/ui/EmptyState';

export default function Notifications() {
  const { currentUser } = useAuth();
  const { notifications, markAllRead, markRead } = useData();
  const mine = notifications.filter((n) => n.userId === currentUser.id).sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold">Notifications</h1>
          <p className="text-sm text-[var(--text-muted)]">Stay up to date on activity across your account.</p>
        </div>
        {mine.some((n) => !n.read) && <Button variant="outline" size="sm" icon={FiCheckCircle} onClick={markAllRead}>Mark all as read</Button>}
      </div>

      {mine.length === 0 ? (
        <EmptyState icon={FiBell} title="No notifications" message="You're all caught up. New activity will show up here." />
      ) : (
        <div className="space-y-2">
          {mine.map((n) => (
            <Card key={n.id} onClick={() => markRead(n.id)} className={`flex cursor-pointer items-start gap-3 p-4 transition-colors ${!n.read ? 'border-l-4 border-l-primary-500' : ''}`}>
              <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${n.read ? 'bg-transparent' : 'bg-accent-500'}`} />
              <div className="flex-1">
                <p className="text-sm font-medium">{n.title}</p>
                <p className="text-sm text-[var(--text-muted)]">{n.message}</p>
                <p className="mt-1 text-xs text-[var(--text-muted)]">{new Date(n.date).toLocaleString()}</p>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
