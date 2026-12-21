"use client"

import React, { Suspense, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { useParams } from "next/navigation"
import { Check, Gift, Heart, Minus, Plus, ShieldCheck, ShoppingBag, Sparkles, Star, Truck } from "lucide-react"
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import ProductCard from "@/components/ProductCard"
import { PRODUCTS } from "@/lib/data"
import { useStore } from "@/lib/store-context"

export default function ProductDetailPage() {
  const params = useParams<{ slug: string }>()
  const product = PRODUCTS.find((p) => p.slug === params.slug) || PRODUCTS[0]
  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4)

  const { addToCart, toggleWishlist, wishlist } = useStore()
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || "Default")
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || "Standard")
  const [qty, setQty] = useState(1)
  const [giftNote, setGiftNote] = useState("")
  const [activeImg, setActiveImg] = useState(0)
  const [added, setAdded] = useState(false)

  const wished = wishlist.includes(product.id)
  const activeGalleryItem = product.gallery[activeImg] || { url: product.image, type: "REAL_PHOTO", label: "Product Photo" }

  const handleAdd = () => {
    addToCart(product, selectedColor, selectedSize, qty, giftNote)
    setAdded(true)
    setTimeout(() => setAdded(false), 1800)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Suspense fallback={<div className="h-[140px] bg-blush-50 border-b-2 border-cocoa-800" />}>
        <Header />
      </Suspense>

      <main className="flex-1 content-container py-5 sm:py-8">
        {/* Breadcrumb */}
        <nav className="text-xs text-neutral-500 flex items-center gap-2 mb-5">
          <Link href="/" className="hover:text-cocoa-900">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-cocoa-900">All Creations</Link>
          <span>/</span>
          <span className="text-cocoa-900 font-semibold truncate">{product.title}</span>
        </nav>

        {/* Totoro 3-Column Layout: 1.15fr : 1fr : 1.05fr */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr_1.05fr] gap-6 lg:gap-8 items-start">
          {/* Col 1: Sticky Gallery */}
          <div className="lg:sticky lg:top-36 flex flex-col-reverse sm:flex-row gap-3">
            <div className="flex sm:flex-col gap-2.5 overflow-x-auto">
              {product.gallery.map((g, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImg(idx)}
                  className={`relative w-16 h-20 rounded-xl overflow-hidden border-2 shrink-0 ${
                    activeImg === idx ? "border-cocoa-900 shadow-pop" : "border-neutral-200"
                  }`}
                >
                  <Image src={g.url} alt={g.label} fill className="object-cover" />
                </button>
              ))}
            </div>

            <div className="relative flex-1 aspect-[4/5] rounded-3xl overflow-hidden border-2 border-cocoa-800 bg-white shadow-pop">
              <Image src={activeGalleryItem.url} alt={product.title} fill className="object-cover" />
              <span className="absolute top-3 left-3 rounded-full border border-cocoa-800 bg-white/95 px-2.5 py-0.5 text-[10px] font-bold text-cocoa-800">
                {activeGalleryItem.type === "REAL_PHOTO" ? "REAL PHOTO" : activeGalleryItem.type}
              </span>
            </div>
          </div>

          {/* Col 2: Product Story, Yarn Material & Accordions */}
          <div className="flex flex-col gap-5">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="sticker-badge bg-blush-100">{product.kind.toUpperCase()}</span>
                <span className="text-xs font-semibold text-sage-700">SKU: {product.sku}</span>
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-cocoa-900 leading-tight">
                {product.title}
              </h1>
              <div className="flex items-center gap-2 mt-2 text-xs">
                <div className="flex items-center gap-1 text-amber-500">
                  <Star className="w-4 h-4 fill-amber-400" />
                  <span className="font-bold text-cocoa-900">{product.rating}</span>
                </div>
                <span className="text-neutral-400">({product.reviewCount} verified reviews)</span>
              </div>
              <p className="mt-3 text-sm text-neutral-600 leading-relaxed">{product.description}</p>
            </div>

            {/* Materials & Specs Cards */}
            <div className="rounded-2xl border border-neutral-200 bg-white p-4 space-y-3 text-xs">
              <div>
                <p className="font-display font-bold text-cocoa-900">Yarn &amp; Material</p>
                <p className="text-neutral-600 mt-0.5">{product.yarnMaterial}</p>
              </div>
              <div className="border-t border-neutral-100 pt-2.5">
                <p className="font-display font-bold text-cocoa-900">Dimensions</p>
                <p className="text-neutral-600 mt-0.5">{product.dimensions}</p>
              </div>
              <div className="border-t border-neutral-100 pt-2.5">
                <p className="font-display font-bold text-cocoa-900">Care Instructions</p>
                <p className="text-neutral-600 mt-0.5">{product.care}</p>
              </div>
            </div>

            {/* Trust & Lead Time */}
            <div className="rounded-2xl border border-sage-200 bg-sage-100/60 p-4 space-y-2 text-xs text-cocoa-800">
              <div className="flex items-center gap-2 font-bold">
                <Truck className="w-4 h-4 text-sage-700" />
                <span>Production Lead-Time: {product.leadTimeDays}</span>
              </div>
              <div className="flex items-center gap-2">
                <Gift className="w-4 h-4 text-blush-500" />
                <span>Free US shipping on orders $75+ · Gift-wrapped with care</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-sage-700" />
                <span>Direct studio pricing · Hand-inspected before dispatch</span>
              </div>
            </div>
          </div>

          {/* Col 3: Sticky Floating Buy Box */}
          <div className="lg:sticky lg:top-36 rounded-3xl border-2 border-cocoa-800 bg-white p-6 shadow-pop-lg space-y-5">
            <div className="flex items-baseline justify-between">
              <div className="flex items-baseline gap-2.5">
                <span className="font-display text-3xl font-bold text-cocoa-900">
                  ${product.price.toFixed(2)}
                </span>
                {product.compareAtPrice && (
                  <span className="text-sm text-neutral-400 line-through">
                    ${product.compareAtPrice.toFixed(2)}
                  </span>
                )}
              </div>
              <span className="rounded-full bg-mint-100 border border-mint-400 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                {product.stock} in studio
              </span>
            </div>

            {/* Yarn Color Picker */}
            <div>
              <p className="font-display text-xs font-bold text-cocoa-900 mb-2">
                Yarn Color: <span className="text-blush-500">{selectedColor}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setSelectedColor(c.name)}
                    className={`inline-flex items-center gap-1.5 rounded-full border-2 px-3 py-1.5 text-xs font-display font-bold transition-all ${
                      selectedColor === c.name
                        ? "border-cocoa-900 bg-blush-50 text-cocoa-900"
                        : "border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400"
                    }`}
                  >
                    <span className="w-3.5 h-3.5 rounded-full border border-neutral-400" style={{ backgroundColor: c.hex }} />
                    <span>{c.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Size / Bundle */}
            <div>
              <p className="font-display text-xs font-bold text-cocoa-900 mb-2">
                Size / Option: <span className="text-sage-700">{selectedSize}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSelectedSize(s)}
                    className={`rounded-full border-2 px-3.5 py-1.5 text-xs font-display font-bold transition-all ${
                      selectedSize === s
                        ? "border-cocoa-900 bg-cocoa-900 text-white"
                        : "border-neutral-200 bg-white text-neutral-700 hover:border-cocoa-800"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom / Gift Note */}
            <div>
              <label className="font-display text-xs font-bold text-cocoa-900 block mb-1.5">
                Gift Note or Custom Yarn Request (optional)
              </label>
              <textarea
                rows={2}
                value={giftNote}
                onChange={(e) => setGiftNote(e.target.value)}
                placeholder="e.g., Wrap in kraft paper with 'Happy Birthday!' card..."
                className="w-full rounded-2xl border-2 border-neutral-200 p-2.5 text-xs focus:outline-none focus:border-cocoa-800"
              />
            </div>

            {/* Quantity + Actions (Clean stacked layout on mobile 390px, inline on sm+) */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <div className="flex items-center justify-between sm:justify-start gap-3">
                <div className="inline-flex items-center rounded-full border-2 border-cocoa-800 bg-neutral-50 px-2 h-11">
                  <button type="button" onClick={() => setQty(Math.max(1, qty - 1))} className="p-1.5" aria-label="Decrease">
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-8 text-center font-display text-sm font-bold">{qty}</span>
                  <button type="button" onClick={() => setQty(qty + 1)} className="p-1.5" aria-label="Increase">
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  className={`sm:hidden h-11 w-11 rounded-full border-2 border-cocoa-800 flex items-center justify-center shrink-0 ${
                    wished ? "bg-blush-500 text-white" : "bg-white text-cocoa-800"
                  }`}
                  aria-label="Wishlist"
                >
                  <Heart className={`w-4 h-4 ${wished ? "fill-white" : ""}`} />
                </button>
              </div>

              <button type="button" onClick={handleAdd} className="btn-pop w-full sm:flex-1 h-11 whitespace-nowrap">
                {added ? <Check className="w-4 h-4 shrink-0" /> : <ShoppingBag className="w-4 h-4 shrink-0" />}
                <span>{added ? "Added to Cart!" : `Add to Cart — $${(product.price * qty).toFixed(2)}`}</span>
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className={`hidden sm:flex h-11 w-11 rounded-full border-2 border-cocoa-800 items-center justify-center shrink-0 ${
                  wished ? "bg-blush-500 text-white" : "bg-white text-cocoa-800"
                }`}
                aria-label="Wishlist"
              >
                <Heart className={`w-4 h-4 ${wished ? "fill-white" : ""}`} />
              </button>
            </div>

            <Link
              href="/cart"
              className="w-full h-10 rounded-full border-2 border-cocoa-800 bg-butter-100 font-display text-xs font-bold text-cocoa-900 flex items-center justify-center gap-1.5 hover:bg-butter-200 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Proceed to Order Request</span>
            </Link>
          </div>
        </div>

        {/* Related Creations */}
        <section className="mt-14 pt-8 border-t border-neutral-200">
          <h2 className="font-display text-xl font-bold text-cocoa-900 mb-5">You May Also Love</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
