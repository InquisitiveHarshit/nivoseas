/** Placeholder card shown while products load. Matches the real card's 4:5 frame to avoid layout shift. */
export function ProductCardSkeleton() {
  return (
    <div
      className="flex flex-col rounded-[28px] border border-[rgba(42,24,16,0.08)] bg-white overflow-hidden"
      aria-hidden="true"
    >
      <div className="skeleton aspect-[4/5]" />
      <div className="p-5 space-y-3">
        <div className="skeleton h-2.5 w-20 rounded-full" />
        <div className="skeleton h-4 w-3/4 rounded-full" />
        <div className="skeleton h-3 w-1/2 rounded-full" />
        <div className="flex gap-2 pt-2">
          <div className="skeleton h-5 w-14 rounded-full" />
          <div className="skeleton h-5 w-16 rounded-full" />
        </div>
      </div>
    </div>
  );
}

export function ProductGridSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
      role="status"
      aria-label="Loading products"
    >
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}
