export type ProductKind = "flowers" | "animals" | "dolls" | "accessories" | "gifts" | "custom"
export type ImageAuthenticity = "REAL_PHOTO" | "MOCKUP" | "AI_GENERATED" | "REFERENCE"
export type ProductionStage = "planning" | "materials_ready" | "crocheting" | "finishing" | "done"

export interface YarnColor {
  name: string
  hex: string
}

export interface Product {
  id: string
  sku: string
  slug: string
  title: string
  shortDesc: string
  description: string
  kind: ProductKind
  themes: string[]
  price: number
  compareAtPrice?: number
  costFloor: number
  leadTimeDays: string
  availability: "ready_to_ship" | "made_to_order"
  isBestseller?: boolean
  isHot?: boolean
  isSale?: boolean
  status: "published" | "draft" | "out_of_stock"
  stock: number
  yarnMaterial: string
  dimensions: string
  care: string
  image: string
  hoverImage: string
  gallery: { url: string; type: ImageAuthenticity; label: string }[]
  colors: YarnColor[]
  sizes: string[]
  rating: number
  reviewCount: number
}

export interface CategoryCircle {
  id: ProductKind
  title: string
  subtitle: string
  emoji: string
  bg: string
  image: string
}

export const CATEGORY_CIRCLES: CategoryCircle[] = [
  {
    id: "flowers",
    title: "Crochet Flowers",
    subtitle: "Forever blooms",
    emoji: "🌷",
    bg: "#FFE4EC",
    image: "/images/crochet/flower-bouquet.jpg",
  },
  {
    id: "animals",
    title: "Cute Animals",
    subtitle: "4-ply plushies",
    emoji: "🧸",
    bg: "#FEF3C7",
    image: "/images/crochet/baby-gifts.jpg",
  },
  {
    id: "dolls",
    title: "Dolls & Buddies",
    subtitle: "Desk companions",
    emoji: "🎀",
    bg: "#E0F2FE",
    image: "/images/crochet/baby-gifts.jpg",
  },
  {
    id: "accessories",
    title: "Charms & Bags",
    subtitle: "Everyday cozy",
    emoji: "🧶",
    bg: "#EAF0E8",
    image: "/images/crochet/ref-home.jpg",
  },
  {
    id: "gifts",
    title: "Gift Bouquets",
    subtitle: "Gift-wrapped",
    emoji: "🎁",
    bg: "#FCE7F3",
    image: "/images/crochet/flower-bouquet.jpg",
  },
  {
    id: "custom",
    title: "Custom Orders",
    subtitle: "Made your way",
    emoji: "✨",
    bg: "#EDFDF5",
    image: "/images/crochet/ref-home.jpg",
  },
]

export const PRODUCT_TYPES: { id: "all" | "sale" | ProductKind; label: string; emoji: string }[] = [
  { id: "all", label: "All", emoji: "🌸" },
  { id: "sale", label: "Sales", emoji: "⚡" },
  { id: "flowers", label: "Flowers", emoji: "🌷" },
  { id: "animals", label: "Animals", emoji: "🧸" },
  { id: "dolls", label: "Dolls", emoji: "🎀" },
  { id: "accessories", label: "Accessories", emoji: "🧶" },
  { id: "gifts", label: "Gift Sets", emoji: "🎁" },
  { id: "custom", label: "Custom", emoji: "✨" },
]

export const CONTENT_THEMES: { id: string; label: string; emoji: string }[] = [
  { id: "all", label: "All Themes", emoji: "✨" },
  { id: "milk-cotton", label: "Milk Cotton", emoji: "☁️" },
  { id: "baby-safe", label: "Baby Safe", emoji: "🍼" },
  { id: "desk-buddy", label: "Desk Buddy", emoji: "🪴" },
  { id: "anniversary", label: "Anniversary", emoji: "💖" },
  { id: "ready-to-ship", label: "Ready to Ship", emoji: "📦" },
]

