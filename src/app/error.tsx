"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h2 className="text-2xl font-semibold">Something broke</h2>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">{error.message}</p>
        <button
          onClick={reset}
          className="mt-6 rounded-xl bg-primary px-4 py-2 text-sm font-medium text-white"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
