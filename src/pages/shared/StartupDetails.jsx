import { useEffect, useState } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import {
  FiMapPin, FiUsers, FiCalendar, FiEye, FiBookmark, FiShare2, FiFileText,
  FiGlobe, FiLinkedin, FiMail, FiPhone, FiTrendingUp, FiTarget,
} from 'react-icons/fi';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';
import { startupsApi } from '../../services/api';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import FundingRing from '../../components/ui/FundingRing';
import Modal from '../../components/ui/Modal';
import { Field, Textarea } from '../../components/ui/Input';

export default function StartupDetails() {
  const { id } = useParams();
  const { startups, loading: dataLoading, incrementViews, isBookmarked, toggleBookmark, sendRequest } = useData();
  const { currentUser } = useAuth();
  const [interestOpen, setInterestOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [singleStartup, setSingleStartup] = useState(null);
  const [fetchingSingle, setFetchingSingle] = useState(false);
  const [failed, setFailed] = useState(false);

  const startup = startups.find((s) => s.id === id) || singleStartup;

  useEffect(() => {
    if (!startup && !dataLoading && !fetchingSingle && !failed) {
      setFetchingSingle(true);
      startupsApi.getById(id)
        .then((data) => {
          setSingleStartup(data);
          setFetchingSingle(false);
        })
        .catch(() => {
          setFetchingSingle(false);
          setFailed(true);
        });
    }
  }, [id, startup, dataLoading, fetchingSingle, failed]);

  useEffect(() => {
    if (startup?.id) incrementViews(startup.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [startup?.id]);

  if (dataLoading || (fetchingSingle && !startup)) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-44 w-full rounded-3xl bg-black/10 dark:bg-white/10" />
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="h-64 rounded-2xl bg-black/10 dark:bg-white/10 lg:col-span-2" />
          <div className="h-64 rounded-2xl bg-black/10 dark:bg-white/10" />
        </div>
      </div>
    );
  }

  if (failed || (!startup && !dataLoading && !fetchingSingle)) {
    return <Navigate to="/404" replace />;
  }

  const bookmarked = currentUser?.role === 'investor' && isBookmarked(startup.id, currentUser.id);

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    toast.success('Link copied to clipboard!');
  };

  const submitInterest = (e) => {
    e.preventDefault();
    sendRequest(startup.id, message);
    setInterestOpen(false);
    setMessage('');
  };

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-700 via-primary-500 to-secondary-500 p-8 text-white">
        <div className="dot-grid absolute inset-0 text-white/15" />
        <div className="relative z-10 flex flex-wrap items-start justify-between gap-6">
          <div className="flex items-center gap-4">
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 font-display text-2xl font-bold backdrop-blur-sm">{startup.startupName[0]}</span>
            <div>
              <h1 className="font-display text-3xl font-bold">{startup.startupName}</h1>
              <p className="mt-1 text-white/85">{startup.tagline}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <Badge className="!bg-white/15 !text-white">{startup.industry}</Badge>
                <Badge className="!bg-white/15 !text-white">{startup.stage}</Badge>
                <Badge className="!bg-white/15 !text-white">{startup.status}</Badge>
              </div>
            </div>
          </div>
          <FundingRing raised={startup.fundingRaised} goal={startup.fundingRequired} size={72} stroke={6} />
        </div>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Card className="p-6">
            <h2 className="font-display text-lg font-semibold">About</h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">{startup.description}</p>
          </Card>

          <div className="grid gap-4 sm:grid-cols-2">
            <Card className="p-6">
              <h3 className="flex items-center gap-2 font-display font-semibold"><FiTarget className="text-primary-500" /> Problem</h3>
              <p className="mt-2 text-sm text-[var(--text-muted)]">{startup.problemStatement}</p>
            </Card>
            <Card className="p-6">
              <h3 className="flex items-center gap-2 font-display font-semibold"><FiTrendingUp className="text-secondary-500" /> Solution</h3>
              <p className="mt-2 text-sm text-[var(--text-muted)]">{startup.solution}</p>
            </Card>
          </div>

          <Card className="p-6">
            <h3 className="font-display font-semibold">Business Model</h3>
            <p className="mt-2 text-sm text-[var(--text-muted)]">{startup.businessModel}</p>
          </Card>

          {startup.pitchDeckName && (
            <Card className="flex items-center gap-3 p-6">
              <FiFileText className="text-primary-500" size={22} />
              <div className="flex-1">
                <p className="text-sm font-medium">{startup.pitchDeckName}</p>
                <p className="text-xs text-[var(--text-muted)]">Pitch deck (demo preview)</p>
              </div>
              <Button variant="outline" size="sm" onClick={() => toast('This is a demo preview only.')}>Preview</Button>
            </Card>
          )}

          {startup.tags?.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {startup.tags.map((t) => <Badge key={t} tone="neutral">#{t}</Badge>)}
            </div>
          )}
        </div>

        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="mb-4 font-display font-semibold">Statistics</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between"><span className="flex items-center gap-2 text-[var(--text-muted)]"><FiEye size={14} /> Views</span><span className="font-data font-semibold">{startup.views}</span></div>
              <div className="flex items-center justify-between"><span className="flex items-center gap-2 text-[var(--text-muted)]"><FiBookmark size={14} /> Bookmarks</span><span className="font-data font-semibold">{startup.bookmarksCount}</span></div>
              <div className="flex items-center justify-between"><span className="flex items-center gap-2 text-[var(--text-muted)]"><FiUsers size={14} /> Team Size</span><span className="font-data font-semibold">{startup.teamSize}</span></div>
              <div className="flex items-center justify-between"><span className="flex items-center gap-2 text-[var(--text-muted)]"><FiCalendar size={14} /> Founded</span><span className="font-data font-semibold">{startup.foundedYear}</span></div>
              <div className="flex items-center justify-between"><span className="flex items-center gap-2 text-[var(--text-muted)]"><FiMapPin size={14} /> Location</span><span className="font-data font-semibold">{startup.location}</span></div>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="mb-3 font-display font-semibold">Founder</h3>
            <p className="text-sm font-medium">{startup.founderName}</p>
            <div className="mt-3 space-y-2 text-sm text-[var(--text-muted)]">
              {startup.website && <a href={`https://${startup.website}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-primary-500"><FiGlobe size={14} /> {startup.website}</a>}
              {startup.linkedin && <a href={`https://linkedin.com/in/${startup.linkedin}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-primary-500"><FiLinkedin size={14} /> {startup.linkedin}</a>}
              {startup.email && <a href={`mailto:${startup.email}`} className="flex items-center gap-2 hover:text-primary-500"><FiMail size={14} /> {startup.email}</a>}
              {startup.phone && <span className="flex items-center gap-2"><FiPhone size={14} /> {startup.phone}</span>}
            </div>
          </Card>

          <div className="flex flex-col gap-3">
            {currentUser?.role === 'investor' && (
              <>
                <Button onClick={() => setInterestOpen(true)} icon={FiTrendingUp} className="w-full">I'm Interested</Button>
                <Button variant="outline" onClick={() => toggleBookmark(startup.id)} icon={FiBookmark} className="w-full">
                  {bookmarked ? 'Remove Bookmark' : 'Bookmark'}
                </Button>
              </>
            )}
            <Button variant="ghost" onClick={handleShare} icon={FiShare2} className="w-full">Share</Button>
            {currentUser?.role === 'entrepreneur' && startup.ownerId === currentUser.id && (
              <Button as={Link} to={`/entrepreneur/startups/${startup.id}/edit`} variant="outline" className="w-full">Edit Startup</Button>
            )}
          </div>
        </div>
      </div>

      <Modal open={interestOpen} onClose={() => setInterestOpen(false)} title={`Interested in ${startup.startupName}?`}>
        <form onSubmit={submitInterest} className="space-y-4">
          <Field label="Message to the founder">
            <Textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Tell them why you're interested..." />
          </Field>
          <Button type="submit" className="w-full">Send Interest Request</Button>
        </form>
      </Modal>
    </div>
  );
}
