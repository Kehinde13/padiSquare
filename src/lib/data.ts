import { Product, Vendor } from "./types";

export const vendors: Vendor[] = [
  {
    slug: "green-mart",
    name: "Green Mart",
    logoUrl: "/assets/greenmartLogo.png",
    heroImageUrl: "/assets/greenmartBG.png",
  },
  {
    slug: "city-gadgets",
    name: "City Gadgets",
    logoUrl: "/assets/cityGadgetLogo.png",
    heroImageUrl: "/assets/cityGadgetBG.png",
  },
];

export const products: Product[] = [
  {
    id: "p1",
    vendorSlug: "green-mart",
    name: "Organic Avocado Pack",
    imageUrl: "/assets/avocado.png",
    price: 4200,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
  },
  {
    id: "p2",
    vendorSlug: "green-mart",
    name: "Green Smoothie Mix",
    imageUrl: "/assets/greenSmoothie.png",
    price: 2800,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 20).toISOString(),
  },
  {
    id: "p3",
    vendorSlug: "city-gadgets",
    name: "Wireless Earbuds",
    imageUrl: "/assets/airpods.png",
    price: 19500,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(),
  },
  {
    id: "p4",
    vendorSlug: "city-gadgets",
    name: "USB-C Fast Charger",
    imageUrl: "/assets/charger.png",
    price: 7500,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 10).toISOString(),
  },
];
