"use client"

import React, { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Heart, ShoppingBag, Star } from "lucide-react"
import { Product } from "@/lib/data"
import { useStore } from "@/lib/store-context"

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, wishlist } = useStore()
  const [added, setAdded] = useState(false)
  const wished = wishlist.includes(product.id)

  const discountPct =
    product.compareAtPrice && product.compareAtPrice > product.price
      ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
      : 0

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    addToCart(product, product.colors[0]?.name || "Default", product.sizes[0] || "Standard", 1)
    setAdded(true)
    setTimeout(() => setAdded(false), 1400)
  }

  return (
    <div className="group relative flex flex-col justify-between h-full rounded-2xl bg-white border border-neutral-200/90 hover:border-blush-300 hover:shadow-pop-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden">
      <div className="flex flex-col flex-1">
        {/* 4:5 Image with hover swap */}
        <Link href={`/products/${product.slug}`} className="relative w-full aspect-[4/5] bg-neutral-50 overflow-hidden block">
          <Image
            src={product.image}
            alt={product.title}
            fill
            className="object-cover transition-all duration-500 group-hover:scale-105 group-hover:opacity-0"
          />
          <Image
            src={product.hoverImage || product.image}
            alt={`${product.title} alternate view`}
            fill
            className="object-cover opacity-0 transition-all duration-500 group-hover:opacity-100 group-hover:scale-105"
          />

          {/* Top-left badges */}
          <div className="absolute top-2 left-2 z-10 flex flex-col gap-1 pointer-events-none">
            {product.isHot && (
              <span className="inline-flex items-center rounded-full bg-blush-500 text-white px-2 py-0.5 text-[10px] font-bold shadow-sm">
                Popular
              </span>
            )}
            {discountPct > 0 && (
              <span className="inline-flex items-center rounded-full bg-rose-500 text-white px-2 py-0.5 text-[10px] font-bold shadow-sm">
                {discountPct}% off
              </span>
            )}
            <span
              className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[9.5px] font-bold shadow-2xs ${
                product.availability === "ready_to_ship"
                  ? "bg-mint-100/95 text-emerald-900 border-mint-400"
                  : "bg-butter-100/95 text-amber-900 border-butter-300"
              }`}
            >
              {product.availability === "ready_to_ship" ? "Ready to Ship" : "Made to Order"}
            </span>
          </div>

          {/* Wishlist Heart */}
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              toggleWishlist(product.id)
            }}
            aria-label="Toggle wishlist"
            className={`absolute top-2.5 right-2.5 z-10 w-8 h-8 rounded-full border flex items-center justify-center transition-all ${
              wished
                ? "bg-blush-500 border-cocoa-800 text-white"
                : "bg-white/90 border-neutral-200 text-cocoa-700 hover:border-cocoa-800"
            }`}
          >
            <Heart className={`w-4 h-4 ${wished ? "fill-white" : ""}`} />
          </button>
        </Link>

        {/* Product Info */}
        <div className="p-3 sm:p-3.5 flex flex-col flex-1 gap-2 sm:gap-1.5">
          {/* Yarn Color Swatches */}
          <div className="flex items-center flex-wrap gap-1.5">
            {product.colors.slice(0, 4).map((c) => (
              <span
                key={c.name}
                title={c.name}
                className="w-3.5 h-3.5 rounded-full border border-neutral-300 shrink-0"
                style={{ backgroundColor: c.hex }}
              />
            ))}
            <span className="text-[10px] sm:text-[10.5px] text-neutral-400 whitespace-nowrap">
              {product.colors.length} colors
            </span>
          </div>

          <Link
            href={`/products/${product.slug}`}
            className="font-display text-[13px] sm:text-[14px] font-bold text-cocoa-900 leading-snug line-clamp-2 hover:text-blush-500 transition-colors"
          >
            {product.title}
          </Link>

          <p className="hidden sm:block text-[11.5px] text-neutral-500 line-clamp-1">{product.shortDesc}</p>

          <div className="flex items-center flex-wrap gap-x-1.5 gap-y-0.5 text-[11px] text-amber-500 mt-auto pt-1">
            <span className="inline-flex items-center gap-0.5">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              <span className="font-bold text-cocoa-800">{product.rating.toFixed(1)}</span>
            </span>
            <span className="text-neutral-400">({product.reviewCount})</span>
            <span className="hidden sm:inline text-neutral-300">·</span>
            <span className="hidden sm:inline text-sage-700 font-semibold">{product.leadTimeDays}</span>
          </div>

          <div className="flex items-baseline gap-2 pt-0.5">
            <span className="font-display text-[16px] font-bold text-cocoa-900">
              ${product.price.toFixed(2)}
            </span>
            {product.compareAtPrice && (
              <span className="text-xs text-neutral-400 line-through">
                ${product.compareAtPrice.toFixed(2)}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Quick Add Pill */}
      <div className="px-3.5 pb-3.5">
        <button type="button" onClick={handleQuickAdd} className="card-btn">
          <ShoppingBag className="w-3.5 h-3.5" />
          <span>{added ? "Added to Cart ✓" : "Quick Add"}</span>
        </button>
      </div>
    </div>
  )
}