export const PRODUCTS: Product[] = [
  {
    id: "jr-fl-01",
    sku: "JR-FL-001",
    slug: "blush-tulip-lily-forever-crochet-bouquet",
    title: "Blush Tulip & Lily Forever Crochet Bouquet",
    shortDesc: "Hand-hooked 5-ply milk cotton bouquet wrapped in kraft linen with satin ribbon.",
    description:
      "Each petal is individually crocheted from soft, non-shedding 5-ply milk cotton yarn and shaped with flexible floral wire so you can arrange every stem. Never wilts, allergy-friendly, and wrapped ready for gifting.",
    kind: "flowers",
    themes: ["milk-cotton", "anniversary", "ready-to-ship"],
    price: 38.0,
    compareAtPrice: 48.0,
    costFloor: 14.5,
    leadTimeDays: "2–4 business days",
    availability: "ready_to_ship",
    isBestseller: true,
    isHot: true,
    isSale: true,
    status: "published",
    stock: 14,
    yarnMaterial: "5-Ply Combed Milk Cotton (80% Cotton, 20% Milk Fiber)",
    dimensions: "Height 34 cm × Width 24 cm",
    care: "Spot clean gently with a damp cloth; keep away from open flame.",
    image: "/images/crochet/flower-bouquet.jpg",
    hoverImage: "/images/crochet/ref-home.jpg",
    gallery: [
      { url: "/images/crochet/flower-bouquet.jpg", type: "REAL_PHOTO", label: "Finished Bouquet" },
      { url: "/images/crochet/ref-home.jpg", type: "REAL_PHOTO", label: "Texture & Wrapping" },
    ],
    colors: [
      { name: "Blush Pink", hex: "#F4A6B8" },
      { name: "Warm Ivory", hex: "#F7EFE2" },
      { name: "Lavender", hex: "#C9B6E4" },
      { name: "Sage Leaf", hex: "#78917B" },
    ],
    sizes: ["5-Stem Petite", "9-Stem Classic", "14-Stem Deluxe"],
    rating: 4.9,
    reviewCount: 42,
  },
  {
    id: "jr-an-01",
    sku: "JR-AN-001",
    slug: "cozy-4ply-bear-bunny-dino-baby-plush-set",
    title: "Cozy 4-Ply Bear, Bunny & Dino Baby Plushies",
    shortDesc: "Ultra-soft 4-ply yarn plushies crafted for nurseries, baby showers, and gentle hugs.",
    description:
      "Hand-crocheted with breathable 4-ply baby-safe cotton yarn and hypoallergenic polyester fiberfill. Embroidered eyes and double-knotted seams ensure safety for newborns and toddlers.",
    kind: "animals",
    themes: ["milk-cotton", "baby-safe", "ready-to-ship"],
    price: 32.0,
    compareAtPrice: 40.0,
    costFloor: 11.8,
    leadTimeDays: "3–5 business days",
    availability: "ready_to_ship",
    isBestseller: true,
    isSale: true,
    status: "published",
    stock: 9,
    yarnMaterial: "4-Ply Organic Baby Cotton & Hypoallergenic Fill",
    dimensions: "18–22 cm tall",
    care: "Hand wash cold inside a laundry bag, air dry flat.",
    image: "/images/crochet/baby-gifts.jpg",
    hoverImage: "/images/crochet/ref-home.jpg",
    gallery: [
      { url: "/images/crochet/baby-gifts.jpg", type: "REAL_PHOTO", label: "Full Nursery Trio" },
      { url: "/images/crochet/ref-home.jpg", type: "REAL_PHOTO", label: "Yarn Stitch Detail" },
    ],
    colors: [
      { name: "Oatmeal Beige", hex: "#DEC7AE" },
      { name: "Mint Dino", hex: "#A8C6B4" },
      { name: "Blush Collar", hex: "#F5C2C7" },
    ],
    sizes: ["Single Plush", "2-Piece Duo", "Full Gift Box"],
    rating: 5.0,
    reviewCount: 31,
  },
  {
    id: "jr-fl-02",
    sku: "JR-FL-002",
    slug: "pastel-rose-daisy-desk-pot-crochet",
    title: "Pastel Rose & Daisy Potted Desk Bloom",
    shortDesc: "Cheerful mini crochet flower pot that brightens desks, bookshelves, and bedside tables.",
    description:
      "Weighted ceramic-feel yarn pot topped with hand-stitched English roses and crisp white daisies. Adds instant handmade warmth to any workspace without needing sunlight or water.",
    kind: "flowers",
    themes: ["milk-cotton", "desk-buddy", "anniversary"],
    price: 22.0,
    costFloor: 7.4,
    leadTimeDays: "3–4 business days",
    availability: "made_to_order",
    isHot: true,
    status: "published",
    stock: 18,
    yarnMaterial: "5-Ply Milk Cotton + Weighted Eco Base",
    dimensions: "Height 16 cm × Diameter 10 cm",
    care: "Dust lightly with a soft brush.",
    image: "/images/crochet/flower-bouquet.jpg",
    hoverImage: "/images/crochet/baby-gifts.jpg",
    gallery: [
      { url: "/images/crochet/flower-bouquet.jpg", type: "REAL_PHOTO", label: "Pastel Rose & Daisy" },
    ],
    colors: [
      { name: "Dusty Rose", hex: "#D68C9B" },
      { name: "Butter Daisy", hex: "#FBE59B" },
      { name: "Cream White", hex: "#FAF7F1" },
    ],
    sizes: ["Mini Pot", "Standard Pot"],
    rating: 4.9,
    reviewCount: 19,
  },
  {
    id: "jr-an-02",
    sku: "JR-AN-002",
    slug: "happy-capybara-with-tangerine-amigurumi",
    title: "Happy Capybara & Tangerine Amigurumi",
    shortDesc: "Chill crochet capybara balancing a tiny removable orange on its head.",
    description:
      "Our viral desk buddy! Crocheted in plush cocoa yarn with a tiny leafed tangerine magnet/stitch on top. Makes an unforgettable gift for coworkers, students, and animal lovers.",
    kind: "animals",
    themes: ["desk-buddy", "milk-cotton", "ready-to-ship"],
    price: 24.5,
    compareAtPrice: 29.0,
    costFloor: 8.2,
    leadTimeDays: "2–3 business days",
    availability: "ready_to_ship",
    isBestseller: true,
    isSale: true,
    status: "published",
    stock: 11,
    yarnMaterial: "4-Ply Soft Cotton Blend",
    dimensions: "12 cm × 10 cm",
    care: "Surface wipe only.",
    image: "/images/crochet/baby-gifts.jpg",
    hoverImage: "/images/crochet/ref-home.jpg",
    gallery: [
      { url: "/images/crochet/baby-gifts.jpg", type: "MOCKUP", label: "Plushie Showcase" },
    ],
    colors: [
      { name: "Cinnamon", hex: "#B07D56" },
      { name: "Latte", hex: "#D5B895" },
    ],
    sizes: ["Keychain (8cm)", "Desk Buddy (12cm)", "Cuddle Size (20cm)"],
    rating: 4.9,
    reviewCount: 27,
  },
  {
    id: "jr-ac-01",
    sku: "JR-AC-001",
    slug: "nordic-chunky-pom-pom-beanie-handmade",
    title: "Nordic Striped Chunky Pom-Pom Beanie",
    shortDesc: "Cozy ribbed crochet beanie topped with a fluffy faux-fur pom and leather studio tag.",
    description:
      "Worked in soft heather grey and cream variegated yarn for extra stretch and warmth. Finished with a snap-off faux-fur pom-pom for easy washing.",
    kind: "accessories",
    themes: ["ready-to-ship", "milk-cotton"],
    price: 29.0,
    costFloor: 9.5,
    leadTimeDays: "2 business days",
    availability: "ready_to_ship",
    status: "published",
    stock: 7,
    yarnMaterial: "Premium Anti-Pill Acrylic & Wool Blend",
    dimensions: "Adult Unisex (54–60 cm head circumference)",
    care: "Detach pom-pom, hand wash cool, dry flat.",
    image: "/images/crochet/ref-home.jpg",
    hoverImage: "/images/crochet/baby-gifts.jpg",
    gallery: [
      { url: "/images/crochet/ref-home.jpg", type: "REAL_PHOTO", label: "Top-Down Stitch View" },
    ],
    colors: [
      { name: "Charcoal Heather", hex: "#6B7280" },
      { name: "Sage Mist", hex: "#78917B" },
      { name: "Blush Cream", hex: "#F2D7D9" },
    ],
    sizes: ["Toddler", "Adult Regular", "Adult Slouchy"],
    rating: 4.8,
    reviewCount: 15,
  },
  {
    id: "jr-dl-01",
    sku: "JR-DL-001",
    slug: "little-meadow-bunny-pocket-doll",
    title: "Meadow Bunny Pocket Doll with Removable Scarf",
    shortDesc: "Heirloom-style crochet doll dressed in a hand-knitted sage scarf.",
    description:
      "Designed to become a lifelong keepsake. Features delicate picot-edged collar, soft floppy ears, and a removable miniature scarf.",
    kind: "dolls",
    themes: ["baby-safe", "milk-cotton", "anniversary"],
    price: 34.0,
    compareAtPrice: 42.0,
    costFloor: 12.0,
    leadTimeDays: "4–6 business days",
    availability: "made_to_order",
    isSale: true,
    status: "published",
    stock: 5,
    yarnMaterial: "100% Combed Organic Cotton",
    dimensions: "25 cm tall",
    care: "Gentle hand wash, reshape ears while damp.",
    image: "/images/crochet/baby-gifts.jpg",
    hoverImage: "/images/crochet/flower-bouquet.jpg",
    gallery: [
      { url: "/images/crochet/baby-gifts.jpg", type: "REAL_PHOTO", label: "Meadow Bunny" },
    ],
    colors: [
      { name: "Cream & Pink", hex: "#F8D8DE" },
      { name: "Oat & Sage", hex: "#A8C6B4" },
    ],
    sizes: ["Standard 25cm", "Gift Box + Card"],
    rating: 5.0,
    reviewCount: 12,
  },
  {
    id: "jr-gf-01",
    sku: "JR-GF-001",
    slug: "sunshine-lavender-celebration-gift-set",
    title: "Lavender & Rose Celebration Gift Set",
    shortDesc: "Complete gift bundle: 7-stem crochet bouquet, mini heart charm, and handwritten card.",
    description:
      "Curated for birthdays, Mother's Day, and anniversaries. Arrives inside a sturdy keepsake box cushioned with tissue paper and dried eucalyptus accents.",
    kind: "gifts",
    themes: ["anniversary", "milk-cotton", "ready-to-ship"],
    price: 49.0,
    compareAtPrice: 58.0,
    costFloor: 18.2,
    leadTimeDays: "2–4 business days",
    availability: "ready_to_ship",
    isHot: true,
    isSale: true,
    status: "published",
    stock: 8,
    yarnMaterial: "5-Ply Milk Cotton + Kraft Keepsake Box",
    dimensions: "Box 36 × 24 × 12 cm",
    care: "Ready to display out of the box.",
    image: "/images/crochet/flower-bouquet.jpg",
    hoverImage: "/images/crochet/baby-gifts.jpg",
    gallery: [
      { url: "/images/crochet/flower-bouquet.jpg", type: "REAL_PHOTO", label: "Gift Bouquet" },
    ],
    colors: [
      { name: "Rose & Lavender", hex: "#D69AC5" },
      { name: "Peachy Cream", hex: "#F7C5A8" },
    ],
    sizes: ["Classic Gift Box", "Deluxe + Fairy Lights"],
    rating: 5.0,
    reviewCount: 24,
  },
  {
    id: "jr-cu-01",
    sku: "JR-CU-001",
    slug: "custom-pet-or-flower-commission-crochet",
    title: "Custom Crochet Commission (Pet / Bouquet / Doll)",
    shortDesc: "Send your color palette or reference photo — our artisans hook a one-of-a-kind piece.",
    description:
      "Want a mini crochet portrait of your cat, a custom wedding bouquet palette, or a personalized baby set? Leave your notes at checkout and we will confirm yarn swatches within 24 hours.",
    kind: "custom",
    themes: ["milk-cotton", "anniversary", "desk-buddy"],
    price: 45.0,
    costFloor: 16.0,
    leadTimeDays: "7–10 business days",
    availability: "made_to_order",
    status: "published",
    stock: 20,
    yarnMaterial: "Custom Selected 4-Ply / 5-Ply Milk Cotton",
    dimensions: "Custom (typically 15–35 cm)",
    care: "Includes personalized care card.",
    image: "/images/crochet/ref-home.jpg",
    hoverImage: "/images/crochet/flower-bouquet.jpg",
    gallery: [
      { url: "/images/crochet/ref-home.jpg", type: "REFERENCE", label: "Custom Studio Craft" },
    ],
    colors: [
      { name: "Custom Palette", hex: "#EE4680" },
      { name: "Pastel Mix", hex: "#FFE4EC" },
      { name: "Earthy Sage", hex: "#78917B" },
    ],
    sizes: ["Small Charm", "Medium Plush/Pot", "Full Bouquet"],
    rating: 4.9,
    reviewCount: 18,
  },
]

