import Link from "next/link"
import Image from "next/image"
import { HandHookedStamp } from "./Mascot"

export default function Hero() {
  return (
    <section className="relative overflow-hidden py-4 sm:py-7">
      <div className="content-container">
        {/* LAYERED TOTORO-STYLE HERO STAGE */}
        <div className="relative w-full rounded-2xl sm:rounded-3xl border-2 sm:border-[3px] border-cocoa-800 bg-[#405B49] shadow-pop-lg overflow-hidden group/stage">
          <div className="relative w-full min-h-[430px] sm:min-h-[470px] md:min-h-[520px] flex items-center">
            {/* LAYER 1: Crochet Background Photo + Soft Readability Scrim */}
            <Image
              src="/images/crochet/baby-gifts.jpg"
              alt="Handcrafted Crochet Flowers and Plushies - Jieur Studio"
              fill
              priority
              className="object-cover object-right pointer-events-none select-none transition-transform duration-1000 group-hover/stage:scale-[1.015]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#2B2320]/85 via-[#2B2320]/50 to-transparent z-[5]" />

            {/* LAYER 2: Authentic Totoro Angled Poster Slice Frames (Top-Left & Bottom-Right) */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none select-none z-10"
              preserveAspectRatio="none"
              viewBox="0 0 1000 460"
              aria-hidden="true"
            >
              <defs>
                <pattern id="jieur-halftone-dots" x="0" y="0" width="16" height="16" patternUnits="userSpaceOnUse">
                  <circle cx="8" cy="8" r="2.6" fill="#283A2E" opacity="0.45" />
                </pattern>
                <linearGradient id="jieur-top-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#405B49" />
                  <stop offset="100%" stopColor="#78917B" />
                </linearGradient>
                <linearGradient id="jieur-bot-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#EE4680" />
                  <stop offset="100%" stopColor="#F8719D" />
                </linearGradient>
              </defs>

              <polygon points="0,0 350,0 0,82" fill="url(#jieur-top-grad)" />
              <polygon points="0,0 350,0 0,82" fill="url(#jieur-halftone-dots)" />
              <line x1="-10" y1="84" x2="355" y2="-2" stroke="#FFF1CB" strokeWidth="13" strokeLinecap="square" />

              <polygon points="650,460 1000,378 1000,460" fill="url(#jieur-bot-grad)" />
              <polygon points="650,460 1000,378 1000,460" fill="url(#jieur-halftone-dots)" />
              <line x1="645" y1="460" x2="1010" y2="376" stroke="#FFF1CB" strokeWidth="13" strokeLinecap="square" />
            </svg>

            {/* LAYER 3: Top-Right Handcrafted Pill Badge + Rotating Hand-Hooked Stamp */}
            <div className="hidden sm:flex items-center gap-1.5 absolute top-5 right-5 z-20 rounded-full border-2 border-cocoa-800 bg-white/95 px-3.5 py-1 text-xs font-display font-bold text-cocoa-800 shadow-pop">
              <span>✓</span>
              <span>100% Hand-Hooked · Made to Order</span>
            </div>

            <div className="hidden md:block absolute bottom-8 right-10 z-20 animate-float">
              <HandHookedStamp className="w-24 h-24" />
            </div>

            {/* LAYER 4: Left Typography & Sticker-Style CTA Buttons */}
            <div className="relative z-20 px-5 sm:px-12 py-10 sm:py-12 max-w-xl">
              <div className="inline-flex items-center gap-1.5 rounded-full border-2 border-cocoa-800 bg-blush-100 px-3 py-0.5 text-[10.5px] sm:text-[11px] font-display font-bold text-cocoa-800 mb-4 -rotate-1 shadow-sm">
                <span>SOFT MILK COTTON COLLECTION</span>
              </div>

              <h1 className="hero-title select-none">
                <span className="hero-title-tilted">HAND-HOOKED</span>
                <span className="hero-title-sub">CROCHET TREASURES</span>
              </h1>

              <p className="mt-5 sm:mt-6 text-white font-hand text-[19px] sm:text-[26px] leading-snug drop-shadow">
                Forever yarn blooms, cozy 4-ply plushies &amp; custom gifts stitched with warmth.
              </p>

              <div className="mt-6 sm:mt-7 flex flex-wrap items-center gap-3 sm:gap-4">
                <Link href="/shop" className="shop-button">
                  <span>Explore Shop</span>
                  <span>→</span>
                </Link>
                <Link
                  href="/shop?type=custom"
                  className="inline-flex items-center gap-1.5 rounded-full border-2 border-white/85 bg-white/15 backdrop-blur-sm px-5 py-2.5 font-display text-xs sm:text-sm font-bold text-white hover:bg-white hover:text-cocoa-900 transition-colors"
                >
                  <span>Custom Order</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
