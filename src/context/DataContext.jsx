import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import toast from 'react-hot-toast';
import { useAuth } from './AuthContext';
import {
  startupsApi,
  requestsApi,
  messagesApi,
  notificationsApi,
} from '../services/api';

const DataContext = createContext(null);

export function DataProvider({ children }) {
  const { currentUser } = useAuth();
  const [startups, setStartups] = useState([]);
  const [bookmarks, setBookmarks] = useState([]);
  const [requests, setRequests] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    try {
      const startupsData = await startupsApi.getAll();
      setStartups(startupsData || []);

      if (currentUser) {
        const [reqs, notifs, msgs] = await Promise.all([
          requestsApi.getAll().catch(() => []),
          notificationsApi.getAll().catch(() => []),
          messagesApi.getAll().catch(() => []),
        ]);

        setRequests(reqs || []);
        setNotifications(notifs || []);
        setMessages(msgs || []);

        if (currentUser.role === 'investor') {
          const bms = await startupsApi.getBookmarks().catch(() => []);
          setBookmarks(bms || []);
        }
      }
    } catch (err) {
      console.warn('[DataContext] Failed to fetch data from backend:', err.message);
    } finally {
      setLoading(false);
    }
  }, [currentUser]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Startups CRUD
  const createStartup = async (data) => {
    try {
      const created = await startupsApi.create(data);
      setStartups((prev) => [created, ...prev]);
      toast.success('Startup created!');
      return created;
    } catch (err) {
      toast.error(err.message || 'Failed to create startup.');
      throw err;
    }
  };

  const updateStartup = async (id, updates) => {
    try {
      const updated = await startupsApi.update(id, updates);
      setStartups((prev) => prev.map((s) => (s.id === id ? updated : s)));
      toast.success('Startup updated!');
      return updated;
    } catch (err) {
      toast.error(err.message || 'Failed to update startup.');
      throw err;
    }
  };

  const deleteStartup = async (id) => {
    try {
      await startupsApi.delete(id);
      setStartups((prev) => prev.filter((s) => s.id !== id));
      setBookmarks((prev) => prev.filter((b) => b.startupId !== id));
      toast.success('Startup deleted.');
    } catch (err) {
      toast.error(err.message || 'Failed to delete startup.');
      throw err;
    }
  };

  const incrementViews = async (id) => {
    try {
      const res = await startupsApi.incrementViews(id);
      setStartups((prev) =>
        prev.map((s) => (s.id === id ? { ...s, views: res.views } : s))
      );
    } catch {
      // silently fail if view counter couldn't update
    }
  };

  // Bookmarks
  const isBookmarked = (startupId, investorId) => {
    return bookmarks.some(
      (b) => b.startupId === startupId && (b.investorId === investorId || !investorId)
    );
  };

  const toggleBookmark = async (startupId) => {
    if (!currentUser) return;
    try {
      const res = await startupsApi.toggleBookmark(startupId);
      if (res.bookmarked) {
        setBookmarks((prev) => [...prev, { id: 'bm_' + Date.now(), startupId, investorId: currentUser.id }]);
        setStartups((prev) =>
          prev.map((s) => (s.id === startupId ? { ...s, bookmarksCount: res.bookmarksCount } : s))
        );
        toast.success('Saved to bookmarks!');
      } else {
        setBookmarks((prev) => prev.filter((b) => b.startupId !== startupId));
        setStartups((prev) =>
          prev.map((s) => (s.id === startupId ? { ...s, bookmarksCount: res.bookmarksCount } : s))
        );
        toast('Removed from saved.', { icon: '🔖' });
      }
    } catch (err) {
      toast.error(err.message || 'Failed to update bookmark.');
    }
  };

  // Requests
  const sendRequest = async (startupId, message) => {
    try {
      const newReq = await requestsApi.create({ startupId, message });
      setRequests((prev) => [newReq, ...prev]);
      toast.success('Interest request sent!');
    } catch (err) {
      toast.error(err.message || 'Failed to send request.');
    }
  };

  const respondToRequest = async (requestId, status) => {
    try {
      const updated = await requestsApi.updateStatus(requestId, status);
      setRequests((prev) => prev.map((r) => (r.id === requestId ? updated : r)));
      toast.success(`Request ${status.toLowerCase()}.`);
    } catch (err) {
      toast.error(err.message || 'Failed to update request.');
    }
  };

  // Notifications
  const markAllRead = async () => {
    try {
      await notificationsApi.markAllRead();
      setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    } catch {
      // ignore
    }
  };

  const markRead = async (id) => {
    try {
      await notificationsApi.markRead(id);
      setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
    } catch {
      // ignore
    }
  };

  // Messages
  const sendMessage = async (receiverId, text) => {
    try {
      const newMsg = await messagesApi.send(receiverId, text);
      setMessages((prev) => [...prev, newMsg]);
    } catch (err) {
      toast.error(err.message || 'Failed to send message.');
    }
  };

  const value = {
    startups,
    bookmarks,
    requests,
    notifications,
    messages,
    loading,
    refreshData: fetchData,
    createStartup,
    updateStartup,
    deleteStartup,
    incrementViews,
    isBookmarked,
    toggleBookmark,
    sendRequest,
    respondToRequest,
    markAllRead,
    markRead,
    sendMessage,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used within DataProvider');
  return ctx;
}
