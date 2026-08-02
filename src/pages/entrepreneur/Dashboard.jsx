import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiBriefcase, FiInbox, FiBookmark, FiTarget, FiPlusCircle, FiEye, FiUser } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import StatCard from '../../components/dashboard/StatCard';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import { TrendChart } from '../../components/charts/AnalyticsChart';
import EmptyState from '../../components/ui/EmptyState';

export default function EntrepreneurDashboard() {
  const { currentUser } = useAuth();
  const { startups, requests, notifications, messages } = useData();

  const myStartups = startups.filter((s) => s.ownerId === currentUser.id);
  const myRequests = requests.filter((r) => r.ownerId === currentUser.id);
  const totalBookmarks = myStartups.reduce((sum, s) => sum + (s.bookmarksCount || 0), 0);
  const totalViews = myStartups.reduce((sum, s) => sum + (s.views || 0), 0);
  const fundingGoal = myStartups.reduce((sum, s) => sum + (s.fundingRequired || 0), 0);
  const fundingRaised = myStartups.reduce((sum, s) => sum + (s.fundingRaised || 0), 0);
  const profileFields = ['bio', 'location', 'website', 'linkedin', 'experience'];
  const completion = Math.round((profileFields.filter((f) => currentUser[f]).length / profileFields.length) * 100);

  const recentNotifs = notifications.filter((n) => n.userId === currentUser.id).slice(0, 4);
  const recentMsgs = messages.filter((m) => m.receiverId === currentUser.id).slice(-3).reverse();

  const chartData = myStartups.length
    ? myStartups.map((s) => ({ label: s.startupName.slice(0, 8), value: s.views }))
    : [{ label: 'No data', value: 0 }];

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold">Welcome back, {currentUser.name.split(' ')[0]}</h1>
          <p className="text-sm text-[var(--text-muted)]">Here's how your startups are performing today.</p>
        </div>
        <Button as={Link} to="/entrepreneur/startups/new" icon={FiPlusCircle}>Create Startup</Button>
      </motion.div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard icon={FiBriefcase} label="Total Startups" value={myStartups.length} tone="primary" index={0} />
        <StatCard icon={FiInbox} label="Investor Requests" value={myRequests.length} tone="secondary" index={1} />
        <StatCard icon={FiBookmark} label="Bookmarks Received" value={totalBookmarks} tone="accent" index={2} />
        <StatCard icon={FiEye} label="Total Views" value={totalViews} tone="primary" index={3} />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="p-5 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display font-semibold">Views by Startup</h2>
            <Badge tone="primary">Analytics</Badge>
          </div>
          <TrendChart data={chartData} />
        </Card>

        <Card className="p-5">
          <h2 className="mb-4 font-display font-semibold">Funding Goal Progress</h2>
          <div className="mb-2 flex items-baseline justify-between font-data text-sm">
            <span>₹{fundingRaised.toLocaleString('en-IN')}</span>
            <span className="text-[var(--text-muted)]">of ₹{fundingGoal.toLocaleString('en-IN')}</span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-black/5 dark:bg-white/10">
            <div className="h-full rounded-full bg-gradient-to-r from-primary-500 to-secondary-500" style={{ width: `${fundingGoal ? Math.min(100, (fundingRaised / fundingGoal) * 100) : 0}%` }} />
          </div>

          <h3 className="mb-2 mt-6 flex items-center gap-2 font-display text-sm font-semibold"><FiTarget size={14} /> Profile Completion</h3>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-black/5 dark:bg-white/10">
            <div className="h-full rounded-full bg-accent-500" style={{ width: `${completion}%` }} />
          </div>
          <p className="mt-1 text-xs text-[var(--text-muted)]">{completion}% complete</p>
          {completion < 100 && <Button as={Link} to="/profile" variant="outline" size="sm" className="mt-3 w-full" icon={FiUser}>Complete Profile</Button>}
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-5">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-display font-semibold">Recent Notifications</h2>
            <Link to="/notifications" className="text-xs font-medium text-primary-500 hover:underline">View all</Link>
          </div>
          {recentNotifs.length === 0 ? (
            <p className="py-6 text-center text-sm text-[var(--text-muted)]">Nothing new yet.</p>
          ) : (
            <ul className="space-y-3">
              {recentNotifs.map((n) => (
                <li key={n.id} className="flex items-start gap-3 text-sm">
                  <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${n.read ? 'bg-transparent' : 'bg-accent-500'}`} />
                  <div>
                    <p className="font-medium">{n.title}</p>
                    <p className="text-xs text-[var(--text-muted)]">{n.message}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card className="p-5">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-display font-semibold">Recent Messages</h2>
            <Link to="/messages" className="text-xs font-medium text-primary-500 hover:underline">View all</Link>
          </div>
          {recentMsgs.length === 0 ? (
            <p className="py-6 text-center text-sm text-[var(--text-muted)]">No messages yet.</p>
          ) : (
            <ul className="space-y-3">
              {recentMsgs.map((m) => (
                <li key={m.id} className="text-sm">
                  <p className="line-clamp-1 text-[var(--text-muted)]">{m.text}</p>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      {myStartups.length === 0 && (
        <EmptyState
          icon={FiBriefcase}
          title="You haven't listed a startup yet"
          message="Create your first startup profile to start attracting investors."
          action={<Button as={Link} to="/entrepreneur/startups/new" icon={FiPlusCircle}>Create Startup</Button>}
        />
      )}
    </div>
  );
}
