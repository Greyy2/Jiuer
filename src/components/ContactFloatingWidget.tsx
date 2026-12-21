"use client"

import React, { useState } from "react"
import { MessageCircle, X, ExternalLink } from "lucide-react"
import { useStore } from "@/lib/store-context"

export default function ContactFloatingWidget() {
  const { contactChannels } = useStore()
  const [open, setOpen] = useState(false)

  const links = [
    { label: "Facebook Page", url: contactChannels.facebookPage, bg: "bg-sky-100 text-sky-900" },
    { label: "Messenger Chat", url: contactChannels.messenger, bg: "bg-blush-100 text-rose-900" },
    { label: "TikTok Shop / Bio", url: contactChannels.tiktok, bg: "bg-neutral-100 text-neutral-900" },
    { label: "Instagram DM", url: contactChannels.instagram, bg: "bg-butter-100 text-amber-900" },
    { label: "Zalo Support", url: contactChannels.zalo, bg: "bg-mint-100 text-emerald-900" },
    { label: "Telegram", url: contactChannels.telegram, bg: "bg-sage-100 text-sage-900" },
  ].filter((l) => l.url && /^https?:\/\//i.test(l.url))

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2">
      {open && (
        <div className="w-64 rounded-2xl border-2 border-cocoa-800 bg-white p-3.5 shadow-pop-lg space-y-2">
          <div className="flex items-center justify-between pb-2 border-b border-neutral-100">
            <span className="font-display text-xs font-bold text-cocoa-900">Liên hệ đặt hàng nhanh</span>
            <button type="button" onClick={() => setOpen(false)} className="p-0.5 text-neutral-500 hover:text-cocoa-900">
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="flex flex-col gap-1.5">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center justify-between rounded-xl border border-cocoa-800/15 px-3 py-2 text-xs font-display font-bold hover:border-cocoa-800 transition-colors ${l.bg}`}
              >
                <span>{l.label}</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-70" />
              </a>
            ))}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center justify-center gap-2 w-12 h-12 sm:w-auto sm:h-auto sm:px-4 sm:py-2.5 rounded-full border-2 border-cocoa-800 bg-blush-400 text-white font-display text-xs font-bold shadow-sticker hover:bg-blush-500 transition-all"
        aria-label="Contact channels"
      >
        <MessageCircle className="w-5 h-5 sm:w-4 sm:h-4 shrink-0" />
        <span className="hidden sm:inline">Nhắn tin đặt hàng</span>
      </button>
    </div>
  )
}
