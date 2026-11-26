export default function Loader({ label = "Loading..." }) {
  return (
    <div className="flex min-h-[220px] flex-col items-center justify-center gap-3.5 py-12">
      <div className="relative h-10 w-10">
        <div className="absolute inset-0 rounded-full border-2 border-border" />
        <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-[#10B981]" />
      </div>
      <p className="text-sm font-medium text-text-secondary">{label}</p>
    </div>
  );
}

export function SkeletonBox({ className = "" }) {
  return (
    <div
      className={`animate-pulse rounded-xl bg-gradient-to-r from-card via-[#17211C] to-card ${className}`}
    />
  );
}

export function CourseGridSkeleton({ count = 4 }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="overflow-hidden rounded-2xl border border-border bg-card"
        >
          <SkeletonBox className="aspect-video w-full rounded-none" />
          <div className="space-y-3 p-4">
            <SkeletonBox className="h-4 w-24" />
            <SkeletonBox className="h-5 w-full" />
            <SkeletonBox className="h-4 w-2/3" />
            <div className="flex justify-between pt-2">
              <SkeletonBox className="h-4 w-20" />
              <SkeletonBox className="h-7 w-24 rounded-lg" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function CategoryGridSkeleton({ count = 6 }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="overflow-hidden rounded-2xl border border-border bg-card"
        >
          <SkeletonBox className="aspect-[16/10] w-full rounded-none" />
        </div>
      ))}
    </div>
  );
}
