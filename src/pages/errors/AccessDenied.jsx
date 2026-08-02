import { Link } from 'react-router-dom';
import { FiLock, FiArrowLeft } from 'react-icons/fi';
import Button from '../../components/ui/Button';

export default function AccessDenied() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center">
      <div className="dot-grid absolute inset-0" />
      <div className="relative z-10 mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-500/10 text-red-500">
        <FiLock size={28} />
      </div>
      <h1 className="relative z-10 font-display text-2xl font-bold">Access Denied</h1>
      <p className="relative z-10 mt-2 max-w-sm text-sm text-[var(--text-muted)]">You don't have permission to view this page with your current role.</p>
      <Button as={Link} to="/" icon={FiArrowLeft} className="relative z-10 mt-6">Go Back</Button>
    </div>
  );
}
