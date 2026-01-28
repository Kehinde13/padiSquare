import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h2 className="text-2xl font-semibold">Vendor not found</h2>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
          That storefront doesn’t exist (yet).
        </p>
        <Link
          href="/"
          className="mt-6 inline-block rounded-xl border px-4 py-2 text-sm
            bg-white hover:bg-gray-50 dark:bg-gray-900 dark:border-gray-800 dark:hover:bg-gray-800"
        >
          Go home
        </Link>
      </div>
    </div>
  );
}