export interface ProductionOrderItem {
  id: string
  orderCode: string
  productTitle: string
  sku: string
  craftType: "Crochet" | "Floral Wire" | "Gift Wrap"
  stage: ProductionStage
  assignee: string
  dueDate: string
  image: string
  yarnNotes: string
}

export const INITIAL_PRODUCTION_ITEMS: ProductionOrderItem[] = [
  {
    id: "prod-101",
    orderCode: "#JR-2041",
    productTitle: "Blush Tulip & Lily Bouquet (9-Stem)",
    sku: "JR-FL-001",
    craftType: "Crochet",
    stage: "planning",
    assignee: "Lan Anh",
    dueDate: "Dec 21",
    image: "/images/crochet/flower-bouquet.jpg",
    yarnNotes: "Milk cotton #04 Blush + #12 Sage",
  },
  {
    id: "prod-102",
    orderCode: "#JR-2039",
    productTitle: "Cozy 4-Ply Bear & Bunny Duo",
    sku: "JR-AN-001",
    craftType: "Crochet",
    stage: "materials_ready",
    assignee: "Minh Thư",
    dueDate: "Dec 20",
    image: "/images/crochet/baby-gifts.jpg",
    yarnNotes: "4-ply Organic Oat + Pink ribbon",
  },
  {
    id: "prod-103",
    orderCode: "#JR-2037",
    productTitle: "Custom Pet Portrait (Calico Cat)",
    sku: "JR-CU-001",
    craftType: "Crochet",
    stage: "crocheting",
    assignee: "Mai Chi",
    dueDate: "Dec 22",
    image: "/images/crochet/ref-home.jpg",
    yarnNotes: "Caramel + Cream + Charcoal",
  },
  {
    id: "prod-104",
    orderCode: "#JR-2035",
    productTitle: "Lavender & Rose Celebration Set",
    sku: "JR-GF-001",
    craftType: "Gift Wrap",
    stage: "finishing",
    assignee: "Lan Anh",
    dueDate: "Dec 19",
    image: "/images/crochet/flower-bouquet.jpg",
    yarnNotes: "Add handwritten gift card + fairy lights",
  },
  {
    id: "prod-105",
    orderCode: "#JR-2031",
    productTitle: "Nordic Striped Chunky Beanie",
    sku: "JR-AC-001",
    craftType: "Crochet",
    stage: "done",
    assignee: "Minh Thư",
    dueDate: "Dec 18",
    image: "/images/crochet/ref-home.jpg",
    yarnNotes: "QC passed · Packed for USPS",
  },
]

