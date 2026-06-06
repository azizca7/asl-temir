export interface Product {
  id: number
  name: string
  description: string
  images: string[]
  price: string
  category: string
  stock: number
  createdAt: string
  updatedAt?: string
}

export interface Order {
  id: number
  productName: string
  quantity: number
  customerInfo: CustomerInfo
  totalPrice: string
  status: OrderStatus
  isViewed: boolean
  date: string
  time: string
  createdAt: string
  updatedAt?: string
  cartDetails?: CartItem[]
}

export interface CustomerInfo {
  firstName: string
  lastName: string
  phone: string
  address: string
  notes?: string
}

export interface CartItem {
  id: number
  productId: number
  productName: string
  productImage: string
  price: string
  quantity: number
  addedAt: string
}

export type OrderStatus = "Yangi" | "Jarayonda" | "Tayyor" | "Yetkazildi"

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}
