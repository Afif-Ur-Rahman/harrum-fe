const LeadCardSkeleton = () => {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/8 p-5 backdrop-blur-xl">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-2">
          <div className="h-4 w-32 animate-pulse rounded bg-white/10" />
          <div className="h-3 w-20 animate-pulse rounded bg-white/10" />
        </div>
        <div className="h-6 w-24 shrink-0 animate-pulse rounded-full bg-white/10" />
      </div>

      <div className="mt-4 space-y-3">
        <div className="flex items-center gap-2">
          <div className="h-3.5 w-3.5 shrink-0 animate-pulse rounded bg-white/10" />
          <div className="h-3 w-40 animate-pulse rounded bg-white/10" />
        </div>
        <div className="flex items-center gap-2">
          <div className="h-3.5 w-3.5 shrink-0 animate-pulse rounded bg-white/10" />
          <div className="h-3 w-28 animate-pulse rounded bg-white/10" />
        </div>
        <div className="flex items-start gap-2 border-t border-white/10 pt-3">
          <div className="mt-0.5 h-3.5 w-3.5 shrink-0 animate-pulse rounded bg-white/10" />
          <div className="w-full space-y-1.5">
            <div className="h-3 w-full animate-pulse rounded bg-white/10" />
            <div className="h-3 w-2/3 animate-pulse rounded bg-white/10" />
          </div>
        </div>
      </div>
    </div>
  );
};

export const LeadsHeaderSkeleton = () => {
  return (
    <div className="flex items-center gap-3">
      <div className="h-11 w-11 animate-pulse rounded-2xl border border-white/10 bg-white/8 backdrop-blur-xl" />
      <div className="h-7 w-32 animate-pulse rounded bg-white/10" />
    </div>
  );
};

export const LeadsTabsSkeleton = () => {
  return (
    <div className="inline-flex items-center gap-1 rounded-2xl border border-white/10 bg-white/8 p-1 backdrop-blur-xl">
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="h-9 w-20 animate-pulse rounded-xl bg-white/10" />
      ))}
    </div>
  );
};

export const LeadsSkeleton = () => {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <LeadCardSkeleton key={i} />
      ))}
    </div>
  );
};
