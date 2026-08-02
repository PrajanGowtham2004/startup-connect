export default function FundingRing({ raised = 0, goal = 1, size = 56, stroke = 5 }) {
  const pct = Math.min(100, Math.round((raised / Math.max(goal, 1)) * 100));
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (pct / 100) * c;

  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="funding-ring -rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} strokeWidth={stroke} className="stroke-black/10 dark:stroke-white/10" fill="none" />
        <circle
          cx={size / 2} cy={size / 2} r={r} strokeWidth={stroke} fill="none"
          stroke="url(#fundingGradient)" strokeDasharray={c} strokeDashoffset={offset} strokeLinecap="round"
        />
        <defs>
          <linearGradient id="fundingGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4F46E5" />
            <stop offset="100%" stopColor="#10B981" />
          </linearGradient>
        </defs>
      </svg>
      <span className="absolute inset-0 flex items-center justify-center font-data text-[11px] font-semibold">{pct}%</span>
    </div>
  );
}
