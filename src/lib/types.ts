export type Vendor = {
  slug: string;
  name: string;
  logoUrl: string;
  heroImageUrl: string;
};

export type Product = {
  id: string;
  vendorSlug: string;
  name: string;
  imageUrl: string;
  price: number;
  createdAt: string; // ISO
};

export type VendorResponse = {
  vendor: Vendor;
  products: Product[];
};
