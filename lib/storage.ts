// Browser da ma'lumotlarni saqlash uchun utility functions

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

// Mahsulotlar bilan ishlash
export const getProducts = (): Product[] => {
  if (typeof window === "undefined") return initialProducts

  try {
    const stored = localStorage.getItem("polat_asboblar_products")
    if (stored) {
      return JSON.parse(stored)
    } else {
      // Birinchi marta - boshlang'ich ma'lumotlarni saqlash
      localStorage.setItem("polat_asboblar_products", JSON.stringify(initialProducts))
      return initialProducts
    }
  } catch (error) {
    console.error("Mahsulotlarni yuklashda xatolik:", error)
    return initialProducts
  }
}

export const saveProducts = (products: Product[]): boolean => {
  if (typeof window === "undefined") return false

  try {
    localStorage.setItem("polat_asboblar_products", JSON.stringify(products))
    console.log("✅ Mahsulotlar saqlandi:", products.length)
    return true
  } catch (error) {
    console.error("❌ Mahsulotlarni saqlashda xatolik:", error)
    return false
  }
}

export const addProduct = (product: Omit<Product, "id" | "createdAt">): Product | null => {
  try {
    const products = getProducts()
    const newProduct: Product = {
      ...product,
      id: Math.max(...products.map((p) => p.id), 0) + 1,
      createdAt: new Date().toISOString(),
    }

    products.push(newProduct)
    const saved = saveProducts(products)

    if (saved) {
      console.log("✅ Yangi mahsulot qo'shildi:", newProduct)
      return newProduct
    }
    return null
  } catch (error) {
    console.error("❌ Mahsulot qo'shishda xatolik:", error)
    return null
  }
}

export const updateProduct = (id: number, updates: Partial<Product>): Product | null => {
  try {
    const products = getProducts()
    const index = products.findIndex((p) => p.id === id)

    if (index === -1) return null

    products[index] = {
      ...products[index],
      ...updates,
      id,
      updatedAt: new Date().toISOString(),
    }

    const saved = saveProducts(products)
    if (saved) {
      console.log("✅ Mahsulot yangilandi:", products[index])
      return products[index]
    }
    return null
  } catch (error) {
    console.error("❌ Mahsulotni yangilashda xatolik:", error)
    return null
  }
}

export const deleteProduct = (id: number): boolean => {
  try {
    const products = getProducts()
    const filteredProducts = products.filter((p) => p.id !== id)

    if (filteredProducts.length === products.length) return false

    const saved = saveProducts(filteredProducts)
    if (saved) {
      console.log("✅ Mahsulot o'chirildi, ID:", id)
    }
    return saved
  } catch (error) {
    console.error("❌ Mahsulotni o'chirishda xatolik:", error)
    return false
  }
}

// Buyurtmalar bilan ishlash
export const getOrders = (): Order[] => {
  if (typeof window === "undefined") return []

  try {
    const stored = localStorage.getItem("polat_asboblar_orders")
    return stored ? JSON.parse(stored) : []
  } catch (error) {
    console.error("Buyurtmalarni yuklashda xatolik:", error)
    return []
  }
}

export const saveOrders = (orders: Order[]): boolean => {
  if (typeof window === "undefined") return false

  try {
    localStorage.setItem("polat_asboblar_orders", JSON.stringify(orders))
    console.log("✅ Buyurtmalar saqlandi:", orders.length)
    return true
  } catch (error) {
    console.error("❌ Buyurtmalarni saqlashda xatolik:", error)
    return false
  }
}

export const addOrder = (
  order: Omit<Order, "id" | "status" | "isViewed" | "date" | "time" | "createdAt">,
): Order | null => {
  try {
    const orders = getOrders()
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
    const saved = saveOrders(orders)

    if (saved) {
      console.log("✅ Yangi buyurtma qo'shildi:", newOrder)
      return newOrder
    }
    return null
  } catch (error) {
    console.error("❌ Buyurtma qo'shishda xatolik:", error)
    return null
  }
}

export const updateOrder = (id: number, updates: Partial<Order>): Order | null => {
  try {
    const orders = getOrders()
    const index = orders.findIndex((o) => o.id === id)

    if (index === -1) return null

    orders[index] = {
      ...orders[index],
      ...updates,
      id,
      updatedAt: new Date().toISOString(),
    }

    const saved = saveOrders(orders)
    if (saved) {
      console.log("✅ Buyurtma yangilandi:", orders[index])
      return orders[index]
    }
    return null
  } catch (error) {
    console.error("❌ Buyurtmani yangilashda xatolik:", error)
    return null
  }
}
