"use client"

import React, { useMemo, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import {
  ArrowLeft,
  Bell,
  Calculator,
  CheckCircle2,
  DollarSign,
  Kanban,
  LayoutDashboard,
  Link2,
  Menu,
  Package,
  Plus,
  Receipt,
  Search,
  Send,
  ShoppingCart,
  Trash2,
  TrendingUp,
  Wallet,
  X,
} from "lucide-react"
import { Mascot } from "@/components/Mascot"
import {
  EXPENSE_CATEGORY_LABEL,
  ExpenseCategory,
  PRODUCTS,
  ProductionStage,
  RECENT_ORDERS,
  SalesChannelId,
} from "@/lib/data"
import { useStore } from "@/lib/store-context"

type WorkspaceTab = "revenue" | "expenses" | "channels" | "overview" | "products" | "production" | "orders"

const NAV_GROUPS: { group: string; items: { id: WorkspaceTab; label: string; icon: React.ReactNode }[] }[] = [
  {
    group: "Quản lý cốt lõi",
    items: [
      { id: "revenue", label: "Doanh thu & Phí sàn", icon: <Calculator className="w-4 h-4" /> },
      { id: "expenses", label: "Thu Chi vật liệu", icon: <Receipt className="w-4 h-4" /> },
      { id: "channels", label: "Tương tác & Bot đơn", icon: <Link2 className="w-4 h-4" /> },
    ],
  },
  {
    group: "Mở rộng vận hành",
    items: [
      { id: "overview", label: "Tổng quan", icon: <LayoutDashboard className="w-4 h-4" /> },
      { id: "products", label: "Sản phẩm & Giá vốn", icon: <Package className="w-4 h-4" /> },
      { id: "orders", label: "Đơn hàng", icon: <ShoppingCart className="w-4 h-4" /> },
      { id: "production", label: "Kanban sản xuất", icon: <Kanban className="w-4 h-4" /> },
    ],
  },
]

const KANBAN_COLS: { stage: ProductionStage; label: string; pillClass: string }[] = [
  { stage: "planning", label: "Planning", pillClass: "bg-butter-100 text-amber-800 border-amber-300" },
  { stage: "materials_ready", label: "Materials Ready", pillClass: "bg-mint-100 text-emerald-800 border-emerald-300" },
  { stage: "crocheting", label: "In Progress", pillClass: "bg-blush-100 text-rose-800 border-rose-300" },
  { stage: "finishing", label: "Finishing Touches", pillClass: "bg-sky-100 text-sky-800 border-sky-300" },
  { stage: "done", label: "Done", pillClass: "bg-sage-100 text-sage-900 border-sage-200" },
]

export default function WorkspacePage() {
  const {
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
    submittedOrders,
    productionItems,
    moveProductionStage,
  } = useStore()

  const [tab, setTab] = useState<WorkspaceTab>("revenue")
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [wsSearch, setWsSearch] = useState("")

  // Filters
  const [revMonth, setRevMonth] = useState<string>("2026-12")
  const [revChannel, setRevChannel] = useState<"all" | SalesChannelId>("all")
  const [expMonth, setExpMonth] = useState<string>("2026-12")
  const [expCategory, setExpCategory] = useState<"all" | ExpenseCategory>("all")

  // New Revenue Form
  const [rDate, setRDate] = useState("2026-12-19")
  const [rOrderCode, setROrderCode] = useState("#JR-2042")
  const [rProductId, setRProductId] = useState(PRODUCTS[0].id)
  const [rChannel, setRChannel] = useState<SalesChannelId>("etsy")
  const [rQty, setRQty] = useState(1)
  const [rUnitPrice, setRUnitPrice] = useState(PRODUCTS[0].price)
  const [rUnitCost, setRUnitCost] = useState(PRODUCTS[0].costFloor)
  const [rNote, setRNote] = useState("")

  // New Expense Form
  const [eDate, setEDate] = useState("2026-12-19")
  const [eCategory, setECategory] = useState<ExpenseCategory>("yarn")
  const [eName, setEName] = useState("")
  const [eSupplier, setESupplier] = useState("")
  const [eQty, setEQty] = useState(1)
  const [eUnit, setEUnit] = useState("cuộn")
  const [eAmount, setEAmount] = useState(18)
  const [eOrderCode, setEOrderCode] = useState("")
  const [eNote, setENote] = useState("")

  // Bot Test State
  const [botTestMsg, setBotTestMsg] = useState<string | null>(null)
  const [botTesting, setBotTesting] = useState(false)

  const channelMap = useMemo(() => Object.fromEntries(channelFees.map((c) => [c.id, c])), [channelFees])

  const calcRevenueRow = (entry: { qty: number; unitPrice: number; unitCost: number; channel: SalesChannelId }) => {
    const cfg = channelMap[entry.channel]
    const gross = entry.qty * entry.unitPrice
    const platformFee = gross * ((cfg?.platformFeePct || 0) / 100)
    const paymentFee = gross * ((cfg?.paymentFeePct || 0) / 100)
    const fixedFee = cfg?.fixedFee || 0
    const packaging = (cfg?.packagingCost || 0) * entry.qty
    const totalFees = platformFee + paymentFee + fixedFee + packaging
    const totalCost = entry.qty * entry.unitCost
    const netProfit = gross - totalFees - totalCost
    const profitPerUnit = entry.qty > 0 ? netProfit / entry.qty : 0
    const marginPct = gross > 0 ? (netProfit / gross) * 100 : 0
    return { gross, platformFee, paymentFee, fixedFee, packaging, totalFees, totalCost, netProfit, profitPerUnit, marginPct }
  }

  const allMonths = useMemo(() => {
    const set = new Set<string>(["2026-12", "2026-11"])
    revenueEntries.forEach((r) => set.add(r.date.slice(0, 7)))
    expenses.forEach((e) => set.add(e.date.slice(0, 7)))
    return Array.from(set).sort().reverse()
  }, [revenueEntries, expenses])

  const filteredRevenue = useMemo(() => {
    return revenueEntries.filter((r) => {
      if (revMonth !== "all" && !r.date.startsWith(revMonth)) return false
      if (revChannel !== "all" && r.channel !== revChannel) return false
      if (wsSearch.trim()) {
        const q = wsSearch.toLowerCase()
        return r.productTitle.toLowerCase().includes(q) || r.orderCode.toLowerCase().includes(q)
      }
      return true
    })
  }, [revenueEntries, revMonth, revChannel, wsSearch])

  const revTotals = useMemo(() => {
    return filteredRevenue.reduce(
      (acc, r) => {
        const c = calcRevenueRow(r)
        acc.gross += c.gross
        acc.fees += c.totalFees
        acc.cost += c.totalCost
        acc.profit += c.netProfit
        acc.qty += r.qty
        return acc
      },
      { gross: 0, fees: 0, cost: 0, profit: 0, qty: 0 }
    )
  }, [filteredRevenue, channelMap])

  const filteredExpenses = useMemo(() => {
    return expenses.filter((e) => {
      if (expMonth !== "all" && !e.date.startsWith(expMonth)) return false
      if (expCategory !== "all" && e.category !== expCategory) return false
      if (wsSearch.trim()) {
        const q = wsSearch.toLowerCase()
        return (
          e.itemName.toLowerCase().includes(q) ||
          e.supplier.toLowerCase().includes(q) ||
          (e.linkedOrderCode || "").toLowerCase().includes(q)
        )
      }
      return true
    })
  }, [expenses, expMonth, expCategory, wsSearch])

  const expTotalAmount = useMemo(() => filteredExpenses.reduce((acc, e) => acc + e.amount, 0), [filteredExpenses])
  const monthRevNetForExp = useMemo(() => {
    return revenueEntries
      .filter((r) => expMonth === "all" || r.date.startsWith(expMonth))
      .reduce((acc, r) => {
        const c = calcRevenueRow(r)
        return acc + (c.gross - c.totalFees)
      }, 0)
  }, [revenueEntries, expMonth, channelMap])

  const handleProductPick = (pid: string) => {
    setRProductId(pid)
    const p = PRODUCTS.find((x) => x.id === pid)
    if (p) {
      setRUnitPrice(p.price)
      setRUnitCost(p.costFloor)
    }
  }

  const handleAddRevenue = (e: React.FormEvent) => {
    e.preventDefault()
    const p = PRODUCTS.find((x) => x.id === rProductId) || PRODUCTS[0]
    addRevenueEntry({
      date: rDate,
      orderCode: rOrderCode.trim() || `#JR-${Math.floor(2050 + Math.random() * 500)}`,
      productId: p.id,
      productTitle: p.title,
      channel: rChannel,
      qty: Math.max(1, Number(rQty) || 1),
      unitPrice: Number(rUnitPrice) || 0,
      unitCost: Number(rUnitCost) || 0,
      note: rNote.trim(),
    })
    setRNote("")
  }

  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault()
    if (!eName.trim()) return
    addExpense({
      date: eDate,
      category: eCategory,
      itemName: eName.trim(),
      supplier: eSupplier.trim() || "Nhà cung cấp lẻ",
      qty: Math.max(1, Number(eQty) || 1),
      unit: eUnit.trim() || "đơn",
      amount: Math.max(0, Number(eAmount) || 0),
      linkedOrderCode: eOrderCode.trim(),
      note: eNote.trim(),
    })
    setEName("")
    setEOrderCode("")
    setENote("")
  }

  const handleTestBot = async () => {
    setBotTesting(true)
    setBotTestMsg(null)
    const sampleMsg = [
      "[TEST] THÔNG BÁO ĐƠN HÀNG MỚI JIEUR (#JR-TEST)",
      "Khách hàng: Khách thử nghiệm",
      "SĐT/Zalo: 0909xxxxxx",
      "Sản phẩm: Blush Tulip & Lily Bouquet x1",
      "Tổng dự kiến: $38.00",
    ].join("\n")

    try {
      const res = await fetch("/api/notify-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: sampleMsg,
          telegramBotToken: botConfig.telegramBotToken,
          telegramChatId: botConfig.telegramChatId,
          webhookUrl: botConfig.webhookUrl,
        }),
      })
      const data = await res.json()
      if (data.simulated) {
        setBotTestMsg(data.message)
        pushAlertLog("Test Bot: chế độ mô phỏng (chưa nhập Token / Webhook)", true)
      } else if (data.ok) {
        setBotTestMsg((data.results || []).join(" · "))
        pushAlertLog("Test Bot: gửi thông báo thành công", true)
      } else {
        setBotTestMsg((data.errors || ["Có lỗi gửi"]).join(" · "))
        pushAlertLog("Test Bot: gửi thất bại", false)
      }
    } catch {
      setBotTestMsg("Lỗi gọi /api/notify-order")
      pushAlertLog("Test Bot: lỗi kết nối server", false)
    } finally {
      setBotTesting(false)
    }
  }

  const previewCalc = calcRevenueRow({ qty: rQty, unitPrice: rUnitPrice, unitCost: rUnitCost, channel: rChannel })

  return (
    <div className="min-h-screen flex bg-cream">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 shrink-0 flex-col justify-between border-r-2 border-cocoa-800 bg-white p-4 sticky top-0 h-screen">
        <div>
          <div className="flex items-center gap-2.5 pb-4 border-b border-neutral-200">
            <Mascot className="w-8 h-8" />
            <div>
              <p className="font-display text-lg font-bold text-cocoa-900 leading-none">Jieur OS</p>
              <p className="text-[10px] font-bold text-sage-700 uppercase tracking-wider mt-0.5">Business Workspace</p>
            </div>
          </div>

          <nav className="mt-5 space-y-5">
            {NAV_GROUPS.map((g) => (
              <div key={g.group}>
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-neutral-400 px-3 mb-1.5">
                  {g.group}
                </p>
                <div className="space-y-1">
                  {g.items.map((it) => {
                    const active = tab === it.id
                    return (
                      <button
                        key={it.id}
                        type="button"
                        onClick={() => setTab(it.id)}
                        className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl font-display text-[13px] font-bold transition-all ${
                          active
                            ? "bg-sage-700 text-white shadow-sm"
                            : "text-cocoa-700 hover:bg-blush-50 hover:text-cocoa-900"
                        }`}
                      >
                        {it.icon}
                        <span>{it.label}</span>
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}
          </nav>
        </div>

        <div className="pt-4 border-t border-neutral-200">
          <Link
            href="/"
            className="w-full flex items-center justify-center gap-2 rounded-full border-2 border-cocoa-800 bg-blush-100 py-2 font-display text-xs font-bold text-cocoa-900 hover:bg-blush-200 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Về Storefront</span>
          </Link>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-cocoa-900/40" onClick={() => setSidebarOpen(false)} />
          <aside className="relative z-10 w-72 bg-white h-full border-r-2 border-cocoa-800 p-4 flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-neutral-200">
                <span className="font-display font-bold text-cocoa-900">Jieur Workspace</span>
                <button type="button" onClick={() => setSidebarOpen(false)} className="p-1">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="mt-4 space-y-4">
                {NAV_GROUPS.map((g) => (
                  <div key={g.group}>
                    <p className="text-[10px] font-bold uppercase text-neutral-400 px-2 mb-1">{g.group}</p>
                    {g.items.map((it) => (
                      <button
                        key={it.id}
                        type="button"
                        onClick={() => {
                          setTab(it.id)
                          setSidebarOpen(false)
                        }}
                        className={`w-full flex items-center gap-2 px-3 py-2 rounded-xl font-display text-sm font-bold ${
                          tab === it.id ? "bg-sage-700 text-white" : "text-cocoa-700"
                        }`}
                      >
                        {it.icon}
                        <span>{it.label}</span>
                      </button>
                    ))}
                  </div>
                ))}
              </div>
            </div>
            <Link href="/" className="btn-pop-light w-full justify-center">
              ← Về Storefront
            </Link>
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 h-16 border-b-2 border-cocoa-800 bg-white/95 backdrop-blur-md px-4 sm:px-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl border-2 border-cocoa-800 bg-white"
              aria-label="Open menu"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="text-xs text-neutral-500 flex items-center gap-1.5">
              <span className="font-bold text-cocoa-900">Workspace</span>
              <span>/</span>
              <span className="font-semibold text-sage-700">
                {NAV_GROUPS.flatMap((g) => g.items).find((i) => i.id === tab)?.label}
              </span>
            </div>
          </div>

          <div className="hidden sm:block relative flex-1 max-w-sm">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              value={wsSearch}
              onChange={(e) => setWsSearch(e.target.value)}
              placeholder="Tìm mã đơn, sản phẩm, vật liệu..."
              className="w-full h-9 pl-9 pr-3 rounded-full border border-neutral-300 bg-neutral-50 text-xs focus:outline-none focus:border-cocoa-800"
            />
          </div>

          <Link href="/" className="hidden sm:inline-flex btn-pop-light py-1.5 px-4 text-xs">
            Xem Storefront ↗
          </Link>
        </header>

        <main className="p-3.5 sm:p-6 space-y-4 sm:space-y-6">
          {/* ============================================================== */}
          {/* TAB 1 (CORE): QUẢN LÝ DOANH THU & LỢI NHUẬN THEO SÀN           */}
          {/* ============================================================== */}
          {tab === "revenue" && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <h1 className="font-display text-2xl font-bold text-cocoa-900">
                    Quản lý Doanh thu &amp; Lợi nhuận từng sàn
                  </h1>
                  <p className="text-xs text-neutral-500 mt-0.5">
                    Tính tự động doanh thu trừ % phí sàn, phí thanh toán, đóng gói và giá vốn → ra đúng lợi nhuận từng sản phẩm &amp; tổng.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={revMonth}
                    onChange={(e) => setRevMonth(e.target.value)}
                    className="h-9 rounded-full border-2 border-cocoa-800 bg-white px-3 text-xs font-display font-bold"
                  >
                    <option value="all">Tất cả tháng</option>
                    {allMonths.map((m) => (
                      <option key={m} value={m}>Tháng {m}</option>
                    ))}
                  </select>
                  <select
                    value={revChannel}
                    onChange={(e) => setRevChannel(e.target.value as "all" | SalesChannelId)}
                    className="h-9 rounded-full border-2 border-cocoa-800 bg-white px-3 text-xs font-display font-bold"
                  >
                    <option value="all">Mọi kênh bán</option>
                    {channelFees.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* 4 KPI Summary Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: "Tổng Doanh thu (Gross)", val: `$${revTotals.gross.toFixed(2)}`, sub: `${revTotals.qty} sản phẩm đã bán`, bg: "bg-sky-100/80", icon: <DollarSign className="w-4 h-4 text-sky-600" /> },
                  { label: "Tổng Phí sàn + Đóng gói", val: `-$${revTotals.fees.toFixed(2)}`, sub: "Đã trừ % sàn, TT & hộp", bg: "bg-butter-100", icon: <Calculator className="w-4 h-4 text-amber-600" /> },
                  { label: "Tổng Giá vốn (COGS)", val: `-$${revTotals.cost.toFixed(2)}`, sub: "Len, cốt hoa & công cơ bản", bg: "bg-blush-100/80", icon: <Wallet className="w-4 h-4 text-rose-600" /> },
                  {
                    label: "LỢI NHUẬN RÒNG (Net)",
                    val: `$${revTotals.profit.toFixed(2)}`,
                    sub: revTotals.gross > 0 ? `Biên LN: ${((revTotals.profit / revTotals.gross) * 100).toFixed(1)}%` : "Biên LN: 0%",
                    bg: "bg-mint-100",
                    icon: <TrendingUp className="w-4 h-4 text-emerald-700" />,
                  },
                ].map((k) => (
                  <div key={k.label} className={`rounded-2xl border-2 border-cocoa-800 ${k.bg} p-4 shadow-pop`}>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-neutral-700">{k.label}</span>
                      {k.icon}
                    </div>
                    <p className="font-display text-2xl font-bold text-cocoa-900 mt-1 tabular-nums">{k.val}</p>
                    <p className="text-[11px] font-semibold text-neutral-600 mt-0.5">{k.sub}</p>
                  </div>
                ))}
              </div>

              {/* Editable Channel Fee Table */}
              <div className="rounded-2xl border-2 border-cocoa-800 bg-white p-5 shadow-pop overflow-x-auto">
                <h2 className="font-display text-sm font-bold text-cocoa-900 mb-3">
                  Cấu hình % phí từng sàn (sửa trực tiếp — tự tính lại toàn bảng)
                </h2>
                <table className="w-full text-left text-xs min-w-[600px]">
                  <thead>
                    <tr className="bg-neutral-50 text-neutral-600 border-b border-neutral-200">
                      <th className="py-2 px-3">Kênh / Sàn</th>
                      <th className="py-2 px-3">Phí sàn (%)</th>
                      <th className="py-2 px-3">Phí thanh toán (%)</th>
                      <th className="py-2 px-3">Phí cố định/đơn ($)</th>
                      <th className="py-2 px-3">Đóng gói/SP ($)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100">
                    {channelFees.map((cfg) => (
                      <tr key={cfg.id}>
                        <td className="py-2 px-3 font-display font-bold text-cocoa-900">{cfg.name}</td>
                        <td className="py-2 px-3">
                          <input
                            type="number"
                            step="0.1"
                            value={cfg.platformFeePct}
                            onChange={(e) => updateChannelFee(cfg.id, { platformFeePct: Number(e.target.value) || 0 })}
                            className="w-20 h-8 rounded-lg border border-neutral-300 px-2 tabular-nums font-semibold"
                          />
                        </td>
                        <td className="py-2 px-3">
                          <input
                            type="number"
                            step="0.1"
                            value={cfg.paymentFeePct}
                            onChange={(e) => updateChannelFee(cfg.id, { paymentFeePct: Number(e.target.value) || 0 })}
                            className="w-20 h-8 rounded-lg border border-neutral-300 px-2 tabular-nums font-semibold"
                          />
                        </td>
                        <td className="py-2 px-3">
                          <input
                            type="number"
                            step="0.05"
                            value={cfg.fixedFee}
                            onChange={(e) => updateChannelFee(cfg.id, { fixedFee: Number(e.target.value) || 0 })}
                            className="w-20 h-8 rounded-lg border border-neutral-300 px-2 tabular-nums font-semibold"
                          />
                        </td>
                        <td className="py-2 px-3">
                          <input
                            type="number"
                            step="0.1"
                            value={cfg.packagingCost}
                            onChange={(e) => updateChannelFee(cfg.id, { packagingCost: Number(e.target.value) || 0 })}
                            className="w-20 h-8 rounded-lg border border-neutral-300 px-2 tabular-nums font-semibold"
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Add Revenue Entry Form + Real-time Preview */}
              <form onSubmit={handleAddRevenue} className="rounded-2xl border-2 border-cocoa-800 bg-blush-50/60 p-5 shadow-pop space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-display text-sm font-bold text-cocoa-900">
                    Thêm đơn bán / Tính thử lợi nhuận sản phẩm
                  </h2>
                  <span className="rounded-full bg-white border border-cocoa-800 px-3 py-1 text-[11px] font-display font-bold text-emerald-700 tabular-nums">
                    Dự kiến LN: ${previewCalc.netProfit.toFixed(2)} (${previewCalc.profitPerUnit.toFixed(2)}/SP · {previewCalc.marginPct.toFixed(1)}%)
                  </span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-6 gap-3 text-xs">
                  <div>
                    <label className="font-bold block mb-1">Ngày bán</label>
                    <input type="date" value={rDate} onChange={(e) => setRDate(e.target.value)} className="w-full h-9 rounded-lg border border-neutral-300 bg-white px-2" />
                  </div>
                  <div>
                    <label className="font-bold block mb-1">Mã đơn</label>
                    <input value={rOrderCode} onChange={(e) => setROrderCode(e.target.value)} className="w-full h-9 rounded-lg border border-neutral-300 bg-white px-2" />
                  </div>
                  <div className="col-span-2">
                    <label className="font-bold block mb-1">Sản phẩm</label>
                    <select value={rProductId} onChange={(e) => handleProductPick(e.target.value)} className="w-full h-9 rounded-lg border border-neutral-300 bg-white px-2">
                      {PRODUCTS.map((p) => (
                        <option key={p.id} value={p.id}>{p.title}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="font-bold block mb-1">Kênh bán</label>
                    <select value={rChannel} onChange={(e) => setRChannel(e.target.value as SalesChannelId)} className="w-full h-9 rounded-lg border border-neutral-300 bg-white px-2">
                      {channelFees.map((c) => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="font-bold block mb-1">SL</label>
                    <input type="number" min={1} value={rQty} onChange={(e) => setRQty(Number(e.target.value) || 1)} className="w-full h-9 rounded-lg border border-neutral-300 bg-white px-2 tabular-nums" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs items-end">
                  <div>
                    <label className="font-bold block mb-1">Giá bán / SP ($)</label>
                    <input type="number" step="0.1" value={rUnitPrice} onChange={(e) => setRUnitPrice(Number(e.target.value) || 0)} className="w-full h-9 rounded-lg border border-neutral-300 bg-white px-2 tabular-nums" />
                  </div>
                  <div>
                    <label className="font-bold block mb-1">Giá vốn / SP ($)</label>
                    <input type="number" step="0.1" value={rUnitCost} onChange={(e) => setRUnitCost(Number(e.target.value) || 0)} className="w-full h-9 rounded-lg border border-neutral-300 bg-white px-2 tabular-nums" />
                  </div>
                  <div>
                    <label className="font-bold block mb-1">Ghi chú</label>
                    <input value={rNote} onChange={(e) => setRNote(e.target.value)} placeholder="Vd: khách chốt combo quà..." className="w-full h-9 rounded-lg border border-neutral-300 bg-white px-2" />
                  </div>
                  <button type="submit" className="btn-pop h-9 text-xs w-full">
                    <Plus className="w-3.5 h-3.5" />
                    <span>Ghi doanh thu</span>
                  </button>
                </div>
              </form>

              {/* Revenue Breakdown Table */}
              <div className="rounded-2xl border-2 border-cocoa-800 bg-white p-5 shadow-pop overflow-x-auto">
                <table className="w-full text-left text-xs min-w-[820px]">
                  <thead>
                    <tr className="bg-mint-100 text-cocoa-900 font-display">
                      <th className="py-2.5 px-3 rounded-l-xl">Ngày / Mã đơn</th>
                      <th className="py-2.5 px-3">Sản phẩm</th>
                      <th className="py-2.5 px-3">Sàn</th>
                      <th className="py-2.5 px-3">SL × Giá</th>
                      <th className="py-2.5 px-3">Trừ phí sàn &amp; hộp</th>
                      <th className="py-2.5 px-3">Giá vốn</th>
                      <th className="py-2.5 px-3">LN / SP</th>
                      <th className="py-2.5 px-3">Tổng LN ròng</th>
                      <th className="py-2.5 px-2 rounded-r-xl"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100">
                    {filteredRevenue.map((r) => {
                      const c = calcRevenueRow(r)
                      return (
                        <tr key={r.id} className="hover:bg-blush-50/40">
                          <td className="py-2.5 px-3">
                            <p className="font-bold text-cocoa-900">{r.orderCode}</p>
                            <p className="text-[10.5px] text-neutral-500">{r.date}</p>
                          </td>
                          <td className="py-2.5 px-3">
                            <p className="font-semibold text-cocoa-900">{r.productTitle}</p>
                            {r.note && <p className="text-[10.5px] text-neutral-500">{r.note}</p>}
                          </td>
                          <td className="py-2.5 px-3">
                            <span className="rounded-full bg-neutral-100 border border-neutral-200 px-2.5 py-0.5 text-[10.5px] font-bold">
                              {channelMap[r.channel]?.name || r.channel}
                            </span>
                          </td>
                          <td className="py-2.5 px-3 tabular-nums">
                            {r.qty} × ${r.unitPrice.toFixed(2)} = <strong>${c.gross.toFixed(2)}</strong>
                          </td>
                          <td className="py-2.5 px-3 text-amber-700 font-semibold tabular-nums">
                            -${c.totalFees.toFixed(2)}
                          </td>
                          <td className="py-2.5 px-3 text-rose-700 tabular-nums">-${c.totalCost.toFixed(2)}</td>
                          <td className="py-2.5 px-3 font-bold text-emerald-700 tabular-nums">
                            ${c.profitPerUnit.toFixed(2)}
                          </td>
                          <td className="py-2.5 px-3">
                            <span className={`font-display font-bold tabular-nums ${c.netProfit >= 0 ? "text-emerald-700" : "text-rose-600"}`}>
                              ${c.netProfit.toFixed(2)} ({c.marginPct.toFixed(0)}%)
                            </span>
                          </td>
                          <td className="py-2.5 px-2 text-right">
                            <button type="button" onClick={() => deleteRevenueEntry(r.id)} className="text-neutral-400 hover:text-rose-500" aria-label="Xóa">
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* TAB 2 (CORE): QUẢN LÝ THU - CHI VẬT LIỆU (LỌC THEO THÁNG)      */}
          {/* ============================================================== */}
          {tab === "expenses" && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <h1 className="font-display text-2xl font-bold text-cocoa-900">
                    Quản lý Thu - Chi Vật liệu (Len, Cốt hoa, Đóng gói)
                  </h1>
                  <p className="text-xs text-neutral-500 mt-0.5">
                    Nhập từng đợt mua nguyên liệu và gắn mã đơn dự kiến để lọc theo tháng biết rõ tháng này nhập gì, phục vụ đơn nào.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <select
                    value={expMonth}
                    onChange={(e) => setExpMonth(e.target.value)}
                    className="h-9 rounded-full border-2 border-cocoa-800 bg-white px-3 text-xs font-display font-bold"
                  >
                    <option value="all">Tất cả tháng</option>
                    {allMonths.map((m) => (
                      <option key={m} value={m}>Tháng {m}</option>
                    ))}
                  </select>
                  <select
                    value={expCategory}
                    onChange={(e) => setExpCategory(e.target.value as "all" | ExpenseCategory)}
                    className="h-9 rounded-full border-2 border-cocoa-800 bg-white px-3 text-xs font-display font-bold"
                  >
                    <option value="all">Mọi loại vật liệu</option>
                    {(Object.keys(EXPENSE_CATEGORY_LABEL) as ExpenseCategory[]).map((k) => (
                      <option key={k} value={k}>{EXPENSE_CATEGORY_LABEL[k]}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* 3 Monthly Cashflow Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="rounded-2xl border-2 border-cocoa-800 bg-mint-100 p-4 shadow-pop">
                  <p className="text-xs font-bold text-emerald-900">Thu ròng từ bán hàng ({expMonth === "all" ? "Tất cả" : expMonth})</p>
                  <p className="font-display text-2xl font-bold text-cocoa-900 mt-1 tabular-nums">${monthRevNetForExp.toFixed(2)}</p>
                  <p className="text-[11px] text-emerald-800 mt-0.5">Đã trừ phí sàn &amp; đóng gói</p>
                </div>
                <div className="rounded-2xl border-2 border-cocoa-800 bg-blush-100 p-4 shadow-pop">
                  <p className="text-xs font-bold text-rose-900">Tổng Chi vật liệu ({filteredExpenses.length} đợt nhập)</p>
                  <p className="font-display text-2xl font-bold text-cocoa-900 mt-1 tabular-nums">-${expTotalAmount.toFixed(2)}</p>
                  <p className="text-[11px] text-rose-800 mt-0.5">Len, cốt hoa, kẽm, giấy gói, phụ kiện</p>
                </div>
                <div className="rounded-2xl border-2 border-cocoa-800 bg-butter-100 p-4 shadow-pop">
                  <p className="text-xs font-bold text-amber-900">Dòng tiền ròng (Thu − Chi)</p>
                  <p className="font-display text-2xl font-bold text-cocoa-900 mt-1 tabular-nums">
                    ${(monthRevNetForExp - expTotalAmount).toFixed(2)}
                  </p>
                  <p className="text-[11px] text-amber-800 mt-0.5">Tiền mặt thực giữ lại sau khi nhập nguyên liệu</p>
                </div>
              </div>

              {/* Add Expense Form */}
              <form onSubmit={handleAddExpense} className="rounded-2xl border-2 border-cocoa-800 bg-white p-5 shadow-pop space-y-4">
                <h2 className="font-display text-sm font-bold text-cocoa-900">
                  Nhập phiếu chi nguyên liệu / cốt hoa / len mới
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-6 gap-3 text-xs">
                  <div>
                    <label className="font-bold block mb-1">Ngày nhập</label>
                    <input type="date" value={eDate} onChange={(e) => setEDate(e.target.value)} className="w-full h-9 rounded-lg border border-neutral-300 px-2" />
                  </div>
                  <div className="col-span-2">
                    <label className="font-bold block mb-1">Loại vật liệu</label>
                    <select value={eCategory} onChange={(e) => setECategory(e.target.value as ExpenseCategory)} className="w-full h-9 rounded-lg border border-neutral-300 px-2">
                      {(Object.keys(EXPENSE_CATEGORY_LABEL) as ExpenseCategory[]).map((k) => (
                        <option key={k} value={k}>{EXPENSE_CATEGORY_LABEL[k]}</option>
                      ))}
                    </select>
                  </div>
                  <div className="col-span-3">
                    <label className="font-bold block mb-1">Tên vật liệu / Hàng nhập *</label>
                    <input required value={eName} onChange={(e) => setEName(e.target.value)} placeholder="Vd: Len Milk Cotton 5-ply màu hồng phấn, cốt hoa xốp..." className="w-full h-9 rounded-lg border border-neutral-300 px-2" />
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-6 gap-3 text-xs items-end">
                  <div>
                    <label className="font-bold block mb-1">Nhà cung cấp</label>
                    <input value={eSupplier} onChange={(e) => setESupplier(e.target.value)} placeholder="Kho Len Susan" className="w-full h-9 rounded-lg border border-neutral-300 px-2" />
                  </div>
                  <div>
                    <label className="font-bold block mb-1">Số lượng</label>
                    <input type="number" min={1} value={eQty} onChange={(e) => setEQty(Number(e.target.value) || 1)} className="w-full h-9 rounded-lg border border-neutral-300 px-2 tabular-nums" />
                  </div>
                  <div>
                    <label className="font-bold block mb-1">Đơn vị</label>
                    <input value={eUnit} onChange={(e) => setEUnit(e.target.value)} placeholder="cuộn / bó / cành" className="w-full h-9 rounded-lg border border-neutral-300 px-2" />
                  </div>
                  <div>
                    <label className="font-bold block mb-1">Thành tiền ($)</label>
                    <input type="number" step="0.1" value={eAmount} onChange={(e) => setEAmount(Number(e.target.value) || 0)} className="w-full h-9 rounded-lg border border-neutral-300 px-2 tabular-nums font-bold" />
                  </div>
                  <div>
                    <label className="font-bold block mb-1">Cho đơn hàng nào?</label>
                    <input value={eOrderCode} onChange={(e) => setEOrderCode(e.target.value)} placeholder="#JR-2041" className="w-full h-9 rounded-lg border border-neutral-300 px-2" />
                  </div>
                  <button type="submit" className="btn-pop h-9 text-xs w-full">
                    <Plus className="w-3.5 h-3.5" />
                    <span>Lưu phiếu chi</span>
                  </button>
                </div>
                <input value={eNote} onChange={(e) => setENote(e.target.value)} placeholder="Ghi chú thêm (vd: dự phòng cho mùa lễ, chia 2 đơn hoa)..." className="w-full h-9 rounded-lg border border-neutral-200 bg-neutral-50 px-3 text-xs" />
              </form>

              {/* Expense List Table */}
              <div className="rounded-2xl border-2 border-cocoa-800 bg-white p-5 shadow-pop overflow-x-auto">
                <table className="w-full text-left text-xs min-w-[740px]">
                  <thead>
                    <tr className="bg-blush-100 text-cocoa-900 font-display">
                      <th className="py-2.5 px-3 rounded-l-xl">Ngày nhập</th>
                      <th className="py-2.5 px-3">Loại</th>
                      <th className="py-2.5 px-3">Tên vật liệu / Nhà cung cấp</th>
                      <th className="py-2.5 px-3">SL</th>
                      <th className="py-2.5 px-3">Gắn đơn dự kiến</th>
                      <th className="py-2.5 px-3">Số tiền chi</th>
                      <th className="py-2.5 px-2 rounded-r-xl"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100">
                    {filteredExpenses.map((e) => (
                      <tr key={e.id} className="hover:bg-neutral-50">
                        <td className="py-2.5 px-3 tabular-nums font-semibold">{e.date}</td>
                        <td className="py-2.5 px-3">
                          <span className="rounded-full bg-sage-100 text-sage-900 px-2.5 py-0.5 text-[10.5px] font-bold">
                            {EXPENSE_CATEGORY_LABEL[e.category]}
                          </span>
                        </td>
                        <td className="py-2.5 px-3">
                          <p className="font-bold text-cocoa-900">{e.itemName}</p>
                          <p className="text-[10.5px] text-neutral-500">
                            {e.supplier} {e.note ? `· ${e.note}` : ""}
                          </p>
                        </td>
                        <td className="py-2.5 px-3 tabular-nums">{e.qty} {e.unit}</td>
                        <td className="py-2.5 px-3">
                          {e.linkedOrderCode ? (
                            <span className="rounded-full bg-sky-100 text-sky-900 border border-sky-200 px-2.5 py-0.5 font-mono text-[10.5px] font-bold">
                              {e.linkedOrderCode}
                            </span>
                          ) : (
                            <span className="text-neutral-400">Dùng chung</span>
                          )}
                        </td>
                        <td className="py-2.5 px-3 font-display font-bold text-rose-700 tabular-nums">
                          -${e.amount.toFixed(2)}
                        </td>
                        <td className="py-2.5 px-2 text-right">
                          <button type="button" onClick={() => deleteExpense(e.id)} className="text-neutral-400 hover:text-rose-500" aria-label="Xóa">
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* TAB 3 (CORE): QUẢN LÝ TƯƠNG TÁC, LINK MXH & BOT BẮN ĐƠN HÀNG    */}
          {/* ============================================================== */}
          {tab === "channels" && (
            <div className="space-y-5">
              <div>
                <h1 className="font-display text-2xl font-bold text-cocoa-900">
                  Kênh Tương tác, Link MXH &amp; Bot Báo Đơn Hàng
                </h1>
                <p className="text-xs text-neutral-500 mt-0.5">
                  Gắn link Facebook Page, TikTok, Zalo để khách quay lại nhắn đặt hàng — và tự động bắn tin nhắn đơn từ web về bot để admin check ngay.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {/* Left: Messaging Channels Setup */}
                <div className="rounded-2xl border-2 border-cocoa-800 bg-white p-5 shadow-pop space-y-3">
                  <h2 className="font-display text-base font-bold text-cocoa-900 flex items-center gap-2">
                    <Link2 className="w-4 h-4 text-blush-500" />
                    <span>Link kênh nhắn tin (đồng bộ thẳng ra nút nổi trên web)</span>
                  </h2>
                  {[
                    { key: "facebookPage", label: "Facebook Page URL" },
                    { key: "messenger", label: "Messenger Chat Link (m.me/...)" },
                    { key: "tiktok", label: "TikTok Profile / Shop URL" },
                    { key: "instagram", label: "Instagram DM URL" },
                    { key: "zalo", label: "Zalo Chat URL" },
                    { key: "telegram", label: "Telegram Handle URL" },
                  ].map((field) => (
                    <div key={field.key} className="text-xs">
                      <label className="font-bold text-cocoa-800 block mb-1">{field.label}</label>
                      <input
                        value={contactChannels[field.key as keyof typeof contactChannels]}
                        onChange={(e) => updateContactChannels({ [field.key]: e.target.value })}
                        className="w-full h-9 rounded-lg border border-neutral-300 px-3"
                      />
                    </div>
                  ))}
                  <p className="text-[11px] text-sage-700 flex items-center gap-1.5 pt-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Mọi thay đổi tự động lưu và hiển thị ở nút &ldquo;Nhắn tin đặt hàng&rdquo; góc dưới phải Storefront.</span>
                  </p>
                </div>

                {/* Right: Order Alert Bot Config */}
                <div className="rounded-2xl border-2 border-cocoa-800 bg-blush-50/50 p-5 shadow-pop space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-base font-bold text-cocoa-900 flex items-center gap-2">
                      <Bell className="w-4 h-4 text-sage-700" />
                      <span>Bot bắn thông báo đơn hàng</span>
                    </h2>
                    <label className="inline-flex items-center gap-2 text-xs font-display font-bold cursor-pointer">
                      <input
                        type="checkbox"
                        checked={botConfig.enabled}
                        onChange={(e) => updateBotConfig({ enabled: e.target.checked })}
                      />
                      <span>{botConfig.enabled ? "Đang BẬT" : "Đang TẮT"}</span>
                    </label>
                  </div>

                  <p className="text-xs text-neutral-600 leading-relaxed">{botConfig.notifyNote}</p>

                  <div className="space-y-3 text-xs">
                    <div>
                      <label className="font-bold block mb-1">Telegram Bot Token (từ @BotFather)</label>
                      <input
                        type="password"
                        value={botConfig.telegramBotToken}
                        onChange={(e) => updateBotConfig({ telegramBotToken: e.target.value })}
                        placeholder="123456:ABC-DEF..."
                        className="w-full h-9 rounded-lg border border-neutral-300 bg-white px-3"
                      />
                    </div>
                    <div>
                      <label className="font-bold block mb-1">Telegram Chat ID / Group Admin</label>
                      <input
                        value={botConfig.telegramChatId}
                        onChange={(e) => updateBotConfig({ telegramChatId: e.target.value })}
                        placeholder="-100xxxxxxxxxx"
                        className="w-full h-9 rounded-lg border border-neutral-300 bg-white px-3"
                      />
                    </div>
                    <div>
                      <label className="font-bold block mb-1">Webhook URL (FB Messenger / Make / n8n / Discord)</label>
                      <input
                        value={botConfig.webhookUrl}
                        onChange={(e) => updateBotConfig({ webhookUrl: e.target.value })}
                        placeholder="https://hook.make.com/... hoặc Discord Webhook"
                        className="w-full h-9 rounded-lg border border-neutral-300 bg-white px-3"
                      />
                    </div>
                  </div>

                  <button type="button" onClick={handleTestBot} disabled={botTesting} className="btn-pop w-full h-10 text-xs">
                    <Send className="w-3.5 h-3.5" />
                    <span>{botTesting ? "Đang gửi thử..." : "Test bắn thông báo đơn hàng"}</span>
                  </button>

                  {botTestMsg && (
                    <div className="rounded-xl border border-sage-200 bg-white p-3 text-xs text-cocoa-800">
                      {botTestMsg}
                    </div>
                  )}

                  <div className="rounded-xl border border-neutral-200 bg-white p-3">
                    <p className="font-display text-[11px] font-bold text-neutral-500 mb-1.5">
                      Nhật ký thông báo đơn gần nhất ({alertLogs.length})
                    </p>
                    {alertLogs.length === 0 ? (
                      <p className="text-[11px] text-neutral-400">Chưa có log gửi đơn nào.</p>
                    ) : (
                      <ul className="space-y-1 text-[11px]">
                        {alertLogs.slice(0, 5).map((l) => (
                          <li key={l.id} className={l.ok ? "text-emerald-700" : "text-rose-600"}>
                            [{l.time}] {l.summary}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: OVERVIEW */}
          {tab === "overview" && (
            <div className="space-y-5">
              <h1 className="font-display text-2xl font-bold text-cocoa-900">Tổng quan Jieur Studio</h1>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: "Lợi nhuận ròng (lọc)", val: `$${revTotals.profit.toFixed(2)}`, bg: "bg-mint-100" },
                  { label: "Tổng chi vật liệu", val: `$${expTotalAmount.toFixed(2)}`, bg: "bg-blush-100" },
                  { label: "Đơn web vừa nhận", val: String(submittedOrders.length), bg: "bg-sky-100" },
                  { label: "Sản phẩm trong kho", val: String(PRODUCTS.length), bg: "bg-butter-100" },
                ].map((k) => (
                  <div key={k.label} className={`rounded-2xl border-2 border-cocoa-800 ${k.bg} p-4 shadow-pop`}>
                    <p className="text-xs font-bold text-neutral-700">{k.label}</p>
                    <p className="font-display text-2xl font-bold text-cocoa-900 mt-1 tabular-nums">{k.val}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: PRODUCTS & COST FLOOR */}
          {tab === "products" && (
            <div className="rounded-2xl border-2 border-cocoa-800 bg-white p-5 shadow-pop overflow-x-auto">
              <h1 className="font-display text-xl font-bold text-cocoa-900 mb-3">Danh sách Sản phẩm &amp; Giá vốn</h1>
              <table className="w-full text-left text-xs min-w-[680px]">
                <thead>
                  <tr className="border-b border-neutral-200 text-neutral-500">
                    <th className="py-2 px-3">Sản phẩm</th>
                    <th className="py-2 px-3">SKU</th>
                    <th className="py-2 px-3">Giá bán</th>
                    <th className="py-2 px-3">Giá vốn gốc</th>
                    <th className="py-2 px-3">Tồn</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100">
                  {PRODUCTS.map((p) => (
                    <tr key={p.id}>
                      <td className="py-2.5 px-3 flex items-center gap-2.5">
                        <div className="relative w-9 h-9 rounded-lg overflow-hidden border border-neutral-200 shrink-0">
                          <Image src={p.image} alt={p.title} fill className="object-cover" />
                        </div>
                        <span className="font-bold text-cocoa-900">{p.title}</span>
                      </td>
                      <td className="py-2.5 px-3 font-mono">{p.sku}</td>
                      <td className="py-2.5 px-3 font-bold tabular-nums">${p.price.toFixed(2)}</td>
                      <td className="py-2.5 px-3 tabular-nums">${p.costFloor.toFixed(2)}</td>
                      <td className="py-2.5 px-3 tabular-nums">{p.stock}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* TAB 6: ORDERS */}
          {tab === "orders" && (
            <div className="rounded-2xl border-2 border-cocoa-800 bg-white p-5 shadow-pop space-y-3">
              <h1 className="font-display text-xl font-bold text-cocoa-900">
                Đơn đặt hàng (gồm cả đơn vừa gửi từ Web)
              </h1>
              {submittedOrders.map((o) => (
                <div key={o.orderCode} className="rounded-xl border-2 border-blush-300 bg-blush-50 p-3.5 text-xs flex flex-wrap justify-between gap-2">
                  <div>
                    <p className="font-display font-bold text-cocoa-900">{o.orderCode} — {o.customerName} ({o.phone})</p>
                    <p className="text-neutral-600 mt-0.5">{o.address}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-display font-bold text-sm tabular-nums">${o.total.toFixed(2)}</p>
                    <span className="rounded-full bg-butter-200 px-2.5 py-0.5 font-bold text-[10px]">{o.status}</span>
                  </div>
                </div>
              ))}
              {RECENT_ORDERS.map((o) => (
                <div key={o.id} className="rounded-xl border border-neutral-200 p-3.5 text-xs flex flex-wrap justify-between gap-2">
                  <div>
                    <p className="font-display font-bold text-cocoa-900">{o.id} — {o.customer}</p>
                    <p className="text-neutral-500 mt-0.5">{o.item} (SL {o.qty}) · {o.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-display font-bold text-sm tabular-nums">${o.total.toFixed(2)}</p>
                    <span className="rounded-full bg-mint-100 text-emerald-800 px-2.5 py-0.5 font-bold text-[10px]">{o.status}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 7: PRODUCTION KANBAN */}
          {tab === "production" && (
            <div className="flex gap-4 overflow-x-auto pb-4">
              {KANBAN_COLS.map((col) => {
                const colItems = productionItems.filter((it) => it.stage === col.stage)
                return (
                  <div key={col.stage} className="w-72 shrink-0 rounded-2xl border-2 border-cocoa-800 bg-white p-3 shadow-pop flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <span className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-display font-bold ${col.pillClass}`}>
                        {col.label}
                      </span>
                      <span className="text-xs font-bold text-neutral-500">{colItems.length}</span>
                    </div>
                    {colItems.map((card) => (
                      <div key={card.id} className="rounded-xl border border-neutral-200 bg-ivory p-3 space-y-2 text-xs">
                        <div className="relative h-28 rounded-lg overflow-hidden border border-neutral-200">
                          <Image src={card.image} alt={card.productTitle} fill className="object-cover" />
                        </div>
                        <p className="font-display font-bold text-cocoa-900">{card.orderCode} · {card.productTitle}</p>
                        <p className="text-[11px] text-neutral-500">{card.yarnNotes}</p>
                        <select
                          value={card.stage}
                          onChange={(e) => moveProductionStage(card.id, e.target.value as ProductionStage)}
                          className="w-full h-7 rounded-lg border border-neutral-300 bg-white px-2 text-[11px]"
                        >
                          {KANBAN_COLS.map((c) => (
                            <option key={c.stage} value={c.stage}>Chuyển sang: {c.label}</option>
                          ))}
                        </select>
                      </div>
                    ))}
                  </div>
                )
              })}
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
