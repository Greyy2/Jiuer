"use client"

import React, { Suspense, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { CheckCircle2, Mail, Minus, Plus, ShieldCheck, Trash2, X } from "lucide-react"
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import { useStore } from "@/lib/store-context"

export default function CartPage() {
  const { cart, cartSubtotal, updateQuantity, removeFromCart, submitOrderRequest, lastOrder } = useStore()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [address, setAddress] = useState("")
  const [coupon, setCoupon] = useState("")
  const [agreed, setAgreed] = useState(true)
  const [mobileStep, setMobileStep] = useState<"cart" | "checkout">("cart")

  const shipping = cartSubtotal >= 75 || cartSubtotal === 0 ? 0 : 5.95
  const discount = coupon.trim().toUpperCase() === "CROCHET15" ? Number((cartSubtotal * 0.15).toFixed(2)) : 0
  const total = Math.max(0, cartSubtotal - discount + shipping)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!cart.length || !agreed) return
    submitOrderRequest({ name, email, phone, address, coupon })
    setMobileStep("cart")
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Suspense fallback={<div className="h-[140px] bg-blush-50 border-b-2 border-cocoa-800" />}>
        <Header />
      </Suspense>

      <main className="flex-1 content-container py-6 sm:py-10">
        {lastOrder && cart.length === 0 ? (
          <div className="max-w-2xl mx-auto rounded-3xl border-2 border-cocoa-800 bg-white p-8 text-center shadow-pop-lg">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-cocoa-900 mt-3">
              Order Request Received! ({lastOrder.orderCode})
            </h1>
            <p className="text-sm text-neutral-600 mt-2">
              Status: <span className="font-bold text-amber-700">PENDING_CONFIRMATION</span>. Our studio will contact{" "}
              <strong>{lastOrder.customerName}</strong> ({lastOrder.phone}) to confirm yarn colors and manual payment details.
            </p>
            <div className="mt-5 rounded-2xl bg-blush-50 border border-blush-200 p-4 text-left text-xs space-y-1">
              <p><strong>Total Estimated:</strong> ${lastOrder.total.toFixed(2)}</p>
              <p><strong>Delivery Address:</strong> {lastOrder.address}</p>
            </div>
            <div className="mt-6 flex justify-center gap-3">
              <Link href="/shop" className="btn-pop">Continue Shopping</Link>
              <Link href="/workspace" className="btn-pop-light">View in Workspace</Link>
            </div>
          </div>
        ) : (
          /* Desktop: 2/3 Your Cart + 1/3 Order Form visible side-by-side. Mobile: 1 unified card with 2-state toggle */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
            {/* Left (2/3 on desktop, full on mobile): Your Cart */}
            <div className={`${mobileStep === "checkout" ? "hidden lg:block" : "block"} lg:col-span-8 rounded-2xl sm:rounded-3xl border-2 border-cocoa-800 bg-white p-4 sm:p-7 shadow-pop min-w-0`}>
              <div className="flex flex-wrap items-baseline justify-between gap-1 sm:gap-3 border-b border-neutral-200 pb-2.5 sm:pb-4">
                <div className="min-w-0">
                  <h1 className="font-display text-sm sm:text-3xl font-bold text-cocoa-900">Your Cart</h1>
                  <p className="text-[9.5px] sm:text-xs text-neutral-500 mt-0.5 leading-tight">{cart.length} item(s) · Code CROCHET15</p>
                </div>
                <Link href="/shop" className="text-[9.5px] sm:text-xs font-bold text-blush-500 hover:underline whitespace-nowrap shrink-0">
                  ← Shop
                </Link>
              </div>

              {cart.length === 0 ? (
                <div className="py-6 sm:py-12 text-center">
                  <p className="font-display text-xs sm:text-lg font-bold text-cocoa-900">Your bag is empty</p>
                  <p className="text-[10px] sm:text-xs text-neutral-500 mt-1">Add flowers or plushies to order.</p>
                  <Link href="/shop" className="btn-pop mt-3 sm:mt-5 text-[10.5px] sm:text-sm px-3 sm:px-6 py-1.5 sm:py-2.5">Explore Shop →</Link>
                </div>
              ) : (
                <div className="divide-y divide-neutral-100">
                  {cart.map((item, idx) => (
                    <div key={idx} className="py-4 flex items-center gap-4">
                      <div className="relative w-16 h-20 rounded-xl overflow-hidden border border-neutral-200 shrink-0">
                        <Image src={item.product.image} alt={item.product.title} fill className="object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <Link href={`/products/${item.product.slug}`} className="font-display text-sm font-bold text-cocoa-900 hover:text-blush-500 line-clamp-1">
                          {item.product.title}
                        </Link>
                        <p className="text-[11px] text-neutral-500 mt-0.5">
                          {item.color} · {item.size}
                        </p>
                        {item.note && <p className="text-[11px] text-sage-700 italic mt-0.5">Note: {item.note}</p>}
                      </div>

                      <div className="inline-flex items-center rounded-full border border-neutral-300 px-1.5 h-8">
                        <button type="button" onClick={() => updateQuantity(idx, -1)} className="p-1" aria-label="Minus">
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-6 text-center text-xs font-bold">{item.quantity}</span>
                        <button type="button" onClick={() => updateQuantity(idx, 1)} className="p-1" aria-label="Plus">
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="text-right min-w-[64px]">
                        <p className="font-display text-sm font-bold text-cocoa-900">
                          ${(item.product.price * item.quantity).toFixed(2)}
                        </p>
                        <button type="button" onClick={() => removeFromCart(idx)} className="text-neutral-400 hover:text-rose-500 mt-1" aria-label="Remove">
                          <Trash2 className="w-3.5 h-3.5 ml-auto" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Totals Summary */}
              <div className="mt-3 sm:mt-5 pt-2.5 sm:pt-4 border-t border-neutral-200 space-y-1.5 sm:space-y-2 text-[10px] sm:text-xs">
                <div className="flex items-center justify-between gap-1.5 sm:gap-3">
                  <span className="text-neutral-600">Coupon:</span>
                  <input
                    value={coupon}
                    onChange={(e) => setCoupon(e.target.value)}
                    placeholder="CROCHET15"
                    className="h-6 sm:h-8 w-20 sm:w-36 rounded-full border border-neutral-300 px-2 sm:px-3 text-[9.5px] sm:text-xs font-bold uppercase"
                  />
                </div>
                <div className="flex justify-between text-neutral-600">
                  <span>Subtotal</span>
                  <span>${cartSubtotal.toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-semibold">
                    <span>Discount</span>
                    <span>-${discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-neutral-600">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between font-display text-sm sm:text-lg font-bold text-cocoa-900 pt-2 border-t border-neutral-200">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>

                {/* Mobile-only inline button to toggle into Order Request step inside the same flow */}
                <button
                  type="button"
                  onClick={() => setMobileStep("checkout")}
                  className="lg:hidden btn-pop w-full h-11 text-sm mt-3"
                >
                  <Mail className="w-4 h-4 mr-1.5" />
                  Fill Order Details — ${total.toFixed(2)}
                </button>
              </div>
            </div>

            {/* Right (1/3 on desktop always visible; mobile shows when toggled) */}
            <form
              onSubmit={handleSubmit}
              className={`${mobileStep === "cart" ? "hidden lg:block" : "block"} lg:col-span-4 rounded-2xl sm:rounded-3xl border-2 border-cocoa-800 bg-blush-50/80 p-4 sm:p-5 shadow-pop space-y-3 min-w-0`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="inline-flex items-center gap-1 rounded-full border border-cocoa-800 bg-butter-100 px-2.5 py-0.5 text-[10px] font-bold text-cocoa-900 mb-1">
                    <Mail className="w-3 h-3" /> Order Request
                  </span>
                  <h2 className="font-display text-xl font-bold text-cocoa-900 leading-tight">
                    Order Details
                  </h2>
                  <p className="text-[11px] text-neutral-600 mt-0.5">
                    Studio confirms stock &amp; payment via Zalo/Email.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileStep("cart")}
                  aria-label="Back to cart"
                  className="lg:hidden inline-flex items-center gap-1 rounded-full border border-cocoa-800 bg-white px-2.5 py-1 text-[10.5px] font-bold text-cocoa-900 shrink-0"
                >
                  <X className="w-3 h-3" /> Cart
                </button>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-1 gap-2.5">
                <div>
                  <label className="text-[11px] font-bold text-cocoa-900 block mb-0.5">Full Name *</label>
                  <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Emma Watson" className="w-full h-9 rounded-xl border-2 border-cocoa-800/20 bg-white px-2.5 text-xs" />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-cocoa-900 block mb-0.5">Phone / Zalo *</label>
                  <input required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+84 / +1..." className="w-full h-9 rounded-xl border-2 border-cocoa-800/20 bg-white px-2.5 text-xs" />
                </div>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-1 gap-2.5">
                <div>
                  <label className="text-[11px] font-bold text-cocoa-900 block mb-0.5">Email *</label>
                  <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="emma@example.com" className="w-full h-9 rounded-xl border-2 border-cocoa-800/20 bg-white px-2.5 text-xs" />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-cocoa-900 block mb-0.5">Address *</label>
                  <input required value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Street, City..." className="w-full h-9 rounded-xl border-2 border-cocoa-800/20 bg-white px-2.5 text-xs" />
                </div>
              </div>

              <label className="flex items-start gap-2 text-[11px] text-neutral-600 cursor-pointer leading-snug">
                <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-0.5" />
                <span>Handmade items take 2–7 days to craft.</span>
              </label>

              <button type="submit" disabled={!cart.length} className="btn-pop w-full h-11 text-sm disabled:opacity-50">
                Submit Order — ${total.toFixed(2)}
              </button>

              <p className="text-[10.5px] text-neutral-500 flex items-center justify-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-sage-700 shrink-0" />
                <span>No card charged online</span>
              </p>
            </form>
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}
