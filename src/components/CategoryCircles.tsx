import Link from "next/link"
import Image from "next/image"
import { CATEGORY_CIRCLES } from "@/lib/data"

export default function CategoryCircles() {
  return (
    <section className="content-container py-6 sm:py-8 border-b border-neutral-200/70">
      <div className="flex items-center justify-between gap-4 mb-5">
        <div>
          <h2 className="font-display text-[19px] sm:text-[22px] font-bold text-cocoa-900 tracking-tight">
            Shop by Handmade Category
          </h2>
          <p className="text-xs text-neutral-500 mt-0.5">
            Explore forever crochet blooms, baby-safe plushies, and custom yarn gifts
          </p>
        </div>
        <Link
          href="/shop"
          className="text-xs font-bold text-cocoa-900 hover:text-blush-500 transition-colors whitespace-nowrap hidden sm:inline-flex items-center gap-1"
        >
          <span>All creations ({CATEGORY_CIRCLES.length})</span>
          <span>→</span>
        </Link>
      </div>

      <div className="flex items-start justify-start sm:justify-center gap-4 sm:gap-7 overflow-x-auto pb-2 no-scrollbar">
        {CATEGORY_CIRCLES.map((cat) => (
          <Link
            key={cat.id}
            href={`/shop?type=${cat.id}`}
            className="group flex flex-col items-center text-center shrink-0 w-[92px] sm:w-[114px]"
          >
            <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-neutral-200 bg-white shadow-sm transition-all duration-300 group-hover:scale-105 group-hover:border-cocoa-800 group-hover:shadow-pop">
              <Image
                src={cat.image}
                alt={cat.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <span className="absolute bottom-1 right-1 w-6 h-6 rounded-full bg-white/95 border border-cocoa-800 text-xs flex items-center justify-center shadow-2xs">
                {cat.emoji}
              </span>
            </div>
            <span className="font-display text-[12px] sm:text-[13px] font-bold text-cocoa-900 mt-2 group-hover:text-blush-500 transition-colors leading-tight">
              {cat.title}
            </span>
            <span className="text-[10.5px] text-neutral-500">{cat.subtitle}</span>
          </Link>
        ))}
      </div>
    </section>
  )
}
