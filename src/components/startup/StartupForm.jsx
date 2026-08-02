import { useState } from 'react';
import { FiUploadCloud, FiFileText } from 'react-icons/fi';
import { Field, Input, Textarea, Select } from '../ui/Input';
import Button from '../ui/Button';
import { INDUSTRIES, STAGES } from '../../data/seed';

const STATUS_OPTIONS = ['Looking for Investors', 'Currently Pitching', 'Funded', 'Closed'];

export default function StartupForm({ initial = {}, onSubmit, submitLabel = 'Create Startup' }) {
  const [form, setForm] = useState({
    startupName: '', tagline: '', founderName: '', industry: INDUSTRIES[0], stage: STAGES[0],
    problemStatement: '', solution: '', businessModel: '', fundingRequired: '', fundingRaised: '',
    location: '', website: '', linkedin: '', email: '', phone: '', description: '',
    teamSize: '', foundedYear: '', tags: '', status: STATUS_OPTIONS[0],
    logoName: '', pitchDeckName: '',
    ...initial, tags: Array.isArray(initial.tags) ? initial.tags.join(', ') : (initial.tags || ''),
  });

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleFile = (key) => (e) => {
    const file = e.target.files?.[0];
    if (file) setForm((f) => ({ ...f, [key]: file.name }));
  };

  const submit = (e) => {
    e.preventDefault();
    onSubmit({
      ...form,
      fundingRequired: Number(form.fundingRequired) || 0,
      fundingRaised: Number(form.fundingRaised) || 0,
      teamSize: Number(form.teamSize) || 0,
      foundedYear: Number(form.foundedYear) || new Date().getFullYear(),
      tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean),
    });
  };

  return (
    <form onSubmit={submit} className="space-y-8">
      <section className="space-y-4">
        <h3 className="font-display text-sm font-semibold text-[var(--text-muted)] uppercase tracking-wide">Basics</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Startup Name" required><Input required value={form.startupName} onChange={set('startupName')} placeholder="VoltGrid" /></Field>
          <Field label="Founder Name" required><Input required value={form.founderName} onChange={set('founderName')} placeholder="Your name" /></Field>
        </div>
        <Field label="Tagline" required><Input required value={form.tagline} onChange={set('tagline')} placeholder="A one-line pitch" /></Field>
        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Industry"><Select value={form.industry} onChange={set('industry')}>{INDUSTRIES.map((i) => <option key={i}>{i}</option>)}</Select></Field>
          <Field label="Stage"><Select value={form.stage} onChange={set('stage')}>{STAGES.map((s) => <option key={s}>{s}</option>)}</Select></Field>
          <Field label="Status"><Select value={form.status} onChange={set('status')}>{STATUS_OPTIONS.map((s) => <option key={s}>{s}</option>)}</Select></Field>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="font-display text-sm font-semibold text-[var(--text-muted)] uppercase tracking-wide">The Pitch</h3>
        <Field label="Problem Statement"><Textarea value={form.problemStatement} onChange={set('problemStatement')} /></Field>
        <Field label="Solution"><Textarea value={form.solution} onChange={set('solution')} /></Field>
        <Field label="Business Model"><Textarea rows={2} value={form.businessModel} onChange={set('businessModel')} /></Field>
        <Field label="Description"><Textarea value={form.description} onChange={set('description')} /></Field>
      </section>

      <section className="space-y-4">
        <h3 className="font-display text-sm font-semibold text-[var(--text-muted)] uppercase tracking-wide">Funding</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Funding Required (₹)"><Input type="number" min="0" value={form.fundingRequired} onChange={set('fundingRequired')} /></Field>
          <Field label="Funding Raised (₹)"><Input type="number" min="0" value={form.fundingRaised} onChange={set('fundingRaised')} /></Field>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="font-display text-sm font-semibold text-[var(--text-muted)] uppercase tracking-wide">Details</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Location"><Input value={form.location} onChange={set('location')} placeholder="City, Country" /></Field>
          <Field label="Team Size"><Input type="number" min="0" value={form.teamSize} onChange={set('teamSize')} /></Field>
          <Field label="Founded Year"><Input type="number" value={form.foundedYear} onChange={set('foundedYear')} /></Field>
          <Field label="Tags (comma separated)"><Input value={form.tags} onChange={set('tags')} placeholder="ai, iot, solar" /></Field>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="font-display text-sm font-semibold text-[var(--text-muted)] uppercase tracking-wide">Contact</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Website"><Input value={form.website} onChange={set('website')} /></Field>
          <Field label="LinkedIn"><Input value={form.linkedin} onChange={set('linkedin')} /></Field>
          <Field label="Email"><Input type="email" value={form.email} onChange={set('email')} /></Field>
          <Field label="Phone"><Input value={form.phone} onChange={set('phone')} /></Field>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="font-display text-sm font-semibold text-[var(--text-muted)] uppercase tracking-wide">Media (demo)</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Logo Upload">
            <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-[var(--border)] px-4 py-3 text-sm text-[var(--text-muted)] hover:border-primary-500 hover:text-primary-500">
              <FiUploadCloud /> {form.logoName || 'Choose a file'}
              <input type="file" accept="image/*" className="hidden" onChange={handleFile('logoName')} />
            </label>
          </Field>
          <Field label="Pitch Deck (PDF)">
            <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-[var(--border)] px-4 py-3 text-sm text-[var(--text-muted)] hover:border-primary-500 hover:text-primary-500">
              <FiFileText /> {form.pitchDeckName || 'Choose a file'}
              <input type="file" accept="application/pdf" className="hidden" onChange={handleFile('pitchDeckName')} />
            </label>
          </Field>
        </div>
      </section>

      <div className="flex justify-end gap-3 border-t border-[var(--border)] pt-6">
        <Button type="submit">{submitLabel}</Button>
      </div>
    </form>
  );
}
