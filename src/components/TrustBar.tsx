import React from "react"
import { Gift, HeartHandshake, PackageCheck, Sparkles } from "lucide-react"

const TRUST_POINTS = [
  {
    icon: <Sparkles className="w-5 h-5 text-cocoa-800" />,
    badgeColor: "bg-blush-200",
    title: "100% Hand-Crocheted",
    desc: "Every petal & stitch crafted by skilled artisans",
  },
  {
    icon: <HeartHandshake className="w-5 h-5 text-cocoa-800" />,
    badgeColor: "bg-mint-200",
    title: "Soft Milk Cotton",
    desc: "Breathable 4-ply & 5-ply yarn, baby-safe",
  },
  {
    icon: <Gift className="w-5 h-5 text-cocoa-800" />,
    badgeColor: "bg-butter-200",
    title: "Gift-Ready Packaging",
    desc: "Kraft wrap, satin ribbon & handwritten note",
  },
  {
    icon: <PackageCheck className="w-5 h-5 text-cocoa-800" />,
    badgeColor: "bg-sky-200",
    title: "Custom & Made-to-Order",
    desc: "Choose yarn colors, bouquet size & personal message",
  },
]

export default function TrustBar() {
  return (
    <section className="relative -mt-4 sm:-mt-5 z-20 content-container mb-4 sm:mb-6">
      <div className="rounded-2xl border-2 border-cocoa-800 bg-white p-3.5 sm:p-5 shadow-pop">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {TRUST_POINTS.map((item, idx) => (
            <div key={idx} className="flex items-center gap-2.5 sm:gap-3">
              <div className={`w-9 h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl border-2 border-cocoa-800 ${item.badgeColor} flex items-center justify-center shrink-0`}>
                {item.icon}
              </div>
              <div className="min-w-0">
                <h3 className="font-display text-[11.5px] sm:text-[13.5px] font-bold text-cocoa-900 leading-tight">
                  {item.title}
                </h3>
                <p className="hidden sm:block text-[11.5px] text-neutral-500 mt-0.5 leading-snug">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
