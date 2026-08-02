import { Link } from 'react-router-dom';
import { FiCompass } from 'react-icons/fi';
import { motion } from 'framer-motion';
import Button from '../../components/ui/Button';

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center">
      <div className="dot-grid absolute inset-0" />
      <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 font-display text-8xl font-bold text-primary-500">404</motion.p>
      <h1 className="relative z-10 mt-2 font-display text-2xl font-bold">This page wandered off the map</h1>
      <p className="relative z-10 mt-2 max-w-sm text-sm text-[var(--text-muted)]">The page you're looking for doesn't exist or may have been moved.</p>
      <Button as={Link} to="/" icon={FiCompass} className="relative z-10 mt-6">Back to Home</Button>
    </div>
  );
}
