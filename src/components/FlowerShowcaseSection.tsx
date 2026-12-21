import Link from "next/link"
import Image from "next/image"

const MINI_BLOOMS = [
  { name: "Blush Rose Stem", price: "$9.00", image: "/images/crochet/flower-bouquet.jpg", slug: "blush-tulip-lily-forever-crochet-bouquet" },
  { name: "Sunny Daisy Stem", price: "$7.50", image: "/images/crochet/flower-bouquet.jpg", slug: "pastel-rose-daisy-desk-pot-crochet" },
  { name: "Pink Lily Stem", price: "$11.00", image: "/images/crochet/flower-bouquet.jpg", slug: "sunshine-lavender-celebration-gift-set" },
]

export default function FlowerShowcaseSection() {
  return (
    <section className="content-container py-6 sm:py-10">
      <div className="rounded-3xl border-2 border-cocoa-800 bg-gradient-to-br from-blush-50 via-ivory to-butter-100 p-5 sm:p-8 shadow-pop">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left: Cozy Crochet Bouquet Photo */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border-2 border-cocoa-800 shadow-pop-lg">
              <Image
                src="/images/crochet/flower-bouquet.jpg"
                alt="Cosy Crochet Flowers Bouquet"
                fill
                className="object-cover"
              />
              <div className="absolute bottom-3 left-3 rounded-xl border-2 border-cocoa-800 bg-white/95 px-3 py-1.5 font-hand text-sm font-bold text-cocoa-900 shadow-sm">
                ♡ Handmade with Love · Never Wilts
              </div>
            </div>
          </div>

          {/* Right: Editorial Copy + Mini Flower Cards (matching designUI/slide hoa len .jpeg) */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            <span className="sticker-badge bg-white w-fit">🌷 FOREVER CROCHET BLOOMS</span>
            <h3 className="font-serif text-3xl sm:text-4xl font-bold text-cocoa-900 leading-tight tracking-tight">
              COSY CROCHET FLOWERS
            </h3>
            <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed max-w-lg">
              Build your own everlasting bouquet stem by stem, or choose a gift-wrapped arrangement crafted from 5-ply combed milk cotton.
            </p>

            <div className="grid grid-cols-3 gap-3 mt-1">
              {MINI_BLOOMS.map((b) => (
                <Link
                  key={b.name}
                  href={`/products/${b.slug}`}
                  className="group rounded-2xl border border-neutral-200 bg-white p-2 shadow-2xs hover:border-cocoa-800 hover:-translate-y-0.5 transition-all"
                >
                  <div className="relative aspect-square rounded-xl overflow-hidden bg-neutral-50">
                    <Image src={b.image} alt={b.name} fill className="object-cover group-hover:scale-105 transition-transform" />
                  </div>
                  <p className="font-display text-[11.5px] font-bold text-cocoa-900 mt-1.5 truncate">{b.name}</p>
                  <p className="text-[11px] font-semibold text-blush-500">{b.price}</p>
                </Link>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <Link href="/shop?type=flowers" className="btn-pop">
                Shop Crochet Flowers →
              </Link>
              <Link href="/shop?type=custom" className="btn-pop-light">
                Custom Bouquet Palette
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
