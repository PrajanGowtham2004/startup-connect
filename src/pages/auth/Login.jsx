import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight, FiMail, FiLock } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import { Field, Input } from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import AuthShell from './AuthShell';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await login(form.email, form.password);
      setLoading(false);
      if (!res.ok) { setError(res.error); return; }
      toast.success(`Welcome back, ${res.user.name.split(' ')[0]}!`);
      const dest = location.state?.from?.pathname || (res.user.role === 'entrepreneur' ? '/entrepreneur/dashboard' : '/investor/dashboard');
      navigate(dest, { replace: true });
    } catch (err) {
      setLoading(false);
      setError(err.message || 'An error occurred during login.');
    }
  };

  const fillDemo = (role) => {
    if (role === 'entrepreneur') setForm({ email: 'ananya@voltgrid.com', password: 'password123' });
    else setForm({ email: 'karthik@northstar.vc', password: 'password123' });
  };

  return (
    <AuthShell title="Welcome back" subtitle="Log in to continue building or backing the next big idea.">
      <motion.form onSubmit={submit} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-4">
        <Field label="Email" required>
          <div className="relative">
            <FiMail className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={16} />
            <Input type="email" required className="pl-10" placeholder="you@company.com" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
          </div>
        </Field>
        <Field label="Password" required>
          <div className="relative">
            <FiLock className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={16} />
            <Input type="password" required className="pl-10" placeholder="••••••••" value={form.password} onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))} />
          </div>
        </Field>

        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 text-[var(--text-muted)]">
            <input type="checkbox" className="rounded" /> Remember me
          </label>
          <Link to="/forgot-password" className="font-medium text-primary-500 hover:underline">Forgot password?</Link>
        </div>

        {error && <p className="rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-500">{error}</p>}

        <Button type="submit" className="w-full" disabled={loading} icon={FiArrowRight}>
          {loading ? 'Logging in...' : 'Log In'}
        </Button>

        <div className="flex items-center gap-3 pt-2 text-xs text-[var(--text-muted)]">
          <span className="h-px flex-1 bg-[var(--border)]" /> or try a demo account <span className="h-px flex-1 bg-[var(--border)]" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Button type="button" variant="outline" size="sm" onClick={() => fillDemo('entrepreneur')}>As Founder</Button>
          <Button type="button" variant="outline" size="sm" onClick={() => fillDemo('investor')}>As Investor</Button>
        </div>
      </motion.form>

      <p className="mt-6 text-center text-sm text-[var(--text-muted)]">
        Don't have an account? <Link to="/signup" className="font-medium text-primary-500 hover:underline">Sign up</Link>
      </p>
    </AuthShell>
  );
}
