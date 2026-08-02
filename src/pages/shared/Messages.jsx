import { useMemo, useState } from 'react';
import { FiSend, FiMessageSquare } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import Card from '../../components/ui/Card';
import EmptyState from '../../components/ui/EmptyState';

export default function Messages() {
  const { currentUser, users } = useAuth();
  const { messages, requests, sendMessage } = useData();
  const [activeId, setActiveId] = useState(null);
  const [draft, setDraft] = useState('');

  const contactIds = useMemo(() => {
    const ids = new Set();
    requests.forEach((r) => {
      if (r.investorId === currentUser.id) ids.add(r.ownerId);
      if (r.ownerId === currentUser.id) ids.add(r.investorId);
    });
    messages.forEach((m) => {
      if (m.senderId === currentUser.id) ids.add(m.receiverId);
      if (m.receiverId === currentUser.id) ids.add(m.senderId);
    });
    return [...ids];
  }, [requests, messages, currentUser.id]);

  const contacts = contactIds.map((id) => users.find((u) => u.id === id)).filter(Boolean);
  const active = users.find((u) => u.id === activeId);
  const thread = messages
    .filter((m) => (m.senderId === currentUser.id && m.receiverId === activeId) || (m.senderId === activeId && m.receiverId === currentUser.id))
    .sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));

  const submit = (e) => {
    e.preventDefault();
    if (!draft.trim() || !activeId) return;
    sendMessage(activeId, draft.trim());
    setDraft('');
  };

  if (contacts.length === 0) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold">Messages</h1>
          <p className="text-sm text-[var(--text-muted)]">Conversations with founders and investors.</p>
        </div>
        <EmptyState icon={FiMessageSquare} title="No conversations yet" message="Once you connect with a founder or investor, your chats will show up here." />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold">Messages</h1>
        <p className="text-sm text-[var(--text-muted)]">Conversations with founders and investors.</p>
      </div>

      <Card className="grid h-[560px] grid-cols-1 overflow-hidden sm:grid-cols-[240px_1fr]">
        <div className="overflow-y-auto border-b border-[var(--border)] sm:border-b-0 sm:border-r">
          {contacts.map((c) => (
            <button
              key={c.id} onClick={() => setActiveId(c.id)}
              className={`flex w-full items-center gap-3 px-4 py-3 text-left transition-colors ${activeId === c.id ? 'bg-primary-500/10' : 'hover:bg-black/5 dark:hover:bg-white/5'}`}
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-500/15 font-display text-sm font-semibold text-primary-600 dark:text-primary-400">{c.name[0]}</span>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{c.name}</p>
                <p className="truncate text-xs capitalize text-[var(--text-muted)]">{c.role}</p>
              </div>
            </button>
          ))}
        </div>

        <div className="flex flex-col">
          {active ? (
            <>
              <div className="border-b border-[var(--border)] px-4 py-3">
                <p className="text-sm font-semibold">{active.name}</p>
                <p className="text-xs capitalize text-[var(--text-muted)]">{active.role}</p>
              </div>
              <div className="flex-1 space-y-2 overflow-y-auto p-4">
                {thread.length === 0 ? (
                  <p className="pt-10 text-center text-sm text-[var(--text-muted)]">Say hello to start the conversation.</p>
                ) : thread.map((m) => (
                  <div key={m.id} className={`flex ${m.senderId === currentUser.id ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[75%] rounded-2xl px-4 py-2 text-sm ${m.senderId === currentUser.id ? 'bg-primary-500 text-white' : 'bg-black/5 dark:bg-white/10'}`}>
                      <p>{m.text}</p>
                      <p className={`mt-1 text-[10px] ${m.senderId === currentUser.id ? 'text-white/70' : 'text-[var(--text-muted)]'}`}>{new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                    </div>
                  </div>
                ))}
              </div>
              <form onSubmit={submit} className="flex gap-2 border-t border-[var(--border)] p-3">
                <input
                  value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Type a message..."
                  className="flex-1 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-sm outline-none focus:border-primary-500"
                />
                <button type="submit" className="rounded-xl bg-primary-500 px-4 text-white hover:bg-primary-600"><FiSend size={16} /></button>
              </form>
            </>
          ) : (
            <div className="flex flex-1 items-center justify-center text-sm text-[var(--text-muted)]">Select a conversation to start chatting.</div>
          )}
        </div>
      </Card>
    </div>
  );
}
