import Link from "next/link";

export function Pagination({
  basePath,
  q,
  sort,
  page,
  totalPages,
}: {
  basePath: string;
  q: string;
  sort: string;
  page: number;
  totalPages: number;
}) {
  /**
   * Build a URL like:
   * /site/vendor?q=abc&sort=recent&page=2
   */
  const mkHref = (p: number) => {
    const sp = new URLSearchParams();
    if (q) sp.set("q", q);
    if (sort) sp.set("sort", sort);
    sp.set("page", String(p));
    return `${basePath}?${sp.toString()}`;
  };

  const disabledPrev = page <= 1;
  const disabledNext = page >= totalPages;

  return (
    <div className="flex items-center justify-between gap-3 py-6">
      <Link
        className={`rounded-xl border px-4 py-2 text-sm
          ${disabledPrev ? "pointer-events-none opacity-40" : "hover:bg-gray-50 dark:hover:bg-gray-800"}
          bg-white dark:bg-gray-900 dark:border-gray-800
        `}
        href={mkHref(page - 1)}
      >
        Prev
      </Link>

      <p className="text-sm text-gray-600 dark:text-gray-300">
        Page <span className="font-medium text-gray-900 dark:text-gray-100">{page}</span> of{" "}
        <span className="font-medium text-gray-900 dark:text-gray-100">{totalPages}</span>
      </p>

      <Link
        className={`rounded-xl border px-4 py-2 text-sm
          ${disabledNext ? "pointer-events-none opacity-40" : "hover:bg-gray-50 dark:hover:bg-gray-800"}
          bg-white dark:bg-gray-900 dark:border-gray-800
        `}
        href={mkHref(page + 1)}
      >
        Next
      </Link>
    </div>
  );
}
