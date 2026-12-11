"use client";

import Link from "next/link";
import type { Product } from "@/lib/products";

export default function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  return (
    <Link href={`/products/${product.slug}`} className="group block" data-reveal-child={index}>
      <div className="relative aspect-[4/5] overflow-hidden" style={{ background: "var(--paper)" }}>
        <img
          src={product.images[0].src}
          alt={product.images[0].alt}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>
      <div className="pt-4">
        <div className="micro-label mb-1.5">{product.brand} · {product.series}</div>
        <h3 className="display text-xl leading-tight">{product.name}</h3>
        <p className="text-[13px] mt-1.5 leading-snug" style={{ color: "var(--stone)" }}>{product.cardTagline ?? product.tagline}</p>
        {product.cardNote && (
          <p className="text-[12px] mt-1.5 leading-snug" style={{ color: "var(--ink)" }}>
            <span style={{ color: "var(--brass)" }}>— </span>{product.cardNote}
          </p>
        )}
        <p className="text-sm mt-2">${product.price.toFixed(2)}</p>
      </div>
    </Link>
  );
}
