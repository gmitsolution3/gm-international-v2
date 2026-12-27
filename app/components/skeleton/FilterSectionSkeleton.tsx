// app/scholarship-package/components/scholarship/FilterSectionSkeleton.tsx
export function FilterSectionSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-6 animate-pulse">
      <div className="rounded-2xl border border-gray-200 bg-white p-6 space-y-6">
        <div>
          <div className="h-5 w-28 bg-gray-200 rounded mb-3" />
          <div className="flex flex-wrap gap-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-9 w-24 bg-gray-200 rounded-full" />
            ))}
          </div>
        </div>
        <div>
          <div className="h-5 w-36 bg-gray-200 rounded mb-3" />
          <div className="flex flex-wrap gap-2">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="h-8 w-20 bg-gray-100 rounded-full" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}