export const RECENT_ORDERS = [
  { id: "#JR-2041", customer: "Emma Watson", item: "Blush Tulip & Lily Bouquet", date: "19 Dec 2026", qty: 1, total: 38.0, status: "Pending" as const },
  { id: "#JR-2040", customer: "Liam Nguyen", item: "Happy Capybara Desk Buddy", date: "19 Dec 2026", qty: 2, total: 49.0, status: "In Production" as const },
  { id: "#JR-2039", customer: "Sophia Chen", item: "Cozy 4-Ply Baby Plush Set", date: "18 Dec 2026", qty: 1, total: 32.0, status: "Completed" as const },
  { id: "#JR-2038", customer: "Noah Miller", item: "Lavender Celebration Gift Set", date: "18 Dec 2026", qty: 1, total: 49.0, status: "Completed" as const },
  { id: "#JR-2037", customer: "Chloe Tran", item: "Custom Pet Commission", date: "17 Dec 2026", qty: 1, total: 45.0, status: "In Production" as const },
]

export const TRAFFIC_SOURCES = [
  { source: "Pinterest Organic", medium: "pin_bouquet_v1", visits: 642, orders: 14, conversion: "2.18%", revenue: "$546.00" },
  { source: "Instagram Reels", medium: "studio_reel", visits: 389, orders: 9, conversion: "2.31%", revenue: "$342.00" },
  { source: "Facebook Page", medium: "fb_daily", visits: 214, orders: 4, conversion: "1.87%", revenue: "$158.00" },
  { source: "Google Organic", medium: "seo_crochet", visits: 175, orders: 5, conversion: "2.86%", revenue: "$195.00" },
]

