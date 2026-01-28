export default function Loading() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="h-64 rounded-2xl border bg-white dark:bg-gray-900 dark:border-gray-800 animate-pulse" />
        <div className="mt-6 h-20 rounded-2xl border bg-white dark:bg-gray-900 dark:border-gray-800 animate-pulse" />
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="h-56 rounded-2xl border bg-white dark:bg-gray-900 dark:border-gray-800 animate-pulse"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
