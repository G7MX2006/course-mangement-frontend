import { FolderOpen } from "lucide-react";

export default function EmptyState({
  title = "Nothing here yet",
  description,
  action,
  icon: Icon = FolderOpen,
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card/70 px-6 py-14 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-surface text-[#10B981]">
        <Icon size={22} />
      </div>
      <h3 className="mt-4 text-lg font-semibold text-text">{title}</h3>
      {description && (
        <p className="mt-1.5 max-w-md text-sm text-text-secondary">{description}</p>
      )}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
