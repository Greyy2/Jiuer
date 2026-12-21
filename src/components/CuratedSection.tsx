import Link from "next/link"
import Image from "next/image"
import { Product } from "@/lib/data"
import ProductCard from "./ProductCard"

interface CuratedSectionProps {
  id: string
  title: string
  description: string
  href: string
  buttonText: string
  heroProduct: Product
  compactProduct: Product
  subHeading: string
  products: Product[]
}

export default function CuratedSection({
  id,
  title,
  description,
  href,
  buttonText,
  heroProduct,
  compactProduct,
  subHeading,
  products,
}: CuratedSectionProps) {
  return (
    <section id={id} className="content-container py-6 sm:py-10 border-b border-neutral-200/80">
      {/* 1. EDITORIAL SPOTLIGHT HEADER (Totoro-Exact 12-Col Layout) */}
      <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-neutral-200/90 bg-[#FAF9F6] p-4 sm:p-6 lg:p-8 shadow-sm mb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* LEFT (5 cols): Top 1 Photo 4:5 with price pill */}
          <div className="md:col-span-5 flex justify-center">
            <Link
              href={`/products/${heroProduct.slug}`}
              className="group relative block w-full max-w-[400px] aspect-[4/5] overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100 shadow-sm"
            >
              <Image
                src={heroProduct.image}
                alt={heroProduct.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute bottom-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-display text-xs font-bold shadow-sm border bg-white/95 text-cocoa-900 border-neutral-200">
                <span>${heroProduct.price.toFixed(2)}</span>
                {heroProduct.compareAtPrice && (
                  <span className="text-[11px] font-normal line-through text-neutral-400">
                    ${heroProduct.compareAtPrice.toFixed(2)}
                  </span>
                )}
              </div>
            </Link>
          </div>

          {/* CENTER (4 cols): Editors' Picks + Serif Title + View Collection Pill */}
          <div className="md:col-span-4 flex flex-col items-start justify-center py-2 text-left">
            <div className="inline-flex items-center gap-2 mb-2.5">
              <span className="flex h-5 w-5 items-center justify-center rounded bg-[#D35400] text-white font-serif font-black text-xs shadow-2xs">
                J
              </span>
              <span className="font-sans text-xs font-bold text-neutral-700">
                Artisan&apos;s Picks
              </span>
            </div>

            <h3 className="font-serif text-2xl sm:text-3xl lg:text-[34px] font-bold text-cocoa-900 leading-tight mb-3 tracking-tight">
              {title}
            </h3>

            <p className="text-xs sm:text-sm text-neutral-600 mb-5 leading-relaxed max-w-sm">
              {description}
            </p>

            <Link
              href={href}
              className="inline-flex items-center justify-center rounded-full border-2 border-cocoa-900 bg-white px-6 py-2.5 font-display text-xs sm:text-sm font-bold text-cocoa-900 shadow-pop transition-all hover:bg-cocoa-900 hover:text-white"
            >
              {buttonText} →
            </Link>
          </div>

          {/* CỘT PHẢI: Desktop only — tránh mobile bị kéo dài rối mắt */}
          <div className="hidden md:flex md:col-span-3 flex-col justify-between items-end h-full gap-4">
            <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center text-center p-2 self-end">
              <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full text-sage-700 fill-current drop-shadow-xs">
                <path d="M50 0 C54 7 59 7 66 3 C72 0 76 3 80 9 C84 15 88 17 95 18 C100 22 101 27 98 34 C95 40 97 44 100 50 C97 56 95 60 98 66 C101 73 100 78 95 82 C88 83 84 85 80 91 C76 97 72 100 66 97 C59 93 54 93 50 100 C46 93 41 93 34 97 C28 100 24 97 20 91 C16 85 12 83 5 82 C0 78 -1 73 2 66 C5 60 3 56 0 50 C3 44 5 40 2 34 C-1 27 0 22 5 18 C12 17 16 15 20 9 C24 3 28 0 34 3 C41 7 46 7 50 0 Z" />
              </svg>
              <span className="relative z-10 font-serif text-[10px] sm:text-[11px] font-bold text-white leading-tight px-1">
                Hand-hooked with soft milk cotton
              </span>
            </div>

            <Link
              href={`/products/${compactProduct.slug}`}
              className="group relative block w-full max-w-[240px] aspect-[4/5] overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100 shadow-sm self-end"
            >
              <Image
                src={compactProduct.image}
                alt={compactProduct.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute bottom-2.5 left-2.5 z-10 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-display text-[11px] font-bold shadow-sm border bg-white/95 text-cocoa-900 border-neutral-200">
                <span>${compactProduct.price.toFixed(2)}</span>
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* 2. PRODUCT SUB-GRID */}
      <div className="flex items-center justify-between mb-4">
        <h4 className="font-display text-base sm:text-lg font-bold text-cocoa-900">{subHeading}</h4>
        <Link href={href} className="text-xs font-bold text-blush-500 hover:underline">
          View all →
        </Link>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-5">
        {products.map((p, idx) => (
          <div key={p.id} className={idx >= 4 ? "hidden lg:block" : ""}>
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </section>
  )
}
