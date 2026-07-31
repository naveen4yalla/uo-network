export function PostSkeleton() {
  return (
    <div className="flex gap-3 px-4 py-4">
      <div className="skeleton h-11 w-11 shrink-0 rounded-full" />
      <div className="flex-1 space-y-3 py-1">
        <div className="skeleton h-3 w-40 rounded" />
        <div className="skeleton h-3 w-full rounded" />
        <div className="skeleton h-3 w-4/5 rounded" />
        <div className="flex gap-8 pt-2">
          <div className="skeleton h-3 w-8 rounded" />
          <div className="skeleton h-3 w-8 rounded" />
          <div className="skeleton h-3 w-8 rounded" />
        </div>
      </div>
    </div>
  );
}

export function FeedSkeleton({ count = 5 }: { count?: number }) {
  return (
    <div className="divide-y divide-slate-200 dark:divide-white/10">
      {Array.from({ length: count }).map((_, i) => (
        <PostSkeleton key={i} />
      ))}
    </div>
  );
}
