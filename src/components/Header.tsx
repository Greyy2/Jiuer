"use client"

import React, { useState } from "react"
import Link from "next/link"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { Heart, LayoutDashboard, Menu, Search, ShoppingBag, X } from "lucide-react"
import { Mascot } from "./Mascot"
import { CONTENT_THEMES, PRODUCT_TYPES, PRODUCTS } from "@/lib/data"
import { useStore } from "@/lib/store-context"

const PROMOS = [
  { full: "100% HAND-CROCHETED WITH SOFT MILK COTTON", short: "100% Hand-Crocheted" },
  { full: "FREE US SHIPPING ON ORDERS OVER $75", short: "Free Ship $75+" },
  { full: "USE CODE CROCHET15 FOR 15% OFF YOUR ORDER", short: "Code CROCHET15 (-15%)" },
  { full: "GIFT-READY PACKAGING + HANDWRITTEN CARD", short: "Gift-Ready Wrap" },
]

export default function Header() {
  const pathname = usePathname()
  const router = useRouter()
  const searchParams = useSearchParams()
  const { cartCount, wishlist, searchQuery, setSearchQuery } = useStore()
  const [menuOpen, setMenuOpen] = useState(false)

  const activeType = searchParams.get("type") || "all"
  const activeTheme = searchParams.get("theme") || "all"

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    router.push(`/shop${searchQuery.trim() ? `?q=${encodeURIComponent(searchQuery.trim())}` : ""}`)
  }

  const countByType = (id: string) => {
    if (id === "all") return PRODUCTS.length
    if (id === "sale") return PRODUCTS.filter((p) => p.isSale).length
    return PRODUCTS.filter((p) => p.kind === id).length
  }

  const buildFilterUrl = (nextType: string, nextTheme: string) => {
    const params = new URLSearchParams()
    if (nextType && nextType !== "all") params.set("type", nextType)
    if (nextTheme && nextTheme !== "all") params.set("theme", nextTheme)
    const qs = params.toString()
    return `/shop${qs ? `?${qs}` : ""}`
  }

  return (
    <div className="sticky top-0 inset-x-0 z-50">
      {/* 1. Main Header Bar (Totoro Blush Pill Style) */}
      <header className="relative z-30 h-[62px] sm:h-[74px] border-b-2 border-cocoa-800 bg-blush-50/95 backdrop-blur-md">
        <nav className="content-container flex items-center justify-between h-full gap-x-2 sm:gap-x-4 text-cocoa-800">
          {/* Left: Mascot + Brand + Menu Pill */}
          <div className="flex items-center gap-x-2 sm:gap-x-3 shrink-0">
            <Link href="/" className="group flex items-center gap-x-2 shrink-0">
              <Mascot className="h-8 w-8 sm:h-9 sm:w-9 shrink-0 transition-transform group-hover:scale-105" />
              <div className="hidden sm:flex flex-col">
                <span className="font-display text-[22px] font-bold text-cocoa-800 tracking-tight leading-none">
                  Jieur
                </span>
                <span className="text-[10px] font-semibold text-sage-700 tracking-wider uppercase leading-none mt-0.5">
                  Crochet Studio
                </span>
              </div>
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="inline-flex items-center gap-x-1.5 h-9 sm:h-10 rounded-full border-2 border-cocoa-800 bg-white px-3 font-display text-[13px] font-bold text-cocoa-800 shadow-pop hover:bg-blush-100 transition-colors"
              aria-label="Open menu"
            >
              <Menu className="w-4 h-4" />
              <span className="hidden sm:inline">Menu</span>
            </button>
          </div>

          {/* Center: Search Bar */}
          <form onSubmit={handleSearchSubmit} className="flex-1 max-w-xl">
            <div className="relative flex items-center">
              <Search className="w-4 h-4 text-cocoa-500 absolute left-3.5 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search crochet tulips, capybara, baby gifts..."
                className="w-full h-9 sm:h-10 pl-10 pr-4 rounded-full border-2 border-cocoa-800 bg-white text-xs sm:text-sm text-cocoa-800 placeholder:text-cocoa-500 focus:outline-none focus:ring-2 focus:ring-blush-300"
              />
            </div>
          </form>

          {/* Right: Workspace Switch + Wishlist + Cart */}
          <div className="flex items-center gap-x-1.5 sm:gap-x-2.5 shrink-0">
            <Link
              href="/workspace"
              className="hidden md:inline-flex items-center gap-x-1.5 h-10 rounded-full border-2 border-cocoa-800 bg-sage-100 px-3.5 font-display text-[13px] font-bold text-sage-900 shadow-pop hover:bg-sage-200 transition-colors"
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Workspace</span>
            </Link>

            <Link
              href="/shop?wishlist=1"
              className="relative inline-flex items-center justify-center h-9 w-9 sm:h-10 sm:w-10 rounded-full border-2 border-cocoa-800 bg-white text-cocoa-800 shadow-pop hover:bg-blush-100 transition-colors"
              aria-label="Wishlist"
            >
              <Heart className="w-4 h-4" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-blush-500 text-white text-[10px] font-bold flex items-center justify-center border border-cocoa-800">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <Link
              href="/cart"
              className="inline-flex items-center justify-center gap-x-1.5 h-9 sm:h-10 rounded-full border-2 border-cocoa-800 bg-white px-2.5 sm:px-4 font-display text-xs sm:text-[13px] font-bold text-cocoa-800 shadow-pop hover:bg-blush-100 transition-colors"
              aria-label="Shopping Cart"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Cart</span>
              <span className="inline-flex items-center justify-center rounded-full bg-blush-100 text-cocoa-800 px-1.5 min-w-5 h-5 text-[11px] font-bold">
                {cartCount}
              </span>
            </Link>
          </div>
        </nav>
      </header>

      {/* 2. Announcement Marquee (Mint Green Bar — compact & readable on mobile) */}
      <div className="overflow-hidden border-b sm:border-b-2 border-cocoa-800 bg-[#E6F7F0] py-0.5 sm:py-1 text-[10.5px] sm:text-[12.5px] font-bold tracking-wide text-[#164E3A]">
        <div className="flex w-max animate-marquee whitespace-nowrap">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center" aria-hidden={dup === 1}>
              {PROMOS.map((msg, i) => (
                <span key={i} className="mx-3.5 sm:mx-6 flex items-center gap-1.5">
                  <span className="text-emerald-600 text-[9px] sm:text-[11px]">•</span>
                  <span className="sm:hidden">{msg.short}</span>
                  <span className="hidden sm:inline">{msg.full}</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 3. Two-Row Totoro-Style Filter Sub-Bar */}
      <div className="border-b border-cocoa-800/15 bg-cream/95 backdrop-blur-sm">
        <div className="content-container py-2 flex flex-col gap-1.5">
          {/* Row 1: Category Filter */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-neutral-400 shrink-0 mr-1">
              Category:
            </span>
            {PRODUCT_TYPES.map((t) => {
              const active = pathname === "/shop" ? activeType === t.id : t.id === "all" && pathname === "/"
              return (
                <Link
                  key={t.id}
                  href={buildFilterUrl(t.id, activeTheme)}
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[12px] font-display font-bold shrink-0 border transition-all whitespace-nowrap ${
                    active
                      ? "border-cocoa-800 bg-blush-100 text-cocoa-900 shadow-2xs"
                      : "border-neutral-200 bg-white text-neutral-700 hover:border-blush-300 hover:bg-blush-50/60"
                  }`}
                >
                  <span>{t.label}</span>
                  <span className="text-[10px] text-neutral-500">({countByType(t.id)})</span>
                </Link>
              )
            })}
          </div>

          {/* Row 2: Theme / Occasion Filter (Desktop & tablet only to keep mobile header compact) */}
          <div className="hidden sm:flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-neutral-400 shrink-0 mr-1">
              Theme:
            </span>
            {CONTENT_THEMES.map((th) => {
              const active = pathname === "/shop" && activeTheme === th.id
              return (
                <Link
                  key={th.id}
                  href={buildFilterUrl(activeType, th.id)}
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold shrink-0 border transition-all whitespace-nowrap ${
                    active
                      ? "border-cocoa-900 bg-cocoa-900 text-white"
                      : "border-neutral-200 bg-neutral-50/70 text-neutral-600 hover:border-neutral-400"
                  }`}
                >
                  <span>{th.label}</span>
                </Link>
              )
            })}
          </div>
        </div>
      </div>

      {/* Side Drawer Menu (Totoro SideMenu Style) */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div className="fixed inset-0 bg-cocoa-900/40 backdrop-blur-xs" onClick={() => setMenuOpen(false)} />
          <aside className="relative z-10 w-80 max-w-[85vw] h-full bg-ivory border-r-2 border-cocoa-800 p-5 flex flex-col justify-between overflow-y-auto shadow-2xl">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-neutral-200">
                <div className="flex items-center gap-2">
                  <Mascot className="h-8 w-8" />
                  <span className="font-display text-lg font-bold text-cocoa-900">Jieur Studio</span>
                </div>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className="p-1.5 rounded-full border border-neutral-300 hover:bg-blush-100"
                  aria-label="Close menu"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-5">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-sage-700 px-1 mb-2.5">
                  Collections &amp; Deals
                </p>
                <div className="flex flex-col gap-2">
                  <Link href="/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2.5 rounded-xl border-2 border-cocoa-800/15 bg-blush-50/80 font-display text-sm font-bold text-cocoa-900 shadow-2xs hover:border-cocoa-800 hover:bg-blush-100 transition-all">
                    Home
                  </Link>
                  <Link href="/shop" onClick={() => setMenuOpen(false)} className="px-3.5 py-2.5 rounded-xl border-2 border-cocoa-800/15 bg-butter-100/80 font-display text-sm font-bold text-cocoa-900 shadow-2xs hover:border-cocoa-800 hover:bg-butter-200 transition-all">
                    All Handmade Creations
                  </Link>
                  <div className="my-1 border-t border-cocoa-800/10" />
                  {PRODUCT_TYPES.filter((t) => t.id !== "all").map((t) => (
                    <Link
                      key={t.id}
                      href={buildFilterUrl(t.id, "all")}
                      onClick={() => setMenuOpen(false)}
                      className="px-3.5 py-2.5 rounded-xl border border-cocoa-800/10 bg-white/90 font-display text-sm font-semibold text-cocoa-800 hover:bg-blush-50 hover:border-blush-300 flex items-center justify-between transition-all"
                    >
                      <span>{t.label}</span>
                      <span className="inline-flex items-center justify-center rounded-full bg-blush-100 border border-blush-200 px-2 py-0.5 text-[11px] font-bold text-cocoa-800">
                        {countByType(t.id)}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-neutral-200/80">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-neutral-400 px-1 mb-2.5">
                  Management
                </p>
                <Link
                  href="/workspace"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2 px-3 py-2.5 rounded-xl border-2 border-cocoa-800 bg-sage-100 font-display text-sm font-bold text-sage-900"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  <span>Open Business Workspace</span>
                </Link>
              </div>
            </div>

            <div className="pt-4 border-t border-neutral-200 text-xs text-neutral-500">
              100% Hand-Crocheted · Milk Cotton · Made to Order
            </div>
          </aside>
        </div>
      )}
    </div>
  )
}
