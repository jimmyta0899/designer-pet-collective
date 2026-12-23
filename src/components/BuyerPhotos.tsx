import { imgDims } from "@/lib/image-dims";

type BuyerPhoto = { src: string; alt: string; caption: string };

/**
 * Buyer photos imported from the brands' Taobao stores.
 * Caption what the photo shows only — no quotes, names or ratings were supplied.
 */
export default function BuyerPhotos({ photos }: { photos: BuyerPhoto[] }) {
  if (photos.length === 0) return null;
  return (
    <section className="section-sm border-t hairline">
      <div className="micro-label mb-3">Buyer photos from our brands&apos; Taobao stores</div>
      <h2 className="display text-4xl mb-6">From our buyers.</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
        {photos.map((p) => (
          <figure key={p.src}>
            <div className="aspect-[7/6] overflow-hidden" style={{ background: "var(--sand)" }}>
              <img {...imgDims(p.src)} src={p.src} alt={p.alt} className="w-full h-full object-cover" />
            </div>
            <figcaption className="text-xs mt-2 leading-relaxed" style={{ color: "var(--stone)" }}>
              {p.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
