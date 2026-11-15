import { useNavigate, useParams, Navigate } from 'react-router-dom';
import StartupForm from '../../components/startup/StartupForm';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';
import Card from '../../components/ui/Card';

export default function EditStartup() {
  const { id } = useParams();
  const { startups, loading, updateStartup } = useData();
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const startup = startups.find((s) => s.id === id);

  if (loading) {
    return (
      <div className="mx-auto max-w-3xl space-y-6 animate-pulse">
        <div className="h-10 w-48 rounded-xl bg-black/10 dark:bg-white/10" />
        <div className="h-96 rounded-2xl bg-black/10 dark:bg-white/10" />
      </div>
    );
  }

  if (!startup) return <Navigate to="/entrepreneur/startups" replace />;
  if (startup.ownerId !== currentUser?.id) return <Navigate to="/entrepreneur/startups" replace />;

  const handleSubmit = async (data) => {
    try {
      await updateStartup(id, data);
      navigate(`/startup/${id}`);
    } catch {
      // error handled in DataContext
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold">Edit {startup.startupName}</h1>
        <p className="text-sm text-[var(--text-muted)]">Keep your listing accurate and up to date.</p>
      </div>
      <Card className="p-6">
        <StartupForm initial={startup} onSubmit={handleSubmit} submitLabel="Save Changes" />
      </Card>
    </div>
  );
}
