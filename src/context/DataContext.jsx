import { createContext, useContext, useEffect, useState } from 'react';
import { getItem, setItem, uid } from '../utils/storage';
import { seedStartups } from '../data/seed';
import { useAuth } from './AuthContext';
import toast from 'react-hot-toast';

const DataContext = createContext(null);

export function DataProvider({ children }) {
  const { currentUser } = useAuth();
  const [startups, setStartups] = useState(() => getItem('startups', seedStartups));
  const [bookmarks, setBookmarks] = useState(() => getItem('bookmarks', []));
  const [requests, setRequests] = useState(() => getItem('requests', []));
  const [notifications, setNotifications] = useState(() => getItem('notifications', []));
  const [messages, setMessages] = useState(() => getItem('messages', []));

  useEffect(() => setItem('startups', startups), [startups]);
  useEffect(() => setItem('bookmarks', bookmarks), [bookmarks]);
  useEffect(() => setItem('requests', requests), [requests]);
  useEffect(() => setItem('notifications', notifications), [notifications]);
  useEffect(() => setItem('messages', messages), [messages]);
  // Sync messages between browser tabs
useEffect(() => {
  const handleStorageChange = (event) => {
    if (event.key === 'sc_messages' && event.newValue) {
      setMessages(JSON.parse(event.newValue));
    }
  };

  window.addEventListener('storage', handleStorageChange);

  return () => {
    window.removeEventListener('storage', handleStorageChange);
  };
}, []);

  const notify = (userId, title, message) => {
    setNotifications((n) => [{ id: uid('n'), userId, title, message, read: false, date: new Date().toISOString() }, ...n]);
  };

  // ---- Startups CRUD ----
  const createStartup = (data) => {
    const startup = {
      id: uid('s'), ownerId: currentUser.id, views: 0, bookmarksCount: 0,
      status: 'Looking for Investors', images: [], tags: [], ...data,
    };
    setStartups((s) => [startup, ...s]);
    toast.success('Startup created!');
    return startup;
  };

  const updateStartup = (id, updates) => {
    setStartups((s) => s.map((st) => (st.id === id ? { ...st, ...updates } : st)));
    toast.success('Startup updated!');
  };

  const deleteStartup = (id) => {
    setStartups((s) => s.filter((st) => st.id !== id));
    setBookmarks((b) => b.filter((bm) => bm.startupId !== id));
    toast.success('Startup deleted.');
  };

  const incrementViews = (id) => {
    setStartups((s) => s.map((st) => (st.id === id ? { ...st, views: (st.views || 0) + 1 } : st)));
  };

  // ---- Bookmarks ----
  const isBookmarked = (startupId, investorId) =>
    bookmarks.some((b) => b.startupId === startupId && b.investorId === investorId);

  const toggleBookmark = (startupId) => {
    if (!currentUser) return;
    const exists = isBookmarked(startupId, currentUser.id);
    if (exists) {
      setBookmarks((b) => b.filter((bm) => !(bm.startupId === startupId && bm.investorId === currentUser.id)));
      setStartups((s) => s.map((st) => (st.id === startupId ? { ...st, bookmarksCount: Math.max(0, (st.bookmarksCount || 1) - 1) } : st)));
      toast('Removed from saved.', { icon: '🔖' });
    } else {
      setBookmarks((b) => [...b, { investorId: currentUser.id, startupId, id: uid('bm') }]);
      setStartups((s) => s.map((st) => (st.id === startupId ? { ...st, bookmarksCount: (st.bookmarksCount || 0) + 1 } : st)));
      const startup = startups.find((s) => s.id === startupId);
      if (startup) notify(startup.ownerId, 'Startup bookmarked', `${currentUser.name} bookmarked ${startup.startupName}.`);
      toast.success('Saved to bookmarks!');
    }
  };

  // ---- Investor interest requests ----
  const sendRequest = (startupId, message) => {
    const startup = startups.find((s) => s.id === startupId);
    if (!startup) return;
    const req = {
      id: uid('r'), investorId: currentUser.id, startupId, ownerId: startup.ownerId,
      investorName: currentUser.name, investorCompany: currentUser.company || '',
      investmentRange: currentUser.investmentRange || '', message, status: 'Pending',
      date: new Date().toISOString(),
    };
    setRequests((r) => [req, ...r]);
    notify(startup.ownerId, 'Investor showed interest', `${currentUser.name} is interested in ${startup.startupName}.`);
    toast.success('Interest request sent!');
  };

  const respondToRequest = (requestId, status) => {
    setRequests((r) => r.map((req) => (req.id === requestId ? { ...req, status } : req)));
    const req = requests.find((r) => r.id === requestId);
    if (req) notify(req.investorId, `Request ${status.toLowerCase()}`, `Your request was ${status.toLowerCase()}.`);
    toast.success(`Request ${status.toLowerCase()}.`);
  };

  // ---- Notifications ----
  const markAllRead = () => setNotifications((n) => n.map((x) => ({ ...x, read: true })));
  const markRead = (id) => setNotifications((n) => n.map((x) => (x.id === id ? { ...x, read: true } : x)));

  // ---- Messages ----
  const sendMessage = (receiverId, text) => {
    setMessages((m) => [...m, { id: uid('msg'), senderId: currentUser.id, receiverId, text, timestamp: new Date().toISOString() }]);
  };

  const value = {
    startups, bookmarks, requests, notifications, messages,
    createStartup, updateStartup, deleteStartup, incrementViews,
    isBookmarked, toggleBookmark, sendRequest, respondToRequest,
    markAllRead, markRead, sendMessage, notify,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used within DataProvider');
  return ctx;
}