// ---------------------------------------------------------------------------
// 1. QUẢN LÝ DOANH THU & LỢI NHUẬN THEO SÀN (CHANNEL FEES & PROFIT)
// ---------------------------------------------------------------------------
export type SalesChannelId = "direct" | "facebook" | "tiktok" | "shopee" | "etsy"

export interface ChannelFeeConfig {
  id: SalesChannelId
  name: string
  platformFeePct: number // % phí sàn
  paymentFeePct: number // % phí thanh toán
  fixedFee: number // phí cố định / đơn ($)
  packagingCost: number // chi phí đóng gói ($)
}

export const INITIAL_CHANNEL_FEES: ChannelFeeConfig[] = [
  { id: "direct", name: "Web / Direct", platformFeePct: 0, paymentFeePct: 2.5, fixedFee: 0.3, packagingCost: 1.5 },
  { id: "facebook", name: "Facebook Page", platformFeePct: 0, paymentFeePct: 1.0, fixedFee: 0, packagingCost: 1.5 },
  { id: "tiktok", name: "TikTok Shop", platformFeePct: 5.0, paymentFeePct: 2.5, fixedFee: 0, packagingCost: 1.8 },
  { id: "shopee", name: "Shopee", platformFeePct: 8.5, paymentFeePct: 3.0, fixedFee: 0, packagingCost: 1.8 },
  { id: "etsy", name: "Etsy", platformFeePct: 6.5, paymentFeePct: 3.0, fixedFee: 0.45, packagingCost: 2.2 },
]

