export default function DashboardCard({
  label,
  value,
  hint,
  icon: Icon,
  accent = "emerald",
}) {
  const accents = {
    emerald: "text-accent-text bg-[#10B981]/10 border-[#10B981]/25",
    neutral: "text-text bg-surface border-border",
    amber: "text-amber-300 bg-amber-500/10 border-amber-500/25",
  };

  return (
    <div className="rounded-2xl border border-border bg-card p-5 transition duration-200 hover:border-[#10B981]/40">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-text-secondary">
            {label}
          </p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-text">
            {value}
          </p>
          {hint && <p className="mt-1.5 text-xs text-muted">{hint}</p>}
        </div>
        {Icon && (
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
              accents[accent] || accents.emerald
            }`}
          >
            <Icon size={18} />
          </div>
        )}
      </div>
    </div>
  );
}
