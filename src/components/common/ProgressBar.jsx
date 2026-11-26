export default function ProgressBar({ value = 0, className = "", showLabel = false }) {
  const pct = Math.min(100, Math.max(0, Math.round(value)));
  return (
    <div className="w-full">
      {showLabel && (
        <div className="mb-1.5 flex items-center justify-between text-xs">
          <span className="text-text-secondary">Progress</span>
          <span className="font-semibold text-accent-text">{pct}%</span>
        </div>
      )}
      <div className={`h-2 w-full overflow-hidden rounded-full bg-surface border border-border/60 ${className}`}>
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#059669] via-[#10B981] to-[#34D399] transition-all duration-500 shadow-[0_0_10px_rgba(16,185,129,0.4)]"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
