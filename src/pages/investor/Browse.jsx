import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FiSearch, FiCompass, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { useData } from '../../context/DataContext';
import { INDUSTRIES, STAGES } from '../../data/seed';
import { Input, Select } from '../../components/ui/Input';
import StartupCard from '../../components/startup/StartupCard';
import { CardSkeleton } from '../../components/ui/Skeleton';
import EmptyState from '../../components/ui/EmptyState';

const PAGE_SIZE = 6;

export default function Browse() {
  const { startups } = useData();
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState(params.get('q') || '');
  const [industry, setIndustry] = useState('All');
  const [stage, setStage] = useState('All');
  const [sort, setSort] = useState('trending');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    let list = startups.filter((s) => {
      const q = query.toLowerCase();
      const matchesQuery = !q || [s.startupName, s.founderName, s.industry, s.tagline].join(' ').toLowerCase().includes(q);
      const matchesIndustry = industry === 'All' || s.industry === industry;
      const matchesStage = stage === 'All' || s.stage === stage;
      return matchesQuery && matchesIndustry && matchesStage;
    });
    if (sort === 'newest') list = [...list].sort((a, b) => (b.foundedYear || 0) - (a.foundedYear || 0));
    else if (sort === 'mostViewed') list = [...list].sort((a, b) => (b.views || 0) - (a.views || 0));
    else list = [...list].sort((a, b) => (b.bookmarksCount || 0) - (a.bookmarksCount || 0));
    return list;
  }, [startups, query, industry, stage, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold">Browse Startups</h1>
        <p className="text-sm text-[var(--text-muted)]">Discover {startups.length} startups actively raising or scaling.</p>
      </div>

      <div className="card-surface flex flex-col gap-3 rounded-2xl p-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <FiSearch className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={16} />
          <Input className="pl-10" placeholder="Search startups, founders, industries..." value={query} onChange={(e) => { setQuery(e.target.value); setPage(1); }} />
        </div>
        <Select value={industry} onChange={(e) => { setIndustry(e.target.value); setPage(1); }} className="sm:w-44">
          <option>All</option>
          {INDUSTRIES.map((i) => <option key={i}>{i}</option>)}
        </Select>
        <Select value={stage} onChange={(e) => { setStage(e.target.value); setPage(1); }} className="sm:w-40">
          <option>All</option>
          {STAGES.map((s) => <option key={s}>{s}</option>)}
        </Select>
        <Select value={sort} onChange={(e) => setSort(e.target.value)} className="sm:w-40">
          <option value="trending">Trending</option>
          <option value="newest">Newest</option>
          <option value="mostViewed">Most Viewed</option>
        </Select>
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={FiCompass} title="No startups match your search" message="Try adjusting your filters or search terms." />
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {paged.map((s, i) => <StartupCard key={s.id} startup={s} index={i} />)}
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-4">
              <button disabled={page === 1} onClick={() => setPage((p) => p - 1)} className="rounded-lg border border-[var(--border)] p-2 disabled:opacity-40">
                <FiChevronLeft size={16} />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <button key={n} onClick={() => setPage(n)} className={`h-9 w-9 rounded-lg text-sm font-medium ${page === n ? 'bg-primary-500 text-white' : 'border border-[var(--border)]'}`}>
                  {n}
                </button>
              ))}
              <button disabled={page === totalPages} onClick={() => setPage((p) => p + 1)} className="rounded-lg border border-[var(--border)] p-2 disabled:opacity-40">
                <FiChevronRight size={16} />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
