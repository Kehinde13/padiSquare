import Image from "next/image";
import Link from "next/link";
import { vendors } from "@/lib/data";
import { ThemeToggle } from "@/components/ThemeToggle";
import lightLogo from "../../public/assets/lightLogo.svg";
import darkLogo from "../../public/assets/darkLogo.svg";

/**
 * Home / Landing Page
 * - Shows a list of vendors (directory)
 * - Each vendor links to /site/[vendorSlug]
 * - Includes theme toggle (dark/light)
 */
export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-gray-50 text-gray-900 dark:bg-gray-950 dark:text-gray-100">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur dark:border-gray-800 dark:bg-gray-900/70">
        <div className="flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-3">
            <Image
              src={darkLogo}
              alt="Padisquare Logo"
              width={180}
              height={40}
              className="hidden h-10 w-auto dark:block"
              priority
            />
            <Image
              src={lightLogo}
              alt="Padisquare Logo"
              width={180}
              height={40}
              className="block h-10 w-auto dark:hidden"
              priority
            />
          </div>

          <ThemeToggle />
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10">
        {/* Hero Section */}
         {/* Hero Section */}
        <section className="rounded-2xl border bg-white p-8 dark:border-gray-800 dark:bg-gray-900">
          <div className="max-w-2xl">
            <h1 className="text-xl font-bold tracking-tight sm:text-4xl">
              Discover Amazing Vendors
            </h1>
            <p className="mt-3 text-sm text-gray-600 dark:text-gray-300 sm:text-lg">
              Browse through our curated marketplace of independent vendors. Each store offers unique products and personalized shopping experiences.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                  <span className="text-lg">🏪</span>
                </div>
                <span>{vendors.length} Active Vendors</span>
              </div>
            </div>
          </div>
        </section>

        {/* Vendor Grid */}
        <section className="mt-8">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Vendors</h2>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              {vendors.length} total
            </p>
          </div>

          {vendors.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {vendors.map((vendor) => (
                <div
                  key={vendor.slug}
                  className="overflow-hidden rounded-2xl border bg-white dark:border-gray-800 dark:bg-gray-900"
                >
                  {/* Hero Image */}
                  <div className="relative h-36">
                    <Image
                      src={vendor.heroImageUrl}
                      alt={`${vendor.name} hero`}
                      fill
                      className="object-cover"
                      priority={false}
                    />
                    <div className="absolute inset-0 bg-black/20" />
                  </div>

                  {/* Card Content */}
                  <div className="p-5">
                    <div className="flex items-center gap-3">
                      <div className="relative h-11 w-11 overflow-hidden rounded-xl border bg-white dark:border-gray-800 dark:bg-gray-950">
                        <Image
                          src={vendor.logoUrl}
                          alt={`${vendor.name} logo`}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate font-semibold">{vendor.name}</p>
                        <p className="text-xs text-gray-600 dark:text-gray-300">
                          Slug: <span className="font-medium">{vendor.slug}</span>
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center gap-3">
                      <Link
                        href={`/site/${vendor.slug}`}
                        className="flex-1 rounded-xl bg-primary px-4 py-2 text-center text-sm font-medium text-white hover:opacity-95"
                      >
                        Visit Store
                      </Link>
                      <Link
                        href={`/site/${vendor.slug}?sort=recent&page=1`}
                        className="rounded-xl border px-4 py-2 text-sm hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-800"
                      >
                        Products
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border bg-white p-10 text-center dark:border-gray-800 dark:bg-gray-900">
              <p className="text-lg font-medium">No vendors available</p>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                Add vendors in{" "}
                <code className="font-medium">src/lib/data.ts</code>
              </p>
            </div>
          )}
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t bg-white dark:border-gray-800 dark:bg-gray-900">
        <div className="px-4 py-6">
          <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-300">
            <p>Padisquare Mini Sites • Next.js App Router</p>
            <p className="font-medium text-primary">#159C47</p>
          </div>
        </div>
      </footer>
    </div>
  );
}