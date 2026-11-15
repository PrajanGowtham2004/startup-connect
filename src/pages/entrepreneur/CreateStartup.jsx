import { useNavigate } from 'react-router-dom';
import StartupForm from '../../components/startup/StartupForm';
import { useData } from '../../context/DataContext';
import Card from '../../components/ui/Card';

export default function CreateStartup() {
  const { createStartup } = useData();
  const navigate = useNavigate();

  const handleSubmit = async (data) => {
    try {
      const startup = await createStartup(data);
      if (startup?.id) {
        navigate(`/startup/${startup.id}`);
      }
    } catch {
      // error toast already shown in DataContext
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold">Create Startup</h1>
        <p className="text-sm text-[var(--text-muted)]">Tell investors what you're building.</p>
      </div>
      <Card className="p-6">
        <StartupForm onSubmit={handleSubmit} submitLabel="Create Startup" />
      </Card>
    </div>
  );
}
