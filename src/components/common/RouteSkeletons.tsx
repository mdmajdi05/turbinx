/**
 * Route-level Suspense fallbacks that preserve instant navigation shells
 * in Next.js 16 Partial Prefetching while dynamic params resolve.
 */
export function CatalogueGridSkeleton() {
  return (
    <section className="min-h-[75vh] bg-page py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="h-4 w-44 animate-pulse rounded bg-slate-200" />
        <div className="mt-4 h-9 w-80 max-w-full animate-pulse rounded-lg bg-slate-200" />
        <div className="mt-2 h-4 w-full max-w-xl animate-pulse rounded bg-slate-200/80" />

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="hidden h-[480px] animate-pulse rounded-2xl border border-line bg-white lg:col-span-3 lg:block" />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-9 xl:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="h-80 animate-pulse rounded-2xl border border-line bg-white p-3.5"
              >
                <div className="aspect-[16/9] w-full rounded-xl bg-slate-100" />
                <div className="mt-4 h-4 w-2/3 rounded bg-slate-200" />
                <div className="mt-2 h-3 w-1/2 rounded bg-slate-100" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function DetailPageSkeleton() {
  return (
    <section className="min-h-[75vh] bg-page py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="h-4 w-56 animate-pulse rounded bg-slate-200" />
        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="h-80 animate-pulse rounded-2xl border border-line bg-white lg:col-span-5" />
          <div className="h-80 animate-pulse rounded-2xl border border-line bg-white lg:col-span-7" />
        </div>
      </div>
    </section>
  );
}
