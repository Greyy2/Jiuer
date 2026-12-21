import Link from "next/link"
import { Mail, MapPin, Phone } from "lucide-react"
import { Mascot } from "./Mascot"
import ContactFloatingWidget from "./ContactFloatingWidget"

export default function Footer() {
  return (
    <footer className="mt-16 relative">
      {/* Totoro Scalloped Wavy SVG Edge */}
      <svg viewBox="0 0 1440 40" preserveAspectRatio="none" className="block h-6 sm:h-9 w-full text-blush-100" aria-hidden="true">
        <path
          fill="currentColor"
          d="M0 40 V20 Q60 0 120 20 T240 20 T360 20 T480 20 T600 20 T720 20 T840 20 T960 20 T1080 20 T1200 20 T1320 20 T1440 20 V40 Z"
        />
      </svg>

      <div className="bg-blush-100 border-b-2 border-cocoa-800/10">
        <div className="content-container py-12">
          <div className="grid grid-cols-2 md:grid-cols-12 gap-6 md:gap-8 items-start">
            {/* Col 1: Studio Brand & Contact Card */}
            <div className="col-span-2 md:col-span-4 flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <Mascot className="h-14 w-14 animate-float" />
                <div>
                  <Link href="/" className="font-display text-2xl font-bold text-cocoa-900">
                    Jieur Studio
                  </Link>
                  <p className="text-xs text-cocoa-600">Handmade Crochet Flowers, Plushies &amp; Gifts</p>
                </div>
              </div>

              <div className="rounded-2xl border-2 border-cocoa-800/20 bg-white/85 p-4 flex flex-col gap-2 text-xs text-cocoa-800 shadow-2xs">
                <span className="font-display text-[11px] font-bold uppercase tracking-wider text-cocoa-900 border-b border-neutral-200 pb-1">
                  Studio &amp; Order Support
                </span>
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-blush-500 shrink-0" />
                  <span>Handcrafted Studio · Worldwide &amp; Local Delivery</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-blush-500 shrink-0" />
                  <span>+84 / Zalo &amp; WhatsApp Support (9:00 – 18:00)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-blush-500 shrink-0" />
                  <span>hello@jieurcrochet.com</span>
                </div>
              </div>
            </div>

            {/* Col 2: Shop */}
            <div className="md:col-span-2 flex flex-col gap-2 text-xs">
              <h4 className="font-display text-sm font-bold text-cocoa-900 mb-1">Shop</h4>
              <Link href="/shop?type=flowers" className="hover:text-blush-500">Crochet Flowers</Link>
              <Link href="/shop?type=animals" className="hover:text-blush-500">Cute Animals</Link>
              <Link href="/shop?type=dolls" className="hover:text-blush-500">Dolls &amp; Buddies</Link>
              <Link href="/shop?type=accessories" className="hover:text-blush-500">Accessories</Link>
              <Link href="/shop?type=custom" className="hover:text-blush-500">Custom Orders</Link>
            </div>

            {/* Col 3: Policies */}
            <div className="md:col-span-3 flex flex-col gap-2 text-xs">
              <h4 className="font-display text-sm font-bold text-cocoa-900 mb-1">Policies &amp; Care</h4>
              <Link href="/shop" className="hover:text-blush-500">Deposit &amp; Custom Order Policy</Link>
              <Link href="/shop" className="hover:text-blush-500">Yarn Care &amp; Washing Guide</Link>
              <Link href="/cart" className="hover:text-blush-500">Shipping &amp; Packaging</Link>
              <Link href="/workspace" className="hover:text-blush-500 font-bold text-sage-700">Business Workspace (Admin)</Link>
            </div>

            {/* Col 4: Craft Promise (Desktop/Tablet only to keep mobile footer compact) */}
            <div className="hidden md:block md:col-span-3 rounded-2xl border-2 border-cocoa-800 bg-white p-4 shadow-pop">
              <p className="font-display text-sm font-bold text-cocoa-900">100% Handmade Guarantee</p>
              <p className="text-xs text-neutral-600 mt-1.5 leading-relaxed">
                Every Jieur creation is crocheted by hand using soft milk cotton yarn, with clear labeling between real studio photos and mockups.
              </p>
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-cocoa-800/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-cocoa-600">
            <span>© 2026 Jieur Handmade Commerce OS. All rights reserved.</span>
            <span>Built with Cozy Totoro-Inspired Neo-Kawaii Design System</span>
          </div>
        </div>
      </div>
      <ContactFloatingWidget />
    </footer>
  )
}
