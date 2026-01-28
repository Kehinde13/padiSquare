# Padisquare Multi-Vendor Mini Sites

A simplified multi-tenant storefront system built with Next.js App Router.  
Each vendor gets their own mini site with products, search, sorting, and pagination.

## 🔗 Live Demo

[padiSquare](https://padi-square-eta.vercel.app/)

## 📦 Repository

[Github](https://github.com/Kehinde13/padiSquare)

## 🧠 Project Overview

This project simulates how Padisquare could allow vendors to generate their own storefronts under a shared platform.

**Each vendor has:**

- A unique URL (`/site/[vendorSlug]`)
- Custom branding (name, logo, hero image)
- A product catalog with filtering and pagination

The goal was to keep the implementation clean, scalable, and production-minded, while staying within the scope of a frontend-focused task.

## 🏗️ Architecture & Key Decisions

### App Router (Next.js v14+)

The App Router was used to take advantage of:

- **Server Components** for data fetching and SEO
- Route-based loading and error states
- Clear separation between server and client logic

This aligns with modern Next.js best practices.

### Multi-Tenant Routing

Vendors are accessed via:

```
/site/[vendorSlug]
```

This mirrors a real multi-tenant architecture where:

- Each vendor has its own isolated page
- The same UI logic is reused
- Data is resolved dynamically based on the slug

### Data Source: Local JSON (Mock Backend)

Vendor and product data are stored in:

```
src/lib/data.ts
```

This approach satisfies the requirement to fetch data from a mock source or local data, while keeping the frontend simple and predictable.

A shared server-side helper (`getVendorData`) loads vendor and product data directly from JSON without relying on API routes. This avoids unnecessary network requests and keeps rendering fast.

### Server Components by Default

The vendor storefront page is implemented as a **Server Component**, which enables:

- Fast initial page loads
- SEO-friendly rendering
- URL-driven search, sorting, and pagination

**Client Components** are used only where interactivity is required (for example, search input and theme toggle).

### Search, Sorting & Pagination

Filtering logic is fully **URL-driven**, meaning:

- Search, sorting, and pagination state live in the URL
- Pages are shareable and bookmarkable
- Server Components recompute results on navigation

**Supported behaviors include:**

- Product search by name
- Sorting by most recent or price
- Paginated product grids

This closely reflects how real-world e-commerce storefronts behave.

### Loading, Empty & Error States

User experience is handled explicitly using App Router conventions:

- `loading.tsx` displays skeleton UI during data fetch
- `error.tsx` provides graceful failure handling
- Empty states clearly communicate when no products match filters

This ensures the interface always communicates what is happening.

### Styling & Responsiveness

**Tailwind CSS** is used for:

- Consistent spacing and typography
- Responsive layouts across breakpoints
- Rapid iteration without custom CSS overhead

A single brand color (`#159C47`) is applied consistently across the UI to reinforce identity.

### Dark Mode (Optional Enhancement)

A class-based dark mode system is implemented using:

- A global `ThemeProvider`
- Persistent user preference
- Tailwind's `dark:` variants

Dark mode is treated as a progressive enhancement and does not affect core functionality.

### Static Assets

All images are stored under:

```
public/assets/
```

This follows Next.js conventions for static files and ensures compatibility with `next/image` without additional configuration.

## 📁 Folder Structure (Simplified)

```
src/
├── app/
│   ├── site/[vendorSlug]/
│   │   ├── page.tsx
│   │   ├── loading.tsx
│   │   └── error.tsx
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│   ├── ProductCard.tsx
│   ├── VendorHero.tsx
│   ├── SearchSortBar.tsx
│   ├── Pagination.tsx
│   └── ThemeProvider.tsx
│
├── lib/
│   ├── data.ts
│   ├── getVendorData.ts
│   ├── utils.ts
│   └── types.ts
│
public/
└── assets/
```

## 🚀 Running the Project Locally

```bash
npm install
npm run dev
```

Then open:

- http://localhost:3000
- http://localhost:3000/site/green-mart
- http://localhost:3000/site/city-gadgets

## 🧩 Final Notes

This project prioritizes **clarity, correctness, and maintainability** over unnecessary complexity.

The architecture is intentionally designed to be easy to extend with:

- Real API integration
- Vendor authentication
- Checkout flows
- CMS-backed vendor management