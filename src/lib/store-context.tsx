"use client"

import React, { createContext, useContext, useEffect, useState } from "react"
import {
  AlertBotConfig,
  ChannelFeeConfig,
  ContactChannels,
  ExpenseEntry,
  INITIAL_BOT_CONFIG,
  INITIAL_CHANNEL_FEES,
  INITIAL_CONTACT_CHANNELS,
  INITIAL_EXPENSES,
  INITIAL_PRODUCTION_ITEMS,
  INITIAL_REVENUE_ENTRIES,
  Product,
  ProductionOrderItem,
  ProductionStage,
  RevenueEntry,
} from "./data"

export interface CartItem {
  product: Product
  color: string
  size: string
  quantity: number
  note?: string
}

export interface SubmittedOrder {
  orderCode: string
  customerName: string
  email: string
  phone: string
  address: string
  items: CartItem[]
  subtotal: number
  shipping: number
  discount: number
  total: number
  status: "PENDING_CONFIRMATION"
  createdAt: string
}

export function formatOrderAlert(order: SubmittedOrder): string {
  const lines = order.items.map(
    (it) => `- ${it.product.title} (${it.color} / ${it.size}) x${it.quantity}${it.note ? ` [Ghi chú: ${it.note}]` : ""}`
  )
  return [
    `ĐƠN HÀNG MỚI JIEUR (${order.orderCode})`,
    `Khách hàng: ${order.customerName}`,
    `SĐT/Zalo: ${order.phone}`,
    `Email: ${order.email}`,
    `Địa chỉ: ${order.address}`,
    `Sản phẩm:`,
    ...lines,
    `Tổng dự kiến: $${order.total.toFixed(2)}`,
    `Trạng thái: ${order.status}`,
  ].join("\n")
}

interface StoreContextType {
  cart: CartItem[]
  wishlist: string[]
  searchQuery: string
  setSearchQuery: (q: string) => void
  addToCart: (product: Product, color: string, size: string, quantity?: number, note?: string) => void
  updateQuantity: (index: number, delta: number) => void
  removeFromCart: (index: number) => void
  clearCart: () => void
  toggleWishlist: (productId: string) => void
  cartCount: number
  cartSubtotal: number
  lastOrder: SubmittedOrder | null
  submittedOrders: SubmittedOrder[]
  submitOrderRequest: (customer: {
    name: string
    email: string
    phone: string
    address: string
    coupon?: string
  }) => SubmittedOrder
  productionItems: ProductionOrderItem[]
  moveProductionStage: (id: string, stage: ProductionStage) => void
  channelFees: ChannelFeeConfig[]
  updateChannelFee: (id: ChannelFeeConfig["id"], patch: Partial<ChannelFeeConfig>) => void
  revenueEntries: RevenueEntry[]
  addRevenueEntry: (entry: Omit<RevenueEntry, "id">) => void
  deleteRevenueEntry: (id: string) => void
  expenses: ExpenseEntry[]
  addExpense: (entry: Omit<ExpenseEntry, "id">) => void
  deleteExpense: (id: string) => void
  contactChannels: ContactChannels
  updateContactChannels: (patch: Partial<ContactChannels>) => void
  botConfig: AlertBotConfig
  updateBotConfig: (patch: Partial<AlertBotConfig>) => void
  alertLogs: { id: string; time: string; summary: string; ok: boolean }[]
  pushAlertLog: (summary: string, ok: boolean) => void
}

