export function PostGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div aria-hidden className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-sm border border-stone-200 bg-white"
        >
          <div className="aspect-[16/10] animate-pulse bg-stone-100" />
          <div className="space-y-3 p-5">
            <div className="h-3 w-24 animate-pulse rounded-sm bg-stone-100" />
            <div className="h-5 w-4/5 animate-pulse rounded-sm bg-stone-100" />
            <div className="h-3 w-full animate-pulse rounded-sm bg-stone-100" />
            <div className="h-3 w-2/3 animate-pulse rounded-sm bg-stone-100" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function GallerySkeleton({ count = 8 }: { count?: number }) {
  return (
    <div
      aria-hidden
      className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4"
    >
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="aspect-square animate-pulse rounded-sm bg-stone-200"
        />
      ))}
    </div>
  );
}

export function ArticleSkeleton() {
  return (
    <div
      aria-hidden
      className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 lg:px-8"
    >
      <div className="h-3 w-32 animate-pulse rounded-sm bg-stone-200" />
      <div className="mt-8 space-y-3">
        <div className="h-8 w-11/12 animate-pulse rounded-sm bg-stone-200" />
        <div className="h-8 w-2/3 animate-pulse rounded-sm bg-stone-200" />
      </div>
      <div className="mt-6 h-3 w-52 animate-pulse rounded-sm bg-stone-200" />
      <div className="mt-8 aspect-[16/9] animate-pulse rounded-sm bg-stone-200" />
      <div className="mt-10 space-y-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="h-4 w-full animate-pulse rounded-sm bg-stone-200"
          />
        ))}
      </div>
    </div>
  );
}

export function PageSkeleton() {
  return (
    <div
      aria-hidden
      className="mx-auto w-full max-w-4xl px-4 py-12 sm:px-6 lg:px-8"
    >
      <div className="h-3 w-28 animate-pulse rounded-sm bg-stone-200" />
      <div className="mt-8 h-9 w-2/3 animate-pulse rounded-sm bg-stone-200" />
      <div className="mt-10 space-y-3">
        {Array.from({ length: 8 }).map((_, index) => (
          <div
            key={index}
            className="h-4 w-full animate-pulse rounded-sm bg-stone-200"
          />
        ))}
      </div>
    </div>
  );
}
