import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiSearch, FiSun, FiMoon, FiBell, FiChevronDown, FiLogOut, FiSettings, FiUser, FiMenu } from 'react-icons/fi';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import startupLogo from "../../assets/images/startup-logo.png";

export default function Navbar({ onMenuClick }) {
  const { theme, toggleTheme } = useTheme();
  const { currentUser, logout } = useAuth();
  const { notifications } = useData();
  const [profileOpen, setProfileOpen] = useState(false);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const ref = useRef(null);

  const unread = notifications.filter((n) => n.userId === currentUser?.id && !n.read).length;

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setProfileOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const submitSearch = (e) => {
    e.preventDefault();
    navigate(`/investor/browse?q=${encodeURIComponent(query)}`);
  };

  return (
    <header className="glass sticky top-0 z-40 border-b border-[var(--border)]">
      <div className="flex h-16 items-center gap-3 px-4 sm:px-6">
        <button onClick={onMenuClick} className="rounded-lg p-2 hover:bg-black/5 dark:hover:bg-white/10 lg:hidden">
          <FiMenu size={20} />
        </button>

        <Link to="/" className="flex items-center gap-2 shrink-0">
          <img
  src={startupLogo}
  alt="StartupConnect"
  className="h-10 w-10 object-contain"
/>
          <span className="hidden font-display text-lg font-bold sm:block">StartupConnect</span>
        </Link>

        <form onSubmit={submitSearch} className="mx-2 hidden max-w-md flex-1 md:block">
          <div className="flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2">
            <FiSearch className="text-[var(--text-muted)]" size={16} />
            <input
              value={query} onChange={(e) => setQuery(e.target.value)}
              placeholder="Search startups, founders, industries..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-[var(--text-muted)]"
            />
          </div>
        </form>

        <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
          <button onClick={toggleTheme} className="rounded-xl p-2.5 text-[var(--text-muted)] hover:bg-black/5 dark:hover:bg-white/10 transition-colors" aria-label="Toggle theme">
            {theme === 'dark' ? <FiSun size={18} /> : <FiMoon size={18} />}
          </button>

          <Link to="/notifications" className="relative rounded-xl p-2.5 text-[var(--text-muted)] hover:bg-black/5 dark:hover:bg-white/10 transition-colors" aria-label="Notifications">
            <FiBell size={18} />
            {unread > 0 && (
              <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-accent-500 text-[10px] font-bold text-white">
                {unread > 9 ? '9+' : unread}
              </span>
            )}
          </Link>

          <div className="relative" ref={ref}>
            <button onClick={() => setProfileOpen((o) => !o)} className="flex items-center gap-2 rounded-xl p-1.5 pr-2 hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-500/15 font-display text-sm font-semibold text-primary-600 dark:text-primary-400">
                {currentUser?.name?.[0]?.toUpperCase()}
              </span>
              <FiChevronDown size={14} className="hidden text-[var(--text-muted)] sm:block" />
            </button>

            {profileOpen && (
              <div className="absolute right-0 mt-2 w-56 overflow-hidden rounded-xl card-surface shadow-xl animate-fade-up">
                <div className="border-b border-[var(--border)] px-4 py-3">
                  <p className="truncate text-sm font-semibold">{currentUser?.name}</p>
                  <p className="truncate text-xs text-[var(--text-muted)] capitalize">{currentUser?.role}</p>
                </div>
                <Link to="/profile" onClick={() => setProfileOpen(false)} className="flex items-center gap-2 px-4 py-2.5 text-sm hover:bg-black/5 dark:hover:bg-white/10">
                  <FiUser size={15} /> Profile
                </Link>
                <Link to="/settings" onClick={() => setProfileOpen(false)} className="flex items-center gap-2 px-4 py-2.5 text-sm hover:bg-black/5 dark:hover:bg-white/10">
                  <FiSettings size={15} /> Settings
                </Link>
                <button
                  onClick={() => { logout(); navigate('/login'); }}
                  className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-red-500 hover:bg-red-500/10"
                >
                  <FiLogOut size={15} /> Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
