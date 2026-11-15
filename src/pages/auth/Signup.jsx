import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight, FiUser, FiMail, FiLock, FiBriefcase, FiDollarSign } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import { Field, Input } from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import AuthShell from './AuthShell';

export default function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [role, setRole] = useState('entrepreneur');
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirmPassword) return setError('Passwords do not match.');
    if (form.password.length < 6) return setError('Password must be at least 6 characters.');
    const res = await signup({ name: form.name, email: form.email, password: form.password, role });
    if (!res.ok) return setError(res.error);
    toast.success('Account created! Welcome to StartupConnect.');
    navigate(role === 'entrepreneur' ? '/entrepreneur/dashboard' : '/investor/dashboard', { replace: true });
  };

  return (
    <AuthShell title="Create your account" subtitle="Join as a founder or an investor — it takes less than a minute.">
      <motion.form onSubmit={submit} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-4">
        <Field label="I am a...">
          <div className="grid grid-cols-2 gap-3">
            <button type="button" onClick={() => setRole('entrepreneur')}
              className={`flex flex-col items-center gap-1.5 rounded-xl border-2 px-4 py-3 text-sm font-medium transition-all ${role === 'entrepreneur' ? 'border-primary-500 bg-primary-500/10 text-primary-600 dark:text-primary-400' : 'border-[var(--border)] text-[var(--text-muted)]'}`}>
              <FiBriefcase size={18} /> Entrepreneur
            </button>
            <button type="button" onClick={() => setRole('investor')}
              className={`flex flex-col items-center gap-1.5 rounded-xl border-2 px-4 py-3 text-sm font-medium transition-all ${role === 'investor' ? 'border-secondary-500 bg-secondary-500/10 text-secondary-600 dark:text-secondary-400' : 'border-[var(--border)] text-[var(--text-muted)]'}`}>
              <FiDollarSign size={18} /> Investor
            </button>
          </div>
        </Field>

        <Field label="Full Name" required>
          <div className="relative">
            <FiUser className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={16} />
            <Input required className="pl-10" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} placeholder="Your full name" />
          </div>
        </Field>
        <Field label="Email" required>
          <div className="relative">
            <FiMail className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={16} />
            <Input type="email" required className="pl-10" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} placeholder="you@company.com" />
          </div>
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Password" required>
            <div className="relative">
              <FiLock className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={16} />
              <Input type="password" required className="pl-10" value={form.password} onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))} placeholder="••••••••" />
            </div>
          </Field>
          <Field label="Confirm" required>
            <Input type="password" required value={form.confirmPassword} onChange={(e) => setForm((f) => ({ ...f, confirmPassword: e.target.value }))} placeholder="••••••••" />
          </Field>
        </div>

        {error && <p className="rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-500">{error}</p>}

        <Button type="submit" className="w-full" icon={FiArrowRight}>Create Account</Button>
      </motion.form>

      <p className="mt-6 text-center text-sm text-[var(--text-muted)]">
        Already have an account? <Link to="/login" className="font-medium text-primary-500 hover:underline">Log in</Link>
      </p>
    </AuthShell>
  );
}
