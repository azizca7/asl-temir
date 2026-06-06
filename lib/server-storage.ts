// Server-side storage (API routes uchun)
import { writeFile, readFile, mkdir } from "fs/promises"
import { existsSync } from "fs"
import path from "path"

export interface Product {
  id: number
  name: string
  description: string
  images: string[]
  price: string
  category: string
  stock: number
  createdAt?: string
  updatedAt?: string
}

export interface Order {
  id: number
  productName: string
  quantity: number
  customerInfo: {
    firstName: string
    lastName: string
    phone: string
    address: string
    notes?: string
  }
  totalPrice: string
  status: string
  isViewed: boolean
  date: string
  time?: string
  createdAt?: string
  updatedAt?: string
}

const DATA_DIR = path.join(process.cwd(), "data")
const PRODUCTS_FILE = path.join(DATA_DIR, "products.json")
const ORDERS_FILE = path.join(DATA_DIR, "orders.json")

// Boshlang'ich mahsulotlar
const initialProducts: Product[] = [
  {
    id: 1,
    name: "Professional Bolta",
    description: "Poyezd releslaridan tayyorlangan yuqori sifatli bolta",
    images: [
      "/placeholder.svg?height=300&width=300",
      "/placeholder.svg?height=300&width=300",
      "/placeholder.svg?height=300&width=300",
    ],
    price: "150,000 so'm",
    category: "Boltalar",
    stock: 25,
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    name: "Tesha",
    description: "Qishloq xo'jaligi uchun mustahkam tesha",
    images: ["/placeholder.svg?height=300&width=300", "/placeholder.svg?height=300&width=300"],
    price: "120,000 so'm",
    category: "Qishloq xo'jaligi",
    stock: 18,
    createdAt: new Date().toISOString(),
  },
  {
    id: 3,
    name: "Ketmon",
    description: "Bog'dorchilik uchun maxsus ketmon",
    images: ["/placeholder.svg?height=300&width=300"],
    price: "80,000 so'm",
    category: "Bog'dorchilik",
    stock: 32,
    createdAt: new Date().toISOString(),
  },
  {
    id: 4,
    name: "O'roq",
    description: "An'anaviy o'roq, yuqori sifatli po'lat",
    images: ["/placeholder.svg?height=300&width=300", "/placeholder.svg?height=300&width=300"],
    price: "90,000 so'm",
    category: "Qishloq xo'jaligi",
    stock: 15,
    createdAt: new Date().toISOString(),
  },
  {
    id: 5,
    name: "Uzumqaychi",
    description: "Uzum va mevalar uchun maxsus qaychi",
    images: ["/placeholder.svg?height=300&width=300"],
    price: "45,000 so'm",
    category: "Bog'dorchilik",
    stock: 40,
    createdAt: new Date().toISOString(),
  },
  {
    id: 6,
    name: "Oy Bolta",
    description: "Maxsus shakldagi oy bolta",
    images: ["/placeholder.svg?height=300&width=300", "/placeholder.svg?height=300&width=300"],
    price: "180,000 so'm",
    category: "Boltalar",
    stock: 12,
    createdAt: new Date().toISOString(),
  },
]

// Data papkasini yaratish
async function ensureDataDir() {
  if (!existsSync(DATA_DIR)) {
    await mkdir(DATA_DIR, { recursive: true })
  }
}

// Mahsulotlar bilan ishlash
export async function getServerProducts(): Promise<Product[]> {
  try {
    await ensureDataDir()

    if (existsSync(PRODUCTS_FILE)) {
      const data = await readFile(PRODUCTS_FILE, "utf-8")
      return JSON.parse(data)
    } else {
      // Birinchi marta - boshlang'ich ma'lumotlarni saqlash
      await writeFile(PRODUCTS_FILE, JSON.stringify(initialProducts, null, 2))
      return initialProducts
    }
  } catch (error) {
    console.error("Server mahsulotlarni yuklashda xatolik:", error)
    return initialProducts
  }
}

export async function saveServerProducts(products: Product[]): Promise<boolean> {
  try {
    await ensureDataDir()
    await writeFile(PRODUCTS_FILE, JSON.stringify(products, null, 2))
    console.log("✅ Server mahsulotlar saqlandi:", products.length)
    return true
  } catch (error) {
    console.error("❌ Server mahsulotlarni saqlashda xatolik:", error)
    return false
  }
}

