import { Product } from "./types";

export type SortKey = "recent" | "price_asc" | "price_desc";

export function filterSortProducts(
  items: Product[],
  q: string,
  sort: SortKey
) {
  const query = q.trim().toLowerCase();

  let out = query
    ? items.filter((p) => p.name.toLowerCase().includes(query))
    : items;

  if (sort === "price_asc") out = [...out].sort((a, b) => a.price - b.price);
  if (sort === "price_desc") out = [...out].sort((a, b) => b.price - a.price);
  if (sort === "recent")
    out = [...out].sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));

  return out;
}

export function paginate<T>(items: T[], page: number, pageSize: number) {
  const safePage = Number.isFinite(page) && page > 0 ? page : 1;
  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const clampedPage = Math.min(safePage, totalPages);

  const start = (clampedPage - 1) * pageSize;
  const end = start + pageSize;

  return {
    items: items.slice(start, end),
    page: clampedPage,
    total,
    totalPages,
  };
}
