import Image from "next/image";
import { Product } from "@/lib/types";

export function ProductCard({ product }: { product: Product }) {
  return (
    <div className="rounded-2xl border bg-white p-3 hover:shadow-sm transition-shadow dark:bg-gray-900 dark:border-gray-800">
      <div className="relative aspect-square overflow-hidden rounded-xl bg-gray-50 dark:bg-gray-950">
        <Image src={product.imageUrl} alt={product.name} fill className="object-cover" />
      </div>

      <div className="mt-3 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate font-medium">{product.name}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Added {new Date(product.createdAt).toLocaleDateString()}
          </p>
        </div>

        <p className="shrink-0 font-semibold">₦{product.price.toLocaleString()}</p>
      </div>
    </div>
  );
}
