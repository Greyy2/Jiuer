import React from "react"

export function Mascot({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      {/* Yarn ball body */}
      <circle cx="32" cy="34" r="22" fill="#FFE4EC" stroke="#2B2320" strokeWidth="3.2" />
      {/* Yarn texture curves */}
      <path d="M16 26C24 21 40 21 48 26" stroke="#EE4680" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M13 35C22 30 42 30 51 35" stroke="#F8719D" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M18 44C26 40 38 40 46 44" stroke="#EE4680" strokeWidth="2.4" strokeLinecap="round" />
      {/* Cute kawaii eyes & smile */}
      <circle cx="25" cy="33" r="2.6" fill="#2B2320" />
      <circle cx="39" cy="33" r="2.6" fill="#2B2320" />
      <circle cx="20" cy="36" r="2.8" fill="#FFAEC2" opacity="0.85" />
      <circle cx="44" cy="36" r="2.8" fill="#FFAEC2" opacity="0.85" />
      <path d="M29 37C30.5 39 33.5 39 35 37" stroke="#2B2320" strokeWidth="2.3" strokeLinecap="round" />
      {/* Crochet hook */}
      <path d="M45 12L54 21" stroke="#78917B" strokeWidth="4" strokeLinecap="round" />
      <path d="M42 9C40 11 41 14 44 13" stroke="#2B2320" strokeWidth="2.6" strokeLinecap="round" />
      {/* Yarn tail */}
      <path d="M12 45C7 49 9 56 16 55" stroke="#EE4680" strokeWidth="2.8" strokeLinecap="round" />
    </svg>
  )
}

export function HandHookedStamp({ className = "w-24 h-24" }: { className?: string }) {
  return (
    <div className={`relative flex items-center justify-center rounded-full border-2 border-sage-700 bg-white/95 shadow-pop ${className}`}>
      <svg viewBox="0 0 120 120" className="w-full h-full animate-[spin_26s_linear_infinite]">
        <defs>
          <path id="jieur-stamp-path" d="M 60,60 m -44,0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0" />
        </defs>
        <text fill="#405B49" fontSize="10.2" fontWeight="700" letterSpacing="2.2">
          <textPath href="#jieur-stamp-path" startOffset="0%">
            JIEUR STUDIO • HAND-HOOKED GOODS •
          </textPath>
        </text>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-2xl">🧶</span>
      </div>
    </div>
  )
}
