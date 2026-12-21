import React, { Suspense } from "react"
import Link from "next/link"
import Header from "@/components/Header"
import Hero from "@/components/Hero"
import TrustBar from "@/components/TrustBar"
import CategoryCircles from "@/components/CategoryCircles"
import CuratedSection from "@/components/CuratedSection"
import Footer from "@/components/Footer"
import { PRODUCTS } from "@/lib/data"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Suspense fallback={<div className="h-[140px] bg-blush-50 border-b-2 border-cocoa-800" />}>
        <Header />
      </Suspense>

      <main className="flex-1">
        {/* 1. Totoro-Style Layered Hero */}
        <Hero />

        {/* 2. Floating Trust Bar */}
        <TrustBar />

        {/* 3. Etsy-Style Round Category Circles */}
        <CategoryCircles />

        {/* 4. MỤC NỘI DUNG SẢN PHẨM DUY NHẤT (Handmade Crochet — giống Totoro CuratedSection) */}
        <CuratedSection
          id="featured-crochet"
          title="Handmade Crochet Creations"
          description="Forever milk-cotton flower bouquets, baby-safe 4-ply plushies, and custom yarn gifts — all handcrafted in small batches."
          href="/shop"
          buttonText="View all creations"
          heroProduct={PRODUCTS[0]}
          compactProduct={PRODUCTS[1]}
          subHeading="Featured Handmade Creations"
          products={PRODUCTS.slice(2, 8)}
        />

        {/* 5. Brand Story & Custom Commission Sanctuary (Totoro Sanctuary Style) */}
        <section className="content-container pt-6 pb-8">
          <div className="rounded-3xl border-2 border-cocoa-800 bg-gradient-to-br from-blush-50/70 via-white to-sage-100/60 p-6 sm:p-10 text-center shadow-pop">
            <span className="sticker-badge bg-white mb-3">HANDMADE COMMERCE OS</span>
            <h3 className="font-serif text-2xl sm:text-4xl font-bold text-cocoa-900">
              Jieur Studio — Slow-Crafted Yarn Treasures
            </h3>
            <p className="mt-3 text-xs sm:text-sm text-neutral-600 max-w-2xl mx-auto leading-relaxed">
              Every piece is crocheted to order or made in small batches with traceable milk cotton yarn, clear production lead-times, and transparent pricing.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link href="/shop" className="btn-pop">
                Browse Full Catalog →
              </Link>
              <Link href="/workspace" className="btn-pop-light">
                Open Admin Workspace
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
