import { writeFile, readFile, mkdir } from "fs/promises"
import { existsSync } from "fs"
import path from "path"
import type { Product, Order } from "@/types"

const DATA_DIR = path.join(process.cwd(), "data")
const PRODUCTS_FILE = path.join(DATA_DIR, "products.json")
const ORDERS_FILE = path.join(DATA_DIR, "orders.json")

async function ensureDataDir(): Promise<void> {
  if (!existsSync(DATA_DIR)) {
    await mkdir(DATA_DIR, { recursive: true })
  }
}

const INITIAL_PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Professional Bolta",
    description: "Poyezd releslaridan tayyorlangan yuqori sifatli bolta",
    images: ["/placeholder.svg?height=300&width=300", "/placeholder.svg?height=300&width=300"],
    price: "150,000 so'm",
    category: "Boltalar",
    stock: 25,
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    name: "Tesha",
    description: "Qishloq xo'jaligi uchun mustahkam tesha",
    images: ["/placeholder.svg?height=300&width=300"],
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
    images: ["/placeholder.svg?height=300&width=300"],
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
]

export class Database {
  static async getProducts(): Promise<Product[]> {
    try {
      await ensureDataDir()

      if (existsSync(PRODUCTS_FILE)) {
        const data = await readFile(PRODUCTS_FILE, "utf-8")
        const products = JSON.parse(data)
        return Array.isArray(products) ? products : INITIAL_PRODUCTS
      }

      await this.saveProducts(INITIAL_PRODUCTS)
      return INITIAL_PRODUCTS
    } catch (error) {
      console.error("Error reading products:", error)
      return INITIAL_PRODUCTS
    }
  }

  static async saveProducts(products: Product[]): Promise<void> {
    await ensureDataDir()
    await writeFile(PRODUCTS_FILE, JSON.stringify(products, null, 2))
  }

  static async createProduct(productData: Omit<Product, "id" | "createdAt">): Promise<Product> {
    const products = await this.getProducts()
    const newProduct: Product = {
      ...productData,
      id: Math.max(...products.map((p) => p.id), 0) + 1,
      createdAt: new Date().toISOString(),
    }

    products.push(newProduct)
    await this.saveProducts(products)
    return newProduct
  }

  static async updateProduct(id: number, updates: Partial<Product>): Promise<Product | null> {
    const products = await this.getProducts()
    const index = products.findIndex((p) => p.id === id)

    if (index === -1) return null

    products[index] = {
      ...products[index],
      ...updates,
      id,
      updatedAt: new Date().toISOString(),
    }

    await this.saveProducts(products)
    return products[index]
  }

  static async deleteProduct(id: number): Promise<boolean> {
    const products = await this.getProducts()
    const filteredProducts = products.filter((p) => p.id !== id)

    if (filteredProducts.length === products.length) return false

    await this.saveProducts(filteredProducts)
    return true
  }

  static async getOrders(): Promise<Order[]> {
    try {
      await ensureDataDir()

      if (existsSync(ORDERS_FILE)) {
        const data = await readFile(ORDERS_FILE, "utf-8")
        const orders = JSON.parse(data)
        return Array.isArray(orders) ? orders : []
      }

      return []
    } catch (error) {
      console.error("Error reading orders:", error)
      return []
    }
  }

  static async saveOrders(orders: Order[]): Promise<void> {
    await ensureDataDir()
    await writeFile(ORDERS_FILE, JSON.stringify(orders, null, 2))
  }

  static async createOrder(
    orderData: Omit<Order, "id" | "status" | "isViewed" | "date" | "time" | "createdAt">,
  ): Promise<Order> {
    const orders = await this.getOrders()
    const now = new Date()

    const newOrder: Order = {
      ...orderData,
      id: Math.max(...orders.map((o) => o.id), 0) + 1,
      status: "Yangi",
      isViewed: false,
      date: now.toISOString().split("T")[0],
      time: now.toLocaleTimeString("uz-UZ"),
      createdAt: now.toISOString(),
    }

    orders.push(newOrder)
    await this.saveOrders(orders)
    return newOrder
  }

  static async updateOrder(id: number, updates: Partial<Order>): Promise<Order | null> {
    const orders = await this.getOrders()
    const index = orders.findIndex((o) => o.id === id)

    if (index === -1) return null

    orders[index] = {
      ...orders[index],
      ...updates,
      id,
      updatedAt: new Date().toISOString(),
    }

    await this.saveOrders(orders)
    return orders[index]
  }
}
