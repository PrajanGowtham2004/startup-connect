import { useState } from 'react';
import toast from 'react-hot-toast';
import { FiSun, FiMoon, FiLock, FiUser } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { Field, Input } from '../../components/ui/Input';

export default function Settings() {
  const { currentUser, updateProfile } = useAuth();
  const { theme, setTheme } = useTheme();
  const [name, setName] = useState(currentUser.name);
  const [email, setEmail] = useState(currentUser.email);
  const [password, setPassword] = useState({ current: '', next: '', confirm: '' });

  const saveAccount = (e) => {
    e.preventDefault();
    updateProfile({ name, email });
    toast.success('Account details updated.');
  };

  const savePassword = (e) => {
    e.preventDefault();
    if (password.next !== password.confirm) return toast.error('New passwords do not match.');
    toast.success('Password updated (demo only).');
    setPassword({ current: '', next: '', confirm: '' });
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold">Settings</h1>
        <p className="text-sm text-[var(--text-muted)]">Manage your account and preferences.</p>
      </div>

      <Card className="p-6">
        <h2 className="mb-4 flex items-center gap-2 font-display font-semibold"><FiUser /> Account Details</h2>
        <form onSubmit={saveAccount} className="space-y-4">
          <Field label="Name"><Input value={name} onChange={(e) => setName(e.target.value)} /></Field>
          <Field label="Email"><Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} /></Field>
          <Button type="submit" size="sm">Save Changes</Button>
        </form>
      </Card>

      <Card className="p-6">
        <h2 className="mb-4 font-display font-semibold">Theme Preference</h2>
        <div className="grid grid-cols-2 gap-3">
          <button onClick={() => setTheme('light')} className={`flex items-center justify-center gap-2 rounded-xl border-2 px-4 py-3 text-sm font-medium ${theme === 'light' ? 'border-primary-500 bg-primary-500/10' : 'border-[var(--border)]'}`}>
            <FiSun size={16} /> Light
          </button>
          <button onClick={() => setTheme('dark')} className={`flex items-center justify-center gap-2 rounded-xl border-2 px-4 py-3 text-sm font-medium ${theme === 'dark' ? 'border-primary-500 bg-primary-500/10' : 'border-[var(--border)]'}`}>
            <FiMoon size={16} /> Dark
          </button>
        </div>
      </Card>

      <Card className="p-6">
        <h2 className="mb-4 flex items-center gap-2 font-display font-semibold"><FiLock /> Password</h2>
        <form onSubmit={savePassword} className="space-y-4">
          <Field label="Current Password"><Input type="password" value={password.current} onChange={(e) => setPassword((p) => ({ ...p, current: e.target.value }))} /></Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="New Password"><Input type="password" value={password.next} onChange={(e) => setPassword((p) => ({ ...p, next: e.target.value }))} /></Field>
            <Field label="Confirm New"><Input type="password" value={password.confirm} onChange={(e) => setPassword((p) => ({ ...p, confirm: e.target.value }))} /></Field>
          </div>
          <Button type="submit" size="sm" variant="outline">Update Password</Button>
        </form>
      </Card>
    </div>
  );
}
