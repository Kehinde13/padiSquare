"use client";

import { useMemo, useState, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export function SearchSortBar({
  initialQ,
  initialSort,
  rightSlot,
}: {
  initialQ: string;
  initialSort: string;
  // Optional slot to render something on the right (we’ll use it for theme toggle)
  rightSlot?: React.ReactNode;
}) {
  const [q, setQ] = useState(initialQ);
  const [sort, setSort] = useState(initialSort || "recent");
  const [isPending, startTransition] = useTransition();

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  /**
   * Build next URL whenever q/sort changes.
   * We reset page to 1 because filters changed.
   */
  const nextUrl = useMemo(() => {
    const sp = new URLSearchParams(searchParams.toString());

    if (q.trim()) sp.set("q", q.trim());
    else sp.delete("q");

    sp.set("sort", sort);
    sp.set("page", "1");

    return `${pathname}?${sp.toString()}`;
  }, [pathname, searchParams, q, sort]);

  /**
   * Push URL changes (triggers server re-render)
   */
  function apply() {
    startTransition(() => router.push(nextUrl));
  }

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      {/* Search */}
      <div className="flex gap-2">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search products…"
          className="
            w-full sm:w-80 rounded-xl px-4 py-2 outline-none
            bg-white dark:bg-gray-950
            shadow-md transition-all hover:shadow-lg dark:shadow-none
            focus:ring-2 focus:ring-primary/30
          "
        />
        <button
          onClick={apply}
          className="rounded-xl bg-primary px-4 py-2 text-sm font-medium text-white hover:opacity-95"
          disabled={isPending}
        >
          {isPending ? "…" : "Search"}
        </button>
      </div>

      {/* Sort + optional right slot (theme toggle) */}
      <div className="flex items-center gap-2 justify-between sm:justify-end">
        <div className="flex items-center gap-2">
          <label className="text-sm text-gray-600 dark:text-gray-300">Sort:</label>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-xl shadow-md transition-all hover:shadow-lg px-3 py-2 text-sm bg-white dark:bg-gray-950 dark:border-gray-800"
          >
            <option value="recent">Most recent</option>
            <option value="price_asc">Price: low → high</option>
            <option value="price_desc">Price: high → low</option>
          </select>

          <button
            onClick={apply}
            className="rounded-xl shadow-md transition-all hover:shadow-lg px-3 py-2 text-sm bg-white dark:bg-gray-900 dark:border-gray-800"
            disabled={isPending}
          >
            Apply
          </button>
        </div>

        {/* Right slot area (Theme Toggle goes here) */}
        {rightSlot ? <div className="ml-2">{rightSlot}</div> : null}
      </div>
    </div>
  );
}
