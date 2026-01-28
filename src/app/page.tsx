import Image from "next/image";
import Link from "next/link";
import { vendors } from "@/lib/data";
import { ThemeToggle } from "@/components/ThemeToggle";
import lightLogo from "../../public/assets/lightLogo.png";
import darkLogo from "../../public/assets/darkLogo.svg";

/**
 * Home / Landing Page
 * - Shows a list of vendors (directory)
 * - Each vendor links to /site/[vendorSlug]
 * - Includes theme toggle (dark/light)
 */
export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-linear-to-b from-primary/5 to-gray-50 text-gray-900 dark:from-gray-950 dark:to-gray-950 dark:text-gray-100">
      {/* Header */}
      <header className="bg-white/80 shadow-sm backdrop-blur dark:bg-gray-900/80 dark:shadow-gray-800/50">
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
        <section className="rounded-3xl bg-linear-to-br from-white via-primary/5 to-primary/10 p-8 shadow-lg shadow-primary/10 dark:from-gray-900 dark:to-gray-900 dark:shadow-none">
          <div className="max-w-2xl">
            <h1 className="text-xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-gray-100">
              Discover Amazing Vendors
            </h1>
            <p className="mt-3 text-sm text-gray-700 dark:text-gray-300 sm:text-lg">
              Browse through our curated marketplace of independent vendors. Each store offers unique products and personalized shopping experiences.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-gray-700 dark:text-gray-400">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20">
                  <span className="text-lg">🏪</span>
                </div>
                <span className="font-medium">{vendors.length} Active Vendors</span>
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
                  className="group overflow-hidden rounded-3xl bg-white shadow-md shadow-primary/5 transition-all hover:shadow-xl hover:shadow-primary/10 dark:bg-gray-900 dark:shadow-none"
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
                    <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent" />
                  </div>

                  {/* Card Content */}
                  <div className="p-5">
                    <div className="flex items-center gap-3">
                      <div className="relative h-11 w-11 overflow-hidden rounded-2xl border border-primary/10 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-950">
                        <Image
                          src={vendor.logoUrl}
                          alt={`${vendor.name} logo`}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-gray-900 dark:text-gray-100">{vendor.name}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          <span className="font-medium">{vendor.slug}</span>
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center gap-3">
                      <Link
                        href={`/site/${vendor.slug}`}
                        className="flex-1 rounded-2xl bg-primary px-4 py-2.5 text-center text-sm font-semibold text-gray-700 dark:text-gray-200 shadow-md shadow-primary/30 transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/40"
                      >
                        Visit Store
                      </Link>
                      <Link
                        href={`/site/${vendor.slug}?sort=recent&page=1`}
                        className="rounded-2xl bg-primary/10 px-4 py-2.5 text-sm font-semibold text-gray-700 transition-all hover:bg-primary/20 hover:shadow-sm dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700"
                      >
                        Products
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-3xl bg-white p-10 text-center shadow-md dark:bg-gray-900">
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
      <footer className="bg-white/80 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] backdrop-blur dark:bg-gray-900/80 dark:shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.3)]">
        <div className="px-4 py-6">
          <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-300">
            <p>Padisquare Mini Sites</p>
            <p className="font-medium text-primary">&copy; 2026</p>
          </div>
        </div>
      </footer>
    </div>
  );
}