const StoreContext = createContext<StoreContextType | null>(null)

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([])
  const [wishlist, setWishlist] = useState<string[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [lastOrder, setLastOrder] = useState<SubmittedOrder | null>(null)
  const [submittedOrders, setSubmittedOrders] = useState<SubmittedOrder[]>([])
  const [productionItems, setProductionItems] = useState<ProductionOrderItem[]>(INITIAL_PRODUCTION_ITEMS)

  const [channelFees, setChannelFees] = useState<ChannelFeeConfig[]>(INITIAL_CHANNEL_FEES)
  const [revenueEntries, setRevenueEntries] = useState<RevenueEntry[]>(INITIAL_REVENUE_ENTRIES)
  const [expenses, setExpenses] = useState<ExpenseEntry[]>(INITIAL_EXPENSES)
  const [contactChannels, setContactChannels] = useState<ContactChannels>(INITIAL_CONTACT_CHANNELS)
  const [botConfig, setBotConfig] = useState<AlertBotConfig>(INITIAL_BOT_CONFIG)
  const [alertLogs, setAlertLogs] = useState<{ id: string; time: string; summary: string; ok: boolean }[]>([])

  useEffect(() => {
    setCart(loadJson("jieur_cart_v1", []))
    setWishlist(loadJson("jieur_wish_v1", []))
    setSubmittedOrders(loadJson("jieur_orders_v1", []))
    setChannelFees(loadJson("jieur_channel_fees_v1", INITIAL_CHANNEL_FEES))
    setRevenueEntries(loadJson("jieur_revenue_v1", INITIAL_REVENUE_ENTRIES))
    setExpenses(loadJson("jieur_expenses_v1", INITIAL_EXPENSES))
    setContactChannels(loadJson("jieur_contact_channels_v1", INITIAL_CONTACT_CHANNELS))
    setBotConfig(loadJson("jieur_bot_config_v1", INITIAL_BOT_CONFIG))
    setAlertLogs(loadJson("jieur_alert_logs_v1", []))
  }, [])

  useEffect(() => { try { localStorage.setItem("jieur_cart_v1", JSON.stringify(cart)) } catch {} }, [cart])
  useEffect(() => { try { localStorage.setItem("jieur_wish_v1", JSON.stringify(wishlist)) } catch {} }, [wishlist])
  useEffect(() => { try { localStorage.setItem("jieur_orders_v1", JSON.stringify(submittedOrders)) } catch {} }, [submittedOrders])
  useEffect(() => { try { localStorage.setItem("jieur_channel_fees_v1", JSON.stringify(channelFees)) } catch {} }, [channelFees])
  useEffect(() => { try { localStorage.setItem("jieur_revenue_v1", JSON.stringify(revenueEntries)) } catch {} }, [revenueEntries])
  useEffect(() => { try { localStorage.setItem("jieur_expenses_v1", JSON.stringify(expenses)) } catch {} }, [expenses])
  useEffect(() => { try { localStorage.setItem("jieur_contact_channels_v1", JSON.stringify(contactChannels)) } catch {} }, [contactChannels])
  useEffect(() => { try { localStorage.setItem("jieur_bot_config_v1", JSON.stringify(botConfig)) } catch {} }, [botConfig])
  useEffect(() => { try { localStorage.setItem("jieur_alert_logs_v1", JSON.stringify(alertLogs)) } catch {} }, [alertLogs])

  const addToCart = (product: Product, color: string, size: string, quantity = 1, note = "") => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (it) => it.product.id === product.id && it.color === color && it.size === size && (it.note || "") === note
      )
      if (idx > -1) {
        const next = [...prev]
        next[idx] = { ...next[idx], quantity: next[idx].quantity + quantity }
        return next
      }
      return [...prev, { product, color, size, quantity, note }]
    })
  }

  const updateQuantity = (index: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((it, i) => (i === index ? { ...it, quantity: it.quantity + delta } : it))
        .filter((it) => it.quantity > 0)
    )
  }

  const removeFromCart = (index: number) => setCart((prev) => prev.filter((_, i) => i !== index))
  const clearCart = () => setCart([])
  const toggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    )
  }

  const cartCount = cart.reduce((acc, it) => acc + it.quantity, 0)
  const cartSubtotal = cart.reduce((acc, it) => acc + it.product.price * it.quantity, 0)

  const pushAlertLog = (summary: string, ok: boolean) => {
    setAlertLogs((prev) => [
      { id: `log-${Date.now()}`, time: new Date().toLocaleString("vi-VN"), summary, ok },
      ...prev.slice(0, 19),
    ])
  }

  const submitOrderRequest = (customer: {
    name: string
    email: string
    phone: string
    address: string
    coupon?: string
  }): SubmittedOrder => {
    const shipping = cartSubtotal >= 75 || cartSubtotal === 0 ? 0 : 5.95
    const discount = customer.coupon?.trim().toUpperCase() === "CROCHET15" ? Number((cartSubtotal * 0.15).toFixed(2)) : 0
    const total = Number((cartSubtotal - discount + shipping).toFixed(2))
    const order: SubmittedOrder = {
      orderCode: `JR-${Math.floor(100000 + Math.random() * 900000)}`,
      customerName: customer.name,
      email: customer.email,
      phone: customer.phone,
      address: customer.address,
      items: cart,
      subtotal: cartSubtotal,
      shipping,
      discount,
      total,
      status: "PENDING_CONFIRMATION",
      createdAt: new Date().toISOString(),
    }
    setLastOrder(order)
    setSubmittedOrders((prev) => [order, ...prev])
    setCart([])

    const message = formatOrderAlert(order)
    if (botConfig.enabled) {
      fetch("/api/notify-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message,
          telegramBotToken: botConfig.telegramBotToken,
          telegramChatId: botConfig.telegramChatId,
          webhookUrl: botConfig.webhookUrl,
        }),
      })
        .then((r) => r.json())
        .then((d) => pushAlertLog(`Đơn ${order.orderCode}: ${d.ok ? "Đã bắn thông báo" : "Lỗi gửi"}`, Boolean(d.ok)))
        .catch(() => pushAlertLog(`Đơn ${order.orderCode}: Lỗi kết nối API notify`, false))
    } else {
      pushAlertLog(`Đơn ${order.orderCode} (${order.customerName}) — bot đang tắt, lưu chờ admin xem`, true)
    }

    return order
  }

  const moveProductionStage = (id: string, stage: ProductionStage) => {
    setProductionItems((prev) => prev.map((it) => (it.id === id ? { ...it, stage } : it)))
  }

  const updateChannelFee = (id: ChannelFeeConfig["id"], patch: Partial<ChannelFeeConfig>) => {
    setChannelFees((prev) => prev.map((c) => (c.id === id ? { ...c, ...patch } : c)))
  }

  const addRevenueEntry = (entry: Omit<RevenueEntry, "id">) => {
    setRevenueEntries((prev) => [{ ...entry, id: `rev-${Date.now()}` }, ...prev])
  }

  const deleteRevenueEntry = (id: string) => {
    setRevenueEntries((prev) => prev.filter((r) => r.id !== id))
  }

  const addExpense = (entry: Omit<ExpenseEntry, "id">) => {
    setExpenses((prev) => [{ ...entry, id: `exp-${Date.now()}` }, ...prev])
  }

  const deleteExpense = (id: string) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id))
  }

  const updateContactChannels = (patch: Partial<ContactChannels>) => {
    setContactChannels((prev) => ({ ...prev, ...patch }))
  }

  const updateBotConfig = (patch: Partial<AlertBotConfig>) => {
    setBotConfig((prev) => ({ ...prev, ...patch }))
  }

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        searchQuery,
        setSearchQuery,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        cartCount,
        cartSubtotal,
        lastOrder,
        submittedOrders,
        submitOrderRequest,
        productionItems,
        moveProductionStage,
        channelFees,
        updateChannelFee,
        revenueEntries,
        addRevenueEntry,
        deleteRevenueEntry,
        expenses,
        addExpense,
        deleteExpense,
        contactChannels,
        updateContactChannels,
        botConfig,
        updateBotConfig,
        alertLogs,
        pushAlertLog,
      }}
    >
      {children}
    </StoreContext.Provider>
  )
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error("useStore must be used inside StoreProvider")
  return ctx
}
