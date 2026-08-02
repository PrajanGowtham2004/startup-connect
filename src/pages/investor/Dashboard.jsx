import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiBookmark, FiSend, FiTrendingUp, FiCompass, FiUser } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import StatCard from '../../components/dashboard/StatCard';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { BarBreakdown } from '../../components/charts/AnalyticsChart';
import StartupCard from '../../components/startup/StartupCard';

export default function InvestorDashboard() {
  const { currentUser } = useAuth();
  const { startups, bookmarks, requests } = useData();

  const myBookmarks = bookmarks.filter((b) => b.investorId === currentUser.id);
  const myRequests = requests.filter((r) => r.investorId === currentUser.id);
  const savedStartups = startups.filter((s) => myBookmarks.some((b) => b.startupId === s.id));

  const interests = currentUser.interestedIndustries?.length ? currentUser.interestedIndustries : ['AI/ML', 'Fintech', 'Clean Energy'];
  const recommended = startups
    .filter((s) => interests.includes(s.industry) && !myBookmarks.some((b) => b.startupId === s.id))
    .slice(0, 3);

  const industryData = Object.entries(
    startups.reduce((acc, s) => { acc[s.industry] = (acc[s.industry] || 0) + 1; return acc; }, {})
  ).map(([label, value]) => ({ label, value }));

  const profileFields = ['bio', 'location', 'company', 'investmentRange'];
  const completion = Math.round((profileFields.filter((f) => currentUser[f]).length / profileFields.length) * 100);

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold">Welcome back, {currentUser.name.split(' ')[0]}</h1>
          <p className="text-sm text-[var(--text-muted)]">Discover your next investment opportunity.</p>
        </div>
        <Button as={Link} to="/investor/browse" icon={FiCompass}>Browse Startups</Button>
      </motion.div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard icon={FiBookmark} label="Total Saved" value={myBookmarks.length} tone="primary" index={0} />
        <StatCard icon={FiSend} label="Requests Sent" value={myRequests.length} tone="secondary" index={1} />
        <StatCard icon={FiTrendingUp} label="Investment Interests" value={interests.length} tone="accent" index={2} />
        <StatCard icon={FiUser} label="Profile Complete" value={`${completion}%`} tone="primary" index={3} />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="p-5 lg:col-span-2">
          <h2 className="mb-4 font-display font-semibold">Startups by Industry</h2>
          <BarBreakdown data={industryData} />
        </Card>
        <Card className="p-5">
          <h2 className="mb-3 font-display font-semibold">Industries Interested</h2>
          <div className="flex flex-wrap gap-2">
            {interests.map((i) => <span key={i} className="rounded-full bg-primary-500/10 px-3 py-1.5 text-xs font-medium text-primary-600 dark:text-primary-400">{i}</span>)}
          </div>
          <Button as={Link} to="/settings" variant="outline" size="sm" className="mt-4 w-full">Update Interests</Button>
        </Card>
      </div>

      {recommended.length > 0 && (
        <div>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold">Recommended For You</h2>
            <Link to="/investor/browse" className="text-sm font-medium text-primary-500 hover:underline">See all</Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recommended.map((s, i) => <StartupCard key={s.id} startup={s} index={i} />)}
          </div>
        </div>
      )}
    </div>
  );
}
