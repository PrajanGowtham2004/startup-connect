import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiMail, FiCheckCircle } from 'react-icons/fi';
import { Field, Input } from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import AuthShell from './AuthShell';

export default function ForgotPassword() {
  const [sent, setSent] = useState(false);
  const [email, setEmail] = useState('');

  return (
    <AuthShell title="Reset your password" subtitle="Enter your email and we'll send a reset link (demo only).">
      {sent ? (
        <div className="flex flex-col items-center gap-3 rounded-xl border border-[var(--border)] p-6 text-center animate-fade-up">
          <FiCheckCircle size={32} className="text-secondary-500" />
          <p className="text-sm">If an account exists for <span className="font-medium">{email}</span>, a reset link has been sent.</p>
          <Link to="/login" className="text-sm font-medium text-primary-500 hover:underline">Back to login</Link>
        </div>
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-4">
          <Field label="Email" required>
            <div className="relative">
              <FiMail className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={16} />
              <Input type="email" required className="pl-10" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" />
            </div>
          </Field>
          <Button type="submit" className="w-full">Send Reset Link</Button>
          <p className="text-center text-sm text-[var(--text-muted)]">
            Remembered it? <Link to="/login" className="font-medium text-primary-500 hover:underline">Log in</Link>
          </p>
        </form>
      )}
    </AuthShell>
  );
}
