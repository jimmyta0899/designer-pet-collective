"use client";

import { useMemo, useState } from "react";
import ProductCard from "./ProductCard";
import type { Product } from "@/lib/products";

type Brand = "all" | "RowRowland" | "MMCHOKK";
type PriceBand = "all" | "under50" | "50to100" | "over100";
type SortKey = "featured" | "price-asc" | "price-desc" | "name";

const PRICE_BANDS: { key: PriceBand; label: string; test: (p: number) => boolean }[] = [
  { key: "all", label: "All prices", test: () => true },
  { key: "under50", label: "Under $50", test: (p) => p < 50 },
  { key: "50to100", label: "$50–$100", test: (p) => p >= 50 && p <= 100 },
  { key: "over100", label: "Over $100", test: (p) => p > 100 },
];

const SORTS: { key: SortKey; label: string }[] = [
  { key: "featured", label: "Featured" },
  { key: "price-asc", label: "Price: low to high" },
  { key: "price-desc", label: "Price: high to low" },
  { key: "name", label: "Name: A–Z" },
];

export default function CollectionBrowser({ products }: { products: Product[] }) {
  const [brand, setBrand] = useState<Brand>("all");
  const [band, setBand] = useState<PriceBand>("all");
  const [sort, setSort] = useState<SortKey>("featured");

  const brands = useMemo(() => {
    const present = Array.from(new Set(products.map((p) => p.brand)));
    return present.length > 1 ? present : [];
  }, [products]);

  const shown = useMemo(() => {
    const bandTest = PRICE_BANDS.find((b) => b.key === band)!.test;
    let list = products.filter(
      (p) => (brand === "all" || p.brand === brand) && bandTest(p.price),
    );
    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [products, brand, band, sort]);

  return (
    <>
      <div className="sticky top-16 z-30 border-y hairline" style={{ background: "var(--bone)" }}>
        <div className="content-wrap flex flex-wrap items-center justify-between gap-3 py-3 text-[13px]">
          <div className="flex flex-wrap items-center gap-4">
            {brands.length > 0 && (
              <label className="flex items-center gap-2">
                <span className="sr-only">Brand</span>
                <select
                  value={brand}
                  onChange={(e) => setBrand(e.target.value as Brand)}
                  className="bg-transparent border hairline px-2 py-1 cursor-pointer"
                  aria-label="Filter by brand"
                >
                  <option value="all">Brand: All</option>
                  {brands.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </label>
            )}
            <label className="flex items-center gap-2">
              <span className="sr-only">Price</span>
              <select
                value={band}
                onChange={(e) => setBand(e.target.value as PriceBand)}
                className="bg-transparent border hairline px-2 py-1 cursor-pointer"
                aria-label="Filter by price"
              >
                {PRICE_BANDS.map((b) => (
                  <option key={b.key} value={b.key}>{b.key === "all" ? "Price: All" : b.label}</option>
                ))}
              </select>
            </label>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[12px]" style={{ color: "var(--stone)" }}>{shown.length} of {products.length}</span>
            <label className="flex items-center gap-2">
              <span className="sr-only">Sort</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                className="bg-transparent border hairline px-2 py-1 cursor-pointer"
                aria-label="Sort products"
              >
                {SORTS.map((s) => (
                  <option key={s.key} value={s.key}>{s.key === "featured" ? "Sort: Featured" : s.label}</option>
                ))}
              </select>
            </label>
          </div>
        </div>
      </div>

      <section className="content-wrap py-12 md:py-16">
        {shown.length === 0 ? (
          <p className="text-center py-16" style={{ color: "var(--stone)" }}>
            Nothing in this collection matches those filters.
          </p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-x-5 gap-y-10">
            {shown.map((p, i) => <ProductCard key={p.slug} product={p} index={i} />)}
          </div>
        )}
      </section>
    </>
  );
}
