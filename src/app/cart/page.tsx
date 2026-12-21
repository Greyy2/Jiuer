"use client"

import React, { Suspense, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { CheckCircle2, Minus, Plus, ShieldCheck, Trash2 } from "lucide-react"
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

  const shipping = cartSubtotal >= 75 || cartSubtotal === 0 ? 0 : 5.95
  const discount = coupon.trim().toUpperCase() === "CROCHET15" ? Number((cartSubtotal * 0.15).toFixed(2)) : 0
  const total = Math.max(0, cartSubtotal - discount + shipping)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!cart.length || !agreed) return
    submitOrderRequest({ name, email, phone, address, coupon })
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
          /* Split 2-column layout side-by-side on mobile & desktop */
          <div className="grid grid-cols-2 lg:grid-cols-12 gap-2.5 sm:gap-8 items-start">
            {/* Left: Cart Items */}
            <div className="lg:col-span-7 rounded-2xl sm:rounded-3xl border-2 border-cocoa-800 bg-white p-2.5 sm:p-7 shadow-pop min-w-0">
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
                <div className="flex justify-between font-display text-xs sm:text-lg font-bold text-cocoa-900 pt-1.5 sm:pt-2 border-t border-neutral-200">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Right: Order Request Form (No auto payment gateway in MVP per Jieur.md 4.5) */}
            <form onSubmit={handleSubmit} className="lg:col-span-5 rounded-2xl sm:rounded-3xl border-2 border-cocoa-800 bg-blush-50/70 p-2.5 sm:p-5 shadow-pop space-y-2 sm:space-y-3 min-w-0">
              <div>
                <h2 className="font-display text-sm sm:text-2xl font-bold text-cocoa-900 leading-tight">Order Request</h2>
                <p className="text-[9.5px] sm:text-xs text-neutral-600 mt-0.5 leading-tight">
                  Studio confirms stock &amp; payment via Zalo/Email.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-3">
                <div>
                  <label className="text-[9.5px] sm:text-xs font-bold text-cocoa-900 block mb-0.5">Full Name *</label>
                  <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Emma Watson" className="w-full h-7 sm:h-9 rounded-lg sm:rounded-xl border-2 border-cocoa-800/20 bg-white px-2 text-[10.5px] sm:text-sm" />
                </div>
                <div>
                  <label className="text-[9.5px] sm:text-xs font-bold text-cocoa-900 block mb-0.5">Phone / Zalo *</label>
                  <input required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+84 / +1..." className="w-full h-7 sm:h-9 rounded-lg sm:rounded-xl border-2 border-cocoa-800/20 bg-white px-2 text-[10.5px] sm:text-sm" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-3">
                <div>
                  <label className="text-[9.5px] sm:text-xs font-bold text-cocoa-900 block mb-0.5">Email *</label>
                  <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="emma@example.com" className="w-full h-7 sm:h-9 rounded-lg sm:rounded-xl border-2 border-cocoa-800/20 bg-white px-2 text-[10.5px] sm:text-sm" />
                </div>
                <div>
                  <label className="text-[9.5px] sm:text-xs font-bold text-cocoa-900 block mb-0.5">Address *</label>
                  <input required value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Street, City..." className="w-full h-7 sm:h-9 rounded-lg sm:rounded-xl border-2 border-cocoa-800/20 bg-white px-2 text-[10.5px] sm:text-sm" />
                </div>
              </div>

              <label className="flex items-start gap-1.5 text-[9.5px] sm:text-xs text-neutral-600 cursor-pointer leading-tight">
                <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-0.5 w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
                <span>Handmade takes 2–7 days to craft.</span>
              </label>

              <button type="submit" disabled={!cart.length} className="btn-pop w-full h-8 sm:h-11 text-[10.5px] sm:text-base px-2 disabled:opacity-50">
                Submit — ${total.toFixed(2)}
              </button>

              <p className="text-[9px] sm:text-[11px] text-neutral-500 flex items-center justify-center gap-1 leading-tight">
                <ShieldCheck className="w-3 h-3 sm:w-4 sm:h-4 text-sage-700 shrink-0" />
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
