
const loading= () => {
  return (
    <div className="min-h-screen animate-pulse bg-[#f1f6f2] px-4 py-6">
      <div className="mx-auto max-w-6xl space-y-5">

        {/* Category Header Skeleton */}
        <div className="flex items-center gap-3 rounded-xl border border-[#e1ebe3] bg-white px-4 py-3">
          <div className="h-10 w-10 rounded-full bg-gray-200" />

          <div className="space-y-2">
            <div className="h-4 w-28 rounded bg-gray-200" />
            <div className="h-3 w-44 rounded bg-gray-200" />
          </div>
        </div>

        {/* Product Cards Skeleton */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="rounded-xl border border-[#e1ebe3] bg-white p-4"
            >
              <div className="mb-4 h-40 w-full rounded-lg bg-gray-200" />

              <div className="mb-3 h-4 w-3/4 rounded bg-gray-200" />

              <div className="mb-3 h-3 w-1/2 rounded bg-gray-200" />

              <div className="flex items-center justify-between">
                <div className="h-5 w-20 rounded bg-gray-200" />
                <div className="h-7 w-16 rounded-lg bg-gray-200" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default loading;
