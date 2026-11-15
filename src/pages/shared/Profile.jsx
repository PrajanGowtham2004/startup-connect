import { useState } from 'react';
import { FiEdit2, FiMapPin, FiGlobe, FiLinkedin, FiAward } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import { Field, Input, Textarea } from '../../components/ui/Input';

export default function Profile() {
  const { currentUser, updateProfile } = useAuth();
  const [editOpen, setEditOpen] = useState(false);
  const [form, setForm] = useState({ ...currentUser });

  const isEnt = currentUser.role === 'entrepreneur';
  const fields = isEnt ? ['bio', 'location', 'website', 'linkedin', 'experience'] : ['bio', 'location', 'company', 'investmentRange'];
  const completion = Math.round((fields.filter((f) => currentUser[f]).length / fields.length) * 100);

  const save = async (e) => {
    e.preventDefault();
    await updateProfile(form);
    setEditOpen(false);
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Card className="overflow-hidden">
        <div className="relative z-0 h-28 bg-gradient-to-br from-primary-500 to-secondary-500" />
        <div className="px-6 pb-6">
          <div className="relative z-10 mt-1 flex items-end justify-between">
            <span className="relative z-20 flex h-20 w-20 items-center justify-center rounded-2xl border-4 border-[var(--bg-elevated)] bg-primary-500/15 font-display text-2xl font-bold text-primary-600 dark:text-primary-400">
              {currentUser.name[0]}
            </span>
            <Button size="sm" variant="outline" icon={FiEdit2} onClick={() => { setForm({ ...currentUser }); setEditOpen(true); }}>Edit Profile</Button>
          </div>
          <h1 className="mt-3 font-display text-xl font-bold">{currentUser.name}</h1>
          <p className="text-sm text-[var(--text-muted)]">{isEnt ? currentUser.experience || 'Founder' : currentUser.company || 'Investor'}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Badge tone="accent">{currentUser.status}</Badge>
            {currentUser.location && <Badge tone="neutral"><FiMapPin size={11} /> {currentUser.location}</Badge>}
          </div>
          {currentUser.bio && <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)]">{currentUser.bio}</p>}

          <div className="mt-4 flex gap-4 text-sm">
            {currentUser.website && <a href={`https://${currentUser.website}`} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-primary-500 hover:underline"><FiGlobe size={14} /> Website</a>}
            {currentUser.linkedin && <a href={`https://linkedin.com/in/${currentUser.linkedin}`} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-primary-500 hover:underline"><FiLinkedin size={14} /> LinkedIn</a>}
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <h2 className="mb-3 font-display font-semibold">Profile Completion</h2>
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-black/5 dark:bg-white/10">
          <div className="h-full rounded-full bg-secondary-500" style={{ width: `${completion}%` }} />
        </div>
        <p className="mt-1 text-xs text-[var(--text-muted)]">{completion}% complete</p>
      </Card>

      {isEnt ? (
        <Card className="p-6">
          <h2 className="mb-3 font-display font-semibold">Skills</h2>
          <div className="flex flex-wrap gap-2">
            {(currentUser.skills || []).map((s) => <Badge key={s} tone="primary">{s}</Badge>)}
            {(!currentUser.skills || currentUser.skills.length === 0) && <p className="text-sm text-[var(--text-muted)]">No skills added yet.</p>}
          </div>
        </Card>
      ) : (
        <Card className="p-6">
          <h2 className="mb-3 font-display font-semibold">Interested Industries</h2>
          <div className="flex flex-wrap gap-2">
            {(currentUser.interestedIndustries || []).map((s) => <Badge key={s} tone="secondary">{s}</Badge>)}
            {(!currentUser.interestedIndustries || currentUser.interestedIndustries.length === 0) && <p className="text-sm text-[var(--text-muted)]">No industries added yet.</p>}
          </div>
        </Card>
      )}

      <Card className="p-6">
        <h2 className="mb-3 flex items-center gap-2 font-display font-semibold"><FiAward /> Badges</h2>
        <div className="flex flex-wrap gap-2">
          {(currentUser.badges || []).map((b) => <Badge key={b} tone="accent">{b}</Badge>)}
          {(!currentUser.badges || currentUser.badges.length === 0) && <p className="text-sm text-[var(--text-muted)]">No badges yet — badges are earned as you're active on the platform.</p>}
        </div>
      </Card>

      <Modal open={editOpen} onClose={() => setEditOpen(false)} title="Edit Profile">
        <form onSubmit={save} className="space-y-4">
          <Field label="Name"><Input value={form.name || ''} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} /></Field>
          <Field label="Bio"><Textarea value={form.bio || ''} onChange={(e) => setForm((f) => ({ ...f, bio: e.target.value }))} /></Field>
          <Field label="Location"><Input value={form.location || ''} onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))} /></Field>
          {isEnt ? (
            <>
              <Field label="Experience"><Input value={form.experience || ''} onChange={(e) => setForm((f) => ({ ...f, experience: e.target.value }))} /></Field>
              <Field label="Website"><Input value={form.website || ''} onChange={(e) => setForm((f) => ({ ...f, website: e.target.value }))} /></Field>
              <Field label="LinkedIn"><Input value={form.linkedin || ''} onChange={(e) => setForm((f) => ({ ...f, linkedin: e.target.value }))} /></Field>
            </>
          ) : (
            <>
              <Field label="Company"><Input value={form.company || ''} onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))} /></Field>
              <Field label="Investment Range"><Input value={form.investmentRange || ''} onChange={(e) => setForm((f) => ({ ...f, investmentRange: e.target.value }))} placeholder="$50K - $500K" /></Field>
            </>
          )}
          <Button type="submit" className="w-full">Save Changes</Button>
        </form>
      </Modal>
    </div>
  );
}
