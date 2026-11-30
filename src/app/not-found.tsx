import Link from "next/link";

export default function NotFound() {
  return (
    <div className="content-wrap py-32 min-h-[70vh] text-center">
      <div className="micro-label mb-5">404</div>
      <h1 className="display text-6xl mb-6">This page wandered off.</h1>
      <p className="mb-9 max-w-md mx-auto" style={{ color: "var(--stone)" }}>
        The piece you're looking for may have moved. Start with the collection — or write to us and we'll find it.
      </p>
      <div className="flex justify-center gap-4 flex-wrap">
        <Link href="/collections/designer-dog-bowls" className="btn-ink">Shop the Collection</Link>
        <Link href="/" className="px-8 h-[52px] inline-flex items-center border hairline text-xs tracking-widest">Home</Link>
      </div>
    </div>
  );
}
