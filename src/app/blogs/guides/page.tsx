import type { Metadata } from "next";
import Link from "next/link";
import { POSTS } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Journal",
  description: "Design notes, care guides and honest answers about designer pet goods — from RowRowland and MMCHOKK.",
  alternates: { canonical: "/blogs/guides/" },
};

export default function JournalPage() {
  const categories = Array.from(new Set(POSTS.map((p) => p.category)));
  return (
    <div className="content-wrap py-16 min-h-[70vh]">
      <div className="micro-label mb-4">Journal</div>
      <h1 className="display text-6xl mb-5">Notes from the editors.</h1>
      <p className="max-w-2xl mb-12" style={{ color: "var(--stone)" }}>
        Honest, useful writing about feeding, fit and style — with a designer's point of view. We answer the
        question first, then show you the piece that helps.
      </p>
      <div className="flex flex-wrap gap-3 mb-12">
        {categories.map((c) => <span key={c} className="px-4 py-1.5 border hairline text-xs tracking-widest">{c}</span>)}
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
        {POSTS.map((p) => (
          <Link key={p.slug} href={`/blogs/guides/${p.slug}`} className="group block">
            <div className="aspect-[16/10] overflow-hidden mb-5" style={{ background: "var(--sand)" }}>
              <div className="w-full h-full flex items-center justify-center display text-4xl text-center px-6" style={{ color: "var(--ink)" }}>
                {p.title.split(" ").slice(0, 4).join(" ")}
              </div>
            </div>
            <div className="flex items-center gap-3 mb-3">
              <span className="micro-label" style={{ color: "var(--brass)" }}>{p.category}</span>
              <span className="text-xs" style={{ color: "var(--stone)" }}>{p.readMin} min read</span>
            </div>
            <h2 className="display text-3xl leading-tight mb-3 group-hover:underline">{p.title}</h2>
            <p className="text-sm" style={{ color: "var(--stone)" }}>{p.intro}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
