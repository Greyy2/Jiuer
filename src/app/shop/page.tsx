"use client"

import React, { Suspense, useMemo, useState } from "react"
import { useSearchParams } from "next/navigation"
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import ProductCard from "@/components/ProductCard"
import { CONTENT_THEMES, PRODUCT_TYPES, PRODUCTS } from "@/lib/data"
import { useStore } from "@/lib/store-context"

function ShopContent() {
  const searchParams = useSearchParams()
  const { wishlist, searchQuery } = useStore()
  const [sortBy, setSortBy] = useState<"featured" | "price_asc" | "price_desc" | "rating">("featured")
  const [availability, setAvailability] = useState<"all" | "ready_to_ship" | "made_to_order">("all")

  const typeParam = searchParams.get("type") || "all"
  const themeParam = searchParams.get("theme") || "all"
  const qParam = searchParams.get("q") || searchQuery
  const wishlistOnly = searchParams.get("wishlist") === "1"

  const filtered = useMemo(() => {
    let list = [...PRODUCTS]
    if (wishlistOnly) {
      list = list.filter((p) => wishlist.includes(p.id))
    }
    if (typeParam === "sale") {
      list = list.filter((p) => p.isSale)
    } else if (typeParam !== "all") {
      list = list.filter((p) => p.kind === typeParam)
    }
    if (themeParam !== "all") {
      list = list.filter((p) => p.themes.includes(themeParam))
    }
    if (availability !== "all") {
      list = list.filter((p) => p.availability === availability)
    }
    if (qParam.trim()) {
      const q = qParam.trim().toLowerCase()
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.shortDesc.toLowerCase().includes(q) ||
          p.kind.toLowerCase().includes(q)
      )
    }
    if (sortBy === "price_asc") list.sort((a, b) => a.price - b.price)
    if (sortBy === "price_desc") list.sort((a, b) => b.price - a.price)
    if (sortBy === "rating") list.sort((a, b) => b.rating - a.rating)
    return list
  }, [typeParam, themeParam, qParam, wishlistOnly, wishlist, availability, sortBy])

  const activeTypeLabel = PRODUCT_TYPES.find((t) => t.id === typeParam)?.label || "All"
  const activeThemeLabel = CONTENT_THEMES.find((t) => t.id === themeParam)?.label || "All Themes"

  return (
    <main className="flex-1 content-container py-6 sm:py-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-neutral-200">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-cocoa-900">
            {wishlistOnly ? "Your Saved Wishlist ♡" : "All Handmade Creations"}
          </h1>
          <p className="text-xs sm:text-sm text-neutral-500 mt-1">
            Showing <strong className="text-cocoa-900">{filtered.length}</strong> creations · Category:{" "}
            <span className="font-semibold text-blush-500">{activeTypeLabel}</span> · Theme:{" "}
            <span className="font-semibold text-sage-700">{activeThemeLabel}</span>
          </p>
        </div>

        <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 w-full sm:w-auto">
          <select
            value={availability}
            onChange={(e) => setAvailability(e.target.value as typeof availability)}
            className="h-9 w-full sm:w-auto rounded-full border-2 border-cocoa-800 bg-blush-50 px-3 text-xs font-display font-bold text-cocoa-900 shadow-pop"
          >
            <option value="all">All Stock</option>
            <option value="ready_to_ship">Ready to Ship</option>
            <option value="made_to_order">Made to Order</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="h-9 w-full sm:w-auto rounded-full border-2 border-cocoa-800 bg-butter-100 px-3 text-xs font-display font-bold text-cocoa-900 shadow-pop"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price_asc">Price: Low–High</option>
            <option value="price_desc">Price: High–Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="my-12 rounded-3xl border-2 border-dashed border-neutral-300 bg-white p-10 text-center">
          <p className="font-display text-lg font-bold text-cocoa-900">No crochet creations match your filter</p>
          <p className="text-xs text-neutral-500 mt-1">Try clearing a category or theme filter above.</p>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </main>
  )
}

export default function ShopPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Suspense fallback={<div className="h-[140px] bg-blush-50 border-b-2 border-cocoa-800" />}>
        <Header />
      </Suspense>
      <Suspense fallback={<div className="content-container py-12 text-sm">Loading catalog...</div>}>
        <ShopContent />
      </Suspense>
      <Footer />
    </div>
  )
}
