import type { Metadata } from "next"
import { Fredoka, Inter, Nunito, Patrick_Hand, Playfair_Display } from "next/font/google"
import "./globals.css"
import { StoreProvider } from "@/lib/store-context"

const inter = Inter({ subsets: ["latin", "vietnamese"], variable: "--font-inter", display: "swap" })
const nunito = Nunito({ subsets: ["latin", "vietnamese"], variable: "--font-nunito", display: "swap" })
const fredoka = Fredoka({ subsets: ["latin"], variable: "--font-fredoka", display: "swap" })
const patrickHand = Patrick_Hand({ weight: "400", subsets: ["latin", "vietnamese"], variable: "--font-patrick-hand", display: "swap" })
const playfair = Playfair_Display({ subsets: ["latin", "vietnamese"], variable: "--font-playfair", display: "swap" })

export const metadata: Metadata = {
  title: "Jieur Studio — Handmade Crochet Flowers, Plushies & Gifts",
  description:
    "Cozy handcrafted crochet flowers, amigurumi animals, dolls and custom yarn gifts made with soft milk cotton.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${nunito.variable} ${fredoka.variable} ${patrickHand.variable} ${playfair.variable}`}
    >
      <body className="min-h-screen flex flex-col">
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  )
}