export interface RevenueEntry {
  id: string
  date: string // YYYY-MM-DD
  orderCode: string
  productId: string
  productTitle: string
  channel: SalesChannelId
  qty: number
  unitPrice: number
  unitCost: number // giá vốn len + công cơ bản / SP
  note?: string
}

export const INITIAL_REVENUE_ENTRIES: RevenueEntry[] = [
  {
    id: "rev-01",
    date: "2026-12-18",
    orderCode: "#JR-2041",
    productId: "jr-fl-01",
    productTitle: "Blush Tulip & Lily Forever Crochet Bouquet",
    channel: "etsy",
    qty: 2,
    unitPrice: 38.0,
    unitCost: 14.5,
    note: "Đơn quà sinh nhật US",
  },
  {
    id: "rev-02",
    date: "2026-12-16",
    orderCode: "#JR-2040",
    productId: "jr-an-02",
    productTitle: "Happy Capybara & Tangerine Amigurumi",
    channel: "tiktok",
    qty: 3,
    unitPrice: 24.5,
    unitCost: 8.2,
    note: "Khách chốt từ video Reel",
  },
  {
    id: "rev-03",
    date: "2026-12-12",
    orderCode: "#JR-2039",
    productId: "jr-an-01",
    productTitle: "Cozy 4-Ply Bear, Bunny & Dino Baby Plushies",
    channel: "facebook",
    qty: 1,
    unitPrice: 32.0,
    unitCost: 11.8,
    note: "Khách nhắn qua Fanpage",
  },
  {
    id: "rev-04",
    date: "2026-12-08",
    orderCode: "#JR-2038",
    productId: "jr-gf-01",
    productTitle: "Lavender & Rose Celebration Gift Set",
    channel: "direct",
    qty: 1,
    unitPrice: 49.0,
    unitCost: 18.2,
    note: "Đặt thẳng qua website",
  },
  {
    id: "rev-05",
    date: "2026-11-26",
    orderCode: "#JR-2031",
    productId: "jr-fl-02",
    productTitle: "Pastel Rose & Daisy Potted Desk Bloom",
    channel: "shopee",
    qty: 4,
    unitPrice: 22.0,
    unitCost: 7.4,
    note: "Lô hoa để bàn tháng 11",
  },
]

