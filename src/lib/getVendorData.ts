import { vendors, products } from "@/lib/data";
import type { VendorResponse } from "@/lib/types";


export async function getVendorData(slug: string): Promise<VendorResponse | null> {
  const vendor = vendors.find((v) => v.slug === slug);
  if (!vendor) return null;

  const vendorProducts = products
    .filter((p) => p.vendorSlug === slug)
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1)); // most recent first

  return { vendor, products: vendorProducts };
}
