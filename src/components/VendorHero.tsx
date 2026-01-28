import Image from "next/image";
import { Vendor } from "@/lib/types";

export function VendorHero({ vendor }: { vendor: Vendor }) {
  return (
    <section className="relative overflow-hidden rounded-2xl bg-white dark:bg-gray-900 shadow-md transition-all hover:shadow-lg dark:shadow-none">
      {/* Hero image */}
      <div className="relative h-44 sm:h-56">
        <Image
          src={vendor.heroImageUrl}
          alt={`${vendor.name} hero`}
          fill
          className="object-cover"
          priority
        />
        {/* Dark overlay so text/logo area feels consistent */}
        <div className="absolute inset-0 bg-black/25" />
      </div>

      {/* Vendor header row */}
      <div className="flex items-center gap-4 p-5 sm:p-6">
        <div className="relative h-14 w-14 overflow-hidden rounded-xl bg-white dark:bg-gray-950 shadow-md transition-all hover:shadow-lg dark:shadow-none">
          <Image
            src={vendor.logoUrl}
            alt={`${vendor.name} logo`}
            fill
            className="object-cover"
          />
        </div>

        <div>
          <h1 className="text-xl sm:text-2xl font-semibold">{vendor.name}</h1>
          <p className="text-sm text-gray-600 dark:text-gray-300">Storefront</p>
        </div>

        <div className="ml-auto hidden sm:block">
          <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
            Padisquare Mini Site
          </span>
        </div>
      </div>
    </section>
  );
}
