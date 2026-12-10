import type { Metadata } from "next";
import ProductCard from "@/components/ProductCard";
import { LISTED_PRODUCTS } from "@/lib/products";

export const metadata: Metadata = {
  title: "Search",
  description: "Search the shop by product, brand or category.",
  robots: { index: false, follow: true },
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const term = (q ?? "").trim();
  const words = term.toLowerCase().split(/\s+/).filter(Boolean);

  const hits = words.length === 0
    ? []
    : LISTED_PRODUCTS.filter((p) => {
        const hay = [
          p.name,
          p.brand,
          p.series,
          p.keyword,
          p.tagline,
          ...(p.collections ?? []),
        ].join(" ").toLowerCase();
        return words.every((w) => hay.includes(w));
      });

  return (
    <div className="content-wrap py-16 min-h-[60vh]">
      <div className="micro-label mb-4">Search</div>
      <h1 className="display text-5xl mb-8">Find a piece</h1>

      <form action="/search/" method="get" className="max-w-xl flex border-b hairline mb-12" style={{ borderColor: "var(--line)" }}>
        <input
          type="search"
          name="q"
          defaultValue={term}
          placeholder="Bowl, collar, harness, brand…"
          aria-label="Search products"
          className="bg-transparent outline-none text-base py-3 flex-1"
        />
        <button type="submit" className="text-xs tracking-widest px-4">SEARCH</button>
      </form>

      {term && (
        <p className="text-sm mb-8" style={{ color: "var(--stone)" }}>
          {hits.length} {hits.length === 1 ? "piece" : "pieces"} for “{term}”
        </p>
      )}

      {term && hits.length === 0 && (
        <p style={{ color: "var(--stone)" }}>
          Nothing matches that yet. Try a shorter word, or browse the collections.
        </p>
      )}

      {hits.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-5 gap-y-10">
          {hits.map((p, i) => <ProductCard key={p.slug} product={p} index={i} />)}
        </div>
      )}
    </div>
  );
}
