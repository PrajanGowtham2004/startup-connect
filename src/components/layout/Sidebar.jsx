import { NavLink } from 'react-router-dom';
import {
  FiGrid, FiBriefcase, FiPlusCircle, FiInbox, FiCompass, FiBookmark,
  FiUserCheck, FiMessageSquare, FiBell, FiUser, FiSettings, FiX,
} from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';

const entrepreneurLinks = [
  { to: '/entrepreneur/dashboard', label: 'Dashboard', icon: FiGrid },
  { to: '/entrepreneur/startups', label: 'My Startups', icon: FiBriefcase },
  { to: '/entrepreneur/startups/new', label: 'Create Startup', icon: FiPlusCircle },
  { to: '/entrepreneur/requests', label: 'Investor Requests', icon: FiInbox },
  { to: '/notifications', label: 'Notifications', icon: FiBell },
  { to: '/messages', label: 'Messages', icon: FiMessageSquare },
  { to: '/profile', label: 'Profile', icon: FiUser },
  { to: '/settings', label: 'Settings', icon: FiSettings },
];

const investorLinks = [
  { to: '/investor/dashboard', label: 'Dashboard', icon: FiGrid },
  { to: '/investor/browse', label: 'Browse Startups', icon: FiCompass },
  { to: '/investor/saved', label: 'Saved Startups', icon: FiBookmark },
  { to: '/investor/requests', label: 'Connection Requests', icon: FiUserCheck },
  { to: '/notifications', label: 'Notifications', icon: FiBell },
  { to: '/messages', label: 'Messages', icon: FiMessageSquare },
  { to: '/profile', label: 'Profile', icon: FiUser },
  { to: '/settings', label: 'Settings', icon: FiSettings },
];

export default function Sidebar({ open, onClose }) {
  const { currentUser } = useAuth();
  const links = currentUser?.role === 'entrepreneur' ? entrepreneurLinks : investorLinks;

  return (
    <>
      {open && <div className="fixed inset-0 z-30 bg-black/40 lg:hidden" onClick={onClose} />}
      <aside className={`fixed z-40 flex h-[calc(100vh-4rem)] w-64 flex-col border-r border-[var(--border)] bg-[var(--bg)] p-3 transition-transform duration-300 lg:sticky lg:top-16 lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
        <button onClick={onClose} className="mb-2 self-end rounded-lg p-2 hover:bg-black/5 dark:hover:bg-white/10 lg:hidden">
          <FiX size={18} />
        </button>
        <nav className="flex flex-1 flex-col gap-1">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to} to={to} onClick={onClose} end={to.endsWith('dashboard')}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-primary-500/10 text-primary-600 dark:text-primary-400'
                    : 'text-[var(--text-muted)] hover:bg-black/5 hover:text-[var(--text)] dark:hover:bg-white/10'
                }`
              }
            >
              <Icon size={17} />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500 p-4 text-white">
          <p className="font-display text-sm font-semibold">Where Ideas Meet Investment</p>
          <p className="mt-1 text-xs text-white/80">Complete your profile to get discovered faster.</p>
        </div>
      </aside>
    </>
  );
}