// ---------------------------------------------------------------------------
// 2. QUẢN LÝ THU - CHI NGUYÊN LIỆU (LEN, CỐT HOA, GIẤY GÓI, PHỤ KIỆN)
// ---------------------------------------------------------------------------
export type ExpenseCategory = "yarn" | "flower_core" | "packaging" | "tools" | "other"

export const EXPENSE_CATEGORY_LABEL: Record<ExpenseCategory, string> = {
  yarn: "Len / Sợi Cotton",
  flower_core: "Cốt hoa / Kẽm / Xốp",
  packaging: "Giấy gói / Ruy băng / Hộp",
  tools: "Kim móc / Phụ kiện",
  other: "Chi phí khác",
}

export interface ExpenseEntry {
  id: string
  date: string // YYYY-MM-DD
  category: ExpenseCategory
  itemName: string
  supplier: string
  qty: number
  unit: string
  amount: number // tổng chi ($)
  linkedOrderCode?: string // đoán / gắn đợt nhập cho đơn nào
  note?: string
}

export const INITIAL_EXPENSES: ExpenseEntry[] = [
  {
    id: "exp-01",
    date: "2026-12-17",
    category: "yarn",
    itemName: "Len Milk Cotton 5-ply (Hồng phấn, Kem, Xanh lá)",
    supplier: "Kho Len Susan",
    qty: 20,
    unit: "cuộn",
    amount: 34.0,
    linkedOrderCode: "#JR-2041",
    note: "Đợt nhập làm bó Tulip & Lily",
  },
  {
    id: "exp-02",
    date: "2026-12-15",
    category: "flower_core",
    itemName: "Kẽm cành + lõi cốt hoa cắm bó 40cm",
    supplier: "Phụ kiện Hoa Handmade HN",
    qty: 100,
    unit: "cành",
    amount: 14.5,
    linkedOrderCode: "#JR-2041",
    note: "Dùng chung cho các đơn hoa tháng 12",
  },
  {
    id: "exp-03",
    date: "2026-12-10",
    category: "packaging",
    itemName: "Giấy gói kraft + Ruy băng lụa + Thiệp viết tay",
    supplier: "Bao Bì GiftBox",
    qty: 50,
    unit: "bộ",
    amount: 21.0,
    linkedOrderCode: "#JR-2038",
    note: "Đóng gói set quà cuối năm",
  },
  {
    id: "exp-04",
    date: "2026-12-05",
    category: "yarn",
    itemName: "Len 4-ply Organic (Be, Nâu quế, Xanh mint)",
    supplier: "Kho Len Susan",
    qty: 12,
    unit: "cuộn",
    amount: 22.8,
    linkedOrderCode: "#JR-2040",
    note: "Làm Capybara & Baby plushies",
  },
  {
    id: "exp-05",
    date: "2026-11-22",
    category: "tools",
    itemName: "Chậu gốm mini + mắt thú an toàn + bông gòn bi",
    supplier: "Shop Phụ Kiện Len",
    qty: 1,
    unit: "lô",
    amount: 19.5,
    linkedOrderCode: "#JR-2031",
    note: "Nhập cho lô hoa để bàn tháng 11",
  },
]

// ---------------------------------------------------------------------------
// 3. CẤU HÌNH KÊNH NHẮN TIN & BOT THÔNG BÁO ĐƠN HÀNG
// ---------------------------------------------------------------------------
export interface ContactChannels {
  facebookPage: string
  messenger: string
  tiktok: string
  instagram: string
  zalo: string
  telegram: string
}

export const INITIAL_CONTACT_CHANNELS: ContactChannels = {
  facebookPage: "https://www.facebook.com/",
  messenger: "https://m.me/",
  tiktok: "https://www.tiktok.com/",
  instagram: "https://www.instagram.com/",
  zalo: "https://zalo.me/",
  telegram: "https://t.me/",
}

export interface AlertBotConfig {
  enabled: boolean
  telegramBotToken: string
  telegramChatId: string
  webhookUrl: string
  notifyNote: string
}

export const INITIAL_BOT_CONFIG: AlertBotConfig = {
  enabled: false,
  telegramBotToken: "",
  telegramChatId: "",
  webhookUrl: "",
  notifyNote: "Gửi cảnh báo ngay khi khách bấm Submit Order Request trên web để admin check & làm hoa/len kịp tiến độ.",
}
