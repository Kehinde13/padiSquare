import { VendorHero } from "@/components/VendorHero";
import { SearchSortBar } from "@/components/SearchSortBar";
import { ProductCard } from "@/components/ProductCard";
import { Pagination } from "@/components/Pagination";
import { filterSortProducts, paginate, SortKey } from "@/lib/utils";
import { getVendorData } from "@/lib/getVendorData";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";

type PageProps = {
  params: Promise<{ vendorSlug: string }>;
  searchParams: Promise<{ q?: string; sort?: string; page?: string }>;
};

export async function generateMetadata(props: PageProps) : Promise<Metadata> {
  const { vendorSlug } = await props.params;
  const data = await getVendorData(vendorSlug);

  if (!data) return { title: "Vendor not found" };

  return {
    title: `${data.vendor.name} | Storefront`,
    description: `Browse products from ${data.vendor.name}.`,
    openGraph: {
      title: `${data.vendor.name} | Storefront`,
      images: [data.vendor.heroImageUrl],
    },
  };
}

export default async function VendorPage(props: PageProps) {
  const { vendorSlug } = await props.params;
  const sp = await props.searchParams;

  const q = sp.q ?? "";
  const sort = (sp.sort ?? "recent") as SortKey;
  const page = Number(sp.page ?? "1");

  const data = await getVendorData(vendorSlug);
  if (!data) notFound();

  const filtered = filterSortProducts(data.products, q, sort);

  const pageSize = 8;
  const paged = paginate(filtered, page, pageSize);

  return (
    <main className="min-h-screen bg-linear-to-b from-primary/5 to-gray-50 dark:from-gray-950 dark:to-gray-950">
      <div className="mx-auto max-w-6xl px-4 py-8">
        {/* Back Button */}
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-2.5 text-sm font-semibold shadow-md transition-all hover:shadow-lg dark:bg-gray-900 dark:shadow-none"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
          Back to Home
        </Link>

        <VendorHero vendor={data.vendor} />

        <div className="mt-6 rounded-3xl bg-white p-4 shadow-md sm:p-5 dark:bg-gray-900 dark:shadow-none">
          <SearchSortBar initialQ={q} initialSort={sort} />
        </div>

        <section className="mt-6">
          {filtered.length === 0 ? (
            <div className="rounded-3xl bg-white p-8 text-center shadow-md dark:bg-gray-900 dark:shadow-none">
              <p className="text-lg font-medium">No products found</p>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
                Try a different search term.
              </p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
                {paged.items.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>

              <Pagination
                basePath={`/site/${vendorSlug}`}
                q={q}
                sort={sort}
                page={paged.page}
                totalPages={paged.totalPages}
              />
            </>
          )}
        </section>
      </div>
    </main>
  );
}