export async function addServerProduct(product: Omit<Product, "id" | "createdAt">): Promise<Product | null> {
  try {
    const products = await getServerProducts()
    const newProduct: Product = {
      ...product,
      id: Math.max(...products.map((p) => p.id), 0) + 1,
      createdAt: new Date().toISOString(),
    }

    products.push(newProduct)
    const saved = await saveServerProducts(products)

    if (saved) {
      console.log("✅ Server yangi mahsulot qo'shildi:", newProduct)
      return newProduct
    }
    return null
  } catch (error) {
    console.error("❌ Server mahsulot qo'shishda xatolik:", error)
    return null
  }
}

export async function updateServerProduct(id: number, updates: Partial<Product>): Promise<Product | null> {
  try {
    const products = await getServerProducts()
    const index = products.findIndex((p) => p.id === id)

    if (index === -1) return null

    products[index] = {
      ...products[index],
      ...updates,
      id,
      updatedAt: new Date().toISOString(),
    }

    const saved = await saveServerProducts(products)
    if (saved) {
      console.log("✅ Server mahsulot yangilandi:", products[index])
      return products[index]
    }
    return null
  } catch (error) {
    console.error("❌ Server mahsulotni yangilashda xatolik:", error)
    return null
  }
}

export async function deleteServerProduct(id: number): Promise<boolean> {
  try {
    const products = await getServerProducts()
    const filteredProducts = products.filter((p) => p.id !== id)

    if (filteredProducts.length === products.length) return false

    const saved = await saveServerProducts(filteredProducts)
    if (saved) {
      console.log("✅ Server mahsulot o'chirildi, ID:", id)
    }
    return saved
  } catch (error) {
    console.error("❌ Server mahsulotni o'chirishda xatolik:", error)
    return false
  }
}

// Buyurtmalar bilan ishlash
export async function getServerOrders(): Promise<Order[]> {
  try {
    await ensureDataDir()

    if (existsSync(ORDERS_FILE)) {
      const data = await readFile(ORDERS_FILE, "utf-8")
      return JSON.parse(data)
    } else {
      return []
    }
  } catch (error) {
    console.error("Server buyurtmalarni yuklashda xatolik:", error)
    return []
  }
}

export async function saveServerOrders(orders: Order[]): Promise<boolean> {
  try {
    await ensureDataDir()
    await writeFile(ORDERS_FILE, JSON.stringify(orders, null, 2))
    console.log("✅ Server buyurtmalar saqlandi:", orders.length)
    return true
  } catch (error) {
    console.error("❌ Server buyurtmalarni saqlashda xatolik:", error)
    return false
  }
}

export async function addServerOrder(
  order: Omit<Order, "id" | "status" | "isViewed" | "date" | "time" | "createdAt">,
): Promise<Order | null> {
  try {
    const orders = await getServerOrders()
    const newOrder: Order = {
      ...order,
      id: Math.max(...orders.map((o) => o.id), 0) + 1,
      status: "Yangi",
      isViewed: false,
      date: new Date().toISOString().split("T")[0],
      time: new Date().toLocaleTimeString("uz-UZ"),
      createdAt: new Date().toISOString(),
    }

    orders.push(newOrder)
    const saved = await saveServerOrders(orders)

    if (saved) {
      console.log("✅ Server yangi buyurtma qo'shildi:", newOrder)
      return newOrder
    }
    return null
  } catch (error) {
    console.error("❌ Server buyurtma qo'shishda xatolik:", error)
    return null
  }
}

export async function updateServerOrder(id: number, updates: Partial<Order>): Promise<Order | null> {
  try {
    const orders = await getServerOrders()
    const index = orders.findIndex((o) => o.id === id)

    if (index === -1) return null

    orders[index] = {
      ...orders[index],
      ...updates,
      id,
      updatedAt: new Date().toISOString(),
    }

    const saved = await saveServerOrders(orders)
    if (saved) {
      console.log("✅ Server buyurtma yangilandi:", orders[index])
      return orders[index]
    }
    return null
  } catch (error) {
    console.error("❌ Server buyurtmani yangilashda xatolik:", error)
    return null
  }
}
